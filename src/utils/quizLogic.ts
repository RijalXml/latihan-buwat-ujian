import { QUESTIONS } from '../data/questions';
import { loadSeenQuestionIds } from '../services/leaderboardService';
import {
  ActiveQuestion,
  DifficultyFilter,
  EssayQuestion,
  Question,
  QuizMode,
  ShuffledMCQuestion,
  SubjectId,
} from '../types/quiz';

/**
 * Fisher-Yates (Knuth) unbiased shuffle on a cloned array.
 */
export function shuffleArray<T>(items: readonly T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function prioritizeUnseen<T extends { id: string }>(items: T[], seenIds: Set<string>): T[] {
  const unseen = shuffleArray(items.filter((q) => !seenIds.has(q.id)));
  const seen = shuffleArray(items.filter((q) => seenIds.has(q.id)));
  return [...unseen, ...seen];
}

/**
 * Builds a quiz session for the chosen subject:
 * - Prioritizes unseen questions first (non-repeating across consecutive sessions)
 * - Supports difficulty filter ('all' | 'mudah' | 'sedang' | 'sulit')
 * - Shuffles question order AND shuffles A/B/C/D options on every run
 * - Supports 'mc-only', 'full', and 'exam-sim'
 */
export function buildQuizSession(
  subjectId: SubjectId,
  mode: QuizMode = 'full',
  difficultyFilter: DifficultyFilter = 'all'
): ActiveQuestion[] {
  const seenIds = new Set(loadSeenQuestionIds(subjectId));
  let subjectQuestions = QUESTIONS.filter((q) => q.subjectId === subjectId);

  if (difficultyFilter !== 'all') {
    const filtered = subjectQuestions.filter((q) => q.difficulty === difficultyFilter);
    if (filtered.length > 0) {
      subjectQuestions = filtered;
    }
  }

  const mcQuestions = prioritizeUnseen(
    subjectQuestions.filter((q) => q.type === 'multiple-choice'),
    seenIds
  );
  const shortQuestions = prioritizeUnseen(
    subjectQuestions.filter((q) => q.type === 'short-answer'),
    seenIds
  );
  const essayQuestions = prioritizeUnseen(
    subjectQuestions.filter((q) => q.type === 'essay'),
    seenIds
  );

  const shuffledMC: ShuffledMCQuestion[] = mcQuestions.map((q) => ({
    ...q,
    shuffledOptions: shuffleArray(q.options),
  }));

  if (mode === 'mc-only') {
    return shuffledMC;
  }

  if (mode === 'exam-sim') {
    // Simulasi ujian: seluruh PG (maks 30) + Isian (maks 10), menjaga komposisi ujian nyata
    return [...shuffledMC.slice(0, 30), ...shortQuestions.slice(0, 10)];
  }

  return [...shuffledMC, ...shortQuestions, ...essayQuestions];
}

/**
 * Normalisasi dasar: lowercase, hapus tanda baca/apostrof, rapikan spasi berlebih.
 */
export function normalizeAnswer(raw: string): string {
  return raw
    .toLowerCase()
    .trim()
    .replace(/['’`‘".,!?;:()\/\-–—]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Normalisasi variasi transliterasi istilah Indonesia / Arab & huruf ganda berlebih.
 * Contoh: "sunnah muaakadah" -> "sunah muakadah", "wudhu" -> "wudu", "sholat" -> "salat".
 */
function normalizeTransliteration(normalized: string): string {
  return normalized
    .replace(/\bsh[ao]lat\b/g, 'salat')
    .replace(/sy/g, 's')
    .replace(/sh/g, 's')
    .replace(/kh/g, 'h')
    .replace(/th/g, 't')
    .replace(/dh/g, 'd')
    .replace(/dz/g, 'z')
    .replace(/ts/g, 's')
    .replace(/zh/g, 'z')
    .replace(/aa+/g, 'a')
    .replace(/ii+/g, 'i')
    .replace(/uu+/g, 'u')
    .replace(/ee+/g, 'e')
    .replace(/oo+/g, 'o')
    .replace(/([bcdfghjklmnpqrstvwxyz])\1+/g, '$1')
    .replace(/q/g, 'k')
    .trim();
}

/**
 * Daftar kelompok istilah berlawanan makna / berbeda kategori.
 * Mencegah jawaban yang secara makna berlawanan dianggap benar oleh fuzzy matcher.
 */
const SEMANTIC_CONFLICT_GROUPS: string[][] = [
  ['primer', 'sekunder', 'tersier'],
  ['simetris', 'asimetris'],
  ['masbuq', 'masbuk', 'muwafiq', 'muafik'],
  ['wajib', 'sunnah', 'sunah', 'haram', 'makruh', 'mubah'],
  ['iman', 'islam', 'ihsan'],
  ['sugra', 'sughra', 'kubra'],
  ['kecil', 'besar'],
  ['halal', 'haram'],
  ['positif', 'negatif'],
  ['muhajirin', 'anshar', 'ansor'],
  ['mudzakkar', 'muannats'],
  ['fisika', 'kimia'],
  ['konduksi', 'konveksi', 'radiasi'],
  ['protagonis', 'antagonis', 'tritagonis'],
  ['sinonim', 'antonim'],
  ['ngoko', 'krama'],
  ['input', 'output'],
  ['ram', 'rom'],
  ['nafsiyah', 'salbiyah', 'maani', 'manawiyah'],
  ['mukhaffafah', 'mutawassithah', 'mutawasitah', 'mughalladhah', 'mugaladah'],
  ['subuh', 'zuhur', 'dzuhur', 'asar', 'ashar', 'maghrib', 'isya'],
  ['tenor', 'bariton', 'bas', 'bass', 'sopran', 'mezzo', 'alto', 'kontralto'],
  ['tobat', 'taat', 'istiqomah', 'ikhlas', 'khauf', 'riya'],
  ['qanaah', 'tawakal', 'ikhtiar', 'sabar', 'syukur'],
  ['flora', 'fauna', 'geometris', 'figuratif'],
];

function hasSemanticConflict(userNorm: string, acceptedNorm: string): boolean {
  const userTokens = new Set(userNorm.split(' ').filter(Boolean));
  const acceptedTokens = new Set(acceptedNorm.split(' ').filter(Boolean));

  for (const group of SEMANTIC_CONFLICT_GROUPS) {
    const userMatched = group.filter((term) => userTokens.has(term));
    const acceptedMatched = group.filter((term) => acceptedTokens.has(term));

    if (userMatched.length > 0 && acceptedMatched.length > 0) {
      const sharesSame = userMatched.some((t) => acceptedMatched.includes(t));
      if (!sharesSame) {
        return true;
      }
    }
  }
  return false;
}

function extractNumbers(s: string): string[] {
  return (s.match(/\d+(?:[.,]\d+)?/g) || []).map((n) => n.replace(',', '.'));
}

/**
 * Damerau-Levenshtein distance (mendukung swap huruf bersebelahan seperti "siap" vs "saip").
 */
export function damerauLevenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;

  const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost
      );
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        dp[i][j] = Math.min(dp[i][j], dp[i - 2][j - 2] + cost);
      }
    }
  }
  return dp[m][n];
}

