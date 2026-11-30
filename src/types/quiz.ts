export type SubjectId = 'quran-hadits' | 'bahasa-indonesia';

export type QuestionType = 'multiple-choice' | 'short-answer';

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

export type Question = MultipleChoiceQuestion | ShortAnswerQuestion;

export interface ShuffledMCQuestion extends MultipleChoiceQuestion {
  shuffledOptions: MCOption[];
}

export type ActiveQuestion = ShuffledMCQuestion | ShortAnswerQuestion;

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

export interface SubjectInfo {
  id: SubjectId;
  name: string;
  shortName: string;
  subtitle: string;
  topics: string[];
  mcCount: number;
  shortCount: number;
  accentColor: 'red' | 'blue';
}
