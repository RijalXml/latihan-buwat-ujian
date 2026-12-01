import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AdminDashboard } from './components/AdminDashboard';
import { ErrorBoundary } from './components/ErrorBoundary';
import { GlassSettingsModal } from './components/GlassSettingsModal';
import { LeaderboardScreen } from './components/LeaderboardScreen';
import { MusicPlayer } from './components/MusicPlayer';
import { QuizScreen } from './components/QuizScreen';
import { ResultScreen } from './components/ResultScreen';
import { AppView, Sidebar } from './components/Sidebar';
import { SubjectDetailScreen } from './components/SubjectDetailScreen';
import { SubjectSelectScreen } from './components/SubjectSelectScreen';
import { TopBar } from './components/TopBar';
import { WelcomeScreen } from './components/WelcomeScreen';
import { SUBJECTS } from './data/subjects';
import {
  loadLocalProgress,
  saveLocalProgress,
  saveQuizAttempt,
  subscribeAttempts,
} from './services/leaderboardService';
import {
  ActiveQuestion,
  AnswerRecord,
  GlassSettings,
  LocalSubjectProgress,
  QuizAttempt,
  QuizMode,
  SubjectId,
} from './types/quiz';
import {
  applyGlassSettingsToRoot,
  loadGlassSettings,
  saveGlassSettings,
} from './utils/glassSettings';
import {
  buildQuizSession,
  isAdminName,
  sanitizeStudentName,
} from './utils/quizLogic';

const STORAGE_NAME_KEY = 'asas7_user_name';

