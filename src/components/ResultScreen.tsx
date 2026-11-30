import React from 'react';
import { CheckCircle2, RotateCcw, Trophy, XCircle } from 'lucide-react';
import { SUBJECTS } from '../data/questions';
import { AnswerRecord, SubjectId } from '../types/quiz';
import { formatDuration } from '../utils/quizLogic';
import { ScrollReveal } from './ScrollReveal';

interface ResultScreenProps {
  studentName: string;
  isAdmin: boolean;
  subjectId: SubjectId;
  answers: AnswerRecord[];
  durationSeconds: number;
  saveStatus: 'idle' | 'saving' | 'saved' | 'error' | 'skipped-admin';
  saveError?: string;
  onRetry: () => void;
  onChooseSubject: () => void;
  onOpenLeaderboard: () => void;
}

export const ResultScreen: React.FC<ResultScreenProps> = ({
  studentName,
  isAdmin,
  subjectId,
  answers,
  durationSeconds,
  saveStatus,
  saveError,
  onRetry,
  onChooseSubject,
  onOpenLeaderboard,
}) => {
  const subject = SUBJECTS.find((s) => s.id === subjectId)!;
  const total = answers.length;
  const correctCount = answers.filter((a) => a.isCorrect).length;
  const percentage = total > 0 ? Math.round((correctCount / total) * 100) : 0;
  const score = percentage;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      {/* Score Summary Card */}
      <ScrollReveal>
        <section className="nb-card-elevated p-6 sm:p-9 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <p className="text-xs sm:text-sm font-semibold" style={{ color: 'var(--accent-brass)' }}>
                Hasil Latihan ASAS · {subject.name}
              </p>
              <h1 className="font-academy text-3xl sm:text-5xl font-bold tracking-tight">
                {isAdmin ? 'Admin: RIJAL' : studentName}
              </h1>
              <p className="text-xs sm:text-sm" style={{ color: 'var(--ink-muted)' }}>
                Waktu pengerjaan:{' '}
                <strong className="font-mono-num">{formatDuration(durationSeconds)}</strong> ·{' '}
                <span className="font-mono-num">
                  {correctCount} dari {total}
                </span>{' '}
                soal benar
              </p>
            </div>

            <div
              className="nb-card p-5 text-center min-w-[165px] shrink-0"
              style={{
                backgroundColor:
                  score >= 75
                    ? 'var(--ok-bg)'
                    : score >= 50
                      ? 'var(--accent-brass)'
                      : 'var(--err-bg)',
                color:
                  score >= 75
                    ? 'var(--ok-ink)'
                    : score >= 50
                      ? 'var(--accent-brass-ink)'
                      : 'var(--err-ink)',
              }}
            >
              <span className="block text-xs font-bold uppercase tracking-wider">Skor Akhir</span>
              <span className="font-academy font-mono-num text-5xl font-bold block my-1">
                {score}
              </span>
              <span className="text-xs font-bold font-mono-num">({percentage}% Benar)</span>
            </div>
          </div>

          {/* Save Status Banner */}
          <div className="text-xs font-bold">
            {saveStatus === 'saving' && (
              <p className="px-3.5 py-2 rounded-xl border-2 border-current inline-block">
                Menyimpan skor ke papan peringkat...
              </p>
            )}
            {saveStatus === 'saved' && (
              <p
                className="px-3.5 py-2 rounded-xl border-2 border-current inline-block"
                style={{ backgroundColor: 'var(--ok-bg)', color: 'var(--ok-ink)' }}
              >
                Skor dan rincian jawaban berhasil disimpan ke Peringkat {subject.name}.
              </p>
            )}
            {saveStatus === 'skipped-admin' && (
              <p
                className="px-3.5 py-2 rounded-xl border-2 border-current inline-block"
                style={{
                  backgroundColor: 'var(--accent-brass)',
                  color: 'var(--accent-brass-ink)',
                }}
              >
                Mode Admin: Hasil latihan ini tidak dimasukkan ke peringkat peserta.
              </p>
            )}
            {saveStatus === 'error' && (
              <p
                className="px-3.5 py-2 rounded-xl border-2 border-current inline-block"
                style={{ backgroundColor: 'var(--err-bg)', color: 'var(--err-ink)' }}
              >
                Gagal menyimpan ke server: {saveError || 'Terjadi gangguan jaringan.'}
              </p>
            )}
          </div>

          {/* Actions */}
          <div className="flex flex-wrap gap-3 pt-1">
            <button
              type="button"
              onClick={onOpenLeaderboard}
              className="nb-btn px-5 py-3 font-bold text-xs sm:text-sm flex items-center gap-2 whitespace-nowrap"
              style={{
                backgroundColor: 'var(--accent-navy)',
                color: 'var(--accent-navy-ink)',
              }}
            >
              <Trophy className="w-4 h-4" aria-hidden="true" />
              <span>Lihat Peringkat</span>
            </button>
            <button
              type="button"
              onClick={onRetry}
              className="nb-btn px-5 py-3 font-bold text-xs sm:text-sm flex items-center gap-2 whitespace-nowrap"
              style={{
                backgroundColor: 'var(--accent-crimson)',
                color: 'var(--accent-crimson-ink)',
              }}
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Ulangi Mapel Ini</span>
            </button>
            <button
              type="button"
              onClick={onChooseSubject}
              className="nb-btn px-5 py-3 font-bold text-xs sm:text-sm whitespace-nowrap"
              style={{ backgroundColor: 'var(--glass-subtle)', color: 'var(--ink)' }}
            >
              Pilih Mapel Lain
            </button>
          </div>
        </section>
      </ScrollReveal>

      <div className="academy-rule" aria-hidden="true" />

      {/* Review All Answers */}
      <section className="space-y-5" aria-labelledby="review-heading">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="review-heading" className="font-academy text-2xl sm:text-3xl font-bold">
            Review Semua Jawaban ({total})
          </h2>
          <span className="text-xs font-semibold" style={{ color: 'var(--accent-brass)' }}>
            Pembahasan lengkap setiap nomor
          </span>
        </div>

        <div className="space-y-4">
          {answers.map((item, idx) => (
            <ScrollReveal key={`${item.questionId}-${idx}`}>
              <article className="nb-card p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold font-mono-num">
                    Soal #{idx + 1} ·{' '}
                    {item.type === 'multiple-choice'
                      ? 'Pilihan Ganda'
                      : item.type === 'short-answer'
                        ? 'Isian Singkat'
                        : 'Uraian'}
                  </span>
                  <span
                    className="px-2.5 py-1 rounded-lg border-2 border-current text-xs font-bold inline-flex items-center gap-1.5"
                    style={{
                      backgroundColor: item.isCorrect ? 'var(--ok-bg)' : 'var(--err-bg)',
                      color: item.isCorrect ? 'var(--ok-ink)' : 'var(--err-ink)',
                    }}
                  >
                    {item.isCorrect ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Benar</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Salah</span>
                      </>
                    )}
                  </span>
                </div>

                <p className="text-sm font-semibold leading-relaxed whitespace-pre-line">
                  {item.questionText}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div
                    className="p-3 rounded-xl border-2 border-[var(--border-ink)]"
                    style={{ backgroundColor: 'var(--glass-subtle)' }}
                  >
                    <span className="block opacity-75 mb-1">Jawabanmu:</span>
                    <span className="font-bold">{item.userAnswer}</span>
                  </div>
                  <div
                    className="p-3 rounded-xl border-2 border-current"
                    style={{ backgroundColor: 'var(--ok-bg)', color: 'var(--ok-ink)' }}
                  >
                    <span className="block opacity-85 mb-1">Jawaban Benar:</span>
                    <span className="font-bold">{item.correctAnswer}</span>
                  </div>
                </div>

                <p className="text-xs leading-relaxed pt-1" style={{ color: 'var(--ink-muted)' }}>
                  <strong className="font-bold">Penjelasan: </strong>
                  {item.explanation}
                </p>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </div>
  );
};
