import React from 'react';
import { ArrowRight, BookOpen, ScrollText, Trophy } from 'lucide-react';
import { SUBJECTS } from '../data/questions';
import { QuizAttempt, SubjectId } from '../types/quiz';
import { countQuestionsBySubject } from '../utils/quizLogic';
import { ScrollReveal } from './ScrollReveal';

interface SubjectSelectScreenProps {
  userName: string;
  isAdmin: boolean;
  attempts: QuizAttempt[];
  onSelectSubject: (subjectId: SubjectId) => void;
  onOpenLeaderboard: () => void;
  onOpenAdmin?: () => void;
}

export const SubjectSelectScreen: React.FC<SubjectSelectScreenProps> = ({
  userName,
  isAdmin,
  attempts,
  onSelectSubject,
  onOpenLeaderboard,
  onOpenAdmin,
}) => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      {/* Header Banner */}
      <ScrollReveal>
        <section className="nb-card-elevated p-6 sm:p-8 space-y-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <p className="text-xs sm:text-sm font-semibold" style={{ color: 'var(--accent-brass)' }}>
                Selamat belajar, {isAdmin ? 'Admin Rijal' : userName}
              </p>
              <h1 className="font-academy text-3xl sm:text-4xl font-bold tracking-tight">
                Pilih Mata Pelajaran
              </h1>
              <p className="text-xs sm:text-sm max-w-xl" style={{ color: 'var(--ink-muted)' }}>
                Pilih mata pelajaran di bawah ini untuk memulai simulasi ASAS Kelas 7. Jumlah soal
                menyesuaikan materi dan opsi Pilihan Ganda diacak otomatis.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                type="button"
                onClick={onOpenLeaderboard}
                className="nb-btn px-4 py-2.5 text-xs font-bold flex items-center gap-2 whitespace-nowrap"
                style={{ backgroundColor: 'var(--glass-surface)', color: 'var(--ink)' }}
              >
                <Trophy className="w-4 h-4" aria-hidden="true" />
                <span>Peringkat</span>
              </button>
              {isAdmin && onOpenAdmin && (
                <button
                  type="button"
                  onClick={onOpenAdmin}
                  className="nb-btn px-4 py-2.5 text-xs font-bold whitespace-nowrap"
                  style={{
                    backgroundColor: 'var(--accent-navy)',
                    color: 'var(--accent-navy-ink)',
                  }}
                >
                  Kembali ke Panel Admin
                </button>
              )}
            </div>
          </div>

          {isAdmin && (
            <div
              className="p-3.5 rounded-xl border-2 border-current text-xs font-bold"
              style={{
                backgroundColor: 'var(--accent-brass)',
                color: 'var(--accent-brass-ink)',
              }}
            >
              Mode Uji Coba Admin aktif: Kamu dapat mencoba semua soal kuis, namun hasilnya tidak
              akan dimasukkan ke papan peringkat peserta.
            </div>
          )}
        </section>
      </ScrollReveal>

      <div className="academy-rule" aria-hidden="true" />

      {/* Subject Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
        {SUBJECTS.map((subject, idx) => {
          const subjectAttempts = attempts.filter((a) => a.subjectId === subject.id);
          const topAttempt = subjectAttempts[0];
          const isBlue = subject.accentColor === 'blue';
          const counts = countQuestionsBySubject(subject.id);

          return (
            <ScrollReveal key={subject.id} delayMs={idx * 80}>
              <article className="nb-card p-6 sm:p-7 h-full flex flex-col justify-between space-y-5">
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <p
                        className="text-xs font-semibold"
                        style={{
                          color: isBlue ? 'var(--accent-navy)' : 'var(--accent-crimson)',
                        }}
                      >
                        {subject.subtitle}
                      </p>
                      <h2 className="font-academy text-2xl sm:text-3xl font-bold leading-tight">
                        {subject.name}
                      </h2>
                    </div>
                    <div
                      className="p-2.5 rounded-xl border-2 border-[var(--border-ink)] shrink-0"
                      style={{
                        backgroundColor: isBlue ? 'var(--accent-navy)' : 'var(--accent-crimson)',
                        color: isBlue ? 'var(--accent-navy-ink)' : 'var(--accent-crimson-ink)',
                      }}
                      aria-hidden="true"
                    >
                      {isBlue ? (
                        <BookOpen className="w-6 h-6" />
                      ) : (
                        <ScrollText className="w-6 h-6" />
                      )}
                    </div>
                  </div>

                  {/* Unboxed Metadata with dynamic counts */}
                  <p className="text-xs font-bold font-mono-num">
                    {counts.mc} Pilihan Ganda · {counts.short} Isian · {counts.essay} Uraian ·
                    Total {counts.total} Soal
                  </p>

                  {/* Topics / Kisi-kisi */}
                  <div className="pt-3 border-t border-current/20 space-y-2">
                    <p className="text-xs font-bold uppercase tracking-wider">Materi Cakupan:</p>
                    <ul
                      className="space-y-1.5 text-xs leading-relaxed"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      {subject.topics.map((topic) => (
                        <li key={topic} className="flex items-start gap-2">
                          <span aria-hidden="true" className="font-bold">
                            —
                          </span>
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Footer & CTA */}
                <div className="pt-5 border-t border-current/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="text-xs">
                    {topAttempt ? (
                      <div className="font-mono-num">
                        <span className="block opacity-75 font-sans-ui">
                          Skor Tertinggi Saat Ini:
                        </span>
                        <span className="font-bold">
                          {topAttempt.studentName} ({topAttempt.score})
                        </span>
                      </div>
                    ) : (
                      <span className="opacity-75">Belum ada peserta di peringkat</span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectSubject(subject.id)}
                    className="nb-btn px-5 py-3 font-bold text-sm flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
                    style={{
                      backgroundColor: isBlue ? 'var(--accent-navy)' : 'var(--accent-crimson)',
                      color: isBlue ? 'var(--accent-navy-ink)' : 'var(--accent-crimson-ink)',
                    }}
                  >
                    <span>Mulai Kuis</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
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