export function AppContent() {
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

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [attempts, setAttempts] = useState<QuizAttempt[]>([]);
  const [attemptsLoading, setAttemptsLoading] = useState<boolean>(true);
  const [firestoreError, setFirestoreError] = useState<string>('');

  const [activeSubjectId, setActiveSubjectId] = useState<SubjectId>('bahasa-inggris');
  const [activeQuizMode, setActiveQuizMode] = useState<QuizMode>('mc-only');
  const [localProgress, setLocalProgress] = useState<Partial<Record<SubjectId, LocalSubjectProgress>>>(
    () => loadLocalProgress(userName)
  );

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

  const [glassSettings, setGlassSettings] = useState<GlassSettings>(() => loadGlassSettings());
  const [isGlassModalOpen, setIsGlassModalOpen] = useState<boolean>(false);

  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  useEffect(() => {
    applyGlassSettingsToRoot(glassSettings);
    saveGlassSettings(glassSettings);
  }, [glassSettings]);

  useEffect(() => {
    setLocalProgress(loadLocalProgress(userName));
  }, [userName]);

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

  const navigateTo = (nextView: AppView) => {
    setView(nextView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartUser = (rawName: string) => {
    const clean = sanitizeStudentName(rawName);
    setUserName(clean);
    try {
      localStorage.setItem(STORAGE_NAME_KEY, clean);
    } catch {
      // Ignore
    }
    setLocalProgress(loadLocalProgress(clean));
    navigateTo(isAdminName(clean) ? 'admin' : 'subjects');
  };

  const handleSwitchUser = () => {
    setUserName('');
    try {
      localStorage.removeItem(STORAGE_NAME_KEY);
    } catch {
      // Ignore
    }
    navigateTo('welcome');
  };

  const handleOpenSubjectPage = (subjectId: SubjectId) => {
    setActiveSubjectId(subjectId);
    navigateTo('subject');
  };

  const handleStartQuiz = (subjectId: SubjectId, mode: QuizMode = 'mc-only') => {
    const freshSession = buildQuizSession(subjectId, mode);
    setActiveSubjectId(subjectId);
    setActiveQuizMode(mode);
    setSessionQuestions(freshSession);
    setSessionAnswers([]);
    setSessionDuration(0);
    setSaveStatus('idle');
    setSaveError('');
    navigateTo('quiz');
  };

  const handleQuizComplete = async (answers: AnswerRecord[], durationSeconds: number) => {
    setSessionAnswers(answers);
    setSessionDuration(durationSeconds);
    navigateTo('result');

    const totalQuestions = answers.length;
    const correctCount = answers.filter((a) => a.isCorrect).length;
    const percentage = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;

    // Save local progress for both student & admin preview
    const updatedProgress = saveLocalProgress(
      userName || 'Peserta',
      activeSubjectId,
      percentage,
      correctCount,
      totalQuestions,
      activeQuizMode
    );
    setLocalProgress(updatedProgress);

    if (adminMode) {
      setSaveStatus('skipped-admin');
      return;
    }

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

  const transitionKey = view === 'subject' || view === 'quiz' || view === 'result'
    ? `${view}-${activeSubjectId}`
    : view;

  return (
    <div className="saas-canvas min-h-screen flex">
      <Sidebar
        currentView={view}
        activeSubjectId={activeSubjectId}
        userName={userName}
        isAdmin={adminMode}
        glassEnabled={glassSettings.enabled}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        onNavigate={navigateTo}
        onOpenSubject={handleOpenSubjectPage}
        onOpenGlassSettings={() => setIsGlassModalOpen(true)}
        onSwitchUser={handleSwitchUser}
      />

      <div className="flex-1 min-w-0 flex flex-col min-h-screen">
        <TopBar
          currentView={view}
          activeSubjectId={activeSubjectId}
          userName={userName}
          isAdmin={adminMode}
          isMusicPlaying={isMusicPlaying}
          glassEnabled={glassSettings.enabled}
          onOpenMenu={() => setMobileMenuOpen(true)}
          onOpenMusic={() => setIsMusicOpen((prev) => !prev)}
          onOpenGlassSettings={() => setIsGlassModalOpen(true)}
          onNavigate={navigateTo}
          onSwitchUser={handleSwitchUser}
        />

        {firestoreError && (
          <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 pt-4">
            <div
              role="alert"
              className="p-3.5 rounded-xl border text-xs font-medium"
              style={{
                backgroundColor: 'var(--err-bg)',
                color: 'var(--err-ink)',
                borderColor: 'var(--err-border)',
              }}
            >
              Gangguan koneksi database: {firestoreError}
            </div>
          </div>
        )}

        <main className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={transitionKey}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              {view === 'welcome' && (
                <WelcomeScreen
                  initialName={userName}
                  onStart={handleStartUser}
                  onOpenLeaderboard={() => navigateTo('leaderboard')}
                />
              )}

              {view === 'subjects' && (
                <SubjectSelectScreen
                  userName={userName}
                  isAdmin={adminMode}
                  attempts={attempts}
                  localProgress={localProgress}
                  onOpenSubjectPage={handleOpenSubjectPage}
                  onQuickStartQuiz={handleStartQuiz}
                  onOpenLeaderboard={() => navigateTo('leaderboard')}
                  onOpenAdmin={adminMode ? () => navigateTo('admin') : undefined}
                />
              )}

              {view === 'subject' && (
                <SubjectDetailScreen
                  subjectId={activeSubjectId}
                  progress={localProgress[activeSubjectId]}
                  attempts={attempts}
                  onStartQuiz={handleStartQuiz}
                  onBack={() => navigateTo('subjects')}
                  onOpenLeaderboard={(subjId) => {
                    setActiveSubjectId(subjId);
                    navigateTo('leaderboard');
                  }}
                />
              )}

              {view === 'quiz' && (
                <QuizScreen
                  subjectId={activeSubjectId}
                  questions={sessionQuestions}
                  isAdmin={adminMode}
                  onComplete={handleQuizComplete}
                  onExit={() => navigateTo('subject')}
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
                  onRetry={() => handleStartQuiz(activeSubjectId, activeQuizMode)}
                  onOpenSubject={() => navigateTo('subject')}
                  onChooseSubject={() => navigateTo('subjects')}
                  onOpenLeaderboard={() => navigateTo('leaderboard')}
                />
              )}

              {view === 'leaderboard' && (
                <LeaderboardScreen
                  attempts={attempts}
                  loading={attemptsLoading}
                  initialSubjectId={activeSubjectId}
                  hasUserName={Boolean(userName)}
                  onBack={() =>
                    navigateTo(userName ? (adminMode ? 'admin' : 'subjects') : 'welcome')
                  }
                />
              )}

              {view === 'admin' && adminMode && (
                <AdminDashboard
                  attempts={attempts}
                  loading={attemptsLoading}
                  onTryQuiz={() => navigateTo('subjects')}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        <footer
          className={`mt-10 border-t border-white/[0.08] pt-5 px-4 sm:px-6 ${
            hasMusicTrack && !isMusicOpen ? 'pb-24 sm:pb-24' : 'pb-6'
          }`}
        >
          <div
            className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs"
            style={{ color: 'var(--ink-dim)' }}
          >
            <span className="font-display font-semibold text-white/80">
              Latihan ASAS Kelas 7
            </span>
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <span>Bahasa Inggris · Akidah Akhlak · Seni Budaya &amp; Seni Rupa</span>
              {currentTrackTitle && (
                <>
                  <span aria-hidden="true">·</span>
                  <button
                    type="button"
                    onClick={() => setIsMusicOpen(true)}
                    className="font-medium text-white/85 hover:underline underline-offset-4 cursor-pointer truncate max-w-[220px]"
                  >
                    {isMusicPlaying ? `Memutar: ${currentTrackTitle}` : `Musik: ${currentTrackTitle}`}
                  </button>
                </>
              )}
            </div>
          </div>
        </footer>
      </div>

      <GlassSettingsModal
        isOpen={isGlassModalOpen}
        settings={glassSettings}
        onChange={setGlassSettings}
        onClose={() => setIsGlassModalOpen(false)}
      />

      <MusicPlayer
        isOpen={isMusicOpen}
        onOpen={() => setIsMusicOpen(true)}
        onClose={() => setIsMusicOpen(false)}
        onPlayingChange={handleMusicPlayingChange}
      />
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
