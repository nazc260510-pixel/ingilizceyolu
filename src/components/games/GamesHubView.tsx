import { useState } from 'react';
import { ArrowLeft, Gamepad2, Play } from 'lucide-react';
import {
  GRADES_META,
  getGradeMeta,
  getUnitContent,
  getUnitMeta,
  getUnitsByGrade,
} from '@/src/data/curriculumData';
import { UnitIllustration } from '@/src/components/illustrations/UnitIllustration';
import type { GradeLevel } from '@/src/types/curriculum';
import { CityExplorerGame } from './CityExplorerGame';
import { MemoryFlipGame } from './MemoryFlipGame';
import { SentenceBuilderGame } from './SentenceBuilderGame';
import { SpinWheelGame } from './SpinWheelGame';

export type MiniGameId = 'wheel' | 'city' | 'memory' | 'train';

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
];

function GamePreviewSvg({ id }: { id: MiniGameId }) {
  if (id === 'wheel') {
    return (
      <svg viewBox="0 0 120 84" className="h-20 w-auto shrink-0" aria-hidden="true">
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
      <svg viewBox="0 0 120 84" className="h-20 w-auto shrink-0" aria-hidden="true">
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
      <svg viewBox="0 0 120 84" className="h-20 w-auto shrink-0" aria-hidden="true">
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
  return (
    <svg viewBox="0 0 120 84" className="h-20 w-auto shrink-0" aria-hidden="true">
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
              {currentUnit.grade}. Sınıf · Ünite {currentUnit.unitNumber}: {currentUnit.title}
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
              Önce sınıfını ve üniteni seç, ardından 4 eğlenceli mini oyundan birini oynayarak yıldız ve XP topla.
            </p>
          </div>
        </div>
      </div>

      {/* Step 1: Grade selector (2-8) */}
      <section className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="mb-3 text-xs font-semibold text-slate-500">
          1. Sınıfını Seç (2–8. Sınıf)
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

        {/* Step 2: Unit selector (1-10) */}
        <div className="mt-5 border-t border-slate-100 pt-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-slate-500">
              2. Üniteni Seç ({selectedGrade}. Sınıf)
            </span>
            {currentUnit && (
              <span className="font-semibold text-emerald-700">
                Seçili: Ünite {currentUnit.unitNumber} · {currentUnit.title}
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
                      Ünite {u.unitNumber}
                    </div>
                    <div className="truncate font-display text-xs font-bold text-slate-900 sm:text-sm">
                      {u.title}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Step 3: 4 Mini-Game Selection Cards */}
      <section className="mt-8">
        <div className="mb-4 text-xs font-semibold text-slate-500">
          3. Mini Oyununu Seç ve Oyna
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {GAME_CARDS.map((game) => (
            <button
              key={game.id}
              type="button"
              onClick={() => setActiveGame(game.id)}
              className="group flex flex-col justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-5 text-left transition-all duration-150 hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-md cursor-pointer sm:flex-row sm:items-center sm:p-6"
            >
              <div className="flex items-start gap-4 sm:items-center">
                <GamePreviewSvg id={game.id} />
                <div className="min-w-0">
                  <div className={`text-xs font-semibold ${game.accentText}`}>
                    {game.enTitle}
                  </div>
                  <h2 className="mt-0.5 font-display text-lg font-bold text-slate-900 sm:text-xl">
                    {game.title}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    {game.description}
                  </p>
                </div>
              </div>

              <span
                className={`btn-tactile inline-flex min-h-[42px] shrink-0 items-center justify-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-white shadow-xs whitespace-nowrap ${game.buttonBg}`}
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                <span>Oyna</span>
              </span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
