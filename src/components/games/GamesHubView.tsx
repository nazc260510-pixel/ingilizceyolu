import { useEffect, useState } from 'react';
import { ArrowLeft, BookOpen, Gamepad2, GraduationCap, Play, Trophy } from 'lucide-react';
import {
  GRADES_META,
  getGradeMeta,
  getUnitContent,
  getUnitMeta,
  getUnitsByGrade,
} from '@/src/data/curriculumData';
import { UnitIllustration } from '@/src/components/illustrations/UnitIllustration';
import type { GradeLevel } from '@/src/types/curriculum';
import { setActiveSpeechGrade, stopSpeaking } from '@/src/utils/audio';
import { CityExplorerGame } from './CityExplorerGame';
import { DialogueMasterGame } from './DialogueMasterGame';
import { MemoryFlipGame } from './MemoryFlipGame';
import { SentenceArchitectGame } from './SentenceArchitectGame';
import { SentenceBuilderGame } from './SentenceBuilderGame';
import { SpeedRushGame } from './SpeedRushGame';
import { SpinWheelGame } from './SpinWheelGame';
import { WordDetectiveGame } from './WordDetectiveGame';
import { loadGameHighScores, type GameScoreMap } from './gameHighScores';

export type MiniGameId =
  | 'wheel'
  | 'city'
  | 'memory'
  | 'train'
  | 'architect'
  | 'speedRush'
  | 'detective'
  | 'dialogue';

interface GamesHubViewProps {
  onBackHome: () => void;
  onCelebrate: () => void;
  onAwardXp: (xp: number, gameTitle: string) => void;
}

interface GameCardMeta {
  id: MiniGameId;
  title: string;
  enTitle: string;
  description: string;
  accentBg: string;
  accentText: string;
  buttonBg: string;
}

const GAME_CARDS: GameCardMeta[] = [
  {
    id: 'wheel',
    title: 'Çarkıfelek Kelime Avı',
    enTitle: 'Spin & Win Wheel',
    description: 'Renkli çarkı çevir, puanını yakala ve seçili üniteden İngilizce soruyu cevapla.',
    accentBg: 'bg-amber-50',
    accentText: 'text-amber-700',
    buttonBg: 'bg-amber-500 hover:bg-amber-600',
  },
  {
    id: 'city',
    title: 'Şehir Haritası & Yön Bulma',
    enTitle: 'City Explorer',
    description: 'İngilizce yön tariflerini oku veya dinle, haritadaki doğru binaya ulaş.',
    accentBg: 'bg-emerald-50',
    accentText: 'text-emerald-700',
    buttonBg: 'bg-emerald-600 hover:bg-emerald-700',
  },
  {
    id: 'memory',
    title: 'Çevirmeli Hafıza Kartları',
    enTitle: 'Memory Flip Cards',
    description: '3D dönen kartları açarak İngilizce kelime ile Türkçe anlamını eşleştir.',
    accentBg: 'bg-sky-50',
    accentText: 'text-sky-700',
    buttonBg: 'bg-sky-600 hover:bg-sky-700',
  },
  {
    id: 'train',
    title: 'Kelime Treni / Cümle Kurma',
    enTitle: 'Sentence Builder',
    description: 'Karışık vagon kelimeleri sıraya diz, anlamlı İngilizce cümleyi kur ve treni hareket ettir.',
    accentBg: 'bg-indigo-50',
    accentText: 'text-indigo-700',
    buttonBg: 'bg-indigo-600 hover:bg-indigo-700',
  },
  {
    id: 'architect',
    title: 'Cümle Mimarı',
    enTitle: 'Sentence Architect',
    description: 'Karışık İngilizce kelimelere sırayla dokunarak kurallı cümle kur, ipucu al ve puan topla.',
    accentBg: 'bg-violet-50',
    accentText: 'text-violet-700',
    buttonBg: 'bg-violet-600 hover:bg-violet-700',
  },
  {
    id: 'speedRush',
    title: 'Zamana Karşı Kelime Yarışı',
    enTitle: 'Speed Rush 60s',
    description: '60 saniyede kelime eşleşmelerini doğru/yanlış bil, 2x ve 3x kombo puanları yakala.',
    accentBg: 'bg-rose-50',
    accentText: 'text-rose-700',
    buttonBg: 'bg-rose-600 hover:bg-rose-700',
  },
  {
    id: 'detective',
    title: 'Kelime Dedektifi',
    enTitle: 'Word Detective',
    description: 'Türkçe anlamı verilen gizli İngilizce kelimeyi ekran klavyesinden harf seçerek çöz.',
    accentBg: 'bg-teal-50',
    accentText: 'text-teal-700',
    buttonBg: 'bg-teal-600 hover:bg-teal-700',
  },
  {
    id: 'dialogue',
    title: 'Diyalog Ustası',
    enTitle: 'Dialogue Master',
    description: 'Sınıf seviyene uygun İngilizce diyaloglardaki boşlukları doldur, Türkçe çözümünü gör.',
    accentBg: 'bg-orange-50',
    accentText: 'text-orange-700',
    buttonBg: 'bg-orange-600 hover:bg-orange-700',
  },
];

