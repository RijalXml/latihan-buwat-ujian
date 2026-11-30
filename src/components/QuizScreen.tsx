import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, CheckCircle2, Clock, XCircle } from 'lucide-react';
import { SUBJECTS } from '../data/questions';
import { ActiveQuestion, AnswerRecord, MCOption, SubjectId } from '../types/quiz';
import {
  checkShortAnswer,
  formatDuration,
  getOptionLetter,
} from '../utils/quizLogic';

interface QuizScreenProps {
  subjectId: SubjectId;
  questions: ActiveQuestion[];
  isAdmin: boolean;
  onComplete: (answers: AnswerRecord[], durationSeconds: number) => void;
  onExit: () => void;
}

export const QuizScreen: React.FC<QuizScreenProps> = ({
  subjectId,
  questions,
  isAdmin,
  onComplete,
  onExit,
}) => {
  const subjectInfo = SUBJECTS.find((s) => s.id === subjectId)!;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<AnswerRecord[]>([]);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [confirmExit, setConfirmExit] = useState(false);

  const [selectedOption, setSelectedOption] = useState<MCOption | null>(null);
  const [shortInput, setShortInput] = useState('');
  const [shortError, setShortError] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [currentIsCorrect, setCurrentIsCorrect] = useState(false);

  const shortInputRef = useRef<HTMLInputElement>(null);

  const currentQuestion = questions[currentIndex];
  const totalQuestions = questions.length;
  const progressPercent = Math.round(
    ((currentIndex + (isSubmitted ? 1 : 0)) / totalQuestions) * 100
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!isSubmitted && currentQuestion?.type === 'short-answer') {
      shortInputRef.current?.focus();
    }
  }, [currentIndex, currentQuestion?.type, isSubmitted]);

  const handleSelectMCOption = (option: MCOption, idx: number) => {
    if (isSubmitted || currentQuestion.type !== 'multiple-choice') return;

    const correctOption = currentQuestion.shuffledOptions.find((o) => o.isCorrect);
    const correctIdx = currentQuestion.shuffledOptions.findIndex((o) => o.isCorrect);
    const isCorrect = option.isCorrect;

    setSelectedOption(option);
    setCurrentIsCorrect(isCorrect);
    setIsSubmitted(true);

    const record: AnswerRecord = {
      questionId: currentQuestion.id,
      questionText: currentQuestion.prompt,
      type: 'multiple-choice',
      userAnswer: `${getOptionLetter(idx)}. ${option.text}`,
      correctAnswer: correctOption
        ? `${getOptionLetter(correctIdx)}. ${correctOption.text}`
        : '',
      isCorrect,
      explanation: currentQuestion.explanation,
    };

    setAnswers((prev) => [...prev, record]);
  };

  const handleSubmitShortAnswer = (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitted || currentQuestion.type !== 'short-answer') return;

    const trimmed = shortInput.trim();
    if (!trimmed) {
      setShortError('Ketik jawaban singkatmu terlebih dahulu sebelum memeriksa.');
      return;
    }

    setShortError('');
    const isCorrect = checkShortAnswer(trimmed, currentQuestion.acceptedAnswers);
    setCurrentIsCorrect(isCorrect);
    setIsSubmitted(true);

    const record: AnswerRecord = {
      questionId: currentQuestion.id,
      questionText: currentQuestion.prompt,
      type: 'short-answer',
      userAnswer: trimmed,
      correctAnswer: currentQuestion.displayAnswer,
      isCorrect,
      explanation: currentQuestion.explanation,
    };

    setAnswers((prev) => [...prev, record]);
  };

  const handleNext = () => {
    if (currentIndex + 1 >= totalQuestions) {
      onComplete(answers, elapsedSeconds);
      return;
    }

    setCurrentIndex((prev) => prev + 1);
    setSelectedOption(null);
    setShortInput('');
    setShortError('');
    setIsSubmitted(false);
    setCurrentIsCorrect(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!currentQuestion) return null;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      {/* Top Status & Progress Bar */}
      <div className="nb-card p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-0.5">
            <p className="text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>
              {subjectInfo.name} {isAdmin ? '· Mode Uji Coba Admin' : ''}
            </p>
            <p className="font-academy text-lg sm:text-xl font-bold font-mono-num">
              Soal {String(currentIndex + 1).padStart(2, '0')} / {totalQuestions}
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <div
              className="px-3 py-1.5 rounded-xl border-2 border-[var(--border-ink)] text-xs font-bold font-mono-num flex items-center gap-1.5"
              style={{ backgroundColor: 'var(--glass-subtle)' }}
            >
              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{formatDuration(elapsedSeconds)}</span>
            </div>

            {!confirmExit ? (
              <button
                type="button"
                onClick={() => setConfirmExit(true)}
                className="nb-btn px-3.5 py-1.5 text-xs font-bold"
                style={{ backgroundColor: 'var(--glass-subtle)', color: 'var(--ink)' }}
              >
                Keluar
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onExit}
                  className="nb-btn px-3.5 py-1.5 text-xs font-bold"
                  style={{
                    backgroundColor: 'var(--accent-crimson)',
                    color: 'var(--accent-crimson-ink)',
                  }}
                >
                  Ya, Keluar
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmExit(false)}
                  className="nb-btn px-3.5 py-1.5 text-xs font-bold"
                  style={{ backgroundColor: 'var(--glass-subtle)', color: 'var(--ink)' }}
                >
                  Batal
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Glass-Brutalist Progress Bar */}
        <div
          className="w-full h-3.5 rounded-lg border-2 border-[var(--border-ink)] overflow-hidden"
          style={{ backgroundColor: 'var(--glass-subtle)' }}
          role="progressbar"
          aria-valuenow={progressPercent}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="h-full transition-all duration-200"
            style={{
              width: `${progressPercent}%`,
              backgroundColor:
                subjectInfo.accentColor === 'blue'
                  ? 'var(--accent-navy)'
                  : 'var(--accent-crimson)',
            }}
          />
        </div>
      </div>

      {/* Question Card */}
      <article className="nb-card-elevated p-5 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
          <span style={{ color: 'var(--accent-brass)' }}>
            {currentQuestion.type === 'multiple-choice' ? 'Pilihan Ganda' : 'Isian Singkat'}
          </span>
          <span style={{ color: 'var(--ink-muted)' }}>Materi: {currentQuestion.topic}</span>
        </div>

        <h2 className="text-base sm:text-lg font-semibold leading-relaxed whitespace-pre-line">
          {currentQuestion.prompt}
        </h2>

        {currentQuestion.type === 'multiple-choice' && currentQuestion.arabicText && (
          <div
            dir="rtl"
            lang="ar"
            className="p-4 rounded-xl border-2 border-[var(--border-ink)] text-right text-xl sm:text-2xl leading-loose font-serif"
            style={{ backgroundColor: 'var(--glass-subtle)' }}
          >
            {currentQuestion.arabicText}
          </div>
        )}

        {/* Multiple Choice Options */}
        {currentQuestion.type === 'multiple-choice' && (
          <div className="space-y-3" role="radiogroup" aria-label="Pilihan jawaban">
            {currentQuestion.shuffledOptions.map((option, idx) => {
              const letter = getOptionLetter(idx);
              const isSelected = selectedOption?.id === option.id;
              const showAsCorrect = isSubmitted && option.isCorrect;
              const showAsWrong = isSubmitted && isSelected && !option.isCorrect;

              let bg = 'var(--glass-subtle)';
              let fg = 'var(--ink)';
              if (showAsCorrect) {
                bg = 'var(--ok-bg)';
                fg = 'var(--ok-ink)';
              } else if (showAsWrong) {
                bg = 'var(--err-bg)';
                fg = 'var(--err-ink)';
              }

              return (
                <button
                  key={option.id}
                  type="button"
                  disabled={isSubmitted}
                  onClick={() => handleSelectMCOption(option, idx)}
                  className="nb-btn w-full text-left p-4 flex items-start gap-3.5 text-sm sm:text-base"
                  style={{ backgroundColor: bg, color: fg }}
                >
                  <span
                    className="w-7 h-7 shrink-0 rounded-lg border-2 border-current flex items-center justify-center font-mono-num font-bold text-xs sm:text-sm"
                    style={{
                      backgroundColor: showAsCorrect
                        ? 'var(--ok-ink)'
                        : showAsWrong
                          ? 'var(--err-ink)'
                          : 'var(--glass-elevated)',
                      color: showAsCorrect
                        ? 'var(--ok-bg)'
                        : showAsWrong
                          ? 'var(--err-bg)'
                          : 'var(--ink)',
                    }}
                  >
                    {letter}
                  </span>
                  <span className="flex-1 leading-snug pt-0.5 font-semibold">{option.text}</span>
                  {showAsCorrect && (
                    <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                  )}
                  {showAsWrong && (
                    <XCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </div>
        )}

        {/* Short Answer Form */}
        {currentQuestion.type === 'short-answer' && (
          <form onSubmit={handleSubmitShortAnswer} className="space-y-3" noValidate>
            {currentQuestion.hint && (
              <p className="text-xs italic" style={{ color: 'var(--ink-muted)' }}>
                Petunjuk: {currentQuestion.hint}
              </p>
            )}
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                ref={shortInputRef}
                type="text"
                disabled={isSubmitted}
                value={shortInput}
                onChange={(e) => {
                  setShortInput(e.target.value);
                  if (shortError) setShortError('');
                }}
                placeholder="Ketik jawaban singkatmu di sini..."
                className="nb-input flex-1 px-4 py-3 text-base font-semibold"
              />
              {!isSubmitted && (
                <button
                  type="submit"
                  className="nb-btn px-5 py-3 font-bold text-sm whitespace-nowrap shrink-0"
                  style={{
                    backgroundColor: 'var(--accent-navy)',
                    color: 'var(--accent-navy-ink)',
                  }}
                >
                  Periksa Jawaban
                </button>
              )}
            </div>
            {shortError && (
              <p
                role="alert"
                className="text-xs font-bold px-3.5 py-2 rounded-xl border-2 border-current inline-block"
                style={{ backgroundColor: 'var(--err-bg)', color: 'var(--err-ink)' }}
              >
                {shortError}
              </p>
            )}
          </form>
        )}

        {/* Immediate Feedback & Explanation */}
        {isSubmitted && (
          <div
            className="p-4 sm:p-5 rounded-xl border-[2.5px] border-current space-y-3"
            style={{
              backgroundColor: currentIsCorrect ? 'var(--ok-bg)' : 'var(--err-bg)',
              color: currentIsCorrect ? 'var(--ok-ink)' : 'var(--err-ink)',
            }}
            role="status"
          >
            <div className="flex items-center gap-2 font-academy text-lg sm:text-xl font-bold">
              {currentIsCorrect ? (
                <>
                  <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>Jawaban Benar</span>
                </>
              ) : (
                <>
                  <XCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>Belum Tepat</span>
                </>
              )}
            </div>

            {currentQuestion.type === 'short-answer' && !currentIsCorrect && (
              <p className="text-xs sm:text-sm font-bold">
                Jawaban yang benar: {currentQuestion.displayAnswer}
              </p>
            )}

            <p className="text-xs sm:text-sm leading-relaxed">
              <strong className="font-bold">Penjelasan: </strong>
              {currentQuestion.explanation}
            </p>

            <div className="pt-2">
              <button
                type="button"
                onClick={handleNext}
                className="nb-btn px-5 py-3 font-bold text-sm flex items-center gap-2 whitespace-nowrap"
                style={{
                  backgroundColor: 'var(--accent-brass)',
                  color: 'var(--accent-brass-ink)',
                }}
              >
                <span>
                  {currentIndex + 1 >= totalQuestions
                    ? 'Selesai & Lihat Skor'
                    : 'Soal Berikutnya'}
                </span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </article>
    </div>
  );
};
