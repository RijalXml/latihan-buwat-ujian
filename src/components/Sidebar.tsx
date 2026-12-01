import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Award,
  Calendar,
  Compass,
  LayoutGrid,
  LogOut,
  ShieldCheck,
  SlidersHorizontal,
  Trophy,
  X,
} from 'lucide-react';
import { getTomorrowExamSchedule } from '../data/schedule';
import { SUBJECTS } from '../data/subjects';
import { SubjectId } from '../types/quiz';

export type AppView =
  | 'welcome'
  | 'tomorrow'
  | 'subjects'
  | 'subject'
  | 'quiz'
  | 'result'
  | 'leaderboard'
  | 'admin';

interface SidebarProps {
  currentView: AppView;
  activeSubjectId: SubjectId;
  userName: string;
  isAdmin: boolean;
  glassEnabled: boolean;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onNavigate: (view: AppView) => void;
  onOpenSubject: (subjectId: SubjectId) => void;
  onOpenGlassSettings: () => void;
  onSwitchUser: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentView,
  activeSubjectId,
  userName,
  isAdmin,
  glassEnabled,
  mobileOpen,
  onCloseMobile,
  onNavigate,
  onOpenSubject,
  onOpenGlassSettings,
  onSwitchUser,
}) => {
  const isQuizActive = currentView === 'quiz';
  const tomorrow = getTomorrowExamSchedule();
  const tomorrowSet = new Set(tomorrow.schedule.items.map((item) => item.subjectId));

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseMobile();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen, onCloseMobile]);

  const handleNav = (view: AppView) => {
    if (isQuizActive) return;
    onNavigate(view);
    onCloseMobile();
  };

  const handleSubject = (subjectId: SubjectId) => {
    if (isQuizActive) return;
    onOpenSubject(subjectId);
    onCloseMobile();
  };

  return (
    <AnimatePresence>
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onCloseMobile}
            aria-hidden="true"
          />

          <motion.aside
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Menu navigasi dan daftar mapel"
            className="relative w-72 sm:w-80 max-w-[86vw] h-full saas-sidebar rounded-r-3xl overflow-hidden z-10 flex flex-col"
          >
            <div className="flex flex-col h-full justify-between p-4 sm:p-5 gap-4 overflow-hidden">
              <div className="flex flex-col min-h-0 flex-1 space-y-5">
                {/* Brand & Close */}
                <div className="flex items-center justify-between gap-2 px-1 shrink-0">
                  <button
                    type="button"
                    disabled={isQuizActive}
                    onClick={() => handleNav(userName ? 'tomorrow' : 'welcome')}
                    className="flex items-center gap-2.5 text-left cursor-pointer disabled:cursor-default group"
                  >
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border"
                      style={{
                        backgroundColor: 'var(--accent-primary-soft)',
                        borderColor: 'var(--accent-primary-border)',
                        color: '#93a6ff',
                      }}
                    >
                      <Compass className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-display text-sm font-bold tracking-tight text-white truncate">
                        ASAS Kelas 7
                      </p>
                      <p className="text-[11px] truncate" style={{ color: 'var(--ink-dim)' }}>
                        MTsN 7 Klaten 2026/2027
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={onCloseMobile}
                    aria-label="Tutup menu navigasi"
                    className="saas-btn saas-btn-ghost p-2 shrink-0"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                {/* Main Navigation */}
                <div className="space-y-1 shrink-0">
                  <p
                    className="px-2.5 pb-1 text-[10px] font-semibold uppercase tracking-widest"
                    style={{ color: 'var(--ink-dim)' }}
                  >
                    Menu Utama
                  </p>

                  <button
                    type="button"
                    disabled={isQuizActive}
                    onClick={() => handleNav(userName ? 'tomorrow' : 'welcome')}
                    className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                      currentView === 'tomorrow' || currentView === 'welcome'
                        ? 'text-white'
                        : 'text-[var(--ink-muted)] hover:text-white hover:bg-[var(--bg-secondary)]'
                    }`}
                    style={
                      currentView === 'tomorrow' || currentView === 'welcome'
                        ? {
                            backgroundColor: 'var(--accent-primary-soft)',
                            border: '1px solid var(--accent-primary-border)',
                          }
                        : { border: '1px solid transparent' }
                    }
                  >
                    <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{userName ? 'Ujian Untuk Besok' : 'Halaman Awal'}</span>
                  </button>

                  <button
                    type="button"
                    disabled={isQuizActive}
                    onClick={() => handleNav('subjects')}
                    className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                      currentView === 'subjects'
                        ? 'text-white'
                        : 'text-[var(--ink-muted)] hover:text-white hover:bg-[var(--bg-secondary)]'
                    }`}
                    style={
                      currentView === 'subjects'
                        ? {
                            backgroundColor: 'var(--accent-primary-soft)',
                            border: '1px solid var(--accent-primary-border)',
                          }
                        : { border: '1px solid transparent' }
                    }
                  >
                    <LayoutGrid className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Semua Mapel ({SUBJECTS.length})</span>
                  </button>

                  <button
                    type="button"
                    disabled={isQuizActive}
                    onClick={() => handleNav('leaderboard')}
                    className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                      currentView === 'leaderboard'
                        ? 'text-white'
                        : 'text-[var(--ink-muted)] hover:text-white hover:bg-[var(--bg-secondary)]'
                    }`}
                    style={
                      currentView === 'leaderboard'
                        ? {
                            backgroundColor: 'var(--accent-primary-soft)',
                            border: '1px solid var(--accent-primary-border)',
                          }
                        : { border: '1px solid transparent' }
                    }
                  >
                    <Trophy className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Papan Peringkat</span>
                  </button>

                  {isAdmin && (
                    <button
                      type="button"
                      disabled={isQuizActive}
                      onClick={() => handleNav('admin')}
                      className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                        currentView === 'admin'
                          ? 'text-white'
                          : 'text-[var(--ink-muted)] hover:text-white hover:bg-[var(--bg-secondary)]'
                      }`}
                      style={
                        currentView === 'admin'
                          ? {
                              backgroundColor: 'var(--accent-amber-soft)',
                              border: '1px solid var(--accent-amber-border)',
                              color: '#fbbf24',
                            }
                          : { border: '1px solid transparent' }
                      }
                    >
                      <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Panel Admin</span>
                    </button>
                  )}
                </div>

                {/* Scrollable 15 Subjects List */}
                <div className="flex flex-col min-h-0 flex-1 space-y-1.5">
                  <p
                    className="px-2.5 pb-0.5 text-[10px] font-semibold uppercase tracking-widest shrink-0"
                    style={{ color: 'var(--ink-dim)' }}
                  >
                    Pilih Mapel Lain ({SUBJECTS.length})
                  </p>

                  <div className="overflow-y-auto pr-1 space-y-1 flex-1">
                    {SUBJECTS.map((subj) => {
                      const isActive =
                        (currentView === 'subject' || currentView === 'quiz' || currentView === 'result') &&
                        activeSubjectId === subj.id;
                      const isTomorrow = tomorrowSet.has(subj.id);

                      return (
                        <button
                          key={subj.id}
                          type="button"
                          disabled={isQuizActive}
                          onClick={() => handleSubject(subj.id)}
                          className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-xs transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                            isActive
                              ? 'text-white font-semibold bg-[var(--bg-secondary)]'
                              : 'text-[var(--ink-muted)] hover:text-white hover:bg-[var(--bg-secondary)]'
                          }`}
                          style={
                            isActive
                              ? { border: '1px solid var(--border-hover)' }
                              : { border: '1px solid transparent' }
                          }
                        >
                          <span className="truncate flex items-center gap-2.5 min-w-0">
                            <span className="font-mono-num text-[10px] opacity-60 shrink-0">
                              {String(subj.order).padStart(2, '0')}
                            </span>
                            <span className="truncate">{subj.name}</span>
                          </span>
                          {isTomorrow && (
                            <span className="text-[10px] font-semibold shrink-0" style={{ color: '#93a6ff' }}>
                              Besok
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Appearance + User Footer */}
              <div className="pt-3 border-t border-[var(--border-subtle)] space-y-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    onOpenGlassSettings();
                    onCloseMobile();
                  }}
                  className="saas-btn saas-btn-ghost w-full px-3.5 py-2 text-xs font-semibold flex items-center justify-between gap-2"
                >
                  <span className="flex items-center gap-2">
                    <SlidersHorizontal className="w-3.5 h-3.5" style={{ color: '#93a6ff' }} aria-hidden="true" />
                    <span>Efek Kaca</span>
                  </span>
                  <span
                    className="font-mono-num text-[10px] font-bold"
                    style={{ color: glassEnabled ? 'var(--ok-ink)' : 'var(--ink-dim)' }}
                  >
                    {glassEnabled ? 'ON' : 'OFF'}
                  </span>
                </button>

                {userName ? (
                  <div className="saas-card p-3 space-y-2.5">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div
                        className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 text-xs font-bold"
                        style={{
                          backgroundColor: isAdmin
                            ? 'var(--accent-amber-soft)'
                            : 'var(--accent-primary-soft)',
                          color: isAdmin ? '#fbbf24' : '#93a6ff',
                          border: `1px solid ${
                            isAdmin ? 'var(--accent-amber-border)' : 'var(--accent-primary-border)'
                          }`,
                        }}
                      >
                        {isAdmin ? (
                          <Award className="w-4 h-4" aria-hidden="true" />
                        ) : (
                          userName.slice(0, 2).toUpperCase()
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-semibold text-white truncate">
                          {isAdmin ? 'RIJAL' : userName}
                        </p>
                        <p className="text-[11px] truncate" style={{ color: 'var(--ink-dim)' }}>
                          {isAdmin ? 'Mode Admin' : 'Siswa Kelas 7'}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      disabled={isQuizActive}
                      onClick={() => {
                        onSwitchUser();
                        onCloseMobile();
                      }}
                      className="saas-btn saas-btn-ghost w-full px-3 py-2 text-[11px] font-semibold flex items-center justify-center gap-1.5"
                    >
                      <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Ganti Peserta</span>
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleNav('welcome')}
                    className="saas-btn saas-btn-primary w-full px-3.5 py-2.5 text-xs font-semibold"
                  >
                    Masuk Peserta
                  </button>
                )}
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