function GamePreviewSvg({ id }: { id: MiniGameId }) {
  if (id === 'wheel') {
    return (
      <svg viewBox="0 0 120 84" preserveAspectRatio="xMidYMid slice" className="h-20 w-20 shrink-0 rounded-2xl bg-[#FFFBEB]" aria-hidden="true">
        <rect width="120" height="84" rx="14" fill="#FFFBEB" />
        <circle cx="60" cy="44" r="30" fill="#0F172A" />
        <path d="M60 44 L60 17 A27 27 0 0 1 83 31 Z" fill="#059669" />
        <path d="M60 44 L83 31 A27 27 0 0 1 83 57 Z" fill="#0EA5E9" />
        <path d="M60 44 L83 57 A27 27 0 0 1 60 71 Z" fill="#F59E0B" />
        <path d="M60 44 L60 71 A27 27 0 0 1 37 57 Z" fill="#E11D48" />
        <path d="M60 44 L37 57 A27 27 0 0 1 37 31 Z" fill="#4F46E5" />
        <path d="M60 44 L37 31 A27 27 0 0 1 60 17 Z" fill="#10B981" />
        <circle cx="60" cy="44" r="8" fill="#FFFFFF" />
        <circle cx="60" cy="44" r="4.5" fill="#FBBF24" />
        <path d="M60 18 L54 7 L66 7 Z" fill="#0F172A" />
      </svg>
    );
  }
  if (id === 'city') {
    return (
      <svg viewBox="0 0 120 84" preserveAspectRatio="xMidYMid slice" className="h-20 w-20 shrink-0 rounded-2xl bg-[#ECFDF5]" aria-hidden="true">
        <rect width="120" height="84" rx="14" fill="#ECFDF5" />
        <rect x="0" y="38" width="120" height="12" fill="#475569" />
        <rect x="54" y="0" width="12" height="84" fill="#475569" />
        <line x1="0" y1="44" x2="120" y2="44" stroke="#FDE68A" strokeWidth="1.5" strokeDasharray="6 5" />
        <rect x="12" y="12" width="32" height="20" rx="3" fill="#DC2626" />
        <rect x="16" y="18" width="24" height="14" rx="2" fill="#FEF3C7" />
        <rect x="76" y="12" width="32" height="20" rx="6" fill="#10B981" />
        <rect x="12" y="56" width="32" height="18" rx="3" fill="#0EA5E9" />
        <rect x="76" y="56" width="32" height="18" rx="3" fill="#F59E0B" />
        <circle cx="60" cy="44" r="7" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="2" />
      </svg>
    );
  }
  if (id === 'memory') {
    return (
      <svg viewBox="0 0 120 84" preserveAspectRatio="xMidYMid slice" className="h-20 w-20 shrink-0 rounded-2xl bg-[#F0F9FF]" aria-hidden="true">
        <rect width="120" height="84" rx="14" fill="#F0F9FF" />
        <g transform="rotate(-7 42 42)">
          <rect x="20" y="16" width="40" height="50" rx="8" fill="#059669" />
          <circle cx="40" cy="41" r="10" fill="#FFFFFF" fillOpacity="0.24" />
          <text x="40" y="45" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="800" fontFamily="Outfit, sans-serif">?</text>
        </g>
        <g transform="rotate(6 78 42)">
          <rect x="60" y="16" width="40" height="50" rx="8" fill="#FFFFFF" stroke="#0EA5E9" strokeWidth="2.5" />
          <text x="80" y="38" textAnchor="middle" fill="#0284C7" fontSize="9" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">EN</text>
          <text x="80" y="50" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="800" fontFamily="Outfit, sans-serif">Book</text>
        </g>
      </svg>
    );
  }
  if (id === 'architect') {
    return (
      <svg viewBox="0 0 88 88" className="h-20 w-20 shrink-0 rounded-2xl" aria-hidden="true">
        <rect width="88" height="88" rx="18" fill="#F5F3FF" />
        <rect x="14" y="20" width="26" height="16" rx="5" fill="#7C3AED" />
        <rect x="44" y="20" width="30" height="16" rx="5" fill="#A78BFA" />
        <rect x="14" y="42" width="40" height="16" rx="5" fill="#6D28D9" />
        <rect x="58" y="42" width="16" height="16" rx="5" fill="#F59E0B" />
        <line x1="16" y1="68" x2="72" y2="68" stroke="#7C3AED" strokeWidth="4" strokeLinecap="round" strokeDasharray="6 6" />
      </svg>
    );
  }
  if (id === 'speedRush') {
    return (
      <svg viewBox="0 0 88 88" className="h-20 w-20 shrink-0 rounded-2xl" aria-hidden="true">
        <rect width="88" height="88" rx="18" fill="#FFF1F2" />
        <circle cx="44" cy="48" r="26" fill="#FFFFFF" stroke="#E11D48" strokeWidth="5" />
        <rect x="36" y="14" width="16" height="7" rx="3.5" fill="#0F172A" />
        <path d="M44 48 L44 33" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" />
        <path d="M44 48 L56 44" stroke="#E11D48" strokeWidth="4" strokeLinecap="round" />
        <circle cx="44" cy="48" r="3.5" fill="#0F172A" />
        <path d="M68 18 L61 29 L67 29 L63 39 L74 26 L68 26 Z" fill="#F59E0B" />
      </svg>
    );
  }
  if (id === 'detective') {
    return (
      <svg viewBox="0 0 88 88" className="h-20 w-20 shrink-0 rounded-2xl" aria-hidden="true">
        <rect width="88" height="88" rx="18" fill="#F0FDFA" />
        <rect x="14" y="24" width="14" height="16" rx="3" fill="#99F6E4" />
        <rect x="32" y="24" width="14" height="16" rx="3" fill="#0D9488" />
        <rect x="50" y="24" width="14" height="16" rx="3" fill="#99F6E4" />
        <circle cx="46" cy="49" r="15" fill="#FFFFFF" stroke="#0F766E" strokeWidth="5" />
        <line x1="57" y1="60" x2="71" y2="74" stroke="#0F172A" strokeWidth="6" strokeLinecap="round" />
        <text x="46" y="54" textAnchor="middle" fill="#0D9488" fontSize="14" fontWeight="800" fontFamily="Outfit, sans-serif">A</text>
      </svg>
    );
  }
  if (id === 'dialogue') {
    return (
      <svg viewBox="0 0 88 88" className="h-20 w-20 shrink-0 rounded-2xl" aria-hidden="true">
        <rect width="88" height="88" rx="18" fill="#FFF7ED" />
        <rect x="13" y="18" width="44" height="26" rx="10" fill="#0F172A" />
        <path d="M22 44 L18 52 L30 44 Z" fill="#0F172A" />
        <circle cx="27" cy="31" r="3" fill="#FDBA74" />
        <circle cx="35" cy="31" r="3" fill="#FFFFFF" />
        <circle cx="43" cy="31" r="3" fill="#FDBA74" />
        <rect x="33" y="42" width="42" height="26" rx="10" fill="#EA580C" />
        <path d="M64 68 L69 75 L57 68 Z" fill="#EA580C" />
        <rect x="43" y="52" width="22" height="4" rx="2" fill="#FFFFFF" />
        <rect x="43" y="59" width="14" height="4" rx="2" fill="#FFEDD5" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 120 84"
      preserveAspectRatio="xMidYMid slice"
      className="h-20 w-20 shrink-0 rounded-2xl bg-[#EEF2FF]"
      aria-hidden="true"
    >
      <rect width="120" height="84" rx="14" fill="#EEF2FF" />
      <rect x="10" y="60" width="100" height="4" rx="2" fill="#475569" />
      <rect x="16" y="34" width="32" height="22" rx="5" fill="#059669" />
      <rect x="20" y="24" width="8" height="12" rx="2" fill="#0F172A" />
      <circle cx="24" cy="57" r="5" fill="#0F172A" stroke="#F59E0B" strokeWidth="1.5" />
      <circle cx="40" cy="57" r="5" fill="#0F172A" stroke="#F59E0B" strokeWidth="1.5" />
      <rect x="52" y="40" width="24" height="16" rx="4" fill="#0EA5E9" />
      <circle cx="58" cy="57" r="4.5" fill="#0F172A" stroke="#F59E0B" strokeWidth="1.5" />
      <circle cx="70" cy="57" r="4.5" fill="#0F172A" stroke="#F59E0B" strokeWidth="1.5" />
      <rect x="80" y="40" width="24" height="16" rx="4" fill="#F59E0B" />
      <circle cx="86" cy="57" r="4.5" fill="#0F172A" stroke="#F59E0B" strokeWidth="1.5" />
      <circle cx="98" cy="57" r="4.5" fill="#0F172A" stroke="#F59E0B" strokeWidth="1.5" />
    </svg>
  );
}

export function GamesHubView({ onBackHome, onCelebrate, onAwardXp }: GamesHubViewProps) {
  const [selectedGrade, setSelectedGrade] = useState<GradeLevel>(5);
  const [selectedUnitId, setSelectedUnitId] = useState<string>('g5-u1');
  const [activeGame, setActiveGame] = useState<MiniGameId | null>(null);
  const [highScores, setHighScores] = useState<GameScoreMap>(() => loadGameHighScores());

  useEffect(() => {
    setActiveSpeechGrade(selectedGrade);
  }, [selectedGrade]);

  useEffect(() => {
    if (!activeGame) {
      stopSpeaking();
      setHighScores(loadGameHighScores());
    }
  }, [activeGame]);

  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, []);

  const units = getUnitsByGrade(selectedGrade);
  const gradeMeta = getGradeMeta(selectedGrade);
  const currentUnit = getUnitMeta(selectedUnitId) || units[0];
  const currentContent = currentUnit ? getUnitContent(currentUnit.id) : undefined;

  const handleGradeChange = (grade: GradeLevel) => {
    setSelectedGrade(grade);
    const nextUnits = getUnitsByGrade(grade);
    if (nextUnits[0]) setSelectedUnitId(nextUnits[0].id);
  };

  if (activeGame && currentUnit && currentContent) {
    const activeMeta = GAME_CARDS.find((g) => g.id === activeGame);
    return (
      <div className="mx-auto max-w-5xl px-4 pb-16 pt-6 sm:px-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setActiveGame(null)}
            className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Oyunlara Dön</span>
          </button>

          <div className="text-right text-xs text-slate-500">
            <span className="font-semibold text-slate-900">{activeMeta?.title}</span>
            <span aria-hidden="true"> · </span>
            <span>
              {currentUnit.grade}. Sınıf · Unit {currentUnit.unitNumber}: {currentUnit.title} / {currentUnit.titleTr}
            </span>
          </div>
        </div>

        {activeGame === 'wheel' && (
          <SpinWheelGame
            unit={currentUnit}
            content={currentContent}
            onCelebrate={onCelebrate}
            onAwardXp={(xp) => onAwardXp(xp, 'Çarkıfelek Kelime Avı')}
            onBackToHub={() => setActiveGame(null)}
          />
        )}
        {activeGame === 'city' && (
          <CityExplorerGame
            unit={currentUnit}
            onCelebrate={onCelebrate}
            onAwardXp={(xp) => onAwardXp(xp, 'Şehir Haritası & Yön Bulma')}
            onBackToHub={() => setActiveGame(null)}
          />
        )}
        {activeGame === 'memory' && (
          <MemoryFlipGame
            unit={currentUnit}
            content={currentContent}
            onCelebrate={onCelebrate}
            onAwardXp={(xp) => onAwardXp(xp, 'Çevirmeli Hafıza Kartları')}
            onBackToHub={() => setActiveGame(null)}
          />
        )}
        {activeGame === 'train' && (
          <SentenceBuilderGame
            unit={currentUnit}
            content={currentContent}
            onCelebrate={onCelebrate}
            onAwardXp={(xp) => onAwardXp(xp, 'Kelime Treni / Cümle Kurma')}
            onBackToHub={() => setActiveGame(null)}
          />
        )}
        {activeGame === 'architect' && (
          <SentenceArchitectGame
            unit={currentUnit}
            content={currentContent}
            onCelebrate={onCelebrate}
            onAwardXp={(xp) => onAwardXp(xp, 'Cümle Mimarı')}
            onBackToHub={() => setActiveGame(null)}
          />
        )}
        {activeGame === 'speedRush' && (
          <SpeedRushGame
            unit={currentUnit}
            content={currentContent}
            onCelebrate={onCelebrate}
            onAwardXp={(xp) => onAwardXp(xp, 'Zamana Karşı Kelime Yarışı')}
            onBackToHub={() => setActiveGame(null)}
          />
        )}
        {activeGame === 'detective' && (
          <WordDetectiveGame
            unit={currentUnit}
            content={currentContent}
            onCelebrate={onCelebrate}
            onAwardXp={(xp) => onAwardXp(xp, 'Kelime Dedektifi')}
            onBackToHub={() => setActiveGame(null)}
          />
        )}
        {activeGame === 'dialogue' && (
          <DialogueMasterGame
            unit={currentUnit}
            onCelebrate={onCelebrate}
            onAwardXp={(xp) => onAwardXp(xp, 'Diyalog Ustası')}
            onBackToHub={() => setActiveGame(null)}
          />
        )}
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 pb-16 pt-6 sm:px-6 sm:pt-8">
      {/* Top back link & heading */}
      <div className="mb-6">
        <button
          type="button"
          onClick={onBackHome}
          className="mb-4 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Ana Sayfa</span>
        </button>

        <div className="flex items-start gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
            <Gamepad2 className="h-6 w-6" />
          </div>
          <div>
            <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900">
              Games (Oyunlar)
            </h1>
            <p className="mt-1 max-w-2xl text-sm text-slate-600">
              Önce sınıfını ve üniteni seç, ardından 8 eğlenceli İngilizce oyunundan birini oynayarak rekor kır ve XP topla.
            </p>
          </div>
        </div>
      </div>

      {/* Grade selector (2-8) */}
      <section className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="mb-3 flex items-center gap-1.5 text-xs font-bold text-slate-700">
          <GraduationCap className="h-4 w-4 text-emerald-700" />
          <span>Sınıfını Seç</span>
        </div>
        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
          {GRADES_META.map((meta) => {
            const active = meta.grade === selectedGrade;
            return (
              <button
                key={meta.grade}
                type="button"
                onClick={() => handleGradeChange(meta.grade)}
                style={active ? { backgroundColor: meta.accentHex } : undefined}
                className={`btn-tactile min-h-[42px] shrink-0 rounded-xl px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'text-white shadow-xs'
                    : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {meta.grade}. Sınıf
              </button>
            );
          })}
        </div>

        {/* Unit selector (1-10) */}
        <div className="mt-5 border-t border-slate-100 pt-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="flex items-center gap-1.5 font-bold text-slate-700">
              <BookOpen className="h-4 w-4 text-emerald-700" />
              <span>Üniteni Seç</span>
            </span>
            {currentUnit && (
              <span className="font-semibold text-emerald-700">
                Seçili: Unit {currentUnit.unitNumber}: {currentUnit.title} / {currentUnit.titleTr}
              </span>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
            {units.map((u) => {
              const active = u.id === currentUnit?.id;
              return (
                <button
                  key={u.id}
                  type="button"
                  onClick={() => setSelectedUnitId(u.id)}
                  style={active ? { borderColor: gradeMeta.accentHex } : undefined}
                  className={`btn-tactile flex items-center gap-2.5 rounded-2xl border p-2.5 text-left transition-all cursor-pointer ${
                    active
                      ? 'border-2 bg-emerald-50/40 shadow-xs'
                      : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <UnitIllustration unitId={u.id} className="h-9 w-9 shrink-0" />
                  <div className="min-w-0">
                    <div className="text-[11px] font-semibold text-slate-500 tabular-nums">
                      Unit {u.unitNumber}
                    </div>
                    <div className="truncate font-display text-xs font-bold text-slate-900 sm:text-sm">
                      {u.title}
                    </div>
                    <div className="truncate text-[10px] font-medium text-slate-500">
                      {u.titleTr}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8 Mini-Game Selection Cards */}
      <section className="mt-8">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="flex items-center gap-1.5 font-bold text-slate-700">
            <Gamepad2 className="h-4 w-4 text-emerald-700" />
            <span>Mini Oyununu Seç ve Oyna ({GAME_CARDS.length} Oyun)</span>
          </span>
          {currentUnit && (
            <span className="font-semibold text-slate-600">
              Tüm oyunlar: <strong className="text-emerald-700">{currentUnit.grade}. Sınıf · Unit {currentUnit.unitNumber}: {currentUnit.title} / {currentUnit.titleTr}</strong>
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {GAME_CARDS.map((game) => {
            const best = highScores[game.id] ?? 0;
            return (
              <div
                key={game.id}
                className="group flex flex-col justify-between gap-5 rounded-3xl border border-slate-200 bg-white p-5 text-left transition-all duration-150 hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-md sm:p-6"
              >
                <div className="flex items-start gap-4">
                  <div className="shrink-0 overflow-hidden rounded-2xl">
                    <GamePreviewSvg id={game.id} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className={`text-xs font-semibold ${game.accentText}`}>
                        {game.enTitle}
                      </span>
                      {best > 0 && (
                        <span className="inline-flex items-center gap-1 rounded-md bg-amber-50 px-2 py-0.5 text-[11px] font-bold text-amber-800 ring-1 ring-amber-200 tabular-nums">
                          <Trophy className="h-3 w-3 text-amber-500" />
                          <span>Rekor: {best}</span>
                        </span>
                      )}
                    </div>
                    <h2 className="mt-1 font-display text-lg font-bold text-slate-900 sm:text-xl">
                      {game.title}
                    </h2>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                      {game.description}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveGame(game.id)}
                  className={`btn-tactile flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold text-white shadow-xs transition-colors cursor-pointer ${game.buttonBg}`}
                >
                  <Play className="h-4 w-4 fill-current" />
                  <span>Oyna</span>
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
