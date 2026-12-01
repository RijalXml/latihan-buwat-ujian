import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  History,
  Search,
  Trophy,
} from 'lucide-react';
import { ASAS_SCHEDULE_2026 } from '../data/schedule';
import { SUBJECTS } from '../data/subjects';
import {
  LocalSubjectProgress,
  PracticeHistoryEntry,
  QuizAttempt,
  QuizMode,
  SubjectCategory,
  SubjectId,
} from '../types/quiz';
import {
  countQuestionsBySubject,
  formatDateID,
  formatDuration,
} from '../utils/quizLogic';
import { ScrollReveal } from './ScrollReveal';

interface SubjectSelectScreenProps {
  userName: string;
  isAdmin: boolean;
  attempts: QuizAttempt[];
  localProgress: Partial<Record<SubjectId, LocalSubjectProgress>>;
  practiceHistory: PracticeHistoryEntry[];
  onOpenSubjectPage: (subjectId: SubjectId) => void;
  onQuickStartQuiz: (subjectId: SubjectId, mode: QuizMode) => void;
  onOpenTomorrow: () => void;
  onOpenLeaderboard: () => void;
  onOpenAdmin?: () => void;
}

type CategoryFilter = 'all' | SubjectCategory;

export const SubjectSelectScreen: React.FC<SubjectSelectScreenProps> = ({
  userName,
  isAdmin,
  attempts,
  localProgress,
  practiceHistory,
  onOpenSubjectPage,
  onQuickStartQuiz,
  onOpenTomorrow,
  onOpenLeaderboard,
  onOpenAdmin,
}) => {
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const scheduleMap = useMemo(() => {
    const map = new Map<SubjectId, { dayLabel: string; time: string }>();
    for (const day of ASAS_SCHEDULE_2026) {
      for (const item of day.items) {
        map.set(item.subjectId, {
          dayLabel: day.dayLabel.split(',')[0],
          time: `${item.startTime}–${item.endTime}`,
        });
      }
    }
    return map;
  }, []);

  const filteredSubjects = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return SUBJECTS.filter((s) => {
      const matchCat = categoryFilter === 'all' || s.category === categoryFilter;
      const matchQuery =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.shortName.toLowerCase().includes(q) ||
        s.topics.some((t) => t.toLowerCase().includes(q));
      return matchCat && matchQuery;
    });
  }, [categoryFilter, searchTerm]);

  const completedSubjects = SUBJECTS.filter((s) => Boolean(localProgress[s.id])).length;
  const totalLocalAttempts = Object.values(localProgress).reduce(
    (sum, item) => sum + (item?.attemptsCount ?? 0),
    0
  );
  const avgBestScore =
    completedSubjects > 0
      ? Math.round(
          Object.values(localProgress).reduce((sum, item) => sum + (item?.bestScore ?? 0), 0) /
            completedSubjects
        )
      : 0;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      {/* Header Banner */}
      <ScrollReveal>
        <section className="saas-card-elevated p-5 sm:p-7 space-y-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-semibold" style={{ color: '#8197ff' }}>
                Dashboard B · {isAdmin ? 'Admin RIJAL' : userName}
              </p>
              <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Latihan Semua Mapel (15 Mapel)
              </h1>
              <p className="text-xs sm:text-sm max-w-2xl" style={{ color: 'var(--ink-muted)' }}>
                Seluruh mata pelajaran ASAS Kelas 7 MTsN 7 Klaten 2026/2027. Soal prioritas belum
                dikerjakan tampil lebih dulu agar latihan tidak monoton.
              </p>
            </div>

            <div className="flex flex-wrap gap-2 shrink-0">
              <button
                type="button"
                onClick={onOpenTomorrow}
                className="saas-btn saas-btn-ghost px-3.5 py-2 text-xs font-semibold flex items-center gap-2 whitespace-nowrap"
              >
                <Calendar className="w-3.5 h-3.5" style={{ color: '#8197ff' }} aria-hidden="true" />
                <span>Ujian Besok</span>
              </button>
              <button
                type="button"
                onClick={onOpenLeaderboard}
                className="saas-btn saas-btn-ghost px-3.5 py-2 text-xs font-semibold flex items-center gap-2 whitespace-nowrap"
              >
                <Trophy className="w-3.5 h-3.5" style={{ color: '#fbbf24' }} aria-hidden="true" />
                <span>Peringkat</span>
              </button>
              {isAdmin && onOpenAdmin && (
                <button
                  type="button"
                  onClick={onOpenAdmin}
                  className="saas-btn saas-btn-primary px-3.5 py-2 text-xs font-semibold whitespace-nowrap"
                >
                  Panel Admin
                </button>
              )}
            </div>
          </div>

          {isAdmin && (
            <div
              className="px-4 py-2.5 rounded-2xl border text-xs font-medium"
              style={{
                backgroundColor: 'var(--accent-amber-soft)',
                borderColor: 'var(--accent-amber-border)',
                color: '#fcd34d',
              }}
            >
              Mode Uji Coba Admin aktif: Kamu bebas mencoba semua 15 mapel tanpa masuk ke peringkat
              siswa.
            </div>
          )}

          {/* 4 Summary Metrics */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
            <div className="saas-card p-3.5" style={{ backgroundColor: 'var(--bg-secondary)' }}>
              <span className="block text-[11px] font-medium" style={{ color: 'var(--ink-dim)' }}>
                Total Mapel Resmi
              </span>
              <span className="font-display font-mono-num text-2xl font-bold text-white">
                {SUBJECTS.length}
              </span>
            </div>
            <div className="saas-card p-3.5" style={{ backgroundColor: 'var(--bg-secondary)' }}>
              <span className="block text-[11px] font-medium" style={{ color: 'var(--ink-dim)' }}>
                Mapel Dilatih
              </span>
              <span className="font-display font-mono-num text-2xl font-bold text-white">
                {completedSubjects}/{SUBJECTS.length}
              </span>
            </div>
            <div className="saas-card p-3.5" style={{ backgroundColor: 'var(--bg-secondary)' }}>
              <span className="block text-[11px] font-medium" style={{ color: 'var(--ink-dim)' }}>
                Rata-rata Terbaik
              </span>
              <span className="font-display font-mono-num text-2xl font-bold text-white">
                {avgBestScore}
              </span>
            </div>
            <div className="saas-card p-3.5" style={{ backgroundColor: 'var(--bg-secondary)' }}>
              <span className="block text-[11px] font-medium" style={{ color: 'var(--ink-dim)' }}>
                Sesi Selesai
              </span>
              <span className="font-display font-mono-num text-2xl font-bold text-white">
                {totalLocalAttempts}
              </span>
            </div>
          </div>

          {/* Filter & Search Bar */}
          <div className="pt-3 border-t border-[var(--border-subtle)] flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Kategori mapel">
              {(
                [
                  { id: 'all', label: `Semua (${SUBJECTS.length})` },
                  { id: 'umum', label: 'Umum' },
                  { id: 'keagamaan', label: 'Keagamaan' },
                  { id: 'bahasa-seni', label: 'Bahasa & Seni' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={categoryFilter === tab.id}
                  onClick={() => setCategoryFilter(tab.id)}
                  className={`saas-btn px-3 py-1.5 text-xs font-medium whitespace-nowrap ${
                    categoryFilter === tab.id ? 'saas-btn-primary' : 'saas-btn-ghost'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72">
              <Search
                className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none opacity-55"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Cari mapel atau materi..."
                aria-label="Cari mata pelajaran"
                className="saas-input w-full pl-9 pr-3 py-2 text-xs font-medium"
              />
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Subject Grid */}
      {filteredSubjects.length === 0 ? (
        <div className="saas-card p-8 text-center text-sm" style={{ color: 'var(--ink-muted)' }}>
          Tidak ditemukan mata pelajaran yang sesuai dengan pencarian "{searchTerm}".
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 items-stretch">
          {filteredSubjects.map((subject, idx) => {
            const counts = countQuestionsBySubject(subject.id);
            const myProgress = localProgress[subject.id];
            const topAttempt = attempts.find((a) => a.subjectId === subject.id);
            const sched = scheduleMap.get(subject.id);

            return (
              <ScrollReveal key={subject.id} delayMs={Math.min(idx, 8) * 35}>
                <article className="saas-card saas-card-interactive p-5 h-full flex flex-col justify-between gap-4">
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="space-y-1 min-w-0">
                        <div className="flex items-center gap-2 text-[11px] font-mono-num" style={{ color: 'var(--ink-dim)' }}>
                          <span>#{String(subject.order).padStart(2, '0')}</span>
                          {sched && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span>
                                {sched.dayLabel} {sched.time}
                              </span>
                            </>
                          )}
                        </div>
                        <h2 className="font-display text-lg font-bold text-white leading-snug">
                          {subject.name}
                        </h2>
                      </div>

                      <BookOpen
                        className="w-4 h-4 shrink-0 mt-1 opacity-60"
                        aria-hidden="true"
                      />
                    </div>

                    <p className="text-xs leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                      {subject.description}
                    </p>

                    <div className="text-[11px] font-mono-num space-y-0.5" style={{ color: 'var(--ink-dim)' }}>
                      <p>
                        {counts.mc} PG · {counts.short} Isian
                        {counts.essay > 0 ? ` · ${counts.essay} Uraian` : ''} · Total {counts.total} Soal
                      </p>
                      <p>
                        Level: {counts.mudah} Mudah · {counts.sedang} Sedang · {counts.sulit} Sulit
                      </p>
                    </div>

                    {/* Personal Progress Preview */}
                    <div className="pt-2.5 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2 text-xs">
                      {myProgress ? (
                        <div className="font-mono-num flex flex-wrap items-center gap-2.5">
                          <span className="text-white font-semibold">
                            Terbaik: {myProgress.bestScore}
                          </span>
                          <span style={{ color: 'var(--ok-ink)' }}>
                            {myProgress.lastCorrect}/{myProgress.lastTotal}
                          </span>
                        </div>
                      ) : (
                        <span style={{ color: 'var(--ink-dim)' }}>Belum dilatih</span>
                      )}

                      {topAttempt && (
                        <span
                          className="text-[11px] font-mono-num truncate max-w-[140px]"
                          style={{ color: 'var(--ink-muted)' }}
                        >
                          Top 1: {topAttempt.studentName} ({topAttempt.score})
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => onOpenSubjectPage(subject.id)}
                      className="saas-btn saas-btn-primary flex-1 px-3 py-2 text-xs font-semibold flex items-center justify-center gap-1.5 whitespace-nowrap"
                    >
                      <span>Detail &amp; Kisi-Kisi</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onQuickStartQuiz(subject.id, 'mc-only')}
                      className="saas-btn saas-btn-ghost px-3 py-2 text-xs font-semibold whitespace-nowrap"
                    >
                      PG ({counts.mc})
                    </button>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      )}

      {/* Practice History Summary */}
      {practiceHistory.length > 0 && (
        <ScrollReveal>
          <section className="saas-card p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-base font-bold text-white flex items-center gap-2">
                <History className="w-4 h-4" style={{ color: '#8197ff' }} aria-hidden="true" />
                <span>Riwayat Latihan Terakhir</span>
              </h2>
              <span className="text-xs font-mono-num" style={{ color: 'var(--ink-dim)' }}>
                {practiceHistory.length} Sesi Tercatat
              </span>
            </div>

            <div className="divide-y divide-[var(--border-subtle)]">
              {practiceHistory.slice(0, 5).map((item) => (
                <div
                  key={item.id}
                  className="py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                >
                  <div>
                    <p className="font-semibold text-white">{item.subjectName}</p>
                    <p className="font-mono-num text-[11px]" style={{ color: 'var(--ink-dim)' }}>
                      {formatDateID(item.completedAtMs)} · Durasi {formatDuration(item.durationSeconds)}
                    </p>
                  </div>
                  <div className="flex items-center gap-4 font-mono-num">
                    <span style={{ color: 'var(--ok-ink)' }}>Benar {item.correctCount}</span>
                    <span style={{ color: 'var(--err-ink)' }}>Salah {item.wrongCount}</span>
                    <span className="font-bold text-white">Nilai {item.score}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </ScrollReveal>
      )}
    </div>
  );
};
