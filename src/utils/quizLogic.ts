import { QUESTIONS } from '../data/questions';
import { ActiveQuestion, Question, ShuffledMCQuestion, SubjectId } from '../types/quiz';

/**
 * Fisher-Yates (Knuth) unbiased in-place shuffle on a cloned array.
 * Guarantees random distribution across all positions on every quiz run.
 */
export function shuffleArray<T>(items: readonly T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Builds a complete quiz session for the chosen subject:
 * - Multiple-choice questions have their options freshly shuffled every time.
 * - Short-answer questions follow after multiple-choice questions.
 */
export function buildQuizSession(subjectId: SubjectId): ActiveQuestion[] {
  const subjectQuestions = QUESTIONS.filter((q) => q.subjectId === subjectId);
  const mcQuestions = subjectQuestions.filter((q) => q.type === 'multiple-choice');
  const shortQuestions = subjectQuestions.filter((q) => q.type === 'short-answer');

  const shuffledMC: ShuffledMCQuestion[] = mcQuestions.map((q) => ({
    ...q,
    shuffledOptions: shuffleArray(q.options),
  }));

  return [...shuffledMC, ...shortQuestions];
}

/**
 * Normalizes short-answer text:
 * - lowercase
 * - trim whitespace
 * - strip hyphens, dashes, apostrophes, backticks, quotes, dots, commas
 * - collapse multiple spaces into a single space
 */
export function normalizeAnswer(raw: string): string {
  return raw
    .toLowerCase()
    .trim()
    .replace(/['’`‘\-–—.,!?"]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function checkShortAnswer(userInput: string, acceptedAnswers: string[]): boolean {
  const normalizedUser = normalizeAnswer(userInput);
  if (!normalizedUser) return false;
  const compactUser = normalizedUser.replace(/\s+/g, '');

  return acceptedAnswers.some((accepted) => {
    const normalizedAccepted = normalizeAnswer(accepted);
    const compactAccepted = normalizedAccepted.replace(/\s+/g, '');
    return normalizedUser === normalizedAccepted || compactUser === compactAccepted;
  });
}

export function isAdminName(name: string): boolean {
  return name.trim().toUpperCase() === 'RIJAL';
}

export function sanitizeStudentName(name: string): string {
  return name.trim().replace(/\s+/g, ' ').slice(0, 40);
}

export function formatDuration(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function formatDateID(ms: number): string {
  if (!ms || Number.isNaN(ms)) return '-';
  try {
    return new Intl.DateTimeFormat('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(ms));
  } catch {
    return new Date(ms).toLocaleString('id-ID');
  }
}

export function getOptionLetter(index: number): string {
  return ['A', 'B', 'C', 'D'][index] ?? String(index + 1);
}

export function countQuestionsBySubject(subjectId: SubjectId): { total: number; mc: number; short: number } {
  const list: Question[] = QUESTIONS.filter((q) => q.subjectId === subjectId);
  const mc = list.filter((q) => q.type === 'multiple-choice').length;
  const short = list.filter((q) => q.type === 'short-answer').length;
  return { total: list.length, mc, short };
}
