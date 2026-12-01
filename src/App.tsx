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
import { TomorrowExamScreen } from './components/TomorrowExamScreen';
import { TopBar } from './components/TopBar';
import { WelcomeScreen } from './components/WelcomeScreen';
import { QUESTIONS } from './data/questions';
import { SUBJECTS } from './data/subjects';
import {
  loadLocalProgress,
  loadPracticeHistory,
  markSeenQuestionIds,
  saveLocalProgress,
  savePracticeHistoryEntry,
  saveQuizAttempt,
  subscribeAttempts,
} from './services/leaderboardService';
import {
  ActiveQuestion,
  AnswerRecord,
  DifficultyFilter,
  GlassSettings,
  LocalSubjectProgress,
  PracticeHistoryEntry,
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
    return isAdminName(userName) ? 'admin' : 'tomorrow';
  });

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [attempts, setAttempts] = useState<QuizAttempt[]>([]);
  const [attemptsLoading, setAttemptsLoading] = useState<boolean>(true);
  const [firestoreError, setFirestoreError] = useState<string>('');

  const [activeSubjectId, setActiveSubjectId] = useState<SubjectId>('bahasa-inggris');
  const [activeQuizMode, setActiveQuizMode] = useState<QuizMode>('mc-only');
  const [activeDifficultyFilter, setActiveDifficultyFilter] = useState<DifficultyFilter>('all');
  const [activeSimMinutes, setActiveSimMinutes] = useState<number>(75);

  const [localProgress, setLocalProgress] = useState<Partial<Record<SubjectId, LocalSubjectProgress>>>(
    () => loadLocalProgress(userName)
  );
  const [practiceHistory, setPracticeHistory] = useState<PracticeHistoryEntry[]>(() =>
    loadPracticeHistory(userName)
  );

  const [sessionQuestions, setSessionQuestions] = useState<ActiveQuestion[]>([]);
  const [sessionAnswers, setSessionAnswers] = useState<AnswerRecord[]>([]);
  const [sessionDuration, setSessionDuration] = useState<number>(0);
  const [sessionTimeExpired, setSessionTimeExpired] = useState<boolean>(false);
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
    setPracticeHistory(loadPracticeHistory(userName));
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
    setPracticeHistory(loadPracticeHistory(clean));
    navigateTo(isAdminName(clean) ? 'admin' : 'tomorrow');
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

  const handleStartQuiz = (
    subjectId: SubjectId,
    mode: QuizMode = 'mc-only',
    durationMinutes?: number,
    difficulty: DifficultyFilter = 'all'
  ) => {
    const freshSession = buildQuizSession(subjectId, mode, difficulty);
    setActiveSubjectId(subjectId);
    setActiveQuizMode(mode);
    setActiveDifficultyFilter(difficulty);
    setActiveSimMinutes(durationMinutes ?? 75);
    setSessionQuestions(freshSession);
    setSessionAnswers([]);
    setSessionDuration(0);
    setSessionTimeExpired(false);
    setSaveStatus('idle');
    setSaveError('');
    navigateTo('quiz');
  };

  const handleQuizComplete = async (
    answers: AnswerRecord[],
    durationSeconds: number,
    timeExpired?: boolean
  ) => {
    setSessionAnswers(answers);
    setSessionDuration(durationSeconds);
    setSessionTimeExpired(Boolean(timeExpired));
    navigateTo('result');

    const totalQuestions = answers.length;
    const correctCount = answers.filter((a) => a.isCorrect).length;
    const wrongCount = Math.max(0, totalQuestions - correctCount);
    const percentage = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;

    // Mark seen questions for non-repeating session prioritization
    const totalInSubject = QUESTIONS.filter((q) => q.subjectId === activeSubjectId).length;
    markSeenQuestionIds(
      activeSubjectId,
      answers.map((a) => a.questionId),
      totalInSubject
    );

    const subjectInfo = SUBJECTS.find((s) => s.id === activeSubjectId)!;

    // Save local progress & detailed history
    const updatedProgress = saveLocalProgress(
      userName || 'Peserta',
      activeSubjectId,
      percentage,
      correctCount,
      totalQuestions,
      activeQuizMode
    );
    setLocalProgress(updatedProgress);

    const updatedHistory = savePracticeHistoryEntry(userName || 'Peserta', {
      studentName: userName || 'Peserta',
      subjectId: activeSubjectId,
      subjectName: subjectInfo.name,
      mode: activeQuizMode,
      score: percentage,
      correctCount,
      wrongCount,
      totalQuestions,
      durationSeconds,
      timeExpired,
    });
    setPracticeHistory(updatedHistory);

    if (adminMode) {
      setSaveStatus('skipped-admin');
      return;
    }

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

  const transitionKey =
    view === 'subject' || view === 'quiz' || view === 'result'
      ? `${view}-${activeSubjectId}-${activeQuizMode}`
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
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            >
              {view === 'welcome' && (
                <WelcomeScreen
                  initialName={userName}
                  onStart={handleStartUser}
                  onOpenLeaderboard={() => navigateTo('leaderboard')}
                />
              )}

              {view === 'tomorrow' && (
                <TomorrowExamScreen
                  userName={userName}
                  isAdmin={adminMode}
                  localProgress={localProgress}
                  practiceHistory={practiceHistory}
                  onStartQuiz={(subjId, mode, mins) =>
                    handleStartQuiz(subjId, mode, mins, 'all')
                  }
                  onOpenSubjectPage={handleOpenSubjectPage}
                />
              )}

              {view === 'subjects' && (
                <SubjectSelectScreen
                  userName={userName}
                  isAdmin={adminMode}
                  attempts={attempts}
                  localProgress={localProgress}
                  practiceHistory={practiceHistory}
                  onOpenSubjectPage={handleOpenSubjectPage}
                  onQuickStartQuiz={(subjId, mode) => handleStartQuiz(subjId, mode)}
                  onOpenTomorrow={() => navigateTo('tomorrow')}
                  onOpenLeaderboard={() => navigateTo('leaderboard')}
                  onOpenAdmin={adminMode ? () => navigateTo('admin') : undefined}
                />
              )}

              {view === 'subject' && (
                <SubjectDetailScreen
                  subjectId={activeSubjectId}
                  progress={localProgress[activeSubjectId]}
                  attempts={attempts}
                  practiceHistory={practiceHistory}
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
                  mode={activeQuizMode}
                  simDurationMinutes={activeSimMinutes}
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
                  mode={activeQuizMode}
                  answers={sessionAnswers}
                  durationSeconds={sessionDuration}
                  timeExpired={sessionTimeExpired}
                  saveStatus={saveStatus}
                  saveError={saveError}
                  onRetry={() =>
                    handleStartQuiz(
                      activeSubjectId,
                      activeQuizMode,
                      activeSimMinutes,
                      activeDifficultyFilter
                    )
                  }
                  onOpenSubject={() => navigateTo('subject')}
                  onOpenTomorrow={() => navigateTo('tomorrow')}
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
                    navigateTo(userName ? (adminMode ? 'admin' : 'tomorrow') : 'welcome')
                  }
                />
              )}

              {view === 'admin' && adminMode && (
                <AdminDashboard
                  attempts={attempts}
                  loading={attemptsLoading}
                  onTryQuiz={() => navigateTo('tomorrow')}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        <footer
          className={`mt-10 border-t border-[var(--border-subtle)] pt-5 px-4 sm:px-6 ${
            hasMusicTrack && !isMusicOpen ? 'pb-24 sm:pb-24' : 'pb-6'
          }`}
        >
          <div
            className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs"
            style={{ color: 'var(--ink-dim)' }}
          >
            <span className="font-display font-semibold text-white/80">
              Latihan ASAS Kelas 7 · MTsN 7 Klaten 2026/2027
            </span>
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <span>{SUBJECTS.length} Mata Pelajaran · Simulasi &amp; Auto-Correct</span>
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
