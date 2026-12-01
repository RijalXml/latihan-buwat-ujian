export type SubjectId = 'bahasa-inggris' | 'akidah-akhlak' | 'seni-budaya';

export type QuestionType = 'multiple-choice' | 'short-answer' | 'essay';

export type QuizMode = 'mc-only' | 'full';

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
  userAnswer: string;
  correctAnswer: string;
  isCorrect: boolean;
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

export interface SubjectInfo {
  id: SubjectId;
  name: string;
  shortName: string;
  subtitle: string;
  description: string;
  topics: string[];
  accentColor: 'indigo' | 'emerald' | 'amber' | 'rose';
}