export interface ShortAnswerGradeResult {
  isCorrect: boolean;
  matchType?: 'exact' | 'normalized' | 'fuzzy';
  matchedReference?: string;
}

/**
 * Sistem koreksi jawaban isian cerdas:
 * 1. Exact & case-insensitive match
 * 2. Normalisasi spasi, tanda baca, apostrof, & variasi transliterasi (Sunnah Muakkadah vs sunnah muaakadah)
 * 3. Penjagaan semantik (antonim & angka wajib sesuai)
 * 4. Toleransi typo ringan (Damerau-Levenshtein) dengan batas aman
 */
export function gradeShortAnswer(
  userInput: string,
  acceptedAnswers: string[]
): ShortAnswerGradeResult {
  const rawTrimmed = userInput.trim();
  const normalizedUser = normalizeAnswer(rawTrimmed);
  if (!normalizedUser) {
    return { isCorrect: false };
  }

  const compactUser = normalizedUser.replace(/\s+/g, '');
  const translitUser = normalizeTransliteration(normalizedUser);
  const compactTranslitUser = translitUser.replace(/\s+/g, '');
  const userNumbers = extractNumbers(rawTrimmed);

  // Pass 1: Exact raw lowercase
  for (const accepted of acceptedAnswers) {
    if (rawTrimmed.toLowerCase() === accepted.trim().toLowerCase()) {
      return { isCorrect: true, matchType: 'exact', matchedReference: accepted };
    }
  }

  // Pass 2: Normalized + Transliteration equality (zero typo)
  for (const accepted of acceptedAnswers) {
    const normalizedAccepted = normalizeAnswer(accepted);
    const compactAccepted = normalizedAccepted.replace(/\s+/g, '');
    const translitAccepted = normalizeTransliteration(normalizedAccepted);
    const compactTranslitAccepted = translitAccepted.replace(/\s+/g, '');

    if (hasSemanticConflict(normalizedUser, normalizedAccepted)) continue;

    if (
      normalizedUser === normalizedAccepted ||
      compactUser === compactAccepted ||
      translitUser === translitAccepted ||
      compactTranslitUser === compactTranslitAccepted
    ) {
      return { isCorrect: true, matchType: 'normalized', matchedReference: accepted };
    }
  }

  // Pass 3: Bounded Fuzzy Matching (Damerau-Levenshtein)
  for (const accepted of acceptedAnswers) {
    const normalizedAccepted = normalizeAnswer(accepted);
    const acceptedNumbers = extractNumbers(accepted);

    // Numeric safety check
    if (acceptedNumbers.length > 0) {
      const sameNums =
        userNumbers.length === acceptedNumbers.length &&
        acceptedNumbers.every((num, idx) => Number(num) === Number(userNumbers[idx]));
      if (!sameNums) continue;
    }

    // Antonym / Semantic safety check
    if (hasSemanticConflict(normalizedUser, normalizedAccepted)) continue;

    const translitAccepted = normalizeTransliteration(normalizedAccepted);
    const compactAccepted = translitAccepted.replace(/\s+/g, '');

    // Short word strictness: <= 3 chars cannot use fuzzy edits
    if (compactAccepted.length <= 3) continue;

    const maxDist =
      compactAccepted.length <= 6
        ? 1
        : compactAccepted.length <= 12
          ? 2
          : Math.min(3, Math.floor(compactAccepted.length * 0.22));

    const distNormal = damerauLevenshtein(
      normalizedUser.replace(/\s+/g, ''),
      normalizedAccepted.replace(/\s+/g, '')
    );
    const distTranslit = damerauLevenshtein(compactTranslitUser, compactAccepted);
    const bestDist = Math.min(distNormal, distTranslit);

    if (bestDist <= maxDist) {
      return { isCorrect: true, matchType: 'fuzzy', matchedReference: accepted };
    }
  }

  return { isCorrect: false };
}

