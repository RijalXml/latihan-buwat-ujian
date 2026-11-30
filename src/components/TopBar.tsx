import React from 'react';
import { LogOut, Moon, Music, Sun } from 'lucide-react';

export type AppView = 'welcome' | 'subjects' | 'quiz' | 'result' | 'leaderboard' | 'admin';
export type ThemeMode = 'dark' | 'light';

interface TopBarProps {
  currentView: AppView;
  userName: string;
  isAdmin: boolean;
  theme: ThemeMode;
  isMusicPlaying: boolean;
  onToggleTheme: () => void;
  onOpenMusic: () => void;
  onNavigate: (view: AppView) => void;
  onSwitchUser: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  currentView,
  userName,
  isAdmin,
  theme,
  isMusicPlaying,
  onToggleTheme,
  onOpenMusic,
  onNavigate,
  onSwitchUser,
}) => {
  const isQuizActive = currentView === 'quiz';

  return (
    <header className="glass-header sticky top-0 z-40">
      <div className="max-w-5xl mx-auto px-3 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-6">
        {/* Zone 1: Brand Title */}
        <button
          type="button"
          onClick={() => {
            if (!isQuizActive) {
              onNavigate(userName ? (isAdmin ? 'admin' : 'subjects') : 'welcome');
            }
          }}
          className="font-academy text-base sm:text-xl font-bold tracking-tight whitespace-nowrap shrink-0 text-left hover:opacity-80 transition-opacity cursor-pointer"
        >
          Latihan ASAS 7
        </button>

        {/* Zone 2: Clean Single-Line Nav Links */}
        <nav
          aria-label="Navigasi utama"
          className="flex items-center gap-3 sm:gap-5 text-xs sm:text-sm font-semibold"
        >
          {userName && !isQuizActive && (
            <button
              type="button"
              onClick={() => onNavigate('subjects')}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                currentView === 'subjects'
                  ? 'border-[var(--accent-brass)] text-[var(--accent-brass)]'
                  : 'border-transparent hover:border-current'
              }`}
            >
              Mapel
            </button>
          )}
          {!isQuizActive && (
            <button
              type="button"
              onClick={() => onNavigate('leaderboard')}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                currentView === 'leaderboard'
                  ? 'border-[var(--accent-brass)] text-[var(--accent-brass)]'
                  : 'border-transparent hover:border-current'
              }`}
            >
              Peringkat
            </button>
          )}
          {isAdmin && !isQuizActive && (
            <button
              type="button"
              onClick={() => onNavigate('admin')}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                currentView === 'admin'
                  ? 'border-[var(--accent-crimson)] text-[var(--accent-crimson)]'
                  : 'border-transparent hover:border-current'
              }`}
            >
              Admin
            </button>
          )}
        </nav>

        {/* Zone 3: Music + Theme Toggle + User Action */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenMusic}
            aria-label="Buka pemutar musik"
            title="Cari & Putar Musik"
            className="nb-btn px-2.5 sm:px-3 py-2 text-xs font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0"
            style={{
              backgroundColor: isMusicPlaying ? 'var(--accent-navy)' : 'var(--glass-subtle)',
              color: isMusicPlaying ? 'var(--accent-navy-ink)' : 'var(--ink)',
            }}
          >
            <Music className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">{isMusicPlaying ? 'Musik On' : 'Musik'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Ubah ke Mode Terang' : 'Ubah ke Mode Gelap'}
            title={theme === 'dark' ? 'Mode Terang' : 'Mode Gelap'}
            className="nb-btn px-2.5 sm:px-3 py-2 text-xs font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0"
            style={{
              backgroundColor: 'var(--glass-subtle)',
              color: 'var(--ink)',
            }}
          >
            {theme === 'dark' ? (
              <>
                <Sun className="w-4 h-4 shrink-0" style={{ color: 'var(--accent-brass)' }} aria-hidden="true" />
                <span className="hidden md:inline">Light</span>
              </>
            ) : (
              <>
                <Moon className="w-4 h-4 shrink-0" style={{ color: 'var(--accent-navy)' }} aria-hidden="true" />
                <span className="hidden md:inline">Dark</span>
              </>
            )}
          </button>

          {userName ? (
            <button
              type="button"
              onClick={onSwitchUser}
              disabled={isQuizActive}
              title={isQuizActive ? 'Selesaikan atau keluar dari kuis terlebih dahulu' : 'Ganti nama peserta'}
              className="nb-btn px-2.5 sm:px-3 py-2 text-xs font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0"
              style={{
                backgroundColor: isAdmin ? 'var(--accent-crimson)' : 'var(--accent-brass)',
                color: isAdmin ? 'var(--accent-crimson-ink)' : 'var(--accent-brass-ink)',
              }}
            >
              <span className="max-w-[68px] sm:max-w-[120px] truncate">
                {isAdmin ? 'RIJAL' : userName}
              </span>
              <LogOut className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate('welcome')}
              className="nb-btn px-3 py-2 text-xs font-bold whitespace-nowrap shrink-0"
              style={{
                backgroundColor: 'var(--accent-navy)',
                color: 'var(--accent-navy-ink)',
              }}
            >
              Masuk
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
