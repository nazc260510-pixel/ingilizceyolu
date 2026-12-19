import { useCallback, useEffect, useState } from 'react';
import { Award, CheckCircle2, Zap } from 'lucide-react';
import { BadgesModal } from '@/src/components/BadgesModal';
import { ConfettiCanvas } from '@/src/components/ConfettiCanvas';
import { Header } from '@/src/components/Header';
import { HomeView } from '@/src/components/HomeView';
import { RoadmapView } from '@/src/components/RoadmapView';
import { UnitWorkspace } from '@/src/components/UnitWorkspace';
import { GamesHubView } from '@/src/components/games/GamesHubView';
import { OfflineIndicator } from '@/src/components/OfflineIndicator';
import { LegalModal, type LegalPageId } from '@/src/components/LegalModal';
import { CookieConsentBar } from '@/src/components/CookieConsentBar';
import type { GradeLevel, ModuleId, UserProgress } from '@/src/types/curriculum';
import { initConsentOnBoot } from '@/src/utils/consent';
import { playTone } from '@/src/utils/soundFx';
import {
  getBadgeById,
  loadProgress,
  recordGameBonus,
  recordModuleComplete,
  resetAllProgress,
  toggleLearnedVocab,
} from '@/src/utils/storage';

type ViewState =
  | { kind: 'home' }
  | { kind: 'games' }
  | { kind: 'roadmap'; grade: GradeLevel }
  | { kind: 'unit'; unitId: string; initialModule?: ModuleId };

interface ToastInfo {
  id: number;
  title: string;
  subtitle: string;
  kind: 'xp' | 'badge';
}

export default function App() {
  const [progress, setProgress] = useState<UserProgress>(() => loadProgress());
  const [view, setView] = useState<ViewState>({ kind: 'home' });
  const [badgesOpen, setBadgesOpen] = useState(false);
  const [activeLegal, setActiveLegal] = useState<LegalPageId | null>(null);
  const [cookieSettingsOpen, setCookieSettingsOpen] = useState(false);
  const [confettiKey, setConfettiKey] = useState(0);
  const [toast, setToast] = useState<ToastInfo | null>(null);

  useEffect(() => {
    initConsentOnBoot();
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(t);
  }, [toast]);

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGoHome = useCallback(() => {
    setView({ kind: 'home' });
    scrollTop();
  }, []);

  const handleOpenGames = useCallback(() => {
    setView({ kind: 'games' });
    scrollTop();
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
    setView({ kind: 'roadmap', grade });
    scrollTop();
  }, []);

  const handleSelectUnit = useCallback((unitId: string, initialModule?: ModuleId) => {
    setView({ kind: 'unit', unitId, initialModule });
    scrollTop();
  }, []);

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
    },
    []
  );

  const handleToggleLearnedVocab = useCallback((unitId: string, vocabId: string) => {
    setProgress((prev) => toggleLearnedVocab(prev, unitId, vocabId));
  }, []);

  const handleResetProgress = useCallback(() => {
    setProgress(resetAllProgress());
    setToast({
      id: Date.now(),
      kind: 'xp',
      title: 'İlerleme sıfırlandı',
      subtitle: 'Yeni bir başlangıç yapmaya hazırsın.',
    });
  }, []);

  return (
    <div className="min-h-screen bg-[#F7F9FC] text-slate-900 flex flex-col">
      <ConfettiCanvas triggerKey={confettiKey} />

      <Header
        progress={progress}
        isGamesActive={view.kind === 'games'}
        onGoHome={handleGoHome}
        onOpenGames={handleOpenGames}
        onSelectUnit={handleSelectUnit}
        onOpenBadges={() => setBadgesOpen(true)}
      />

      <main className="flex-1">
        {view.kind === 'home' && (
          <HomeView
            progress={progress}
            onSelectGrade={handleSelectGrade}
            onSelectUnit={handleSelectUnit}
          />
        )}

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
          />
        )}

        {view.kind === 'unit' && (
          <UnitWorkspace
            unitId={view.unitId}
            initialModule={view.initialModule}
            progress={progress}
            onBackToRoadmap={handleSelectGrade}
            onOpenUnit={(id) => handleSelectUnit(id)}
            onCompleteModule={handleCompleteModule}
            onToggleLearnedVocab={handleToggleLearnedVocab}
          />
        )}
      </main>

      <footer className="border-t border-slate-200/80 bg-white py-6">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 text-xs text-slate-500 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="font-semibold text-slate-700">İngilizce Akademi</div>
            <div>MEB 2–8. Sınıf İngilizce müfredatına uyumlu · İlerleme tarayıcında otomatik saklanır.</div>
          </div>
          <nav
            aria-label="Yasal bağlantılar"
            className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-slate-100 pt-3 text-xs text-slate-500"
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
              onClick={() => setActiveLegal('contact')}
              className="transition-colors hover:text-emerald-700 cursor-pointer"
            >
              İletişim
            </button>
            <button
              type="button"
              onClick={() => setCookieSettingsOpen(true)}
              className="transition-colors hover:text-emerald-700 cursor-pointer"
            >
              Çerez Tercihleri
            </button>
          </nav>
        </div>
      </footer>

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
            ) : toast.title.includes('sıfırlandı') ? (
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
      <OfflineIndicator />
    </div>
  );
}
