import React from 'react';
import { ArrowRight, BookOpen, Palette, ScrollText, Sparkles, Trophy } from 'lucide-react';
import { SUBJECTS } from '../data/subjects';
import { LocalSubjectProgress, QuizAttempt, QuizMode, SubjectId } from '../types/quiz';
import { countQuestionsBySubject } from '../utils/quizLogic';
import { ScrollReveal } from './ScrollReveal';

interface SubjectSelectScreenProps {
  userName: string;
  isAdmin: boolean;
  attempts: QuizAttempt[];
  localProgress: Partial<Record<SubjectId, LocalSubjectProgress>>;
  onOpenSubjectPage: (subjectId: SubjectId) => void;
  onQuickStartQuiz: (subjectId: SubjectId, mode: QuizMode) => void;
  onOpenLeaderboard: () => void;
  onOpenAdmin?: () => void;
}

function getAccentStyle(accent: 'indigo' | 'emerald' | 'amber' | 'rose') {
  switch (accent) {
    case 'indigo':
      return {
        color: '#818cf8',
        bgSoft: 'rgba(99, 102, 241, 0.14)',
        border: 'rgba(99, 102, 241, 0.35)',
      };
    case 'emerald':
      return {
        color: '#34d399',
        bgSoft: 'rgba(16, 185, 129, 0.14)',
        border: 'rgba(16, 185, 129, 0.35)',
      };
    case 'amber':
      return {
        color: '#fbbf24',
        bgSoft: 'rgba(245, 158, 11, 0.14)',
        border: 'rgba(245, 158, 11, 0.35)',
      };
    case 'rose':
      return {
        color: '#fb7185',
        bgSoft: 'rgba(244, 63, 94, 0.14)',
        border: 'rgba(244, 63, 94, 0.35)',
      };
  }
}

function getIcon(id: SubjectId) {
  switch (id) {
    case 'bahasa-inggris':
      return BookOpen;
    case 'akidah-akhlak':
      return ScrollText;
    case 'seni-budaya':
      return Sparkles;
    case 'seni-rupa':
      return Palette;
  }
}

