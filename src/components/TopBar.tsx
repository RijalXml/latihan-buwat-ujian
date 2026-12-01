import React from 'react';
import { LogOut, Menu, Music, SlidersHorizontal } from 'lucide-react';
import { SUBJECTS } from '../data/subjects';
import { SubjectId } from '../types/quiz';
import { AppView } from './Sidebar';

interface TopBarProps {
  currentView: AppView;
  activeSubjectId: SubjectId;
  userName: string;
  isAdmin: boolean;
  isMusicPlaying: boolean;
  glassEnabled: boolean;
  onOpenMenu: () => void;
  onOpenMusic: () => void;
  onOpenGlassSettings: () => void;
  onNavigate: (view: AppView) => void;
  onSwitchUser: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  currentView,
  activeSubjectId,
  userName,
  isAdmin,
  isMusicPlaying,
  glassEnabled,
  onOpenMenu,
  onOpenMusic,
  onOpenGlassSettings,
  onNavigate,
  onSwitchUser,
}) => {
  const isQuizActive = currentView === 'quiz';
  const activeSubject = SUBJECTS.find((s) => s.id === activeSubjectId);

  const viewTitle = (() => {
    switch (currentView) {
      case 'welcome':
        return 'Latihan ASAS Kelas 7';
      case 'tomorrow':
        return 'Ujian Untuk Besok';
      case 'subjects':
        return 'Semua Mapel (15)';
      case 'subject':
        return activeSubject?.name ?? 'Detail Mapel';
      case 'quiz':
        return `Sesi · ${activeSubject?.shortName ?? ''}`;
      case 'result':
        return `Evaluasi · ${activeSubject?.shortName ?? ''}`;
      case 'leaderboard':
        return 'Papan Peringkat';
      case 'admin':
        return 'Panel Admin';
    }
  })();

  return (
    <header className="saas-header sticky top-0 z-30">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
        {/* Left: 3-Line Menu Trigger (Always visible) + Context Title */}
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onOpenMenu}
            aria-label="Buka menu dan daftar mapel"
            title="Menu & Daftar Mapel"
            className="saas-btn saas-btn-ghost p-2.5 shrink-0 flex items-center justify-center"
          >
            <Menu className="w-4 h-4" aria-hidden="true" />
          </button>

          <p className="font-display text-sm sm:text-base font-bold text-white truncate">
            {viewTitle}
          </p>
        </div>

        {/* Right: Glass + Music + User Action */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenGlassSettings}
            aria-label="Pengaturan Glassmorphism"
            title="Atur Efek Kaca & Blur"
            className="saas-btn px-3 py-1.5 text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap"
            style={
              glassEnabled
                ? {
                    backgroundColor: 'var(--accent-primary-soft)',
                    borderColor: 'var(--accent-primary-border)',
                    color: '#a5b4fc',
                  }
                : {
                    backgroundColor: 'var(--bg-secondary)',
                    color: 'var(--ink)',
                  }
            }
          >
            <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">Kaca</span>
          </button>

          <button
            type="button"
            onClick={onOpenMusic}
            aria-label="Buka atau tutup pemutar musik"
            className="saas-btn px-3 py-1.5 text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap"
            style={
              isMusicPlaying
                ? {
                    backgroundColor: 'var(--accent-primary-soft)',
                    borderColor: 'var(--accent-primary-border)',
                    color: '#a5b4fc',
                  }
                : {
                    backgroundColor: 'var(--bg-secondary)',
                    color: 'var(--ink)',
                  }
            }
          >
            <Music className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">{isMusicPlaying ? 'Memutar' : 'Musik'}</span>
          </button>

          {userName ? (
            <button
              type="button"
              onClick={onSwitchUser}
              disabled={isQuizActive}
              title={
                isQuizActive
                  ? 'Selesaikan atau keluar dari kuis terlebih dahulu'
                  : 'Ganti nama peserta'
              }
              className="saas-btn saas-btn-ghost px-3 py-1.5 text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap"
            >
              <span className="max-w-[80px] truncate">{isAdmin ? 'RIJAL' : userName}</span>
              <LogOut className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate('welcome')}
              className="saas-btn saas-btn-primary px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap"
            >
              Masuk
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
