import React, { useState } from 'react';
import { ArrowLeft, Clock, Trophy } from 'lucide-react';
import { SUBJECTS } from '../data/questions';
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
  initialSubjectId = 'quran-hadits',
  hasUserName,
  onBack,
}) => {
  const [activeSubject, setActiveSubject] = useState<SubjectId>(initialSubjectId);

  const filtered = attempts.filter((a) => a.subjectId === activeSubject);
  const currentSubjectInfo = SUBJECTS.find((s) => s.id === activeSubject)!;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-7">
      <ScrollReveal>
        <section className="nb-card-elevated p-6 sm:p-8 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs sm:text-sm font-semibold" style={{ color: 'var(--accent-brass)' }}>
                Diurutkan: Skor Tertinggi · Waktu Tercepat
              </p>
              <h1 className="font-academy text-3xl sm:text-4xl font-bold tracking-tight flex items-center gap-3">
                <Trophy className="w-7 h-7 sm:w-8 sm:h-8 shrink-0" aria-hidden="true" />
                <span>Papan Peringkat</span>
              </h1>
            </div>

            <button
              type="button"
              onClick={onBack}
              className="nb-btn px-4 py-2.5 text-xs font-bold flex items-center gap-2 self-start sm:self-auto whitespace-nowrap"
              style={{ backgroundColor: 'var(--glass-subtle)', color: 'var(--ink)' }}
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>{hasUserName ? 'Kembali ke Mapel' : 'Halaman Awal'}</span>
            </button>
          </div>

          {/* Subject Filter Tabs */}
          <div className="flex flex-wrap gap-3 pt-1" role="tablist" aria-label="Filter mata pelajaran">
            {SUBJECTS.map((subj) => {
              const isSelected = subj.id === activeSubject;
              const isBlue = subj.accentColor === 'blue';
              return (
                <button
                  key={subj.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveSubject(subj.id)}
                  className="nb-btn px-4 py-2.5 text-xs sm:text-sm font-bold whitespace-nowrap"
                  style={{
                    backgroundColor: isSelected
                      ? isBlue
                        ? 'var(--accent-navy)'
                        : 'var(--accent-crimson)'
                      : 'var(--glass-subtle)',
                    color: isSelected
                      ? isBlue
                        ? 'var(--accent-navy-ink)'
                        : 'var(--accent-crimson-ink)'
                      : 'var(--ink)',
                  }}
                >
                  {subj.name}
                </button>
              );
            })}
          </div>
        </section>
      </ScrollReveal>

      <div className="academy-rule" aria-hidden="true" />

      {/* Leaderboard List */}
      <section aria-label={`Daftar peringkat ${currentSubjectInfo.name}`}>
        {loading ? (
          <div className="nb-card p-8 text-center text-sm font-bold">
            Memuat data peringkat real-time...
          </div>
        ) : filtered.length === 0 ? (
          <div className="nb-card p-8 text-center space-y-2">
            <p className="font-academy text-xl font-bold">Belum Ada Peserta</p>
            <p className="text-xs sm:text-sm" style={{ color: 'var(--ink-muted)' }}>
              Jadilah yang pertama menyelesaikan kuis {currentSubjectInfo.name} dan raih peringkat
              teratas!
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map((item, idx) => {
              const rank = idx + 1;
              const isFirst = rank === 1;

              return (
                <div
                  key={item.id}
                  className="nb-card p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  style={{
                    backgroundColor: isFirst ? 'var(--accent-brass)' : 'var(--glass-surface)',
                    color: isFirst ? 'var(--accent-brass-ink)' : 'var(--ink)',
                  }}
                >
                  <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                    <div
                      className="w-10 h-10 shrink-0 rounded-xl border-2 border-current flex items-center justify-center font-mono-num font-bold text-sm"
                      style={{
                        backgroundColor: isFirst ? 'var(--accent-brass-ink)' : 'var(--glass-subtle)',
                        color: isFirst ? 'var(--accent-brass)' : 'var(--ink)',
                      }}
                    >
                      #{rank}
                    </div>
                    <div className="min-w-0">
                      <p className="font-bold text-sm sm:text-base truncate">
                        {item.studentName}
                      </p>
                      <p className="text-xs opacity-80 font-mono-num">
                        {formatDateID(item.createdAtMs)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-4 sm:gap-6 pt-2 sm:pt-0 border-t sm:border-t-0 border-current/20">
                    <div className="text-xs font-bold font-mono-num flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{formatDuration(item.durationSeconds)}</span>
                    </div>

                    <div className="text-right font-mono-num">
                      <span className="font-academy text-2xl font-bold block leading-none">
                        {item.score}
                      </span>
                      <span className="text-[11px] font-bold opacity-80">
                        {item.correctCount}/{item.totalQuestions} benar
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
