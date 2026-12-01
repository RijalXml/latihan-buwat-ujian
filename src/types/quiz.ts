export type SubjectId =
  | 'bahasa-indonesia'
  | 'quran-hadits'
  | 'ipa'
  | 'fikih'
  | 'bahasa-inggris'
  | 'akidah-akhlak'
  | 'seni-budaya'
  | 'matematika'
  | 'ski'
  | 'pjok'
  | 'bahasa-arab'
  | 'ips'
  | 'pkn'
  | 'bahasa-jawa'
  | 'informatika';

export type QuestionType = 'multiple-choice' | 'short-answer' | 'essay';

export type Difficulty = 'mudah' | 'sedang' | 'sulit';

export type DifficultyFilter = 'all' | Difficulty;

export type QuizMode = 'mc-only' | 'full' | 'exam-sim';

export interface GlassSettings {
  enabled: boolean;
  blurPx: number;
  opacity: number;
  borderStrength: number;
  ambientGlow: boolean;
}

export interface MCOption {
  id: string;
  text: string;
  isCorrect: boolean;
}

export interface MultipleChoiceQuestion {
  id: string;
  subjectId: SubjectId;
  type: 'multiple-choice';
  difficulty?: Difficulty;
  topic: string;
  prompt: string;
  arabicText?: string;
  visualType?: 'komposisi-simetris' | 'komposisi-asimetris' | 'roda-warna';
  options: MCOption[];
  explanation: string;
}

export interface ShortAnswerQuestion {
  id: string;
  subjectId: SubjectId;
  type: 'short-answer';
  difficulty?: Difficulty;
  topic: string;
  prompt: string;
  hint?: string;
  acceptedAnswers: string[];
  displayAnswer: string;
  explanation: string;
}

export interface EssayQuestion {
  id: string;
  subjectId: SubjectId;
  type: 'essay';
  difficulty?: Difficulty;
  topic: string;
  prompt: string;
  hint?: string;
  requiredKeywordGroups: string[][];
  minGroupsToPass: number;
  displayAnswer: string;
  explanation: string;
}

export type Question = MultipleChoiceQuestion | ShortAnswerQuestion | EssayQuestion;

export interface ShuffledMCQuestion extends MultipleChoiceQuestion {
  shuffledOptions: MCOption[];
}

export type ActiveQuestion = ShuffledMCQuestion | ShortAnswerQuestion | EssayQuestion;

export interface AnswerRecord {
  questionId: string;
  questionText: string;
  type: QuestionType;
  difficulty?: Difficulty;
  userAnswer: string;
  correctAnswer: string;
  isCorrect: boolean;
  matchType?: 'exact' | 'normalized' | 'fuzzy';
  acceptedVariations?: string[];
  explanation: string;
}

export interface QuizAttempt {
  id: string;
  studentName: string;
  subjectId: SubjectId;
  subjectName: string;
  score: number;
  correctCount: number;
  totalQuestions: number;
  percentage: number;
  durationSeconds: number;
  createdAtMs: number;
  answers: AnswerRecord[];
}

export interface LocalSubjectProgress {
  subjectId: SubjectId;
  bestScore: number;
  lastScore: number;
  lastCorrect: number;
  lastWrong: number;
  lastTotal: number;
  attemptsCount: number;
  lastMode: QuizMode;
  updatedAtMs: number;
}

export interface PracticeHistoryEntry {
  id: string;
  studentName: string;
  subjectId: SubjectId;
  subjectName: string;
  mode: QuizMode;
  score: number;
  correctCount: number;
  wrongCount: number;
  totalQuestions: number;
  durationSeconds: number;
  completedAtMs: number;
  timeExpired?: boolean;
}

export type SubjectCategory = 'umum' | 'keagamaan' | 'bahasa-seni';

export interface SubjectInfo {
  id: SubjectId;
  order: number;
  category: SubjectCategory;
  name: string;
  shortName: string;
  subtitle: string;
  description: string;
  topics: string[];
  accentColor: 'indigo' | 'emerald' | 'amber' | 'rose';
}

export interface ExamScheduleItem {
  subjectId: SubjectId;
  startTime: string;
  endTime: string;
  durationMinutes: number;
  recommendedMaterials: string[];
}

export interface ExamDaySchedule {
  dateIso: string; // YYYY-MM-DD (local MTsN 7 Klaten date)
  dayLabel: string; // e.g., "Rabu, 2 Desember 2026"
  items: ExamScheduleItem[];
}
