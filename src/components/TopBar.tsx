import React from 'react';
import { LogOut, Moon, Sun } from 'lucide-react';

export type AppView =
  | 'welcome'
  | 'subjects'
  | 'quiz'
  | 'result'
  | 'leaderboard'
  | 'admin'
  | 'portfolio';
export type ThemeMode = 'dark' | 'light';

interface TopBarProps {
  currentView: AppView;
  userName: string;
  isAdmin: boolean;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onNavigate: (view: AppView) => void;
  onSwitchUser: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  currentView,
  userName,
  isAdmin,
  theme,
  onToggleTheme,
  onNavigate,
  onSwitchUser,
}) => {
  const isQuizActive = currentView === 'quiz';

  return (
    <header
      className="sticky top-0 z-40 border-b-[2.5px] backdrop-blur-xl"
      style={{
        backgroundColor: 'var(--glass-elevated)',
        borderColor: 'var(--border-ink)',
        boxShadow: 'inset 0 1px 0 var(--glass-specular)',
      }}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-3 sm:gap-8">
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
          className="flex items-center gap-3 sm:gap-5 text-xs sm:text-sm font-semibold overflow-x-auto"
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
          {!isQuizActive && (
            <button
              type="button"
              onClick={() => onNavigate('portfolio')}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                currentView === 'portfolio'
                  ? 'border-[var(--accent-brass)] text-[var(--accent-brass)]'
                  : 'border-transparent hover:border-current'
              }`}
            >
              Portofolio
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

        {/* Zone 3: Theme Toggle + User Action */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Ubah ke Mode Terang' : 'Ubah ke Mode Gelap'}
            title={theme === 'dark' ? 'Mode Terang' : 'Mode Gelap'}
            className="nb-btn px-2.5 sm:px-3 py-2 text-xs font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0"
            style={{
              backgroundColor: 'var(--glass-surface)',
              color: 'var(--ink)',
            }}
          >
            {theme === 'dark' ? (
              <>
                <Sun className="w-4 h-4 shrink-0" style={{ color: 'var(--accent-brass)' }} aria-hidden="true" />
                <span className="hidden sm:inline">Light</span>
              </>
            ) : (
              <>
                <Moon className="w-4 h-4 shrink-0" style={{ color: 'var(--accent-navy)' }} aria-hidden="true" />
                <span className="hidden sm:inline">Dark</span>
              </>
            )}
          </button>

          {userName ? (
            <button
              type="button"
              onClick={onSwitchUser}
              disabled={isQuizActive}
              title={isQuizActive ? 'Selesaikan atau keluar dari kuis terlebih dahulu' : 'Ganti nama peserta'}
              className="nb-btn px-3 py-2 text-xs font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0"
              style={{
                backgroundColor: isAdmin ? 'var(--accent-crimson)' : 'var(--accent-brass)',
                color: isAdmin ? 'var(--accent-crimson-ink)' : 'var(--accent-brass-ink)',
              }}
            >
              <span className="max-w-[76px] sm:max-w-[130px] truncate">
                {isAdmin ? 'RIJAL' : userName}
              </span>
              <LogOut className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate('welcome')}
              className="nb-btn px-3 sm:px-4 py-2 text-xs font-bold whitespace-nowrap shrink-0"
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
