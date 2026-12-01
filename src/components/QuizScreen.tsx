import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, CheckCircle2, Clock, XCircle } from 'lucide-react';
import { SUBJECTS } from '../data/subjects';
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
  if (visualType === 'komposisi-simetris') {
    return (
      <div className="p-4 rounded-xl border border-white/[0.08] bg-black/40 flex flex-col items-center gap-2">
        <svg
          viewBox="0 0 220 110"
          className="w-52 h-24"
          aria-label="Ilustrasi komposisi simetris dengan sumbu tengah seimbang kiri dan kanan"
        >
          <line
            x1="110"
            y1="10"
            x2="110"
            y2="100"
            stroke="#8197ff"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <rect x="28" y="32" width="44" height="44" rx="6" fill="rgba(79,110,247,0.35)" stroke="#8197ff" strokeWidth="2" />
          <circle cx="88" cy="54" r="12" fill="rgba(245,158,11,0.35)" stroke="#fbbf24" strokeWidth="2" />
          <circle cx="132" cy="54" r="12" fill="rgba(245,158,11,0.35)" stroke="#fbbf24" strokeWidth="2" />
          <rect x="148" y="32" width="44" height="44" rx="6" fill="rgba(79,110,247,0.35)" stroke="#8197ff" strokeWidth="2" />
        </svg>
        <p className="text-[11px] font-mono-num" style={{ color: 'var(--ink-dim)' }}>
          Sisi kiri dan kanan memiliki bentuk &amp; jarak identik terhadap sumbu tengah
        </p>
      </div>
    );
  }

  if (visualType === 'komposisi-asimetris') {
    return (
      <div className="p-4 rounded-xl border border-white/[0.08] bg-black/40 flex flex-col items-center gap-2">
        <svg
          viewBox="0 0 220 110"
          className="w-52 h-24"
          aria-label="Ilustrasi komposisi asimetris dengan objek berbeda ukuran namun tetap seimbang"
        >
          <line
            x1="110"
            y1="10"
            x2="110"
            y2="100"
            stroke="#6b7280"
            strokeWidth="1.2"
            strokeDasharray="4 4"
          />
          <circle cx="58" cy="56" r="26" fill="rgba(244,63,94,0.3)" stroke="#fb7185" strokeWidth="2" />
          <rect x="132" y="24" width="24" height="24" rx="4" fill="rgba(79,110,247,0.35)" stroke="#8197ff" strokeWidth="2" />
          <rect x="166" y="42" width="22" height="22" rx="4" fill="rgba(16,185,129,0.3)" stroke="#34d399" strokeWidth="2" />
          <circle cx="152" cy="78" r="10" fill="rgba(245,158,11,0.35)" stroke="#fbbf24" strokeWidth="2" />
        </svg>
        <p className="text-[11px] font-mono-num" style={{ color: 'var(--ink-dim)' }}>
          Ukuran dan susunan objek berbeda di kiri dan kanan, tetap terasa seimbang
        </p>
      </div>
    );
  }

  if (visualType === 'roda-warna') {
    return (
      <div className="p-4 rounded-xl border border-white/[0.08] bg-black/40 flex flex-col items-center gap-2">
        <svg
          viewBox="0 0 200 120"
          className="w-48 h-28"
          aria-label="Diagram pencampuran warna primer merah, kuning, dan biru"
        >
          <circle cx="75" cy="48" r="24" fill="rgba(239,68,68,0.6)" stroke="#fca5a5" strokeWidth="1.5" />
          <circle cx="125" cy="48" r="24" fill="rgba(59,130,246,0.6)" stroke="#93c5fd" strokeWidth="1.5" />
          <circle cx="100" cy="76" r="24" fill="rgba(245,158,11,0.6)" stroke="#fcd34d" strokeWidth="1.5" />
          <text x="58" y="42" fill="#ffffff" fontSize="9" fontWeight="bold">Merah</text>
          <text x="114" y="42" fill="#ffffff" fontSize="9" fontWeight="bold">Biru</text>
          <text x="86" y="88" fill="#ffffff" fontSize="9" fontWeight="bold">Kuning</text>
        </svg>
        <p className="text-[11px] font-mono-num" style={{ color: 'var(--ink-dim)' }}>
          Tiga warna dasar (primer): Merah · Kuning · Biru
        </p>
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
  const correctSoFar = answers.filter((a) => a.isCorrect).length;
  const wrongSoFar = answers.length - correctSoFar;
  const progressPercent = Math.round(
    ((currentIndex + (isSubmitted ? 1 : 0)) / Math.max(1, totalQuestions)) * 100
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
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-5">
      {/* Top Status & Progress Bar */}
      <div className="saas-card p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-0.5">
            <p className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
              {subjectInfo.name} {isAdmin ? '· Mode Uji Coba Admin' : ''}
            </p>
            <div className="flex items-center gap-3">
              <p className="font-display text-lg sm:text-xl font-bold font-mono-num text-white">
                Soal {String(currentIndex + 1).padStart(2, '0')} / {totalQuestions}
              </p>
              <span className="text-xs font-mono-num" style={{ color: 'var(--ok-ink)' }}>
                {correctSoFar} Benar
              </span>
              <span className="text-xs font-mono-num" style={{ color: 'var(--err-ink)' }}>
                {wrongSoFar} Salah
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="px-3 py-1.5 rounded-lg border border-white/[0.08] bg-black/30 text-xs font-semibold font-mono-num flex items-center gap-1.5 text-white">
              <Clock className="w-3.5 h-3.5 text-white/70" aria-hidden="true" />
              <span>{formatDuration(elapsedSeconds)}</span>
            </div>

            {!confirmExit ? (
              <button
                type="button"
                onClick={() => setConfirmExit(true)}
                className="saas-btn saas-btn-ghost px-3 py-1.5 text-xs font-semibold"
              >
                Keluar
              </button>
            ) : (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={onExit}
                  className="saas-btn px-3 py-1.5 text-xs font-semibold"
                  style={{
                    backgroundColor: 'var(--err-bg)',
                    color: 'var(--err-ink)',
                    borderColor: 'var(--err-border)',
                  }}
                >
                  Ya, Keluar
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmExit(false)}
                  className="saas-btn saas-btn-ghost px-3 py-1.5 text-xs font-semibold"
                >
                  Batal
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Progress Bar */}
        <div
          className="w-full h-2 rounded-full bg-white/[0.06] overflow-hidden"
          role="progressbar"
          aria-valuenow={progressPercent}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="h-full rounded-full transition-all duration-200"
            style={{
              width: `${progressPercent}%`,
              backgroundColor: 'var(--accent-primary)',
            }}
          />
        </div>
      </div>

      {/* Question Card */}
      <article className="saas-card-elevated p-5 sm:p-7 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium">
          <span style={{ color: '#8197ff' }}>{typeLabel}</span>
          <span style={{ color: 'var(--ink-muted)' }}>Topik: {currentQuestion.topic}</span>
        </div>

        <h2 className="text-base sm:text-lg font-semibold text-white leading-relaxed whitespace-pre-line">
          {currentQuestion.prompt}
        </h2>

        {currentQuestion.type === 'multiple-choice' && currentQuestion.arabicText && (
          <p
            dir="rtl"
            lang="ar"
            className="p-4 rounded-xl border border-white/[0.08] bg-black/40 text-right text-lg sm:text-xl leading-loose text-white"
          >
            {currentQuestion.arabicText}
          </p>
        )}

        {currentQuestion.type === 'multiple-choice' && currentQuestion.visualType && (
          <QuestionVisual visualType={currentQuestion.visualType} />
        )}

        {/* Multiple Choice Options */}
        {currentQuestion.type === 'multiple-choice' && (
          <div className="space-y-2.5" role="radiogroup" aria-label="Pilihan jawaban">
            {currentQuestion.shuffledOptions.map((option, idx) => {
              const letter = getOptionLetter(idx);
              const isSelected = selectedOption?.id === option.id;
              const showAsCorrect = isSubmitted && option.isCorrect;
              const showAsWrong = isSubmitted && isSelected && !option.isCorrect;

              let bg = 'rgba(255, 255, 255, 0.03)';
              let border = 'var(--border-subtle)';
              let fg = 'var(--ink)';

              if (showAsCorrect) {
                bg = 'var(--ok-bg)';
                border = 'var(--ok-border)';
                fg = 'var(--ok-ink)';
              } else if (showAsWrong) {
                bg = 'var(--err-bg)';
                border = 'var(--err-border)';
                fg = 'var(--err-ink)';
              }

              return (
                <button
                  key={option.id}
                  type="button"
                  disabled={isSubmitted}
                  onClick={() => handleSelectMCOption(option, idx)}
                  className="saas-btn w-full text-left p-3.5 sm:p-4 flex items-start gap-3.5 text-sm sm:text-base"
                  style={{ backgroundColor: bg, borderColor: border, color: fg }}
                >
                  <span
                    className="w-7 h-7 shrink-0 rounded-lg border flex items-center justify-center font-mono-num font-bold text-xs"
                    style={{
                      backgroundColor: showAsCorrect
                        ? 'var(--ok-ink)'
                        : showAsWrong
                          ? 'var(--err-ink)'
                          : 'rgba(255,255,255,0.05)',
                      borderColor: showAsCorrect
                        ? 'var(--ok-border)'
                        : showAsWrong
                          ? 'var(--err-border)'
                          : 'var(--border-hover)',
                      color: showAsCorrect || showAsWrong ? '#080808' : '#ffffff',
                    }}
                  >
                    {letter}
                  </span>
                  <span className="flex-1 leading-snug pt-0.5 font-medium">{option.text}</span>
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
              <div className="flex flex-col sm:flex-row gap-2.5">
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
                  className="saas-input flex-1 px-4 py-2.5 text-sm sm:text-base font-medium"
                />
                {!isSubmitted && (
                  <button
                    type="submit"
                    className="saas-btn saas-btn-primary px-5 py-2.5 font-semibold text-sm whitespace-nowrap shrink-0"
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
                  placeholder="Tuliskan jawaban uraian secara lengkap beserta poin utamanya..."
                  className="saas-input w-full px-4 py-3 text-sm sm:text-base font-medium resize-y"
                />
                {!isSubmitted && (
                  <button
                    type="submit"
                    className="saas-btn saas-btn-primary px-5 py-2.5 font-semibold text-sm whitespace-nowrap"
                  >
                    Periksa Uraian
                  </button>
                )}
              </div>
            )}

            {inputError && (
              <p
                role="alert"
                className="text-xs font-medium px-3 py-2 rounded-lg border inline-block"
                style={{
                  backgroundColor: 'var(--err-bg)',
                  color: 'var(--err-ink)',
                  borderColor: 'var(--err-border)',
                }}
              >
                {inputError}
              </p>
            )}
          </form>
        )}

        {/* Immediate Feedback & Explanation */}
        {isSubmitted && (
          <div
            className="p-4 sm:p-5 rounded-xl border space-y-3"
            style={{
              backgroundColor: currentIsCorrect ? 'var(--ok-bg)' : 'var(--err-bg)',
              borderColor: currentIsCorrect ? 'var(--ok-border)' : 'var(--err-border)',
              color: currentIsCorrect ? 'var(--ok-ink)' : 'var(--err-ink)',
            }}
            role="status"
          >
            <div className="flex items-center gap-2 font-display text-base sm:text-lg font-bold">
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
              <p className="text-xs sm:text-sm font-semibold leading-relaxed">
                Kunci / Poin Jawaban: {currentQuestion.displayAnswer}
              </p>
            )}

            <p className="text-xs sm:text-sm leading-relaxed text-white/90">
              <strong className="font-semibold text-white">Pembahasan: </strong>
              {currentQuestion.explanation}
            </p>

            <div className="pt-1">
              <button
                type="button"
                onClick={handleNext}
                className="saas-btn saas-btn-primary px-5 py-2.5 font-semibold text-xs sm:text-sm flex items-center gap-2 whitespace-nowrap"
              >
                <span>
                  {currentIndex + 1 >= totalQuestions
                    ? 'Selesai & Lihat Nilai'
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
