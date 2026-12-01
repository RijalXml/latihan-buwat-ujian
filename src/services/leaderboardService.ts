import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  where,
  writeBatch,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import {
  AnswerRecord,
  LocalSubjectProgress,
  QuizAttempt,
  QuizMode,
  SubjectId,
} from '../types/quiz';

const COLLECTION_NAME = 'attempts';
const VALID_SUBJECT_IDS: SubjectId[] = [
  'bahasa-inggris',
  'akidah-akhlak',
  'seni-budaya',
  'seni-rupa',
];
const LOCAL_PROGRESS_KEY = 'asas7_local_progress_v2';

function generateSafeAttemptId(): string {
  const rand = Math.random().toString(36).slice(2, 10);
  return `att_${Date.now()}_${rand}`;
}

export interface SaveAttemptInput {
  studentName: string;
  subjectId: SubjectId;
  subjectName: string;
  score: number;
  correctCount: number;
  totalQuestions: number;
  percentage: number;
  durationSeconds: number;
  answers: AnswerRecord[];
}

export async function saveQuizAttempt(input: SaveAttemptInput): Promise<string> {
  const attemptId = generateSafeAttemptId();
  const docPath = `${COLLECTION_NAME}/${attemptId}`;

  const safeName = input.studentName.trim().slice(0, 40) || 'Peserta';
  const safeSubjectName = input.subjectName.trim().slice(0, 60);
  const safeTotal = Math.max(1, Math.min(100, Math.round(input.totalQuestions)));
  const safeCorrect = Math.max(0, Math.min(safeTotal, Math.round(input.correctCount)));
  const safeScore = Math.max(0, Math.min(100, Number(input.score.toFixed(2))));
  const safePercentage = Math.max(0, Math.min(100, Number(input.percentage.toFixed(2))));
  const safeDuration = Math.max(0, Math.min(14400, Math.round(input.durationSeconds)));
  const safeAnswers = input.answers.slice(0, 100).map((ans) => ({
    questionId: String(ans.questionId).slice(0, 40),
    questionText: String(ans.questionText).slice(0, 500),
    type: ans.type,
    userAnswer: String(ans.userAnswer).slice(0, 250),
    correctAnswer: String(ans.correctAnswer).slice(0, 250),
    isCorrect: Boolean(ans.isCorrect),
    explanation: String(ans.explanation).slice(0, 600),
  }));

  try {
    await setDoc(doc(db, COLLECTION_NAME, attemptId), {
      studentName: safeName,
      subjectId: input.subjectId,
      subjectName: safeSubjectName,
      score: safeScore,
      correctCount: safeCorrect,
      totalQuestions: safeTotal,
      percentage: safePercentage,
      durationSeconds: safeDuration,
      createdAt: serverTimestamp(),
      answers: safeAnswers,
    });
    return attemptId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, docPath);
  }
}

export function sortAttemptsForLeaderboard(attempts: QuizAttempt[]): QuizAttempt[] {
  return [...attempts].sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    if (a.durationSeconds !== b.durationSeconds) return a.durationSeconds - b.durationSeconds;
    return a.createdAtMs - b.createdAtMs;
  });
}

export function subscribeAttempts(
  onUpdate: (attempts: QuizAttempt[]) => void,
  onError?: (err: Error) => void
): () => void {
  const attemptsQuery = query(
    collection(db, COLLECTION_NAME),
    where('subjectId', 'in', VALID_SUBJECT_IDS)
  );

  return onSnapshot(
    attemptsQuery,
    (snapshot) => {
      const list: QuizAttempt[] = snapshot.docs.map((docSnap) => {
        const data = docSnap.data();
        const ts = data.createdAt as Timestamp | undefined;
        const createdAtMs = ts && typeof ts.toMillis === 'function' ? ts.toMillis() : Date.now();
        return {
          id: docSnap.id,
          studentName: String(data.studentName ?? 'Peserta'),
          subjectId: data.subjectId as SubjectId,
          subjectName: String(data.subjectName ?? ''),
          score: Number(data.score ?? 0),
          correctCount: Number(data.correctCount ?? 0),
          totalQuestions: Number(data.totalQuestions ?? 20),
          percentage: Number(data.percentage ?? 0),
          durationSeconds: Number(data.durationSeconds ?? 0),
          createdAtMs,
          answers: Array.isArray(data.answers) ? (data.answers as AnswerRecord[]) : [],
        };
      });
      onUpdate(sortAttemptsForLeaderboard(list));
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, COLLECTION_NAME);
      } catch (wrappedErr) {
        if (onError && wrappedErr instanceof Error) {
          onError(wrappedErr);
        }
      }
    }
  );
}

export async function deleteAttemptById(attemptId: string): Promise<void> {
  const path = `${COLLECTION_NAME}/${attemptId}`;
  try {
    await deleteDoc(doc(db, COLLECTION_NAME, attemptId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function resetLeaderboard(subjectId?: SubjectId): Promise<number> {
  const q = subjectId
    ? query(collection(db, COLLECTION_NAME), where('subjectId', '==', subjectId))
    : query(collection(db, COLLECTION_NAME), where('subjectId', 'in', VALID_SUBJECT_IDS));

  try {
    const snapshot = await getDocs(q);
    if (snapshot.empty) return 0;

    const docs = snapshot.docs;
    const chunkSize = 400;
    for (let i = 0; i < docs.length; i += chunkSize) {
      const batch = writeBatch(db);
      docs.slice(i, i + chunkSize).forEach((d) => {
        batch.delete(d.ref);
      });
      await batch.commit();
    }
    return docs.length;
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, COLLECTION_NAME);
  }
}

function getUserProgressKey(studentName: string): string {
  return studentName.trim().toLowerCase() || 'guest';
}

export function loadLocalProgress(
  studentName: string
): Partial<Record<SubjectId, LocalSubjectProgress>> {
  try {
    const raw = localStorage.getItem(LOCAL_PROGRESS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    const userKey = getUserProgressKey(studentName);
    return parsed?.[userKey] && typeof parsed[userKey] === 'object' ? parsed[userKey] : {};
  } catch {
    return {};
  }
}

export function saveLocalProgress(
  studentName: string,
  subjectId: SubjectId,
  score: number,
  correctCount: number,
  totalQuestions: number,
  mode: QuizMode
): Partial<Record<SubjectId, LocalSubjectProgress>> {
  try {
    const raw = localStorage.getItem(LOCAL_PROGRESS_KEY);
    const allUsers = raw ? JSON.parse(raw) : {};
    const userKey = getUserProgressKey(studentName);
    const existingMap: Partial<Record<SubjectId, LocalSubjectProgress>> =
      allUsers?.[userKey] && typeof allUsers[userKey] === 'object' ? allUsers[userKey] : {};
    const prev = existingMap[subjectId];

    const updated: LocalSubjectProgress = {
      subjectId,
      bestScore: prev ? Math.max(prev.bestScore, score) : score,
      lastScore: score,
      lastCorrect: correctCount,
      lastWrong: Math.max(0, totalQuestions - correctCount),
      lastTotal: totalQuestions,
      attemptsCount: (prev?.attemptsCount ?? 0) + 1,
      lastMode: mode,
      updatedAtMs: Date.now(),
    };

    const nextUserMap = { ...existingMap, [subjectId]: updated };
    localStorage.setItem(
      LOCAL_PROGRESS_KEY,
      JSON.stringify({ ...allUsers, [userKey]: nextUserMap })
    );
    return nextUserMap;
  } catch {
    return {};
  }
}
