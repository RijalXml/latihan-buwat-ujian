export type SubjectId = 'fiqih' | 'ipa';

export type QuestionType = 'multiple-choice' | 'short-answer' | 'essay';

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
  visualType?: 'lab-beaker' | 'lab-hazard' | 'oil-drop-glb' | 'oil-drop-glbb' | 'musschenbroek';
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

export interface SubjectInfo {
  id: SubjectId;
  name: string;
  shortName: string;
  subtitle: string;
  topics: string[];
  accentColor: 'red' | 'blue';
}
