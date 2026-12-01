import { Difficulty, Question } from '../types/quiz';
import { QUESTIONS_AGAMA_ARAB } from './questionsAgamaArab';
import { QUESTIONS_AKIDAH } from './questionsAkidah';
import { QUESTIONS_FIKIH } from './questionsFikih';
import { QUESTIONS_INGGRIS } from './questionsInggris';
import { QUESTIONS_SAINS_MATH_TECH } from './questionsSainsMathTech';
import { QUESTIONS_SENI_BUDAYA } from './questionsSeniBudaya';
import { QUESTIONS_SOSIAL_BAHASA } from './questionsSosialBahasa';

export { SUBJECTS } from './subjects';

function inferDifficulty(q: Question, idx: number): Difficulty {
  if (q.difficulty) return q.difficulty;
  const topicUpper = q.topic.toUpperCase();
  if (topicUpper.includes('HOTS') || q.type === 'essay') return 'sulit';
  if (q.type === 'short-answer') return idx % 3 === 0 ? 'mudah' : 'sedang';
  const mod = idx % 5;
  if (mod === 0 || mod === 1) return 'mudah';
  if (mod === 2 || mod === 3) return 'sedang';
  return 'sulit';
}

function normalizeWithDifficulty(list: Question[]): Question[] {
  return list.map((q, idx) => ({
    ...q,
    difficulty: inferDifficulty(q, idx),
  }));
}

export const QUESTIONS: Question[] = normalizeWithDifficulty([
  ...QUESTIONS_INGGRIS,
  ...QUESTIONS_AKIDAH,
  ...QUESTIONS_SENI_BUDAYA,
  ...QUESTIONS_FIKIH,
  ...QUESTIONS_AGAMA_ARAB,
  ...QUESTIONS_SAINS_MATH_TECH,
  ...QUESTIONS_SOSIAL_BAHASA,
]);
