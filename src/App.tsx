import { useCallback, useEffect, useMemo, useState } from 'react';
import { Award, CheckCircle2, Lock, LogOut, ShieldCheck, Zap } from 'lucide-react';
import { BadgesModal } from '@/src/components/BadgesModal';
import { BrandLogo } from '@/src/components/BrandLogo';
import { ConfettiCanvas } from '@/src/components/ConfettiCanvas';
import { ContactView } from '@/src/components/ContactView';
import { CookieConsentBar } from '@/src/components/CookieConsentBar';
import { Header } from '@/src/components/Header';
import { HomeView } from '@/src/components/HomeView';
import { LegalModal, type LegalPageId } from '@/src/components/LegalModal';
import { LgsMockExamView, type LgsMockItem } from '@/src/components/LgsMockExamView';
import { MistakesNotebookView } from '@/src/components/MistakesNotebookView';
import { OfflineIndicator } from '@/src/components/OfflineIndicator';
import { RoadmapView } from '@/src/components/RoadmapView';
import { Sidebar, type SidebarActiveSection } from '@/src/components/Sidebar';
import { TeacherLoginModal } from '@/src/components/TeacherLoginModal';
import { TopicAnalyticsView } from '@/src/components/TopicAnalyticsView';
import { UnitTestView } from '@/src/components/UnitTestView';
import { UnitWorkspace } from '@/src/components/UnitWorkspace';
import { VocabularyHubView } from '@/src/components/VocabularyHubView';
import { GamesHubView } from '@/src/components/games/GamesHubView';
import { StorybooksView } from '@/src/components/stories/StorybooksView';
import { PracticeWorkshopView } from '@/src/components/workshop/PracticeWorkshopView';
import { TeacherProvider } from '@/src/context/TeacherContext';
import { ALL_UNITS_META, getUnitMeta } from '@/src/data/curriculumMeta';
import type { UnitQuizQuestion } from '@/src/data/unitQuizData';
import type { GradeLevel, ModuleId, UserProgress } from '@/src/types/curriculum';
import { MODULES, stopSpeaking } from '@/src/utils/audio';
import { initConsentOnBoot } from '@/src/utils/consent';
import {
  clearTeacherSession,
  isTeacherSessionActive,
  startTeacherSession,
} from '@/src/utils/teacherAuth';
import {
  clearAllMistakes,
  getOverallGoalPercent,
  getTotalCompletedModules,
  loadLearningStats,
  recordLgsMockComplete,
  recordPerfectScore,
  recordQuestionAttempt,
  resetLearningStats,
  resolveMistake,
  type LearningStats,
} from '@/src/utils/learningStore';
import { playTone } from '@/src/utils/soundFx';
import {
  getBadgeById,
  grantBadges,
  loadProgress,
  recordDailyActivity,
  recordGameBonus,
  recordModuleComplete,
  resetAllProgress,
  toggleLearnedVocab,
} from '@/src/utils/storage';

type ViewState =
  | { kind: 'home' }
  | { kind: 'lgsMock' }
  | { kind: 'vocabulary' }
  | { kind: 'workshop' }
  | { kind: 'stories' }
  | { kind: 'mistakes' }
  | { kind: 'analytics' }
  | { kind: 'contact' }
  | { kind: 'games' }
  | { kind: 'roadmap'; grade: GradeLevel }
  | { kind: 'unit'; unitId: string; initialModule?: ModuleId }
  | { kind: 'unitTest'; grade: GradeLevel; unitNumber: number; questionNumber: number; showResult: boolean };

const COMPLETED_STORIES_KEY = 'ingilizce_akademi_completed_stories_v1';

