import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Sparkles,
  Timer,
  XCircle,
} from 'lucide-react';
import { SUBJECTS } from '../data/subjects';
import {
  ActiveQuestion,
  AnswerRecord,
  MCOption,
  MultipleChoiceQuestion,
  QuizMode,
  SubjectId,
} from '../types/quiz';
import {
  checkEssayAnswer,
  formatDuration,
  getOptionLetter,
  gradeShortAnswer,
} from '../utils/quizLogic';

interface QuizScreenProps {
  subjectId: SubjectId;
  questions: ActiveQuestion[];
  mode: QuizMode;
  simDurationMinutes?: number;
  isAdmin: boolean;
  onComplete: (
    answers: AnswerRecord[],
    durationSeconds: number,
    timeExpired?: boolean
  ) => void;
  onExit: () => void;
}

const QuestionVisual: React.FC<{
  visualType: NonNullable<MultipleChoiceQuestion['visualType']>;
}> = ({ visualType }) => {
  if (visualType === 'komposisi-simetris') {
    return (
      <div className="p-4 rounded-xl border border-[#292929] bg-[#0c0c0c] flex flex-col items-center gap-2">
        <svg
          viewBox="0 0 220 110"
          className="w-52 h-24"
          aria-label="Ilustrasi komposisi simetris dengan sumbu tengah seimbang kiri dan kanan"
        >
          <line x1="110" y1="10" x2="110" y2="100" stroke="#8197ff" strokeWidth="1.5" strokeDasharray="4 4" />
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
      <div className="p-4 rounded-xl border border-[#292929] bg-[#0c0c0c] flex flex-col items-center gap-2">
        <svg
          viewBox="0 0 220 110"
          className="w-52 h-24"
          aria-label="Ilustrasi komposisi asimetris dengan objek berbeda ukuran namun tetap seimbang"
        >
          <line x1="110" y1="10" x2="110" y2="100" stroke="#6b7280" strokeWidth="1.2" strokeDasharray="4 4" />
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
      <div className="p-4 rounded-xl border border-[#292929] bg-[#0c0c0c] flex flex-col items-center gap-2">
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

interface SimDraft {
  selectedOptionId?: string;
  textValue?: string;
}

export const QuizScreen: React.FC<QuizScreenProps> = ({
  subjectId,
  questions,
  mode,
  simDurationMinutes = 75,
  isAdmin,
  onComplete,
  onExit,
}) => {
  const isExamSim = mode === 'exam-sim';
  const totalSimSeconds = Math.max(60, simDurationMinutes * 60);
  const subjectInfo = SUBJECTS.find((s) => s.id === subjectId)!;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [confirmExit, setConfirmExit] = useState(false);
  const [confirmFinishSim, setConfirmFinishSim] = useState(false);

  // Practice mode state
  const [answers, setAnswers] = useState<AnswerRecord[]>([]);
  const [selectedOption, setSelectedOption] = useState<MCOption | null>(null);
  const [textInput, setTextInput] = useState('');
  const [inputError, setInputError] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [currentIsCorrect, setCurrentIsCorrect] = useState(false);
  const [currentMatchType, setCurrentMatchType] = useState<'exact' | 'normalized' | 'fuzzy' | undefined>(
    undefined
  );

  // Exam Simulation draft map
  const [simDrafts, setSimDrafts] = useState<Record<string, SimDraft>>({});

  const simDraftsRef = useRef(simDrafts);
  const elapsedRef = useRef(elapsedSeconds);
  const autoSubmittedRef = useRef(false);
  const shortInputRef = useRef<HTMLInputElement>(null);
  const essayInputRef = useRef<HTMLTextAreaElement>(null);

  simDraftsRef.current = simDrafts;
  elapsedRef.current = elapsedSeconds;

  const currentQuestion = questions[currentIndex];
  const totalQuestions = questions.length;
  const remainingSimSeconds = Math.max(0, totalSimSeconds - elapsedSeconds);

  const finalizeExamSim = useCallback(
    (timeExpired: boolean) => {
      if (autoSubmittedRef.current) return;
      autoSubmittedRef.current = true;
      const drafts = simDraftsRef.current;

      const evaluated: AnswerRecord[] = questions.map((q) => {
        const draft = drafts[q.id];
        if (q.type === 'multiple-choice') {
          const correctIdx = q.shuffledOptions.findIndex((o) => o.isCorrect);
          const correctOpt = q.shuffledOptions[correctIdx];
          const chosenIdx = q.shuffledOptions.findIndex((o) => o.id === draft?.selectedOptionId);
          const chosenOpt = chosenIdx >= 0 ? q.shuffledOptions[chosenIdx] : null;
          const isCorrect = Boolean(chosenOpt?.isCorrect);

          return {
            questionId: q.id,
            questionText: q.prompt,
            type: 'multiple-choice',
            difficulty: q.difficulty,
            userAnswer: chosenOpt
              ? `${getOptionLetter(chosenIdx)}. ${chosenOpt.text}`
              : 'Tidak dijawab',
            correctAnswer: correctOpt
              ? `${getOptionLetter(correctIdx)}. ${correctOpt.text}`
              : '',
            isCorrect,
            explanation: q.explanation,
          };
        }

        const rawText = (draft?.textValue || '').trim();
        if (q.type === 'short-answer') {
          const grade = rawText ? gradeShortAnswer(rawText, q.acceptedAnswers) : { isCorrect: false };
          return {
            questionId: q.id,
            questionText: q.prompt,
            type: 'short-answer',
            difficulty: q.difficulty,
            userAnswer: rawText || 'Tidak dijawab',
            correctAnswer: q.displayAnswer,
            isCorrect: grade.isCorrect,
            matchType: grade.matchType,
            acceptedVariations: q.acceptedAnswers.slice(0, 5),
            explanation: q.explanation,
          };
        }

        const isCorrect = rawText ? checkEssayAnswer(rawText, q) : false;
        return {
          questionId: q.id,
          questionText: q.prompt,
          type: 'essay',
          difficulty: q.difficulty,
          userAnswer: rawText || 'Tidak dijawab',
          correctAnswer: q.displayAnswer,
          isCorrect,
          explanation: q.explanation,
        };
      });

      onComplete(evaluated, elapsedRef.current, timeExpired);
    },
    [onComplete, questions]
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  // Auto-submit when simulation countdown hits 0
  useEffect(() => {
    if (isExamSim && remainingSimSeconds <= 0) {
      finalizeExamSim(true);
    }
  }, [finalizeExamSim, isExamSim, remainingSimSeconds]);

  useEffect(() => {
    if (!isExamSim && !isSubmitted) {
      if (currentQuestion?.type === 'short-answer') {
        shortInputRef.current?.focus();
      } else if (currentQuestion?.type === 'essay') {
        essayInputRef.current?.focus();
      }
    }
  }, [currentIndex, currentQuestion?.type, isExamSim, isSubmitted]);

  const handleSelectMCOption = (option: MCOption, idx: number) => {
    if (currentQuestion.type !== 'multiple-choice') return;

    if (isExamSim) {
      setSimDrafts((prev) => ({
        ...prev,
        [currentQuestion.id]: { ...prev[currentQuestion.id], selectedOptionId: option.id },
      }));
      return;
    }

    if (isSubmitted) return;

    const correctOption = currentQuestion.shuffledOptions.find((o) => o.isCorrect);
    const correctIdx = currentQuestion.shuffledOptions.findIndex((o) => o.isCorrect);
    const isCorrect = option.isCorrect;

    setSelectedOption(option);
    setCurrentIsCorrect(isCorrect);
    setCurrentMatchType(undefined);
    setIsSubmitted(true);

    const record: AnswerRecord = {
      questionId: currentQuestion.id,
      questionText: currentQuestion.prompt,
      type: 'multiple-choice',
      difficulty: currentQuestion.difficulty,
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
    if (isExamSim || isSubmitted || currentQuestion.type === 'multiple-choice') return;

    const trimmed = textInput.trim();
    if (!trimmed) {
      setInputError('Ketik jawabanmu terlebih dahulu sebelum memeriksa.');
      return;
    }

    setInputError('');

    if (currentQuestion.type === 'short-answer') {
      const grade = gradeShortAnswer(trimmed, currentQuestion.acceptedAnswers);
      setCurrentIsCorrect(grade.isCorrect);
      setCurrentMatchType(grade.matchType);
      setIsSubmitted(true);

      const record: AnswerRecord = {
        questionId: currentQuestion.id,
        questionText: currentQuestion.prompt,
        type: 'short-answer',
        difficulty: currentQuestion.difficulty,
        userAnswer: trimmed,
        correctAnswer: currentQuestion.displayAnswer,
        isCorrect: grade.isCorrect,
        matchType: grade.matchType,
        acceptedVariations: currentQuestion.acceptedAnswers.slice(0, 5),
        explanation: currentQuestion.explanation,
      };
      setAnswers((prev) => [...prev, record]);
      return;
    }

    const isCorrect = checkEssayAnswer(trimmed, currentQuestion);
    setCurrentIsCorrect(isCorrect);
    setCurrentMatchType(undefined);
    setIsSubmitted(true);

    const record: AnswerRecord = {
      questionId: currentQuestion.id,
      questionText: currentQuestion.prompt,
      type: 'essay',
      difficulty: currentQuestion.difficulty,
      userAnswer: trimmed,
      correctAnswer: currentQuestion.displayAnswer,
      isCorrect,
      explanation: currentQuestion.explanation,
    };
    setAnswers((prev) => [...prev, record]);
  };

  const handleNextPractice = () => {
    if (currentIndex + 1 >= totalQuestions) {
      onComplete(answers, elapsedSeconds, false);
      return;
    }

    setCurrentIndex((prev) => prev + 1);
    setSelectedOption(null);
    setTextInput('');
    setInputError('');
    setIsSubmitted(false);
    setCurrentIsCorrect(false);
    setCurrentMatchType(undefined);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!currentQuestion) return null;

  const answeredCountSim = Object.values(simDrafts).filter(
    (d) => Boolean(d.selectedOptionId) || Boolean(d.textValue?.trim())
  ).length;
  const correctSoFar = answers.filter((a) => a.isCorrect).length;
  const wrongSoFar = answers.length - correctSoFar;

  const progressPercent = isExamSim
    ? Math.round((answeredCountSim / Math.max(1, totalQuestions)) * 100)
    : Math.round(((currentIndex + (isSubmitted ? 1 : 0)) / Math.max(1, totalQuestions)) * 100);

  const typeLabel =
    currentQuestion.type === 'multiple-choice'
      ? 'Pilihan Ganda'
      : currentQuestion.type === 'short-answer'
        ? 'Isian Singkat'
        : 'Uraian';

  const diffLabel =
    currentQuestion.difficulty === 'mudah'
      ? 'Mudah'
      : currentQuestion.difficulty === 'sulit'
        ? 'Sulit'
        : 'Sedang';

  const currentSimDraft = simDrafts[currentQuestion.id];

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-5">
      {/* Top Status & Progress Bar */}
      <div className="saas-card p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-0.5">
            <p className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
              {subjectInfo.name} · {isExamSim ? `Simulasi Ujian (${simDurationMinutes}m)` : 'Mode Latihan'}
              {isAdmin ? ' · Admin' : ''}
            </p>
            <div className="flex items-center gap-3">
              <p className="font-display text-lg sm:text-xl font-bold font-mono-num text-white">
                Soal {String(currentIndex + 1).padStart(2, '0')} / {totalQuestions}
              </p>
              {isExamSim ? (
                <span className="text-xs font-mono-num" style={{ color: '#8197ff' }}>
                  Terjawab {answeredCountSim}/{totalQuestions}
                </span>
              ) : (
                <>
                  <span className="text-xs font-mono-num" style={{ color: 'var(--ok-ink)' }}>
                    {correctSoFar} Benar
                  </span>
                  <span className="text-xs font-mono-num" style={{ color: 'var(--err-ink)' }}>
                    {wrongSoFar} Salah
                  </span>
                </>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            {isExamSim ? (
              <div
                className="px-3 py-1.5 rounded-lg border text-xs font-semibold font-mono-num flex items-center gap-1.5"
                style={{
                  backgroundColor:
                    remainingSimSeconds <= 60
                      ? 'var(--err-bg)'
                      : remainingSimSeconds <= 300
                        ? 'var(--accent-amber-soft)'
                        : '#0e0e0e',
                  borderColor:
                    remainingSimSeconds <= 60
                      ? 'var(--err-border)'
                      : remainingSimSeconds <= 300
                        ? 'var(--accent-amber-border)'
                        : '#292929',
                  color:
                    remainingSimSeconds <= 60
                      ? 'var(--err-ink)'
                      : remainingSimSeconds <= 300
                        ? '#fcd34d'
                        : '#ffffff',
                }}
              >
                <Timer className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Sisa {formatDuration(remainingSimSeconds)}</span>
              </div>
            ) : (
              <div className="px-3 py-1.5 rounded-lg border border-[#292929] bg-[#0e0e0e] text-xs font-semibold font-mono-num flex items-center gap-1.5 text-white">
                <Clock className="w-3.5 h-3.5 text-white/70" aria-hidden="true" />
                <span>{formatDuration(elapsedSeconds)}</span>
              </div>
            )}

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
          className="w-full h-2 rounded-full bg-[var(--bg-secondary)] overflow-hidden"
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

        {/* Exam Simulation Question Navigator */}
        {isExamSim && (
          <div className="pt-2 border-t border-[var(--border-subtle)] flex flex-wrap gap-1.5">
            {questions.map((q, idx) => {
              const draft = simDrafts[q.id];
              const isAnswered = Boolean(draft?.selectedOptionId) || Boolean(draft?.textValue?.trim());
              const isCurr = idx === currentIndex;
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  className="w-8 h-8 rounded-xl font-mono-num text-[11px] font-semibold border transition-colors cursor-pointer"
                  style={{
                    backgroundColor: isCurr
                      ? 'var(--accent-primary)'
                      : isAnswered
                        ? 'var(--accent-primary-soft)'
                        : 'var(--bg-input)',
                    borderColor: isCurr
                      ? 'var(--accent-primary)'
                      : isAnswered
                        ? 'var(--accent-primary-border)'
                        : 'var(--border-subtle)',
                    color: isCurr ? '#ffffff' : isAnswered ? '#a5b4fc' : 'var(--ink-muted)',
                  }}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Question Card */}
      <article className="saas-card-elevated p-5 sm:p-7 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium">
          <div className="flex items-center gap-2">
            <span style={{ color: '#8197ff' }}>{typeLabel}</span>
            <span style={{ color: 'var(--ink-dim)' }} aria-hidden="true">
              ·
            </span>
            <span style={{ color: 'var(--ink-muted)' }}>Level: {diffLabel}</span>
          </div>
          <span style={{ color: 'var(--ink-muted)' }}>Materi: {currentQuestion.topic}</span>
        </div>

        <h2 className="text-base sm:text-lg font-semibold text-white leading-relaxed whitespace-pre-line">
          {currentQuestion.prompt}
        </h2>

        {currentQuestion.type === 'multiple-choice' && currentQuestion.arabicText && (
          <p
            dir="rtl"
            lang="ar"
            className="p-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-input)] text-right text-lg sm:text-xl leading-loose text-white"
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
              const isSelected = isExamSim
                ? currentSimDraft?.selectedOptionId === option.id
                : selectedOption?.id === option.id;

              const showAsCorrect = !isExamSim && isSubmitted && option.isCorrect;
              const showAsWrong = !isExamSim && isSubmitted && isSelected && !option.isCorrect;
              const showAsSimSelected = isExamSim && isSelected;

              let bg = 'var(--bg-secondary)';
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
              } else if (showAsSimSelected) {
                bg = 'var(--accent-primary-soft)';
                border = 'var(--accent-primary-border)';
                fg = '#ffffff';
              }

              return (
                <button
                  key={option.id}
                  type="button"
                  disabled={!isExamSim && isSubmitted}
                  onClick={() => handleSelectMCOption(option, idx)}
                  className="saas-btn w-full text-left p-3.5 sm:p-4 flex items-start gap-3.5 text-sm sm:text-base"
                  style={{ backgroundColor: bg, borderColor: border, color: fg }}
                >
                  <span
                    className="w-8 h-8 shrink-0 rounded-xl border flex items-center justify-center font-mono-num font-bold text-xs"
                    style={{
                      backgroundColor: showAsCorrect
                        ? 'var(--ok-ink)'
                        : showAsWrong
                          ? 'var(--err-ink)'
                          : showAsSimSelected
                            ? 'var(--accent-primary)'
                            : 'var(--bg-card)',
                      borderColor: showAsCorrect
                        ? 'var(--ok-border)'
                        : showAsWrong
                          ? 'var(--err-border)'
                          : showAsSimSelected
                            ? 'var(--accent-primary)'
                            : 'var(--border-hover)',
                      color: showAsCorrect || showAsWrong ? '#14171d' : '#ffffff',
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
                  disabled={!isExamSim && isSubmitted}
                  value={isExamSim ? currentSimDraft?.textValue ?? '' : textInput}
                  onChange={(e) => {
                    const val = e.target.value;
                    if (isExamSim) {
                      setSimDrafts((prev) => ({
                        ...prev,
                        [currentQuestion.id]: { ...prev[currentQuestion.id], textValue: val },
                      }));
                    } else {
                      setTextInput(val);
                      if (inputError) setInputError('');
                    }
                  }}
                  placeholder="Ketik jawaban singkatmu di sini (toleran huruf & typo ringan)..."
                  className="saas-input flex-1 px-4 py-2.5 text-sm sm:text-base font-medium"
                />
                {!isExamSim && !isSubmitted && (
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
                  disabled={!isExamSim && isSubmitted}
                  value={isExamSim ? currentSimDraft?.textValue ?? '' : textInput}
                  onChange={(e) => {
                    const val = e.target.value;
                    if (isExamSim) {
                      setSimDrafts((prev) => ({
                        ...prev,
                        [currentQuestion.id]: { ...prev[currentQuestion.id], textValue: val },
                      }));
                    } else {
                      setTextInput(val);
                      if (inputError) setInputError('');
                    }
                  }}
                  placeholder="Tuliskan jawaban uraian secara lengkap beserta poin utamanya..."
                  className="saas-input w-full px-4 py-3 text-sm sm:text-base font-medium resize-y"
                />
                {!isExamSim && !isSubmitted && (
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

        {/* Exam Simulation Navigation Footer */}
        {isExamSim && (
          <div className="pt-3 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={currentIndex === 0}
                onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
                className="saas-btn saas-btn-ghost px-3.5 py-2 text-xs font-semibold flex items-center gap-1.5"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Sebelumnya</span>
              </button>
              <button
                type="button"
                disabled={currentIndex + 1 >= totalQuestions}
                onClick={() =>
                  setCurrentIndex((prev) => Math.min(totalQuestions - 1, prev + 1))
                }
                className="saas-btn saas-btn-ghost px-3.5 py-2 text-xs font-semibold flex items-center gap-1.5"
              >
                <span>Berikutnya</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            {!confirmFinishSim ? (
              <button
                type="button"
                onClick={() => setConfirmFinishSim(true)}
                className="saas-btn saas-btn-primary px-4 py-2 text-xs font-semibold"
              >
                Selesai &amp; Evaluasi ({answeredCountSim}/{totalQuestions})
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => finalizeExamSim(false)}
                  className="saas-btn saas-btn-primary px-4 py-2 text-xs font-semibold"
                >
                  Kumpulkan Sekarang
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmFinishSim(false)}
                  className="saas-btn saas-btn-ghost px-3 py-2 text-xs font-semibold"
                >
                  Batal
                </button>
              </div>
            )}
          </div>
        )}

        {/* Immediate Feedback & Explanation (Practice Modes) */}
        {!isExamSim && isSubmitted && (
          <div
            className="p-4 sm:p-5 rounded-2xl border space-y-3"
            style={{
              backgroundColor: currentIsCorrect ? 'var(--ok-bg)' : 'var(--err-bg)',
              borderColor: currentIsCorrect ? 'var(--ok-border)' : 'var(--err-border)',
              color: currentIsCorrect ? 'var(--ok-ink)' : 'var(--err-ink)',
            }}
            role="status"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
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

              {currentIsCorrect && (currentMatchType === 'fuzzy' || currentMatchType === 'normalized') && (
                <span className="text-[11px] font-medium flex items-center gap-1 text-white/90">
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  {currentMatchType === 'fuzzy'
                    ? 'Auto-Correct: Toleransi Typo Ringan'
                    : 'Auto-Correct: Penulisan/Ejaan Cocok'}
                </span>
              )}
            </div>

            {currentQuestion.type !== 'multiple-choice' && (
              <div className="space-y-1">
                <p className="text-xs sm:text-sm font-semibold leading-relaxed">
                  Kunci Jawaban: {currentQuestion.displayAnswer}
                </p>
                {currentQuestion.type === 'short-answer' &&
                  currentQuestion.acceptedAnswers.length > 1 && (
                    <p className="text-[11px] text-white/75">
                      Variasi jawaban diterima:{' '}
                      {currentQuestion.acceptedAnswers.slice(0, 5).join(', ')}
                    </p>
                  )}
              </div>
            )}

            <p className="text-xs sm:text-sm leading-relaxed text-white/90">
              <strong className="font-semibold text-white">Pembahasan: </strong>
              {currentQuestion.explanation}
            </p>

            <div className="pt-1">
              <button
                type="button"
                onClick={handleNextPractice}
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
