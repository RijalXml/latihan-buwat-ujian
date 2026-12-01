import { Question } from '../types/quiz';
import { QUESTIONS_AKIDAH } from './questionsAkidah';
import { QUESTIONS_INGGRIS } from './questionsInggris';
import { QUESTIONS_SENI_BUDAYA } from './questionsSeniBudaya';
import { QUESTIONS_SENI_RUPA } from './questionsSeniRupa';

export { SUBJECTS } from './subjects';

export const QUESTIONS: Question[] = [
  ...QUESTIONS_INGGRIS,
  ...QUESTIONS_AKIDAH,
  ...QUESTIONS_SENI_BUDAYA,
  ...QUESTIONS_SENI_RUPA,
];
