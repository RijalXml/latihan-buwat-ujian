import React, { useEffect, useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Clock,
  Layers,
  Play,
  Timer,
} from 'lucide-react';
import { getTomorrowExamSchedule } from '../data/schedule';
import { SUBJECTS } from '../data/subjects';
import {
  LocalSubjectProgress,
  PracticeHistoryEntry,
  QuizMode,
  SubjectId,
} from '../types/quiz';
import { countQuestionsBySubject, formatDateID, formatDuration } from '../utils/quizLogic';
import { ScrollReveal } from './ScrollReveal';

interface TomorrowExamScreenProps {
  userName: string;
  isAdmin: boolean;
  localProgress: Partial<Record<SubjectId, LocalSubjectProgress>>;
  practiceHistory: PracticeHistoryEntry[];
  onStartQuiz: (
    subjectId: SubjectId,
    mode: QuizMode,
    durationMinutes?: number
  ) => void;
  onOpenSubjectPage: (subjectId: SubjectId) => void;
}

interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalMs: number;
}

function computeCountdown(target: Date, now: Date): CountdownParts {
  const diff = Math.max(0, target.getTime() - now.getTime());
  const totalSec = Math.floor(diff / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;
  return { days, hours, minutes, seconds, totalMs: diff };
}

export const TomorrowExamScreen: React.FC<TomorrowExamScreenProps> = ({
  userName,
  isAdmin,
  localProgress,
  practiceHistory,
  onStartQuiz,
  onOpenSubjectPage,
}) => {
  const [now, setNow] = useState<Date>(() => new Date());
  const resolved = getTomorrowExamSchedule(now);

  useEffect(() => {
    const id = window.setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const activeDay = resolved.schedule;
  const firstStart = activeDay.items[0]?.startTime || '07.00';
  const countdown = computeCountdown(resolved.targetStartDate, now);

  const tomorrowSubjectIds = new Set(activeDay.items.map((item) => item.subjectId));
  const simEvaluations = practiceHistory
    .filter((entry) => tomorrowSubjectIds.has(entry.subjectId))
    .slice(0, 6);

  const readyCount = activeDay.items.filter(
    (item) => (localProgress[item.subjectId]?.bestScore ?? 0) >= 75
  ).length;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      {/* Hero Countdown & Tomorrow Schedule Banner */}
      <ScrollReveal>
        <section className="saas-card-elevated p-5 sm:p-7 space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="space-y-2 max-w-xl">
              <div
                className="flex flex-wrap items-center gap-2 text-xs font-medium"
                style={{ color: 'var(--ink-muted)' }}
              >
                <Calendar className="w-3.5 h-3.5" style={{ color: '#93a6ff' }} aria-hidden="true" />
                <span>ASAS MTsN 7 Klaten 2026/2027</span>
                <span aria-hidden="true">·</span>
                <span className="text-white font-semibold">{activeDay.dayLabel}</span>
              </div>

              <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Ujian Untuk Besok
              </h1>

              <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                Halo <span className="text-white font-semibold">{isAdmin ? 'Admin RIJAL' : userName}</span>,
                fokus pada {activeDay.items.length} mapel yang diujikan besok. Untuk membuka mapel
                lainnya, tekan ikon garis tiga di pojok kiri atas.
              </p>
            </div>

            {/* Live Countdown Block */}
            <div
              className="saas-card p-4 sm:p-5 shrink-0 min-w-[260px]"
              style={{ backgroundColor: 'var(--bg-secondary)' }}
            >
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span
                  className="text-[11px] font-medium uppercase tracking-wider"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  Hitung Mundur ({firstStart} WIB)
                </span>
                <Timer className="w-4 h-4" style={{ color: '#93a6ff' }} aria-hidden="true" />
              </div>

              {countdown.totalMs > 0 ? (
                <div className="grid grid-cols-4 gap-2 text-center font-mono-num">
                  <div className="p-2.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-input)]">
                    <span className="text-lg sm:text-xl font-bold text-white block leading-none">
                      {String(countdown.days).padStart(2, '0')}
                    </span>
                    <span className="text-[10px] mt-1 block" style={{ color: 'var(--ink-dim)' }}>
                      Hari
                    </span>
                  </div>
                  <div className="p-2.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-input)]">
                    <span className="text-lg sm:text-xl font-bold text-white block leading-none">
                      {String(countdown.hours).padStart(2, '0')}
                    </span>
                    <span className="text-[10px] mt-1 block" style={{ color: 'var(--ink-dim)' }}>
                      Jam
                    </span>
                  </div>
                  <div className="p-2.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-input)]">
                    <span className="text-lg sm:text-xl font-bold text-white block leading-none">
                      {String(countdown.minutes).padStart(2, '0')}
                    </span>
                    <span className="text-[10px] mt-1 block" style={{ color: 'var(--ink-dim)' }}>
                      Menit
                    </span>
                  </div>
                  <div className="p-2.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-input)]">
                    <span className="text-lg sm:text-xl font-bold block leading-none" style={{ color: '#93a6ff' }}>
                      {String(countdown.seconds).padStart(2, '0')}
                    </span>
                    <span className="text-[10px] mt-1 block" style={{ color: 'var(--ink-dim)' }}>
                      Detik
                    </span>
                  </div>
                </div>
              ) : (
                <p className="text-xs font-semibold" style={{ color: 'var(--ok-ink)' }}>
                  Waktu sesi ujian telah tiba atau sedang berlangsung.
                </p>
              )}
            </div>
          </div>

          <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2 text-xs font-mono-num">
            <span style={{ color: 'var(--ink-muted)' }}>
              Jadwal otomatis mengikuti tanggal ujian berikutnya
            </span>
            <span style={{ color: 'var(--ink-muted)' }}>
              Kesiapan (Nilai ≥ 75):{' '}
              <strong className="text-white">
                {readyCount}/{activeDay.items.length} Mapel
              </strong>
            </span>
          </div>
        </section>
      </ScrollReveal>

      {/* Tomorrow's Exam Subjects */}
      <section className="space-y-4" aria-labelledby="tomorrow-subjects-heading">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="tomorrow-subjects-heading" className="font-display text-lg sm:text-xl font-bold text-white">
            Daftar Ujian · {activeDay.dayLabel}
          </h2>
          <span className="text-xs font-mono-num" style={{ color: 'var(--ink-muted)' }}>
            {activeDay.items.length} Mata Pelajaran Terjadwal
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-stretch">
          {activeDay.items.map((item, idx) => {
            const subj = SUBJECTS.find((s) => s.id === item.subjectId)!;
            const counts = countQuestionsBySubject(item.subjectId);
            const prog = localProgress[item.subjectId];
            const isReady = (prog?.bestScore ?? 0) >= 75;

            return (
              <ScrollReveal key={item.subjectId} delayMs={idx * 45}>
                <article className="saas-card saas-card-interactive p-5 h-full flex flex-col justify-between gap-4">
                  <div className="space-y-4">
                    {/* Top Time Slot & Duration */}
                    <div className="flex items-center justify-between gap-2 pb-3 border-b border-[var(--border-subtle)]">
                      <span className="font-mono-num text-xs font-semibold text-white">
                        Sesi {idx + 1} · {item.startTime}–{item.endTime} WIB
                      </span>
                      <span
                        className="font-mono-num text-xs font-medium flex items-center gap-1"
                        style={{ color: 'var(--ink-muted)' }}
                      >
                        <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                        {item.durationMinutes} menit
                      </span>
                    </div>

                    {/* Subject Title & Question Counts */}
                    <div className="space-y-1.5">
                      <button
                        type="button"
                        onClick={() => onOpenSubjectPage(item.subjectId)}
                        className="text-left group cursor-pointer"
                      >
                        <h3 className="font-display text-xl font-bold text-white group-hover:text-[#93a6ff] transition-colors">
                          {subj.name}
                        </h3>
                      </button>
                      <p className="text-xs font-mono-num" style={{ color: 'var(--ink-dim)' }}>
                        Bank Soal: {counts.mc} PG · {counts.short} Isian · {counts.essay} Uraian
                      </p>
                    </div>

                    {/* Kisi-kisi Material Recommendations */}
                    <div className="space-y-2">
                      <p className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
                        Rekomendasi Materi Kisi-Kisi
                      </p>
                      <ul className="space-y-1.5">
                        {item.recommendedMaterials.map((mat) => (
                          <li
                            key={mat}
                            className="text-xs leading-relaxed pl-3 border-l border-[var(--border-subtle)]"
                            style={{ color: 'var(--ink-muted)' }}
                          >
                            {mat}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Personal Readiness Status */}
                    <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2 text-xs font-mono-num">
                      {prog ? (
                        <>
                          <span className="text-white font-semibold">
                            Terbaik: {prog.bestScore}
                          </span>
                          <span
                            className="flex items-center gap-1"
                            style={{ color: isReady ? 'var(--ok-ink)' : '#fcd34d' }}
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                            {isReady ? 'Siap Ujian' : 'Perlu Latihan'}
                          </span>
                        </>
                      ) : (
                        <span style={{ color: 'var(--ink-dim)' }}>
                          Belum ada riwayat latihan mapel ini
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => onStartQuiz(item.subjectId, 'mc-only')}
                      className="saas-btn saas-btn-ghost px-3 py-2.5 text-xs font-semibold flex items-center justify-center gap-1.5 whitespace-nowrap"
                    >
                      <Play className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Latihan ({counts.mc})</span>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        onStartQuiz(item.subjectId, 'exam-sim', item.durationMinutes)
                      }
                      className="saas-btn saas-btn-primary px-3 py-2.5 text-xs font-semibold flex items-center justify-center gap-1.5 whitespace-nowrap"
                    >
                      <Timer className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Simulasi ({item.durationMinutes}m)</span>
                    </button>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* Evaluation History for Tomorrow's Subjects */}
      <ScrollReveal>
        <section className="saas-card p-5 sm:p-6 space-y-4">
          <div className="space-y-0.5">
            <h2 className="font-display text-lg font-bold text-white flex items-center gap-2">
              <Layers className="w-4 h-4" style={{ color: '#93a6ff' }} aria-hidden="true" />
              <span>Evaluasi Hasil Simulasi &amp; Latihan ({activeDay.dayLabel.split(',')[0]})</span>
            </h2>
            <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>
              Ringkasan skor terbaru dari mapel yang diujikan besok.
            </p>
          </div>

          {simEvaluations.length === 0 ? (
            <p className="text-xs py-2" style={{ color: 'var(--ink-dim)' }}>
              Belum ada sesi simulasi atau latihan yang diselesaikan untuk jadwal ini. Pilih tombol
              Simulasi atau Latihan di atas untuk melihat evaluasi nilai di sini.
            </p>
          ) : (
            <div className="divide-y divide-[var(--border-subtle)]">
              {simEvaluations.map((entry) => {
                const modeText =
                  entry.mode === 'exam-sim'
                    ? 'Simulasi Ujian'
                    : entry.mode === 'full'
                      ? 'Paket Lengkap'
                      : 'Latihan PG';
                return (
                  <div
                    key={entry.id}
                    className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                  >
                    <div className="space-y-0.5">
                      <p className="font-semibold text-white">
                        {entry.subjectName} ·{' '}
                        <span style={{ color: entry.mode === 'exam-sim' ? '#93a6ff' : 'var(--ink-muted)' }}>
                          {modeText}
                        </span>
                        {entry.timeExpired ? ' (Waktu Habis)' : ''}
                      </p>
                      <p className="font-mono-num" style={{ color: 'var(--ink-dim)' }}>
                        {formatDateID(entry.completedAtMs)} · Durasi{' '}
                        {formatDuration(entry.durationSeconds)}
                      </p>
                    </div>

                    <div className="flex items-center gap-4 font-mono-num">
                      <span style={{ color: 'var(--ok-ink)' }}>Benar {entry.correctCount}</span>
                      <span style={{ color: 'var(--err-ink)' }}>Salah {entry.wrongCount}</span>
                      <span
                        className="font-bold text-sm"
                        style={{ color: entry.score >= 75 ? 'var(--ok-ink)' : '#fcd34d' }}
                      >
                        Nilai {entry.score}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </ScrollReveal>
    </div>
  );
};
