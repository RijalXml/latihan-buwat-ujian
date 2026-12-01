import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Layers,
  Play,
  Timer,
  Trophy,
} from 'lucide-react';
import { ASAS_SCHEDULE_2026 } from '../data/schedule';
import { SUBJECTS } from '../data/subjects';
import {
  DifficultyFilter,
  LocalSubjectProgress,
  PracticeHistoryEntry,
  QuizAttempt,
  QuizMode,
  SubjectId,
} from '../types/quiz';
import { countQuestionsBySubject, formatDateID, formatDuration } from '../utils/quizLogic';
import { ScrollReveal } from './ScrollReveal';

interface SubjectDetailScreenProps {
  subjectId: SubjectId;
  progress?: LocalSubjectProgress;
  attempts: QuizAttempt[];
  practiceHistory: PracticeHistoryEntry[];
  onStartQuiz: (
    subjectId: SubjectId,
    mode: QuizMode,
    durationMinutes?: number,
    difficulty?: DifficultyFilter
  ) => void;
  onBack: () => void;
  onOpenLeaderboard: (subjectId: SubjectId) => void;
}

export const SubjectDetailScreen: React.FC<SubjectDetailScreenProps> = ({
  subjectId,
  progress,
  attempts,
  practiceHistory,
  onStartQuiz,
  onBack,
  onOpenLeaderboard,
}) => {
  const [difficultyFilter, setDifficultyFilter] = useState<DifficultyFilter>('all');

  const subject = SUBJECTS.find((s) => s.id === subjectId)!;
  const counts = countQuestionsBySubject(subjectId);
  const topFive = attempts.filter((a) => a.subjectId === subjectId).slice(0, 5);
  const subjectHistory = practiceHistory
    .filter((h) => h.subjectId === subjectId)
    .slice(0, 5);

  const scheduleInfo = useMemo(() => {
    for (const day of ASAS_SCHEDULE_2026) {
      const found = day.items.find((i) => i.subjectId === subjectId);
      if (found) {
        return { dayLabel: day.dayLabel, ...found };
      }
    }
    return null;
  }, [subjectId]);

  const simDuration = scheduleInfo?.durationMinutes ?? 75;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="saas-btn saas-btn-ghost px-3.5 py-2 text-xs font-semibold flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Kembali ke Daftar Mapel</span>
        </button>

        <button
          type="button"
          onClick={() => onOpenLeaderboard(subjectId)}
          className="saas-btn saas-btn-ghost px-3.5 py-2 text-xs font-semibold flex items-center gap-2"
        >
          <Trophy className="w-3.5 h-3.5" style={{ color: '#fbbf24' }} aria-hidden="true" />
          <span>Peringkat {subject.shortName}</span>
        </button>
      </div>

      {/* Subject Hero */}
      <ScrollReveal>
        <section className="saas-card-elevated p-5 sm:p-7 space-y-5">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono-num" style={{ color: '#8197ff' }}>
              <span>Mapel #{String(subject.order).padStart(2, '0')}</span>
              {scheduleInfo && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>
                    Jadwal: {scheduleInfo.dayLabel} ({scheduleInfo.startTime}–{scheduleInfo.endTime} WIB)
                  </span>
                </>
              )}
            </div>
            <h1 className="font-display text-2xl sm:text-4xl font-bold text-white tracking-tight">
              {subject.name}
            </h1>
            <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
              {subject.description}
            </p>
          </div>

          {/* Difficulty Filter */}
          <div className="pt-2 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <span className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
              Filter Tingkat Kesulitan Soal:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: 'all', label: `Semua (${counts.total})` },
                  { id: 'mudah', label: `Mudah (${counts.mudah})` },
                  { id: 'sedang', label: `Sedang (${counts.sedang})` },
                  { id: 'sulit', label: `Sulit (${counts.sulit})` },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setDifficultyFilter(opt.id)}
                  className={`saas-btn px-3 py-1.5 text-xs font-medium ${
                    difficultyFilter === opt.id ? 'saas-btn-primary' : 'saas-btn-ghost'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Mode Selection Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
            <div className="saas-card p-5 flex flex-col justify-between gap-4" style={{ backgroundColor: 'var(--bg-secondary)' }}>
              <div className="space-y-1.5">
                <p className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: '#8197ff' }}>
                  Mode Fokus PG
                </p>
                <h2 className="font-display text-base font-bold text-white">
                  Pilihan Ganda A–D
                </h2>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                  <span className="font-mono-num text-white font-semibold">{counts.mc} soal</span>{' '}
                  pilihan ganda dengan pembahasan instan dan pengacakan posisi opsi.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onStartQuiz(subjectId, 'mc-only', undefined, difficultyFilter)}
                className="saas-btn saas-btn-primary w-full px-3.5 py-2.5 text-xs font-semibold flex items-center justify-center gap-1.5"
              >
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Mulai PG ({counts.mc})</span>
              </button>
            </div>

            <div className="saas-card p-5 flex flex-col justify-between gap-4" style={{ backgroundColor: 'var(--bg-secondary)' }}>
              <div className="space-y-1.5">
                <p className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--ok-ink)' }}>
                  Auto-Correct Cerdas
                </p>
                <h2 className="font-display text-base font-bold text-white">
                  Paket Lengkap Kisi-Kisi
                </h2>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                  {counts.mc} PG · {counts.short} Isian
                  {counts.essay > 0 ? ` · ${counts.essay} Uraian` : ''} ({counts.total} soal).
                </p>
              </div>
              <button
                type="button"
                onClick={() => onStartQuiz(subjectId, 'full', undefined, difficultyFilter)}
                className="saas-btn saas-btn-ghost w-full px-3.5 py-2.5 text-xs font-semibold flex items-center justify-center gap-1.5"
              >
                <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Paket Lengkap ({counts.total})</span>
              </button>
            </div>

            <div className="saas-card p-5 flex flex-col justify-between gap-4" style={{ backgroundColor: 'var(--bg-secondary)' }}>
              <div className="space-y-1.5">
                <p className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: '#fcd34d' }}>
                  Batas Waktu Resmi
                </p>
                <h2 className="font-display text-base font-bold text-white">
                  Simulasi Ujian ({simDuration}m)
                </h2>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                  Timer mundur sesuai jadwal ({simDuration} menit) dan evaluasi lengkap setelah selesai.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onStartQuiz(subjectId, 'exam-sim', simDuration, difficultyFilter)}
                className="saas-btn saas-btn-ghost w-full px-3.5 py-2.5 text-xs font-semibold flex items-center justify-center gap-1.5"
              >
                <Timer className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Simulasi ({simDuration} Menit)</span>
              </button>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Progress, Kisi-kisi & Leaderboard */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <ScrollReveal className="lg:col-span-7 space-y-5">
          <section className="saas-card p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-lg font-bold text-white">Cakupan Materi Kisi-Kisi</h2>
              <span className="text-xs font-mono-num" style={{ color: 'var(--ink-dim)' }}>
                {subject.topics.length} Topik
              </span>
            </div>

            <ul className="space-y-2.5">
              {subject.topics.map((topic, i) => (
                <li
                  key={topic}
                  className="flex items-start gap-3 text-xs sm:text-sm leading-relaxed py-2 border-b border-[var(--border-subtle)] last:border-b-0"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  <span
                    className="font-mono-num text-[11px] font-semibold px-2 py-0.5 rounded-md shrink-0 mt-0.5"
                    style={{
                      backgroundColor: 'var(--bg-secondary)',
                      color: 'var(--ink)',
                    }}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span>{topic}</span>
                </li>
              ))}
            </ul>
          </section>

          {subjectHistory.length > 0 && (
            <section className="saas-card p-5 sm:p-6 space-y-3">
              <h2 className="font-display text-base font-bold text-white">
                Riwayat Mapel Ini ({subjectHistory.length})
              </h2>
              <div className="divide-y divide-[var(--border-subtle)]">
                {subjectHistory.map((h) => (
                  <div key={h.id} className="py-2.5 flex items-center justify-between gap-2 text-xs">
                    <div>
                      <p className="font-medium text-white">
                        {h.mode === 'exam-sim'
                          ? 'Simulasi Ujian'
                          : h.mode === 'full'
                            ? 'Paket Lengkap'
                            : 'Latihan PG'}
                      </p>
                      <p className="font-mono-num text-[11px]" style={{ color: 'var(--ink-dim)' }}>
                        {formatDateID(h.completedAtMs)} · {formatDuration(h.durationSeconds)}
                      </p>
                    </div>
                    <div className="font-mono-num flex items-center gap-3">
                      <span style={{ color: 'var(--ok-ink)' }}>
                        {h.correctCount}/{h.totalQuestions}
                      </span>
                      <span className="font-bold text-white">{h.score}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </ScrollReveal>

        <div className="lg:col-span-5 space-y-5">
          {/* Personal Saved Progress */}
          <ScrollReveal delayMs={50}>
            <section className="saas-card p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-lg font-bold text-white">Progres Tersimpan</h2>
                <CheckCircle2
                  className="w-4 h-4"
                  style={{ color: progress ? 'var(--ok-ink)' : 'var(--ink-dim)' }}
                  aria-hidden="true"
                />
              </div>

              {progress ? (
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="p-3 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)]">
                      <span className="block text-[11px]" style={{ color: 'var(--ink-dim)' }}>
                        Skor Terbaik
                      </span>
                      <span className="font-display font-mono-num text-2xl font-bold text-white">
                        {progress.bestScore}
                      </span>
                    </div>
                    <div className="p-3 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)]">
                      <span className="block text-[11px]" style={{ color: 'var(--ink-dim)' }}>
                        Nilai Terakhir
                      </span>
                      <span className="font-display font-mono-num text-2xl font-bold text-white">
                        {progress.lastScore}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs font-mono-num pt-1">
                    <span style={{ color: 'var(--ok-ink)' }}>Benar: {progress.lastCorrect}</span>
                    <span style={{ color: 'var(--err-ink)' }}>Salah: {progress.lastWrong}</span>
                    <span style={{ color: 'var(--ink-muted)' }}>
                      Total: {progress.attemptsCount}x
                    </span>
                  </div>

                  <p className="text-[11px] font-mono-num" style={{ color: 'var(--ink-dim)' }}>
                    Terakhir dikerjakan: {formatDateID(progress.updatedAtMs)}
                  </p>
                </div>
              ) : (
                <p className="text-xs leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                  Belum ada riwayat pada mata pelajaran ini. Mulai latihan atau simulasi ujian untuk
                  mencatat progresmu.
                </p>
              )}
            </section>
          </ScrollReveal>

          {/* Top 5 Preview */}
          <ScrollReveal delayMs={90}>
            <section className="saas-card p-5 sm:p-6 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-base font-bold text-white">
                  5 Peringkat Teratas
                </h2>
                <button
                  type="button"
                  onClick={() => onOpenLeaderboard(subjectId)}
                  className="text-xs font-semibold hover:underline cursor-pointer"
                  style={{ color: '#8197ff' }}
                >
                  Semua
                </button>
              </div>

              {topFive.length === 0 ? (
                <p className="text-xs" style={{ color: 'var(--ink-dim)' }}>
                  Belum ada nilai tercatat untuk mata pelajaran ini.
                </p>
              ) : (
                <div className="space-y-2">
                  {topFive.map((item, idx) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-2 py-2 border-b border-[var(--border-subtle)] last:border-b-0 text-xs"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className="font-mono-num font-bold w-6 shrink-0"
                          style={{ color: idx === 0 ? '#fbbf24' : 'var(--ink-dim)' }}
                        >
                          #{idx + 1}
                        </span>
                        <span className="font-medium text-white truncate">{item.studentName}</span>
                      </div>
                      <div className="flex items-center gap-3 font-mono-num shrink-0">
                        <span className="flex items-center gap-1" style={{ color: 'var(--ink-dim)' }}>
                          <Clock className="w-3 h-3" aria-hidden="true" />
                          {formatDuration(item.durationSeconds)}
                        </span>
                        <span className="font-bold text-white">{item.score}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
};