export const SubjectSelectScreen: React.FC<SubjectSelectScreenProps> = ({
  userName,
  isAdmin,
  attempts,
  localProgress,
  onOpenSubjectPage,
  onQuickStartQuiz,
  onOpenLeaderboard,
  onOpenAdmin,
}) => {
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
                Selamat datang, {isAdmin ? 'Admin RIJAL' : userName}
              </p>
              <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Dashboard Latihan ASAS
              </h1>
              <p className="text-xs sm:text-sm max-w-xl" style={{ color: 'var(--ink-muted)' }}>
                Pilih mata pelajaran untuk membuka halaman kisi-kisi &amp; progres, atau mulai
                latihan pilihan ganda secara langsung.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 shrink-0">
              <button
                type="button"
                onClick={onOpenLeaderboard}
                className="saas-btn saas-btn-ghost px-4 py-2 text-xs font-semibold flex items-center gap-2 whitespace-nowrap"
              >
                <Trophy className="w-4 h-4" style={{ color: '#fbbf24' }} aria-hidden="true" />
                <span>Peringkat</span>
              </button>
              {isAdmin && onOpenAdmin && (
                <button
                  type="button"
                  onClick={onOpenAdmin}
                  className="saas-btn saas-btn-primary px-4 py-2 text-xs font-semibold whitespace-nowrap"
                >
                  Panel Admin
                </button>
              )}
            </div>
          </div>

          {isAdmin && (
            <div
              className="px-3.5 py-2.5 rounded-xl border text-xs font-medium"
              style={{
                backgroundColor: 'var(--accent-amber-soft)',
                borderColor: 'var(--accent-amber-border)',
                color: '#fcd34d',
              }}
            >
              Mode Uji Coba Admin aktif: Kamu bisa mencoba seluruh soal, dan skor tidak masuk ke
              papan peringkat siswa.
            </div>
          )}

          {/* 4 Summary Metrics */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
            <div className="saas-card p-3.5">
              <span className="block text-[11px] font-medium" style={{ color: 'var(--ink-dim)' }}>
                Mata Pelajaran
              </span>
              <span className="font-display font-mono-num text-2xl font-bold text-white">
                {SUBJECTS.length}
              </span>
            </div>
            <div className="saas-card p-3.5">
              <span className="block text-[11px] font-medium" style={{ color: 'var(--ink-dim)' }}>
                Mapel Dilatih
              </span>
              <span className="font-display font-mono-num text-2xl font-bold text-white">
                {completedSubjects}/{SUBJECTS.length}
              </span>
            </div>
            <div className="saas-card p-3.5">
              <span className="block text-[11px] font-medium" style={{ color: 'var(--ink-dim)' }}>
                Rata-rata Terbaik
              </span>
              <span className="font-display font-mono-num text-2xl font-bold text-white">
                {avgBestScore}
              </span>
            </div>
            <div className="saas-card p-3.5">
              <span className="block text-[11px] font-medium" style={{ color: 'var(--ink-dim)' }}>
                Sesi Selesai
              </span>
              <span className="font-display font-mono-num text-2xl font-bold text-white">
                {totalLocalAttempts}
              </span>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* 4 Subject Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
        {SUBJECTS.map((subject, idx) => {
          const Icon = getIcon(subject.id);
          const accent = getAccentStyle(subject.accentColor);
          const counts = countQuestionsBySubject(subject.id);
          const myProgress = localProgress[subject.id];
          const topAttempt = attempts.find((a) => a.subjectId === subject.id);

          return (
            <ScrollReveal key={subject.id} delayMs={idx * 50}>
              <article className="saas-card saas-card-interactive p-5 sm:p-6 h-full flex flex-col justify-between gap-5">
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1 min-w-0">
                      <p className="text-[11px] font-semibold" style={{ color: accent.color }}>
                        {subject.subtitle}
                      </p>
                      <h2 className="font-display text-xl sm:text-2xl font-bold text-white leading-tight">
                        {subject.name}
                      </h2>
                    </div>

                    <div
                      className="w-10 h-10 rounded-xl border flex items-center justify-center shrink-0"
                      style={{
                        backgroundColor: accent.bgSoft,
                        borderColor: accent.border,
                        color: accent.color,
                      }}
                      aria-hidden="true"
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <p className="text-xs leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                    {subject.description}
                  </p>

                  <p
                    className="text-[11px] font-mono-num"
                    style={{ color: 'var(--ink-dim)' }}
                  >
                    {counts.mc} PG · {counts.short} Isian · {counts.essay} Uraian · Total{' '}
                    {counts.total} Soal
                  </p>

                  {/* Personal Progress Preview */}
                  <div className="pt-3 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-2 text-xs">
                    {myProgress ? (
                      <div className="font-mono-num flex flex-wrap items-center gap-3">
                        <span className="text-white/90 font-semibold">
                          Terbaik: {myProgress.bestScore}
                        </span>
                        <span style={{ color: 'var(--ok-ink)' }}>
                          Benar {myProgress.lastCorrect}
                        </span>
                        <span style={{ color: 'var(--err-ink)' }}>
                          Salah {myProgress.lastWrong}
                        </span>
                      </div>
                    ) : (
                      <span style={{ color: 'var(--ink-dim)' }}>Belum ada progres pribadi</span>
                    )}

                    {topAttempt && (
                      <span
                        className="text-[11px] font-mono-num"
                        style={{ color: 'var(--ink-muted)' }}
                      >
                        Top 1: {topAttempt.studentName} ({topAttempt.score})
                      </span>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => onOpenSubjectPage(subject.id)}
                    className="saas-btn saas-btn-primary flex-1 px-4 py-2.5 text-xs font-semibold flex items-center justify-center gap-2 whitespace-nowrap"
                  >
                    <span>Buka Halaman Mapel</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onQuickStartQuiz(subject.id, 'mc-only')}
                    className="saas-btn saas-btn-ghost px-3.5 py-2.5 text-xs font-semibold whitespace-nowrap"
                  >
                    Mulai PG ({counts.mc})
                  </button>
                </div>
              </article>
            </ScrollReveal>
          );
        })}
      </div>
    </div>
  );
};
