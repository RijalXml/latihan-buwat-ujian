import React from 'react';
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  RotateCcw,
  Trophy,
  XCircle,
} from 'lucide-react';
import { SUBJECTS } from '../data/subjects';
import { AnswerRecord, Difficulty, QuizMode, SubjectId } from '../types/quiz';
import { formatDuration } from '../utils/quizLogic';
import { ScrollReveal } from './ScrollReveal';

interface ResultScreenProps {
  studentName: string;
  isAdmin: boolean;
  subjectId: SubjectId;
  mode: QuizMode;
  answers: AnswerRecord[];
  durationSeconds: number;
  timeExpired?: boolean;
  saveStatus: 'idle' | 'saving' | 'saved' | 'error' | 'skipped-admin';
  saveError?: string;
  onRetry: () => void;
  onOpenSubject: () => void;
  onOpenTomorrow: () => void;
  onChooseSubject: () => void;
  onOpenLeaderboard: () => void;
}

export const ResultScreen: React.FC<ResultScreenProps> = ({
  studentName,
  isAdmin,
  subjectId,
  mode,
  answers,
  durationSeconds,
  timeExpired,
  saveStatus,
  saveError,
  onRetry,
  onOpenSubject,
  onOpenTomorrow,
  onChooseSubject,
  onOpenLeaderboard,
}) => {
  const subject = SUBJECTS.find((s) => s.id === subjectId)!;
  const total = answers.length;
  const correctCount = answers.filter((a) => a.isCorrect).length;
  const wrongCount = Math.max(0, total - correctCount);
  const percentage = total > 0 ? Math.round((correctCount / total) * 100) : 0;
  const finalScore = percentage;

  const difficultyStats = (['mudah', 'sedang', 'sulit'] as Difficulty[]).map((level) => {
    const subset = answers.filter((a) => (a.difficulty ?? 'sedang') === level);
    const ok = subset.filter((a) => a.isCorrect).length;
    return {
      level,
      label: level === 'mudah' ? 'Mudah' : level === 'sedang' ? 'Sedang' : 'Sulit',
      total: subset.length,
      correct: ok,
    };
  });

  const modeLabel =
    mode === 'exam-sim'
      ? 'Simulasi Ujian'
      : mode === 'full'
        ? 'Paket Lengkap'
        : 'Latihan PG';

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      {/* Score Summary Card */}
      <ScrollReveal>
        <section className="saas-card-elevated p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold" style={{ color: '#8197ff' }}>
                Evaluasi {modeLabel} · {subject.name}
                {timeExpired ? ' · Waktu Habis' : ''}
              </p>
              <h1 className="font-display text-2xl sm:text-4xl font-bold text-white tracking-tight">
                {isAdmin ? 'Admin: RIJAL' : studentName}
              </h1>
              <p className="text-xs sm:text-sm" style={{ color: 'var(--ink-muted)' }}>
                Durasi pengerjaan:{' '}
                <strong className="font-mono-num text-white">{formatDuration(durationSeconds)}</strong>{' '}
                · Total {total} soal ·{' '}
                <span style={{ color: finalScore >= 75 ? 'var(--ok-ink)' : '#fcd34d' }}>
                  {finalScore >= 75 ? 'Tuntas (≥ 75)' : 'Perlu Penguatan Materi'}
                </span>
              </p>
            </div>
          </div>

          {/* Benar / Salah / Nilai Akhir */}
          <div className="grid grid-cols-3 gap-3">
            <div
              className="p-4 rounded-2xl border"
              style={{
                backgroundColor: 'var(--ok-bg)',
                borderColor: 'var(--ok-border)',
                color: 'var(--ok-ink)',
              }}
            >
              <span className="block text-[11px] font-semibold uppercase tracking-wider">
                Jumlah Benar
              </span>
              <span className="font-display font-mono-num text-3xl sm:text-4xl font-bold block mt-1">
                {correctCount}
              </span>
            </div>

            <div
              className="p-4 rounded-2xl border"
              style={{
                backgroundColor: 'var(--err-bg)',
                borderColor: 'var(--err-border)',
                color: 'var(--err-ink)',
              }}
            >
              <span className="block text-[11px] font-semibold uppercase tracking-wider">
                Jumlah Salah
              </span>
              <span className="font-display font-mono-num text-3xl sm:text-4xl font-bold block mt-1">
                {wrongCount}
              </span>
            </div>

            <div
              className="p-4 rounded-2xl border"
              style={{
                backgroundColor:
                  finalScore >= 75
                    ? 'var(--accent-primary-soft)'
                    : 'var(--accent-amber-soft)',
                borderColor:
                  finalScore >= 75
                    ? 'var(--accent-primary-border)'
                    : 'var(--accent-amber-border)',
                color: finalScore >= 75 ? '#a5b4fc' : '#fcd34d',
              }}
            >
              <span className="block text-[11px] font-semibold uppercase tracking-wider">
                Nilai Akhir
              </span>
              <span className="font-display font-mono-num text-3xl sm:text-4xl font-bold block mt-1">
                {finalScore}
              </span>
            </div>
          </div>

          {/* Evaluasi per Tingkat Kesulitan */}
          <div className="grid grid-cols-3 gap-2.5 pt-1">
            {difficultyStats.map((d) => (
              <div
                key={d.level}
                className="p-3.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-xs"
              >
                <span className="block" style={{ color: 'var(--ink-dim)' }}>
                  Level {d.label}
                </span>
                <span className="font-mono-num font-bold text-white text-sm">
                  {d.correct}/{d.total} benar
                </span>
              </div>
            ))}
          </div>

          {/* Save Status Banner */}
          <div className="text-xs font-medium">
            {saveStatus === 'saving' && (
              <p className="px-3.5 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] inline-block text-white/80">
                Menyimpan hasil latihan ke papan peringkat...
              </p>
            )}
            {saveStatus === 'saved' && (
              <p
                className="px-3.5 py-2 rounded-xl border inline-block"
                style={{
                  backgroundColor: 'var(--ok-bg)',
                  color: 'var(--ok-ink)',
                  borderColor: 'var(--ok-border)',
                }}
              >
                Progres pribadi dan skor berhasil disimpan ke Peringkat {subject.name}.
              </p>
            )}
            {saveStatus === 'skipped-admin' && (
              <p
                className="px-3.5 py-2 rounded-lg border inline-block"
                style={{
                  backgroundColor: 'var(--accent-amber-soft)',
                  color: '#fcd34d',
                  borderColor: 'var(--accent-amber-border)',
                }}
              >
                Mode Admin: Progres lokal dicatat, hasil tidak dimasukkan ke peringkat siswa.
              </p>
            )}
            {saveStatus === 'error' && (
              <p
                className="px-3.5 py-2 rounded-lg border inline-block"
                style={{
                  backgroundColor: 'var(--err-bg)',
                  color: 'var(--err-ink)',
                  borderColor: 'var(--err-border)',
                }}
              >
                Gagal menyimpan ke server: {saveError || 'Terjadi gangguan jaringan.'}
              </p>
            )}
          </div>

          {/* Actions */}
          <div className="flex flex-wrap gap-2.5 pt-1">
            <button
              type="button"
              onClick={onRetry}
              className="saas-btn saas-btn-primary px-4 py-2.5 font-semibold text-xs sm:text-sm flex items-center gap-2 whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Ulangi Sesi</span>
            </button>

            <button
              type="button"
              onClick={onOpenTomorrow}
              className="saas-btn saas-btn-ghost px-4 py-2.5 font-semibold text-xs sm:text-sm flex items-center gap-2 whitespace-nowrap"
            >
              <Calendar className="w-4 h-4" style={{ color: '#8197ff' }} aria-hidden="true" />
              <span>Ujian Besok</span>
            </button>

            <button
              type="button"
              onClick={onOpenLeaderboard}
              className="saas-btn saas-btn-ghost px-4 py-2.5 font-semibold text-xs sm:text-sm flex items-center gap-2 whitespace-nowrap"
            >
              <Trophy className="w-4 h-4" style={{ color: '#fbbf24' }} aria-hidden="true" />
              <span>Peringkat</span>
            </button>

            <button
              type="button"
              onClick={onOpenSubject}
              className="saas-btn saas-btn-ghost px-4 py-2.5 font-semibold text-xs sm:text-sm whitespace-nowrap"
            >
              Detail {subject.shortName}
            </button>

            <button
              type="button"
              onClick={onChooseSubject}
              className="saas-btn saas-btn-ghost px-4 py-2.5 font-semibold text-xs sm:text-sm flex items-center gap-1.5 whitespace-nowrap"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Semua Mapel</span>
            </button>
          </div>
        </section>
      </ScrollReveal>

      <div className="saas-divider" aria-hidden="true" />

      {/* Review All Answers */}
      <section className="space-y-4" aria-labelledby="review-heading">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="review-heading" className="font-display text-xl sm:text-2xl font-bold text-white">
            Pembahasan Semua Soal ({total})
          </h2>
          <span className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
            Evaluasi setiap jawaban
          </span>
        </div>

        <div className="space-y-3">
          {answers.map((item, idx) => (
            <ScrollReveal key={`${item.questionId}-${idx}`}>
              <article className="saas-card p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold font-mono-num text-white/80">
                    Soal #{idx + 1} ·{' '}
                    {item.type === 'multiple-choice'
                      ? 'Pilihan Ganda'
                      : item.type === 'short-answer'
                        ? 'Isian Singkat'
                        : 'Uraian'}
                    {item.difficulty ? ` · ${item.difficulty}` : ''}
                  </span>
                  <span
                    className="px-2.5 py-1 rounded-lg border text-xs font-semibold inline-flex items-center gap-1.5"
                    style={{
                      backgroundColor: item.isCorrect ? 'var(--ok-bg)' : 'var(--err-bg)',
                      borderColor: item.isCorrect ? 'var(--ok-border)' : 'var(--err-border)',
                      color: item.isCorrect ? 'var(--ok-ink)' : 'var(--err-ink)',
                    }}
                  >
                    {item.isCorrect ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>
                          Benar
                          {item.matchType === 'fuzzy'
                            ? ' (Toleransi Typo)'
                            : item.matchType === 'normalized'
                              ? ' (Ejaan Cocok)'
                              : ''}
                        </span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Salah</span>
                      </>
                    )}
                  </span>
                </div>

                <p className="text-sm font-medium text-white leading-relaxed whitespace-pre-line">
                  {item.questionText}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-input)]">
                    <span className="block mb-1" style={{ color: 'var(--ink-dim)' }}>
                      Jawabanmu:
                    </span>
                    <span className="font-semibold text-white">{item.userAnswer}</span>
                  </div>
                  <div
                    className="p-3.5 rounded-2xl border"
                    style={{
                      backgroundColor: 'var(--ok-bg)',
                      borderColor: 'var(--ok-border)',
                      color: 'var(--ok-ink)',
                    }}
                  >
                    <span className="block opacity-80 mb-1">Kunci Jawaban:</span>
                    <span className="font-semibold">{item.correctAnswer}</span>
                    {item.acceptedVariations && item.acceptedVariations.length > 1 && (
                      <span className="block text-[11px] opacity-80 mt-1">
                        Variasi diterima: {item.acceptedVariations.join(', ')}
                      </span>
                    )}
                  </div>
                </div>

                <p className="text-xs leading-relaxed pt-1" style={{ color: 'var(--ink-muted)' }}>
                  <strong className="font-semibold text-white">Pembahasan: </strong>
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
