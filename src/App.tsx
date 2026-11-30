import { useCallback, useEffect, useState } from 'react';
import { AdminDashboard } from './components/AdminDashboard';
import { ErrorBoundary } from './components/ErrorBoundary';
import { LeaderboardScreen } from './components/LeaderboardScreen';
import { MusicPlayer } from './components/MusicPlayer';
import { QuizScreen } from './components/QuizScreen';
import { ResultScreen } from './components/ResultScreen';
import { SubjectSelectScreen } from './components/SubjectSelectScreen';
import { AppView, ThemeMode, TopBar } from './components/TopBar';
import { WelcomeScreen } from './components/WelcomeScreen';
import { SUBJECTS } from './data/questions';
import { saveQuizAttempt, subscribeAttempts } from './services/leaderboardService';
import { ActiveQuestion, AnswerRecord, QuizAttempt, SubjectId } from './types/quiz';
import {
  buildQuizSession,
  isAdminName,
  sanitizeStudentName,
} from './utils/quizLogic';

const STORAGE_NAME_KEY = 'asas7_user_name';
const STORAGE_THEME_KEY = 'asas7_theme';

export function AppContent() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_THEME_KEY);
      return saved === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(STORAGE_THEME_KEY, theme);
    } catch {
      // Ignore storage error
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const [userName, setUserName] = useState<string>(() => {
    try {
      return localStorage.getItem(STORAGE_NAME_KEY) || '';
    } catch {
      return '';
    }
  });

  const adminMode = isAdminName(userName);

  const [view, setView] = useState<AppView>(() => {
    if (!userName) return 'welcome';
    return isAdminName(userName) ? 'admin' : 'subjects';
  });

  const [attempts, setAttempts] = useState<QuizAttempt[]>([]);
  const [attemptsLoading, setAttemptsLoading] = useState<boolean>(true);
  const [firestoreError, setFirestoreError] = useState<string>('');

  const [activeSubjectId, setActiveSubjectId] = useState<SubjectId>('fiqih');
  const [sessionQuestions, setSessionQuestions] = useState<ActiveQuestion[]>([]);
  const [sessionAnswers, setSessionAnswers] = useState<AnswerRecord[]>([]);
  const [sessionDuration, setSessionDuration] = useState<number>(0);
  const [saveStatus, setSaveStatus] = useState<
    'idle' | 'saving' | 'saved' | 'error' | 'skipped-admin'
  >('idle');
  const [saveError, setSaveError] = useState<string>('');

  const [isMusicOpen, setIsMusicOpen] = useState<boolean>(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState<boolean>(false);
  const [hasMusicTrack, setHasMusicTrack] = useState<boolean>(false);
  const [currentTrackTitle, setCurrentTrackTitle] = useState<string | undefined>(undefined);

  const handleMusicPlayingChange = useCallback(
    (playing: boolean, trackTitle?: string, hasTrack?: boolean) => {
      setIsMusicPlaying(playing);
      setCurrentTrackTitle(trackTitle);
      setHasMusicTrack(Boolean(hasTrack));
    },
    []
  );

  useEffect(() => {
    setAttemptsLoading(true);
    const unsubscribe = subscribeAttempts(
      (data) => {
        setAttempts(data);
        setAttemptsLoading(false);
        setFirestoreError('');
      },
      (err) => {
        setAttemptsLoading(false);
        setFirestoreError(err.message);
      }
    );
    return () => unsubscribe();
  }, []);

  const handleStartUser = (rawName: string) => {
    const clean = sanitizeStudentName(rawName);
    setUserName(clean);
    try {
      localStorage.setItem(STORAGE_NAME_KEY, clean);
    } catch {
      // Ignore
    }

    if (isAdminName(clean)) {
      setView('admin');
    } else {
      setView('subjects');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSwitchUser = () => {
    setUserName('');
    try {
      localStorage.removeItem(STORAGE_NAME_KEY);
    } catch {
      // Ignore
    }
    setView('welcome');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartQuiz = (subjectId: SubjectId) => {
    const freshSession = buildQuizSession(subjectId);
    setActiveSubjectId(subjectId);
    setSessionQuestions(freshSession);
    setSessionAnswers([]);
    setSessionDuration(0);
    setSaveStatus('idle');
    setSaveError('');
    setView('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleQuizComplete = async (answers: AnswerRecord[], durationSeconds: number) => {
    setSessionAnswers(answers);
    setSessionDuration(durationSeconds);
    setView('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (adminMode) {
      setSaveStatus('skipped-admin');
      return;
    }

    const totalQuestions = answers.length;
    const correctCount = answers.filter((a) => a.isCorrect).length;
    const percentage = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
    const subjectInfo = SUBJECTS.find((s) => s.id === activeSubjectId)!;

    setSaveStatus('saving');
    setSaveError('');
    try {
      await saveQuizAttempt({
        studentName: userName || 'Peserta',
        subjectId: activeSubjectId,
        subjectName: subjectInfo.name,
        score: percentage,
        correctCount,
        totalQuestions,
        percentage,
        durationSeconds,
        answers,
      });
      setSaveStatus('saved');
    } catch (err) {
      setSaveStatus('error');
      setSaveError(err instanceof Error ? err.message : 'Gagal menyimpan skor.');
    }
  };

  return (
    <div className="academy-canvas min-h-screen flex flex-col">
      <TopBar
        currentView={view}
        userName={userName}
        isAdmin={adminMode}
        theme={theme}
        isMusicPlaying={isMusicPlaying}
        onToggleTheme={toggleTheme}
        onOpenMusic={() => setIsMusicOpen(true)}
        onNavigate={(nextView) => {
          setView(nextView);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onSwitchUser={handleSwitchUser}
      />

      {firestoreError && (
        <div className="max-w-5xl mx-auto w-full px-4 sm:px-6 pt-4">
          <div
            role="alert"
            className="p-3.5 rounded-xl border-2 border-current text-xs font-bold"
            style={{ backgroundColor: 'var(--err-bg)', color: 'var(--err-ink)' }}
          >
            Gangguan koneksi database: {firestoreError}
          </div>
        </div>
      )}

      <main className="flex-1">
        {view === 'welcome' && (
          <WelcomeScreen
            initialName={userName}
            onStart={handleStartUser}
            onOpenLeaderboard={() => setView('leaderboard')}
          />
        )}

        {view === 'subjects' && (
          <SubjectSelectScreen
            userName={userName}
            isAdmin={adminMode}
            attempts={attempts}
            onSelectSubject={handleStartQuiz}
            onOpenLeaderboard={() => setView('leaderboard')}
            onOpenAdmin={adminMode ? () => setView('admin') : undefined}
          />
        )}

        {view === 'quiz' && (
          <QuizScreen
            subjectId={activeSubjectId}
            questions={sessionQuestions}
            isAdmin={adminMode}
            onComplete={handleQuizComplete}
            onExit={() => setView('subjects')}
          />
        )}

        {view === 'result' && (
          <ResultScreen
            studentName={userName}
            isAdmin={adminMode}
            subjectId={activeSubjectId}
            answers={sessionAnswers}
            durationSeconds={sessionDuration}
            saveStatus={saveStatus}
            saveError={saveError}
            onRetry={() => handleStartQuiz(activeSubjectId)}
            onChooseSubject={() => setView('subjects')}
            onOpenLeaderboard={() => setView('leaderboard')}
          />
        )}

        {view === 'leaderboard' && (
          <LeaderboardScreen
            attempts={attempts}
            loading={attemptsLoading}
            initialSubjectId={activeSubjectId}
            hasUserName={Boolean(userName)}
            onBack={() => setView(userName ? (adminMode ? 'admin' : 'subjects') : 'welcome')}
          />
        )}

        {view === 'admin' && adminMode && (
          <AdminDashboard
            attempts={attempts}
            loading={attemptsLoading}
            onTryQuiz={() => setView('subjects')}
          />
        )}
      </main>

      <MusicPlayer
        isOpen={isMusicOpen}
        onOpen={() => setIsMusicOpen(true)}
        onClose={() => setIsMusicOpen(false)}
        onPlayingChange={handleMusicPlayingChange}
      />

      <footer
        className={`mt-12 border-t-[2.5px] pt-5 px-4 sm:px-6 ${
          hasMusicTrack && !isMusicOpen ? 'pb-24 sm:pb-24' : 'pb-5'
        }`}
        style={{
          borderColor: 'var(--border-ink)',
          backgroundColor: 'var(--glass-header)',
        }}
      >
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs">
          <span className="font-bold font-academy text-sm">Latihan ASAS Kelas 7</span>
          <div className="flex flex-wrap items-center justify-center gap-3" style={{ color: 'var(--ink-muted)' }}>
            <span>Fiqih · IPA · Peringkat Real-Time</span>
            {currentTrackTitle && (
              <>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={() => setIsMusicOpen(true)}
                  className="font-bold underline underline-offset-4 hover:opacity-80 cursor-pointer truncate max-w-[220px]"
                  style={{ color: 'var(--ink)' }}
                >
                  {isMusicPlaying ? `Memutar: ${currentTrackTitle}` : `Musik: ${currentTrackTitle}`}
                </button>
              </>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppContent />
    </ErrorBoundary>
  );
}
