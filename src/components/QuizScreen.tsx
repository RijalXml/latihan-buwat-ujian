import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, CheckCircle2, Clock, XCircle } from 'lucide-react';
import { SUBJECTS } from '../data/questions';
import {
  ActiveQuestion,
  AnswerRecord,
  MCOption,
  MultipleChoiceQuestion,
  SubjectId,
} from '../types/quiz';
import {
  checkEssayAnswer,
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

const QuestionVisual: React.FC<{
  visualType: NonNullable<MultipleChoiceQuestion['visualType']>;
}> = ({ visualType }) => {
  if (visualType === 'lab-beaker') {
    return (
      <div
        className="p-4 rounded-xl border-2 border-[var(--border-ink)] flex items-center justify-center"
        style={{ backgroundColor: 'var(--glass-subtle)' }}
      >
        <svg viewBox="0 0 180 120" className="w-40 h-28" aria-label="Ilustrasi gelas ukur berskala">
          <rect x="68" y="14" width="44" height="84" rx="4" fill="none" stroke="currentColor" strokeWidth="3" />
          <line x1="56" y1="98" x2="124" y2="98" stroke="currentColor" strokeWidth="4" />
          <rect x="70" y="54" width="40" height="42" fill="var(--accent-navy)" opacity="0.45" />
          <line x1="72" y1="28" x2="86" y2="28" stroke="currentColor" strokeWidth="2" />
          <line x1="72" y1="42" x2="82" y2="42" stroke="currentColor" strokeWidth="2" />
          <line x1="72" y1="56" x2="86" y2="56" stroke="currentColor" strokeWidth="2" />
          <line x1="72" y1="70" x2="82" y2="70" stroke="currentColor" strokeWidth="2" />
          <line x1="72" y1="84" x2="86" y2="84" stroke="currentColor" strokeWidth="2" />
        </svg>
      </div>
    );
  }

  if (visualType === 'lab-hazard') {
    return (
      <div
        className="p-4 rounded-xl border-2 border-[var(--border-ink)] flex items-center justify-center"
        style={{ backgroundColor: 'var(--glass-subtle)' }}
      >
        <svg viewBox="0 0 120 120" className="w-28 h-28" aria-label="Simbol bahaya nyala api">
          <polygon
            points="60,10 110,60 60,110 10,60"
            fill="var(--accent-brass)"
            stroke="currentColor"
            strokeWidth="3.5"
          />
          <path
            d="M60 32 C68 45, 76 52, 72 68 C70 76, 65 82, 60 82 C52 82, 46 75, 48 64 C50 55, 56 48, 60 32 Z"
            fill="var(--accent-crimson)"
            stroke="#181411"
            strokeWidth="2"
          />
        </svg>
      </div>
    );
  }

  if (visualType === 'oil-drop-glbb') {
    return (
      <div
        className="p-4 rounded-xl border-2 border-[var(--border-ink)] space-y-2"
        style={{ backgroundColor: 'var(--glass-subtle)' }}
      >
        <p className="text-[11px] font-mono-num text-center opacity-80">
          Arah Gerak Mobil →
        </p>
        <svg viewBox="0 0 320 44" className="w-full h-11" aria-label="Pola tetesan oli makin renggang ke kanan">
          <line x1="12" y1="22" x2="308" y2="22" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.45" />
          <circle cx="24" cy="22" r="5" fill="var(--accent-brass)" stroke="currentColor" strokeWidth="2" />
          <circle cx="42" cy="22" r="5" fill="var(--accent-brass)" stroke="currentColor" strokeWidth="2" />
          <circle cx="70" cy="22" r="5" fill="var(--accent-brass)" stroke="currentColor" strokeWidth="2" />
          <circle cx="114" cy="22" r="5" fill="var(--accent-brass)" stroke="currentColor" strokeWidth="2" />
          <circle cx="182" cy="22" r="5" fill="var(--accent-brass)" stroke="currentColor" strokeWidth="2" />
          <circle cx="282" cy="22" r="5" fill="var(--accent-brass)" stroke="currentColor" strokeWidth="2" />
        </svg>
      </div>
    );
  }

  if (visualType === 'musschenbroek') {
    return (
      <div
        className="p-4 rounded-xl border-2 border-[var(--border-ink)] flex items-center justify-center"
        style={{ backgroundColor: 'var(--glass-subtle)' }}
      >
        <svg viewBox="0 0 240 100" className="w-56 h-24" aria-label="Skema alat Musschenbroek dengan tiga batang logam">
          <rect x="20" y="78" width="200" height="8" fill="currentColor" opacity="0.6" />
          <rect x="30" y="20" width="12" height="58" fill="currentColor" opacity="0.8" />
          <line x1="42" y1="30" x2="170" y2="30" stroke="var(--accent-brass)" strokeWidth="4" />
          <line x1="42" y1="45" x2="170" y2="45" stroke="var(--accent-crimson)" strokeWidth="4" />
          <line x1="42" y1="60" x2="170" y2="60" stroke="var(--accent-navy)" strokeWidth="4" />
          <line x1="170" y1="30" x2="195" y2="14" stroke="currentColor" strokeWidth="2.5" />
          <line x1="170" y1="45" x2="205" y2="32" stroke="currentColor" strokeWidth="2.5" />
          <line x1="170" y1="60" x2="188" y2="52" stroke="currentColor" strokeWidth="2.5" />
        </svg>
      </div>
    );
  }

  return null;
};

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
  const [textInput, setTextInput] = useState('');
  const [inputError, setInputError] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [currentIsCorrect, setCurrentIsCorrect] = useState(false);

  const shortInputRef = useRef<HTMLInputElement>(null);
  const essayInputRef = useRef<HTMLTextAreaElement>(null);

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
    if (!isSubmitted) {
      if (currentQuestion?.type === 'short-answer') {
        shortInputRef.current?.focus();
      } else if (currentQuestion?.type === 'essay') {
        essayInputRef.current?.focus();
      }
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

  const handleSubmitTextAnswer = (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitted || currentQuestion.type === 'multiple-choice') return;

    const trimmed = textInput.trim();
    if (!trimmed) {
      setInputError('Ketik jawabanmu terlebih dahulu sebelum memeriksa.');
      return;
    }

    setInputError('');
    const isCorrect =
      currentQuestion.type === 'short-answer'
        ? checkShortAnswer(trimmed, currentQuestion.acceptedAnswers)
        : checkEssayAnswer(trimmed, currentQuestion);

    setCurrentIsCorrect(isCorrect);
    setIsSubmitted(true);

    const record: AnswerRecord = {
      questionId: currentQuestion.id,
      questionText: currentQuestion.prompt,
      type: currentQuestion.type,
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
    setTextInput('');
    setInputError('');
    setIsSubmitted(false);
    setCurrentIsCorrect(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!currentQuestion) return null;

  const typeLabel =
    currentQuestion.type === 'multiple-choice'
      ? 'Pilihan Ganda'
      : currentQuestion.type === 'short-answer'
        ? 'Isian Singkat'
        : 'Uraian';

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

        {/* Progress Bar */}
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
      <article className="nb-card-elevated p-5 sm:p-8 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
          <span style={{ color: 'var(--accent-brass)' }}>{typeLabel}</span>
          <span style={{ color: 'var(--ink-muted)' }}>Materi: {currentQuestion.topic}</span>
        </div>

        <h2 className="text-base sm:text-lg font-semibold leading-relaxed whitespace-pre-line">
          {currentQuestion.prompt}
        </h2>

        {currentQuestion.type === 'multiple-choice' && currentQuestion.visualType && (
          <QuestionVisual visualType={currentQuestion.visualType} />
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
                  className="nb-btn w-full text-left p-3.5 sm:p-4 flex items-start gap-3.5 text-sm sm:text-base"
                  style={{ backgroundColor: bg, color: fg }}
                >
                  <span
                    className="w-7 h-7 shrink-0 rounded-lg border-2 border-current flex items-center justify-center font-mono-num font-bold text-xs sm:text-sm"
                    style={{
                      backgroundColor: showAsCorrect
                        ? 'var(--ok-ink)'
                        : showAsWrong
                          ? 'var(--err-ink)'
                          : 'var(--bg-canvas)',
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

        {/* Short Answer & Essay Form */}
        {currentQuestion.type !== 'multiple-choice' && (
          <form onSubmit={handleSubmitTextAnswer} className="space-y-3" noValidate>
            {currentQuestion.hint && (
              <p className="text-xs italic" style={{ color: 'var(--ink-muted)' }}>
                Petunjuk: {currentQuestion.hint}
              </p>
            )}

            {currentQuestion.type === 'short-answer' ? (
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  ref={shortInputRef}
                  type="text"
                  disabled={isSubmitted}
                  value={textInput}
                  onChange={(e) => {
                    setTextInput(e.target.value);
                    if (inputError) setInputError('');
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
            ) : (
              <div className="space-y-3">
                <textarea
                  ref={essayInputRef}
                  rows={4}
                  disabled={isSubmitted}
                  value={textInput}
                  onChange={(e) => {
                    setTextInput(e.target.value);
                    if (inputError) setInputError('');
                  }}
                  placeholder="Tuliskan jawaban uraian secara lengkap beserta langkah atau poin utamanya..."
                  className="nb-input w-full px-4 py-3 text-sm sm:text-base font-medium resize-y"
                />
                {!isSubmitted && (
                  <button
                    type="submit"
                    className="nb-btn px-5 py-3 font-bold text-sm whitespace-nowrap"
                    style={{
                      backgroundColor: 'var(--accent-navy)',
                      color: 'var(--accent-navy-ink)',
                    }}
                  >
                    Periksa Uraian
                  </button>
                )}
              </div>
            )}

            {inputError && (
              <p
                role="alert"
                className="text-xs font-bold px-3.5 py-2 rounded-xl border-2 border-current inline-block"
                style={{ backgroundColor: 'var(--err-bg)', color: 'var(--err-ink)' }}
              >
                {inputError}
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

            {currentQuestion.type !== 'multiple-choice' && (
              <p className="text-xs sm:text-sm font-bold leading-relaxed">
                Kunci / Poin Jawaban: {currentQuestion.displayAnswer}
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
