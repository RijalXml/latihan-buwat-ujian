import React from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Clock,
  Layers,
  Palette,
  Play,
  ScrollText,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { SUBJECTS } from '../data/subjects';
import { LocalSubjectProgress, QuizAttempt, QuizMode, SubjectId } from '../types/quiz';
import { countQuestionsBySubject, formatDateID, formatDuration } from '../utils/quizLogic';
import { ScrollReveal } from './ScrollReveal';

interface SubjectDetailScreenProps {
  subjectId: SubjectId;
  progress?: LocalSubjectProgress;
  attempts: QuizAttempt[];
  onStartQuiz: (subjectId: SubjectId, mode: QuizMode) => void;
  onBack: () => void;
  onOpenLeaderboard: (subjectId: SubjectId) => void;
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

export const SubjectDetailScreen: React.FC<SubjectDetailScreenProps> = ({
  subjectId,
  progress,
  attempts,
  onStartQuiz,
  onBack,
  onOpenLeaderboard,
}) => {
  const subject = SUBJECTS.find((s) => s.id === subjectId)!;
  const counts = countQuestionsBySubject(subjectId);
  const accent = getAccentStyle(subject.accentColor);
  const Icon = getIcon(subjectId);
  const topFive = attempts.filter((a) => a.subjectId === subjectId).slice(0, 5);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="saas-btn saas-btn-ghost px-3.5 py-2 text-xs font-semibold flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Kembali ke Dashboard</span>
        </button>

        <button
          type="button"
          onClick={() => onOpenLeaderboard(subjectId)}
          className="saas-btn saas-btn-ghost px-3.5 py-2 text-xs font-semibold flex items-center gap-2"
        >
          <Trophy className="w-3.5 h-3.5" style={{ color: '#fbbf24' }} aria-hidden="true" />
          <span>Peringkat Mapel</span>
        </button>
      </div>

      {/* Subject Hero */}
      <ScrollReveal>
        <section className="saas-card-elevated p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold" style={{ color: accent.color }}>
                {subject.subtitle}
              </p>
              <h1 className="font-display text-2xl sm:text-4xl font-bold text-white tracking-tight">
                {subject.name}
              </h1>
              <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                {subject.description}
              </p>
            </div>

            <div
              className="w-12 h-12 rounded-2xl border flex items-center justify-center shrink-0"
              style={{
                backgroundColor: accent.bgSoft,
                borderColor: accent.border,
                color: accent.color,
              }}
              aria-hidden="true"
            >
              <Icon className="w-6 h-6" />
            </div>
          </div>

          {/* Mode Selection Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div className="saas-card p-5 flex flex-col justify-between gap-4">
              <div className="space-y-1.5">
                <p className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: '#8197ff' }}>
                  Mode Fokus PG · A / B / C / D
                </p>
                <h2 className="font-display text-lg font-bold text-white">
                  Latihan Pilihan Ganda
                </h2>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                  Berisi <span className="font-mono-num font-semibold text-white">{counts.mc} soal</span>{' '}
                  pilihan ganda A, B, C, D. Urutan soal dan posisi opsi diacak otomatis setiap sesi.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onStartQuiz(subjectId, 'mc-only')}
                className="saas-btn saas-btn-primary w-full px-4 py-2.5 text-xs sm:text-sm font-semibold flex items-center justify-center gap-2"
              >
                <Play className="w-4 h-4" aria-hidden="true" />
                <span>Mulai Pilihan Ganda ({counts.mc} Soal)</span>
              </button>
            </div>

            <div className="saas-card p-5 flex flex-col justify-between gap-4">
              <div className="space-y-1.5">
                <p className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: accent.color }}>
                  Simulasi Lengkap Kisi-Kisi
                </p>
                <h2 className="font-display text-lg font-bold text-white">
                  Paket Lengkap (PG + Isian + Uraian)
                </h2>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                  Mencakup{' '}
                  <span className="font-mono-num font-semibold text-white">
                    {counts.mc} PG · {counts.short} Isian · {counts.essay} Uraian
                  </span>{' '}
                  (total {counts.total} soal) sesuai struktur kisi-kisi.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onStartQuiz(subjectId, 'full')}
                className="saas-btn saas-btn-ghost w-full px-4 py-2.5 text-xs sm:text-sm font-semibold flex items-center justify-center gap-2"
              >
                <Layers className="w-4 h-4" aria-hidden="true" />
                <span>Mulai Paket Lengkap ({counts.total} Soal)</span>
              </button>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Progress & Topics */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <ScrollReveal className="lg:col-span-7">
          <section className="saas-card p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-lg font-bold text-white">Cakupan Kisi-Kisi</h2>
              <span className="text-xs font-mono-num" style={{ color: 'var(--ink-dim)' }}>
                {subject.topics.length} Topik
              </span>
            </div>

            <ul className="space-y-2.5">
              {subject.topics.map((topic, i) => (
                <li
                  key={topic}
                  className="flex items-start gap-3 text-xs sm:text-sm leading-relaxed py-2 border-b border-white/[0.06] last:border-b-0"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  <span
                    className="font-mono-num text-[11px] font-semibold px-2 py-0.5 rounded-md shrink-0 mt-0.5"
                    style={{
                      backgroundColor: 'rgba(255,255,255,0.05)',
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
        </ScrollReveal>

        <div className="lg:col-span-5 space-y-5">
          {/* Personal Saved Progress */}
          <ScrollReveal delayMs={60}>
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
                    <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                      <span className="block text-[11px]" style={{ color: 'var(--ink-dim)' }}>
                        Skor Terbaik
                      </span>
                      <span className="font-display font-mono-num text-2xl font-bold text-white">
                        {progress.bestScore}
                      </span>
                    </div>
                    <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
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
                  Kamu belum menyelesaikan sesi latihan pada mata pelajaran ini. Mulai salah satu
                  mode latihan di atas untuk menyimpan nilai dan statistik benar/salah.
                </p>
              )}
            </section>
          </ScrollReveal>

          {/* Top 5 Preview */}
          <ScrollReveal delayMs={100}>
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
                      className="flex items-center justify-between gap-2 py-2 border-b border-white/[0.06] last:border-b-0 text-xs"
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