export function checkShortAnswer(userInput: string, acceptedAnswers: string[]): boolean {
  return gradeShortAnswer(userInput, acceptedAnswers).isCorrect;
}

export function checkEssayAnswer(
  userInput: string,
  question: Pick<EssayQuestion, 'requiredKeywordGroups' | 'minGroupsToPass'>
): boolean {
  const normalized = normalizeAnswer(userInput);
  if (!normalized) return false;
  const userWords = normalized.split(' ').filter(Boolean);
  const translitText = normalizeTransliteration(normalized);

  let matchedGroups = 0;
  for (const group of question.requiredKeywordGroups) {
    const hasMatch = group.some((kw) => {
      const kwNorm = normalizeAnswer(kw);
      if (!kwNorm) return false;
      if (normalized.includes(kwNorm) || translitText.includes(normalizeTransliteration(kwNorm))) {
        return true;
      }
      // Single-word keyword >= 5 chars gets light typo tolerance of 1 edit against user words
      if (!kwNorm.includes(' ') && kwNorm.length >= 5) {
        return userWords.some((w) => damerauLevenshtein(w, kwNorm) <= 1);
      }
      return false;
    });
    if (hasMatch) matchedGroups++;
  }

  return matchedGroups >= question.minGroupsToPass;
}

export function isAdminName(name: string): boolean {
  return name.trim().toUpperCase() === 'RIJAL';
}

export function sanitizeStudentName(name: string): string {
  return name.trim().replace(/\s+/g, ' ').slice(0, 40);
}

export function formatDuration(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  if (hrs > 0) {
    return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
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

export function countQuestionsBySubject(subjectId: SubjectId): {
  total: number;
  mc: number;
  short: number;
  essay: number;
  mudah: number;
  sedang: number;
  sulit: number;
} {
  const list: Question[] = QUESTIONS.filter((q) => q.subjectId === subjectId);
  const mc = list.filter((q) => q.type === 'multiple-choice').length;
  const short = list.filter((q) => q.type === 'short-answer').length;
  const essay = list.filter((q) => q.type === 'essay').length;
  const mudah = list.filter((q) => q.difficulty === 'mudah').length;
  const sedang = list.filter((q) => q.difficulty === 'sedang').length;
  const sulit = list.filter((q) => q.difficulty === 'sulit').length;
  return { total: list.length, mc, short, essay, mudah, sedang, sulit };
}
