import React, { useState } from 'react';
import { ArrowLeft, Clock, Trophy } from 'lucide-react';
import { SUBJECTS } from '../data/subjects';
import { QuizAttempt, SubjectId } from '../types/quiz';
import { formatDateID, formatDuration } from '../utils/quizLogic';
import { ScrollReveal } from './ScrollReveal';

interface LeaderboardScreenProps {
  attempts: QuizAttempt[];
  loading: boolean;
  initialSubjectId?: SubjectId;
  hasUserName: boolean;
  onBack: () => void;
}

export const LeaderboardScreen: React.FC<LeaderboardScreenProps> = ({
  attempts,
  loading,
  initialSubjectId = 'bahasa-inggris',
  hasUserName,
  onBack,
}) => {
  const [activeSubject, setActiveSubject] = useState<SubjectId>(initialSubjectId);

  const filtered = attempts.filter((a) => a.subjectId === activeSubject);
  const currentSubjectInfo = SUBJECTS.find((s) => s.id === activeSubject) ?? SUBJECTS[0];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      <ScrollReveal>
        <section className="saas-card-elevated p-5 sm:p-7 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-semibold" style={{ color: '#8197ff' }}>
                Diurutkan: Nilai Tertinggi · Waktu Tercepat
              </p>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight flex items-center gap-2.5">
                <Trophy className="w-6 h-6 shrink-0" style={{ color: '#fbbf24' }} aria-hidden="true" />
                <span>Papan Peringkat</span>
              </h1>
            </div>

            <button
              type="button"
              onClick={onBack}
              className="saas-btn saas-btn-ghost px-4 py-2 text-xs font-semibold flex items-center gap-2 self-start sm:self-auto whitespace-nowrap"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>{hasUserName ? 'Kembali ke Dashboard' : 'Halaman Awal'}</span>
            </button>
          </div>

          {/* Clean Subject Selector for All 15 Subjects */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1 border-t border-[var(--border-subtle)]">
            <label htmlFor="leaderboard-subject-select" className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
              Pilih Mata Pelajaran ({SUBJECTS.length} Mapel):
            </label>
            <select
              id="leaderboard-subject-select"
              value={activeSubject}
              onChange={(e) => setActiveSubject(e.target.value as SubjectId)}
              className="saas-input px-3.5 py-2 text-xs sm:text-sm font-medium sm:w-72"
            >
              {SUBJECTS.map((subj) => {
                const count = attempts.filter((a) => a.subjectId === subj.id).length;
                return (
                  <option key={subj.id} value={subj.id}>
                    #{String(subj.order).padStart(2, '0')} {subj.name} ({count})
                  </option>
                );
              })}
            </select>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1" role="tablist" aria-label="Pintas mapel">
            {SUBJECTS.map((subj) => {
              const isSelected = subj.id === activeSubject;
              return (
                <button
                  key={subj.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveSubject(subj.id)}
                  className={`saas-btn px-3 py-1.5 text-xs font-medium whitespace-nowrap ${
                    isSelected ? 'saas-btn-primary' : 'saas-btn-ghost'
                  }`}
                >
                  {subj.shortName}
                </button>
              );
            })}
          </div>
        </section>
      </ScrollReveal>

      {/* Leaderboard List */}
      <section aria-label={`Daftar peringkat ${currentSubjectInfo.name}`}>
        {loading ? (
          <div className="saas-card p-8 text-center text-sm font-medium" style={{ color: 'var(--ink-muted)' }}>
            Memuat data peringkat real-time...
          </div>
        ) : filtered.length === 0 ? (
          <div className="saas-card p-8 text-center space-y-2">
            <p className="font-display text-lg font-bold text-white">Belum Ada Peserta</p>
            <p className="text-xs sm:text-sm" style={{ color: 'var(--ink-muted)' }}>
              Jadilah yang pertama menyelesaikan latihan {currentSubjectInfo.name} dan raih peringkat
              teratas!
            </p>
          </div>
        ) : (
          <div className="space-y-2.5">
            {filtered.map((item, idx) => {
              const rank = idx + 1;
              const isFirst = rank === 1;

              return (
                <ScrollReveal key={item.id}>
                  <div
                    className="saas-card p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    style={
                      isFirst
                        ? {
                            backgroundColor: 'rgba(245, 158, 11, 0.08)',
                            borderColor: 'var(--accent-amber-border)',
                          }
                        : undefined
                    }
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div
                        className="w-10 h-10 shrink-0 rounded-2xl border flex items-center justify-center font-mono-num font-bold text-xs"
                        style={
                          isFirst
                            ? {
                                backgroundColor: 'var(--accent-amber-soft)',
                                borderColor: 'var(--accent-amber-border)',
                                color: '#fbbf24',
                              }
                            : {
                                backgroundColor: 'var(--bg-secondary)',
                                borderColor: 'var(--border-subtle)',
                                color: 'var(--ink-muted)',
                              }
                        }
                      >
                        #{rank}
                      </div>
                      <div className="min-w-0">
                        <p className="font-semibold text-sm sm:text-base text-white truncate">
                          {item.studentName}
                        </p>
                        <p
                          className="text-[11px] font-mono-num"
                          style={{ color: 'var(--ink-dim)' }}
                        >
                          {formatDateID(item.createdAtMs)}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-5 pt-2 sm:pt-0 border-t sm:border-t-0 border-[var(--border-subtle)]">
                      <div
                        className="text-xs font-medium font-mono-num flex items-center gap-1.5"
                        style={{ color: 'var(--ink-muted)' }}
                      >
                        <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{formatDuration(item.durationSeconds)}</span>
                      </div>

                      <div className="text-right font-mono-num">
                        <span className="font-display text-2xl font-bold text-white block leading-none">
                          {item.score}
                        </span>
                        <span className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                          {item.correctCount}/{item.totalQuestions} benar
                        </span>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