function loadCompletedStoryIds(): string[] {
  try {
    const raw = window.localStorage.getItem(COMPLETED_STORIES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

function parseParamInt(raw: string | null): number {
  const digits = String(raw ?? '').replace(/\D/g, '');
  return digits ? parseInt(digits, 10) : NaN;
}

function parseViewFromUrl(): ViewState {
  try {
    const params = new URLSearchParams(window.location.search);
    const sinifRaw = parseParamInt(params.get('sinif') || params.get('grade'));
    const uniteRaw = parseParamInt(params.get('unite') || params.get('unit'));
    if (
      Number.isInteger(sinifRaw) &&
      sinifRaw >= 2 &&
      sinifRaw <= 8 &&
      Number.isInteger(uniteRaw) &&
      uniteRaw >= 1 &&
      uniteRaw <= 10
    ) {
      const showResult = params.get('sonuc') === '1';
      const soruRaw = parseParamInt(params.get('soru') || params.get('q'));
      const questionNumber =
        Number.isInteger(soruRaw) && soruRaw >= 1 ? soruRaw : 1;
      return {
        kind: 'unitTest',
        grade: sinifRaw as GradeLevel,
        unitNumber: uniteRaw,
        questionNumber,
        showResult,
      };
    }
  } catch {
    // ignore URL parse issues
  }
  return { kind: 'home' };
}

function clearTestQueryParams() {
  try {
    if (window.location.search) {
      window.history.pushState({}, '', window.location.pathname + window.location.hash);
    }
  } catch {
    // ignore history errors
  }
}

interface ToastInfo {
  id: number;
  title: string;
  subtitle: string;
  kind: 'xp' | 'badge';
}

export default function App() {
  const [progress, setProgress] = useState<UserProgress>(() => loadProgress());
  const [learningStats, setLearningStats] = useState<LearningStats>(() => loadLearningStats());
  const [view, setView] = useState<ViewState>(() => parseViewFromUrl());
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [badgesOpen, setBadgesOpen] = useState(false);
  const [activeLegal, setActiveLegal] = useState<LegalPageId | null>(null);
  const [cookieSettingsOpen, setCookieSettingsOpen] = useState(false);
  const [confettiKey, setConfettiKey] = useState(0);
  const [toast, setToast] = useState<ToastInfo | null>(null);
  const [teacherAuthenticated, setTeacherAuthenticated] = useState<boolean>(() =>
    isTeacherSessionActive()
  );
  const [teacherLoginOpen, setTeacherLoginOpen] = useState(false);
  const [teacherMode, setTeacherMode] = useState(false);
  const [completedStoryIds, setCompletedStoryIds] = useState<string[]>(() =>
    loadCompletedStoryIds()
  );

  useEffect(() => {
    initConsentOnBoot();
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setView(parseViewFromUrl());
      setTeacherMode(false);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(t);
  }, [toast]);

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTeacherLoginSuccess = useCallback(() => {
    startTeacherSession();
    setTeacherAuthenticated(true);
    setTeacherLoginOpen(false);
    setToast({
      id: Date.now(),
      kind: 'xp',
      title: 'Öğretmen Modu Aktif',
      subtitle: 'Akıllı tahta ve ders içi cevap anahtarları kullanıma hazır.',
    });
  }, []);

  const handleTeacherLogout = useCallback(() => {
    clearTeacherSession();
    setTeacherAuthenticated(false);
    setTeacherMode(false);
    setToast({
      id: Date.now(),
      kind: 'xp',
      title: 'Öğretmen oturumu kapatıldı',
      subtitle: 'Standart öğrenci görünümüne dönüldü.',
    });
  }, []);

  const handleGoHome = useCallback(() => {
    clearTestQueryParams();
    setTeacherMode(false);
    setView({ kind: 'home' });
    scrollTop();
  }, []);

  const handleOpenLgsMock = useCallback(() => {
    clearTestQueryParams();
    setTeacherMode(false);
    setView({ kind: 'lgsMock' });
    scrollTop();
  }, []);

  const handleOpenVocabulary = useCallback(() => {
    clearTestQueryParams();
    setTeacherMode(false);
    setView({ kind: 'vocabulary' });
    scrollTop();
  }, []);

  const handleOpenMistakes = useCallback(() => {
    clearTestQueryParams();
    setTeacherMode(false);
    setView({ kind: 'mistakes' });
    scrollTop();
  }, []);

  const handleOpenAnalytics = useCallback(() => {
    clearTestQueryParams();
    setTeacherMode(false);
    setView({ kind: 'analytics' });
    scrollTop();
  }, []);

  const handleOpenContact = useCallback(() => {
    clearTestQueryParams();
    setTeacherMode(false);
    setView({ kind: 'contact' });
    scrollTop();
  }, []);

  const handleOpenGames = useCallback(() => {
    clearTestQueryParams();
    setTeacherMode(false);
    setView({ kind: 'games' });
    scrollTop();
  }, []);

  const handleOpenStories = useCallback(() => {
    stopSpeaking();
    clearTestQueryParams();
    setTeacherMode(false);
    setView({ kind: 'stories' });
    scrollTop();
  }, []);

  const handleOpenWorkshop = useCallback(() => {
    stopSpeaking();
    clearTestQueryParams();
    setTeacherMode(false);
    setView({ kind: 'workshop' });
    scrollTop();
  }, []);

  const handleCompleteStory = useCallback((storyId: string, correctCount: number) => {
    setCompletedStoryIds((prev) => {
      if (prev.includes(storyId)) return prev;
      const next = [...prev, storyId];
      try {
        window.localStorage.setItem(COMPLETED_STORIES_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });

    setProgress((prev) => {
      const xpBonus = 20 + correctCount * 5;
      const res = recordGameBonus(prev, xpBonus);
      if (res.newlyUnlockedBadges.length > 0) {
        const badge = getBadgeById(res.newlyUnlockedBadges[0]);
        setToast({
          id: Date.now(),
          kind: 'badge',
          title: `Yeni Rozet: ${badge?.title || 'Hikaye Tamamlandı!'}`,
          subtitle: `Hikaye Kitabı (${correctCount}/4) · +${res.xpEarned} XP kazandın`,
        });
      } else {
        setToast({
          id: Date.now(),
          kind: 'xp',
          title: `Hikaye Tamamlandı: +${res.xpEarned} XP`,
          subtitle: `Anlama Testi: ${correctCount} / 4 doğru · Toplam: ${res.nextProgress.xp} XP`,
        });
      }
      return res.nextProgress;
    });
  }, []);

  const handleCelebrate = useCallback(() => {
    setConfettiKey((k) => k + 1);
  }, []);

  const handleAwardGameXp = useCallback((xp: number, gameTitle: string) => {
    setProgress((prev) => {
      const res = recordGameBonus(prev, xp);
      if (res.newlyUnlockedBadges.length > 0) {
        const badge = getBadgeById(res.newlyUnlockedBadges[0]);
        setToast({
          id: Date.now(),
          kind: 'badge',
          title: `Yeni Rozet: ${badge?.title || 'Başarı!'}`,
          subtitle: `${gameTitle} · +${res.xpEarned} XP kazandın`,
        });
      } else {
        setToast({
          id: Date.now(),
          kind: 'xp',
          title: `${gameTitle}: +${res.xpEarned} XP`,
          subtitle: `Toplam puanın ${res.nextProgress.xp} XP · Serin: ${res.nextProgress.streak} gün`,
        });
      }
      return res.nextProgress;
    });
  }, []);

  const handleSelectGrade = useCallback((grade: GradeLevel) => {
    clearTestQueryParams();
    setTeacherMode(false);
    setView({ kind: 'roadmap', grade });
    scrollTop();
  }, []);

  const handleSelectUnit = useCallback((unitId: string, initialModule?: ModuleId) => {
    clearTestQueryParams();
    setView({ kind: 'unit', unitId, initialModule });
    scrollTop();
  }, []);

  const handleOpenUnitTestQuestion = useCallback(
    (grade: GradeLevel, unitNumber: number, questionNumber = 1) => {
      try {
        const nextUrl = `${window.location.pathname}?sinif=${grade}&unite=${unitNumber}&soru=${questionNumber}`;
        window.history.pushState({}, '', nextUrl);
      } catch {
        // ignore history errors
      }
      setView({
        kind: 'unitTest',
        grade,
        unitNumber,
        questionNumber,
        showResult: false,
      });
      scrollTop();
    },
    []
  );

  const handleOpenUnitTestResult = useCallback(
    (grade: GradeLevel, unitNumber: number) => {
      try {
        const nextUrl = `${window.location.pathname}?sinif=${grade}&unite=${unitNumber}&sonuc=1`;
        window.history.pushState({}, '', nextUrl);
      } catch {
        // ignore history errors
      }
      setView({
        kind: 'unitTest',
        grade,
        unitNumber,
        questionNumber: 1,
        showResult: true,
      });
      scrollTop();
    },
    []
  );

  const handleCompleteModule = useCallback(
    (
      unitId: string,
      moduleId: ModuleId,
      options?: { quizScore?: number; matchingSeconds?: number }
    ) => {
      setProgress((prev) => {
        const res = recordModuleComplete(prev, unitId, moduleId, options);
        playTone('complete');
        setConfettiKey((k) => k + 1);

        if (res.newlyUnlockedBadges.length > 0) {
          const badge = getBadgeById(res.newlyUnlockedBadges[0]);
          setToast({
            id: Date.now(),
            kind: 'badge',
            title: `Yeni Rozet: ${badge?.title || 'Başarı!'}`,
            subtitle: `+${res.xpEarned} XP kazandın · ${badge?.description || ''}`,
          });
        } else {
          setToast({
            id: Date.now(),
            kind: 'xp',
            title: res.alreadyCompleted
              ? `Tekrar tamamlandı! +${res.xpEarned} XP`
              : `Modül tamamlandı! +${res.xpEarned} XP`,
            subtitle: `Toplam puanın ${res.nextProgress.xp} XP · Serin: ${res.nextProgress.streak} gün`,
          });
        }

        return res.nextProgress;
      });
      if (moduleId === 'quiz' && options?.quizScore === 100) {
        setLearningStats((prev) => recordPerfectScore(prev));
      }
    },
    []
  );

  const handleQuestionChecked = useCallback(
    (
      question: UnitQuizQuestion,
      grade: GradeLevel,
      unitNumber: number,
      pickedIndex: number,
      questionNumber: number
    ) => {
      setLearningStats((prev) =>
        recordQuestionAttempt(prev, question, grade, unitNumber, pickedIndex, questionNumber)
      );
      setProgress((prev) => {
        const res = recordDailyActivity(prev);
        if (res.newlyUnlocked.includes('streak-3')) {
          const badge = getBadgeById('streak-3');
          setConfettiKey((k) => k + 1);
          setToast({
            id: Date.now(),
            kind: 'badge',
            title: `Yeni Rozet: ${badge?.title || 'İstikrarlı Öğrenci'}`,
            subtitle: badge?.description || '3 gün üst üste çalıştın!',
          });
        }
        return res.nextProgress;
      });
    },
    []
  );

  const handleResolveMistake = useCallback((questionId: string) => {
    const nextResolvedCount =
      learningStats.mistakesResolvedCount +
      (learningStats.mistakes.some((m) => m.id === questionId) ? 1 : 0);

    setLearningStats((prev) => resolveMistake(prev, questionId));

    if (nextResolvedCount >= 5 && !progress.unlockedBadges.includes('mistake-hunter')) {
      setProgress((prev) => grantBadges(prev, ['mistake-hunter'], 0).nextProgress);
      const badge = getBadgeById('mistake-hunter');
      playTone('complete');
      setConfettiKey((k) => k + 1);
      setToast({
        id: Date.now(),
        kind: 'badge',
        title: `Yeni Rozet: ${badge?.title || 'Hata Avcısı'}`,
        subtitle: badge?.description || 'Hata Defterim’deki 5 soruyu temizledin!',
      });
      return;
    }

    setToast({
      id: Date.now(),
      kind: 'xp',
      title: 'Tebrikler! Soru defterden kaldırıldı',
      subtitle: 'Hata Defterin güncellendi.',
    });
  }, [learningStats.mistakes, learningStats.mistakesResolvedCount, progress.unlockedBadges]);

  const handleCompleteLgsMock = useCallback(
    (
      items: LgsMockItem[],
      answers: Record<number, number>,
      correctCount: number,
      wrongCount: number
    ) => {
      setLearningStats((prev) => {
        let next = prev;
        items.forEach((item, idx) => {
          const picked = answers[idx];
          if (typeof picked === 'number') {
            next = recordQuestionAttempt(next, item.question, 8, item.unitNumber, picked, idx + 1);
          }
        });
        return recordLgsMockComplete(next, correctCount === items.length && items.length > 0);
      });

      const isPerfect = items.length > 0 && correctCount === items.length;
      const toGrant = isPerfect
        ? ['first-step', 'lgs-candidate', 'perfect-score']
        : ['first-step', 'lgs-candidate'];
      const xpBonus = 60;
      const pct = items.length > 0 ? Math.round((correctCount / items.length) * 100) : 0;

      setProgress((prev) => {
        const res = grantBadges(prev, toGrant, xpBonus);
        if (res.newlyUnlocked.length > 0) {
          const preferred =
            res.newlyUnlocked.find((id) => id === 'lgs-candidate') ||
            res.newlyUnlocked.find((id) => id === 'perfect-score') ||
            res.newlyUnlocked[0];
          const badge = getBadgeById(preferred);
          setToast({
            id: Date.now(),
            kind: 'badge',
            title: `Yeni Rozet: ${badge?.title || 'LGS Adayı'}`,
            subtitle: `%${pct} başarı (${correctCount} D / ${wrongCount} Y) · +${xpBonus} XP kazandın`,
          });
        } else {
          setToast({
            id: Date.now(),
            kind: 'xp',
            title: `LGS Denemesi Tamamlandı! +${xpBonus} XP`,
            subtitle: `%${pct} başarı (${correctCount} D / ${wrongCount} Y)`,
          });
        }
        return res.nextProgress;
      });
    },
    []
  );

  const handleClearAllMistakes = useCallback(() => {
    setLearningStats((prev) => clearAllMistakes(prev));
    setToast({
      id: Date.now(),
      kind: 'xp',
      title: 'Hata Defterim temizlendi',
      subtitle: 'Yeni testlerle kendini yeniden sınayabilirsin.',
    });
  }, []);

  const handleToggleLearnedVocab = useCallback((unitId: string, vocabId: string) => {
    setProgress((prev) => toggleLearnedVocab(prev, unitId, vocabId));
  }, []);

  const handleResetProgress = useCallback(() => {
    setProgress(resetAllProgress());
    setLearningStats(resetLearningStats());
    setToast({
      id: Date.now(),
      kind: 'xp',
      title: 'İlerleme sıfırlandı',
      subtitle: 'Yeni bir başlangıç yapmaya hazırsın.',
    });
  }, []);

  // Derive active sidebar section & grade highlight
  const activeSidebarSection: SidebarActiveSection = useMemo(() => {
    switch (view.kind) {
      case 'home': return 'home';
      case 'lgsMock': return 'lgsMock';
      case 'vocabulary': return 'vocabulary';
      case 'workshop': return 'workshop';
      case 'stories': return 'stories';
      case 'mistakes': return 'mistakes';
      case 'analytics': return 'analytics';
      case 'contact': return 'contact';
      case 'games': return 'games';
      case 'roadmap':
      case 'unit':
      case 'unitTest':
        return 'classes';
    }
  }, [view.kind]);

  const activeGrade: GradeLevel | null = useMemo(() => {
    if (view.kind === 'roadmap' || view.kind === 'unitTest') return view.grade;
    if (view.kind === 'unit') return getUnitMeta(view.unitId)?.grade ?? null;
    return null;
  }, [view]);

  const totalUnitsCount = ALL_UNITS_META.length;
  const totalModulesCount = totalUnitsCount * MODULES.length;
  const completedModulesCount = useMemo(() => getTotalCompletedModules(progress), [progress]);
  const overallGoalPercent = useMemo(
    () => getOverallGoalPercent(progress, totalUnitsCount),
    [progress, totalUnitsCount]
  );

  const isTeacherModeActive = teacherAuthenticated && teacherMode && view.kind === 'unit';
  const showTeacherTopBar = teacherAuthenticated && !isTeacherModeActive;

  return (
    <TeacherProvider isTeacher={teacherAuthenticated}>
      <div className="min-h-screen bg-[#F8FAFC] text-slate-900 flex flex-col">
        <ConfettiCanvas triggerKey={confettiKey} />

        {/* Slim Teacher Mode Status Bar (Top of Screen - Authenticated Teachers Only) */}
        {showTeacherTopBar && (
          <div
            role="status"
            aria-label="Öğretmen oturumu durumu"
            className="sticky top-0 z-40 flex h-9 w-full items-center justify-between border-b border-emerald-500/30 bg-slate-900 px-3 text-xs text-white sm:px-6"
          >
            <div className="flex items-center gap-2 min-w-0">
              <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400 animate-pulse" />
              <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
              <span className="font-bold tracking-tight">Öğretmen Modu Aktif</span>
              <span className="hidden text-slate-400 sm:inline">
                · Ünitelerde akıllı tahta ve cevap anahtarları açık
              </span>
            </div>

            <button
              type="button"
              onClick={handleTeacherLogout}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-slate-800 px-2.5 py-1 text-[11px] font-bold text-slate-200 ring-1 ring-slate-700 transition-colors hover:bg-rose-600 hover:text-white hover:ring-rose-500 cursor-pointer"
            >
              <LogOut className="h-3 w-3" />
              <span>Çıkış Yap</span>
            </button>
          </div>
        )}

        <div className="flex flex-1 min-w-0">
          {!isTeacherModeActive && (
            <Sidebar
              activeSection={activeSidebarSection}
              activeGrade={activeGrade}
              mistakeCount={learningStats.mistakes.length}
              overallGoalPercent={overallGoalPercent}
              completedModulesCount={completedModulesCount}
              totalModulesCount={totalModulesCount}
              mobileOpen={mobileMenuOpen}
              collapsed={sidebarCollapsed}
              hasTopBanner={showTeacherTopBar}
              onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
              onCloseMobile={() => setMobileMenuOpen(false)}
              onGoHome={handleGoHome}
              onSelectGrade={handleSelectGrade}
              onOpenLgsMock={handleOpenLgsMock}
              onOpenVocabulary={handleOpenVocabulary}
              onOpenWorkshop={handleOpenWorkshop}
              onOpenStories={handleOpenStories}
              onOpenMistakes={handleOpenMistakes}
              onOpenAnalytics={handleOpenAnalytics}
              onOpenContact={handleOpenContact}
              onOpenGames={handleOpenGames}
            />
          )}

          <div className="flex min-h-full min-w-0 flex-1 flex-col">
            {!isTeacherModeActive && (
              <Header
                progress={progress}
                hasTopBanner={showTeacherTopBar}
                isStoriesActive={view.kind === 'stories'}
                isWorkshopActive={view.kind === 'workshop'}
                onGoHome={handleGoHome}
                onOpenMobileMenu={() => setMobileMenuOpen(true)}
                onSelectUnit={handleSelectUnit}
                onOpenStories={handleOpenStories}
                onOpenWorkshop={handleOpenWorkshop}
                onOpenBadges={() => setBadgesOpen(true)}
              />
            )}

            <main className={`flex-1 ${isTeacherModeActive ? 'w-full' : ''}`}>
          {view.kind === 'home' && (
            <HomeView
              onSelectGrade={handleSelectGrade}
              onOpenVocabulary={handleOpenVocabulary}
              onOpenAnalytics={handleOpenAnalytics}
              onOpenStories={handleOpenStories}
              onOpenContact={handleOpenContact}
            />
          )}

          {view.kind === 'lgsMock' && (
            <LgsMockExamView
              onCompleteExam={handleCompleteLgsMock}
              onOpenMistakes={handleOpenMistakes}
              onOpenContact={handleOpenContact}
              onCelebrate={handleCelebrate}
            />
          )}

          {view.kind === 'vocabulary' && (
            <VocabularyHubView
              progress={progress}
              onToggleLearnedVocab={handleToggleLearnedVocab}
              onCompleteModule={handleCompleteModule}
              onOpenUnit={handleSelectUnit}
            />
          )}

          {view.kind === 'workshop' && (
            <PracticeWorkshopView
              onCelebrate={handleCelebrate}
              onAwardXp={handleAwardGameXp}
            />
          )}

          {view.kind === 'stories' && (
            <StorybooksView
              completedStoryIds={completedStoryIds}
              onCompleteStory={handleCompleteStory}
              onCelebrate={handleCelebrate}
            />
          )}

          {view.kind === 'mistakes' && (
            <MistakesNotebookView
              mistakes={learningStats.mistakes}
              onResolveMistake={handleResolveMistake}
              onClearAllMistakes={handleClearAllMistakes}
              onOpenUnitTest={(grade, unitNumber) => handleOpenUnitTestQuestion(grade, unitNumber, 1)}
              onGoClasses={() => handleSelectGrade(8)}
            />
          )}

          {view.kind === 'analytics' && (
            <TopicAnalyticsView
              stats={learningStats}
              onOpenMistakes={handleOpenMistakes}
              onOpenVocabulary={handleOpenVocabulary}
              onGoClasses={() => handleSelectGrade(8)}
              onOpenContact={handleOpenContact}
            />
          )}

          {view.kind === 'contact' && <ContactView />}

          {view.kind === 'games' && (
            <GamesHubView
              onBackHome={handleGoHome}
              onCelebrate={handleCelebrate}
              onAwardXp={handleAwardGameXp}
            />
          )}

          {view.kind === 'roadmap' && (
            <RoadmapView
              grade={view.grade}
              progress={progress}
              onBack={handleGoHome}
              onSelectUnit={(unitId) => handleSelectUnit(unitId)}
              onStartUnitTest={(grade, unitNumber) => handleOpenUnitTestQuestion(grade, unitNumber, 1)}
            />
          )}

          {view.kind === 'unit' && (
            <UnitWorkspace
              unitId={view.unitId}
              initialModule={view.initialModule}
              progress={progress}
              teacherAuthenticated={teacherAuthenticated}
              teacherMode={teacherAuthenticated && teacherMode}
              onToggleTeacherMode={() => {
                if (!teacherAuthenticated) return;
                setTeacherMode((t) => !t);
              }}
              onBackToRoadmap={(grade) => {
                setTeacherMode(false);
                handleSelectGrade(grade);
              }}
              onOpenUnit={(id) => handleSelectUnit(id)}
              onStartUnitTest={(grade, unitNumber) => {
                setTeacherMode(false);
                handleOpenUnitTestQuestion(grade, unitNumber, 1);
              }}
              onCompleteModule={handleCompleteModule}
              onToggleLearnedVocab={handleToggleLearnedVocab}
            />
          )}

          {view.kind === 'unitTest' && (
            <UnitTestView
              grade={view.grade}
              unitNumber={view.unitNumber}
              questionNumber={view.questionNumber}
              showResult={view.showResult}
              onNavigateQuestion={handleOpenUnitTestQuestion}
              onNavigateResult={handleOpenUnitTestResult}
              onReturnToUnit={(unitId, initialModule) => handleSelectUnit(unitId, initialModule)}
              onCompleteTest={(unitId, scorePercent) =>
                handleCompleteModule(unitId, 'quiz', { quizScore: scorePercent })
              }
              onQuestionChecked={handleQuestionChecked}
              onOpenContact={handleOpenContact}
              onCelebrate={handleCelebrate}
            />
          )}
        </main>

        {!isTeacherModeActive && view.kind === 'home' && (
          <footer className="border-t border-slate-200/80 bg-white py-6">
            <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 px-4 text-xs text-slate-500 sm:flex-row sm:px-6">
              <div className="flex items-center gap-2.5">
                <BrandLogo className="h-7 w-7 shrink-0 rounded-lg shadow-2xs" />
                <span className="font-display text-sm font-bold tracking-tight text-slate-900">
                  İngilizce <span className="text-emerald-600">Akademi</span>
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs text-slate-500">
                <span>© {new Date().getFullYear()} İngilizce Akademi</span>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={handleOpenContact}
                  className="font-medium text-slate-600 transition-colors hover:text-[#0F766E] cursor-pointer"
                >
                  İletişim
                </button>
              </div>
            </div>
          </footer>
        )}

        {!isTeacherModeActive && view.kind !== 'home' && (
          <footer className="border-t border-slate-200/80 bg-white py-7">
            <div className="mx-auto flex max-w-6xl flex-col gap-5 px-4 text-xs text-slate-500 sm:px-6">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div className="flex items-center gap-3">
                  <BrandLogo className="h-9 w-9 shrink-0 rounded-xl shadow-xs" />
                  <div>
                    <div className="font-display text-sm font-bold tracking-tight text-slate-900">
                      İngilizce <span className="text-emerald-600">Akademi</span>
                    </div>
                    <div className="mt-0.5 text-xs text-slate-600">
                      Öğrenciler İçin Özel Hazırlanmış İngilizce Kaynaklar
                    </div>
                  </div>
                </div>

                <nav
                  aria-label="Hızlı bağlantılar"
                  className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-slate-700"
                >
                  <button
                    type="button"
                    onClick={handleGoHome}
                    className="transition-colors hover:text-emerald-700 cursor-pointer"
                  >
                    Sınıflar
                  </button>
                  <button
                    type="button"
                    onClick={handleOpenLgsMock}
                    className="transition-colors hover:text-emerald-700 cursor-pointer"
                  >
                    LGS Deneme
                  </button>
                  <button
                    type="button"
                    onClick={handleOpenContact}
                    className="transition-colors hover:text-[#0F766E] cursor-pointer"
                  >
                    Özel Ders &amp; İletişim
                  </button>
                </nav>
              </div>

              <div className="flex flex-col justify-between gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center">
                <nav
                  aria-label="Yasal bağlantılar"
                  className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-500"
                >
                  <button
                    type="button"
                    onClick={() => setActiveLegal('about')}
                    className="transition-colors hover:text-emerald-700 cursor-pointer"
                  >
                    Hakkımızda
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveLegal('privacy')}
                    className="transition-colors hover:text-emerald-700 cursor-pointer"
                  >
                    Gizlilik Politikası ve KVKK Aydınlatma Metni
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveLegal('cookies')}
                    className="transition-colors hover:text-emerald-700 cursor-pointer"
                  >
                    Çerez Politikası
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveLegal('terms')}
                    className="transition-colors hover:text-emerald-700 cursor-pointer"
                  >
                    Kullanım Koşulları
                  </button>
                  <button
                    type="button"
                    onClick={() => setCookieSettingsOpen(true)}
                    className="transition-colors hover:text-emerald-700 cursor-pointer"
                  >
                    Çerez Tercihleri
                  </button>
                </nav>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-slate-400">
                  <span>
                    © {new Date().getFullYear()} İngilizce Akademi · İlerleme tarayıcında otomatik saklanır.
                  </span>

                  {teacherAuthenticated ? (
                    <button
                      type="button"
                      onClick={handleTeacherLogout}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 hover:text-emerald-800 cursor-pointer"
                    >
                      <ShieldCheck className="h-3 w-3" />
                      <span>Öğretmen Çıkışı</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setTeacherLoginOpen(true)}
                      className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-400 transition-colors hover:text-slate-600 cursor-pointer"
                    >
                      <Lock className="h-3 w-3" />
                      <span>Öğretmen Girişi</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </footer>
        )}
          </div>
        </div>

        <BadgesModal
          isOpen={badgesOpen}
          progress={progress}
          onClose={() => setBadgesOpen(false)}
          onResetProgress={handleResetProgress}
        />

        {/* Celebratory toast */}
        {toast && (
          <div
            key={toast.id}
            role="status"
            aria-live="polite"
            className="animate-pop fixed bottom-5 right-5 z-50 flex max-w-sm items-center gap-3 rounded-2xl border border-slate-200 bg-slate-900 px-4 py-3 text-white shadow-2xl"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10">
              {toast.kind === 'badge' ? (
                <Award className="h-5 w-5 text-amber-400" />
              ) : toast.title.includes('sıfırlandı') ||
                toast.title.includes('kaldırıldı') ||
                toast.title.includes('temizlendi') ||
                toast.title.includes('Aktif') ? (
                <CheckCircle2 className="h-5 w-5 text-emerald-400" />
              ) : (
                <Zap className="h-5 w-5 text-amber-400" />
              )}
            </div>
            <div className="min-w-0">
              <div className="text-sm font-bold">{toast.title}</div>
              <div className="truncate text-xs text-slate-300">{toast.subtitle}</div>
            </div>
          </div>
        )}
        <LegalModal
          activePage={activeLegal}
          onSelectPage={setActiveLegal}
          onOpenCookieSettings={() => setCookieSettingsOpen(true)}
          onClose={() => setActiveLegal(null)}
        />
        <CookieConsentBar
          forceOpen={cookieSettingsOpen}
          onDismissForceOpen={() => setCookieSettingsOpen(false)}
          onOpenCookiesPolicy={() => setActiveLegal('cookies')}
        />
        <TeacherLoginModal
          isOpen={teacherLoginOpen}
          onClose={() => setTeacherLoginOpen(false)}
          onSuccess={handleTeacherLoginSuccess}
        />
        <OfflineIndicator />
      </div>
    </TeacherProvider>
  );
}
