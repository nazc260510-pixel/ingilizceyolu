import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Check,
  Compass,
  HelpCircle,
  Loader2,
  Volume2,
  Zap,
} from 'lucide-react';
import type { UnitMeta } from '@/src/types/curriculum';
import { LISTENING_NORMAL_RATE, speakEnglish, stopSpeaking } from '@/src/utils/audio';
import { playTone } from '@/src/utils/soundFx';
import { GameSummaryModal } from './GameSummaryModal';

interface CityExplorerGameProps {
  unit: UnitMeta;
  onCelebrate: () => void;
  onAwardXp: (xp: number) => void;
  onBackToHub: () => void;
}

type BuildingId =
  | 'school'
  | 'library'
  | 'hospital'
  | 'bakery'
  | 'park'
  | 'museum'
  | 'cafe'
  | 'bookshop'
  | 'cinema';

interface BuildingDef {
  id: BuildingId;
  en: string;
  tr: string;
  col: number; // 0..2
  row: number; // 0..2
  roofColor: string;
  wallColor: string;
  accentColor: string;
}

interface MissionDef {
  id: string;
  start: [number, number];
  target: BuildingId;
  minGrade: number;
  maxGrade: number;
  instructionEn: string;
  hintTr: string;
}

const CELL_CENTERS_X = [125, 330, 535];
const CELL_CENTERS_Y = [86, 222, 358];

const BUILDINGS: BuildingDef[] = [
  { id: 'school', en: 'School', tr: 'Okul', col: 0, row: 0, roofColor: '#DC2626', wallColor: '#FEF3C7', accentColor: '#F59E0B' },
  { id: 'library', en: 'Library', tr: 'Kütüphane', col: 1, row: 0, roofColor: '#4F46E5', wallColor: '#EEF2FF', accentColor: '#6366F1' },
  { id: 'hospital', en: 'Hospital', tr: 'Hastane', col: 2, row: 0, roofColor: '#0EA5E9', wallColor: '#FFFFFF', accentColor: '#EF4444' },
  { id: 'bakery', en: 'Bakery', tr: 'Fırın', col: 0, row: 1, roofColor: '#EA580C', wallColor: '#FFEDD5', accentColor: '#F59E0B' },
  { id: 'park', en: 'Park', tr: 'Park', col: 1, row: 1, roofColor: '#059669', wallColor: '#D1FAE5', accentColor: '#10B981' },
  { id: 'museum', en: 'Museum', tr: 'Müze', col: 2, row: 1, roofColor: '#0F766E', wallColor: '#F1F5F9', accentColor: '#0D9488' },
  { id: 'cafe', en: 'Cafe', tr: 'Kafe', col: 0, row: 2, roofColor: '#BE123C', wallColor: '#FFE4E6', accentColor: '#FB7185' },
  { id: 'bookshop', en: 'Bookshop', tr: 'Kitapçı', col: 1, row: 2, roofColor: '#0284C7', wallColor: '#E0F2FE', accentColor: '#0EA5E9' },
  { id: 'cinema', en: 'Cinema', tr: 'Sinema', col: 2, row: 2, roofColor: '#7C3AED', wallColor: '#F5F3FF', accentColor: '#F59E0B' },
];

const ALL_MISSIONS: MissionDef[] = [
  // Primary / Starter directions (Grades 2-4)
  {
    id: 'm1',
    start: [1, 2],
    target: 'park',
    minGrade: 2,
    maxGrade: 5,
    instructionEn: 'Go straight ahead one block to the Park!',
    hintTr: 'Bir blok düz yukarı git: yeşil Park tam önünde.',
  },
  {
    id: 'm2',
    start: [1, 1],
    target: 'library',
    minGrade: 2,
    maxGrade: 5,
    instructionEn: 'Go north from the Park to the Library. It is between the School and the Hospital.',
    hintTr: 'Parktan yukarı çık: Kütüphane, Okul ile Hastane arasında.',
  },
  {
    id: 'm3',
    start: [1, 1],
    target: 'bakery',
    minGrade: 2,
    maxGrade: 5,
    instructionEn: 'Turn left from the Park. The Bakery is on the west side!',
    hintTr: 'Parktan sola (batıya) dön: Fırın hemen solda.',
  },
  {
    id: 'm4',
    start: [0, 0],
    target: 'cafe',
    minGrade: 2,
    maxGrade: 6,
    instructionEn: 'Go straight south past the Bakery. Stop at the Cafe!',
    hintTr: 'Fırının önünden düz aşağı in ve Kafede dur.',
  },
  {
    id: 'm5',
    start: [1, 2],
    target: 'museum',
    minGrade: 3,
    maxGrade: 8,
    instructionEn: 'Go straight ahead to the Park, then turn right. The Museum is opposite the Bakery.',
    hintTr: 'Önce Parka git, sonra sağa dön. Müze, Fırının karşısında.',
  },
  {
    id: 'm6',
    start: [0, 2],
    target: 'hospital',
    minGrade: 4,
    maxGrade: 8,
    instructionEn: 'Go east to the Bookshop, go straight north past the Park, then turn right to the Hospital!',
    hintTr: 'Sağa (Kitapçıya), sonra yukarı (Kütüphaneye), ardından sağa Hastaneye git.',
  },
  {
    id: 'm7',
    start: [2, 0],
    target: 'school',
    minGrade: 3,
    maxGrade: 8,
    instructionEn: 'Walk west past the Library. The School is next to the Library and above the Bakery.',
    hintTr: 'Kütüphaneyi geçip sola git. Okul, Fırının hemen üstünde.',
  },
  {
    id: 'm8',
    start: [1, 0],
    target: 'cinema',
    minGrade: 4,
    maxGrade: 8,
    instructionEn: 'Go south through the Park to the Bookshop, then go east to the Cinema.',
    hintTr: 'Parktan aşağı Kitapçıya in, sağdaki Sinemaya ulaş.',
  },
  {
    id: 'm9',
    start: [2, 2],
    target: 'bookshop',
    minGrade: 2,
    maxGrade: 8,
    instructionEn: 'Go straight west from the Cinema. Stop at the Bookshop, next to the Cafe!',
    hintTr: 'Sinemadan sola doğru ilerle: Kitapçı, Kafe ile Sinema arasında.',
  },
  {
    id: 'm10',
    start: [0, 1],
    target: 'library',
    minGrade: 4,
    maxGrade: 8,
    instructionEn: 'Walk past the Park, or go north to the School and turn right. Reach the Library!',
    hintTr: 'Okuldan sağa dön ya da Parktan yukarı çık: hedef Kütüphane.',
  },
];

const TOTAL_MISSIONS = 5;

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getBuildingAt(col: number, row: number): BuildingDef {
  return BUILDINGS.find((b) => b.col === col && b.row === row) || BUILDINGS[4];
}

function BuildingArtwork({ b }: { b: BuildingDef }) {
  const cx = CELL_CENTERS_X[b.col];
  const cy = CELL_CENTERS_Y[b.row];

  if (b.id === 'park') {
    return (
      <g transform={`translate(${cx - 64}, ${cy - 44})`}>
        <rect width="128" height="88" rx="16" fill="#BBF7D0" stroke="#10B981" strokeWidth="2" />
        {/* Winding park path */}
        <path d="M18 82 Q64 46 110 82" fill="none" stroke="#FEF3C7" strokeWidth="10" strokeLinecap="round" />
        {/* Cute pond */}
        <ellipse cx="76" cy="40" rx="22" ry="13" fill="#7DD3FC" stroke="#0EA5E9" strokeWidth="1.5" />
        {/* Stylized trees */}
        <circle cx="28" cy="34" r="14" fill="#059669" />
        <circle cx="23" cy="29" r="5" fill="#6EE7B7" fillOpacity="0.6" />
        <circle cx="104" cy="24" r="11" fill="#10B981" />
        {/* Tiny flowers */}
        <circle cx="44" cy="54" r="3" fill="#FDE047" />
        <circle cx="94" cy="58" r="3" fill="#FB7185" />
      </g>
    );
  }

  return (
    <g transform={`translate(${cx - 64}, ${cy - 44})`}>
      {/* Base lawn pad */}
      <rect width="128" height="88" rx="16" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
      {/* Building shadow */}
      <rect x="28" y="34" width="76" height="34" rx="4" fill="#0F172A" fillOpacity="0.08" />
      {/* Main building body */}
      <rect x="24" y="29" width="80" height="37" rx="4" fill={b.wallColor} stroke="#94A3B8" strokeWidth="1.2" />
      {/* Roof */}
      {b.id === 'museum' || b.id === 'library' ? (
        <path d="M16 30 L64 10 L112 30 Z" fill={b.roofColor} />
      ) : b.id === 'cafe' || b.id === 'bakery' ? (
        <path d="M20 26 L108 26 L112 36 L16 36 Z" fill={b.roofColor} />
      ) : (
        <rect x="19" y="18" width="90" height="14" rx="4" fill={b.roofColor} />
      )}
      {/* Windows & door */}
      <rect x="55" y="46" width="18" height="20" rx="3" fill={b.roofColor} fillOpacity="0.88" />
      <rect x="32" y="39" width="14" height="12" rx="2" fill="#BAE6FD" stroke="#64748B" strokeWidth="0.8" />
      <rect x="82" y="39" width="14" height="12" rx="2" fill="#BAE6FD" stroke="#64748B" strokeWidth="0.8" />

      {/* Building-specific icon accent */}
      {b.id === 'hospital' && (
        <g transform="translate(64, 25)">
          <circle r="7.5" fill="#FFFFFF" />
          <rect x="-2" y="-5" width="4" height="10" rx="1" fill="#EF4444" />
          <rect x="-5" y="-2" width="10" height="4" rx="1" fill="#EF4444" />
        </g>
      )}
      {b.id === 'school' && (
        <g transform="translate(64, 25)">
          <circle r="6.5" fill="#FEF08A" stroke="#D97706" strokeWidth="1.2" />
          <line x1="0" y1="0" x2="0" y2="-3.5" stroke="#0F172A" strokeWidth="1.4" strokeLinecap="round" />
          <line x1="0" y1="0" x2="2.8" y2="1" stroke="#0F172A" strokeWidth="1.4" strokeLinecap="round" />
        </g>
      )}
      {b.id === 'cinema' && (
        <g transform="translate(56, 21)">
          <circle cx="0" cy="4" r="2.2" fill="#FDE047" />
          <circle cx="8" cy="4" r="2.2" fill="#FDE047" />
          <circle cx="16" cy="4" r="2.2" fill="#FDE047" />
        </g>
      )}
      {b.id === 'bakery' && (
        <ellipse cx="64" cy="20" rx="8" ry="4" fill="#FDE68A" stroke="#B45309" strokeWidth="1" />
      )}
      {b.id === 'cafe' && (
        <rect x="59" y="16" width="10" height="8" rx="2" fill="#FFFFFF" />
      )}
      {b.id === 'library' && (
        <g transform="translate(55, 19)">
          <rect x="0" y="0" width="8" height="8" rx="1.5" fill="#FFFFFF" />
          <rect x="10" y="0" width="8" height="8" rx="1.5" fill="#FEF08A" />
        </g>
      )}
      {b.id === 'bookshop' && (
        <g transform="translate(55, 21)">
          <rect x="0" y="0" width="18" height="7" rx="1.5" fill="#FEF08A" />
          <line x1="9" y1="0" x2="9" y2="7" stroke="#0284C7" strokeWidth="1.5" />
        </g>
      )}
      {b.id === 'museum' && (
        <g fill="#FFFFFF" fillOpacity="0.9">
          <rect x="40" y="32" width="4" height="32" />
          <rect x="84" y="32" width="4" height="32" />
        </g>
      )}
    </g>
  );
}

export function CityExplorerGame({
  unit,
  onCelebrate,
  onAwardXp,
  onBackToHub,
}: CityExplorerGameProps) {
  const [seed, setSeed] = useState(0);
  const missions = useMemo(() => {
    const levelMatched = ALL_MISSIONS.filter(
      (m) => unit.grade >= m.minGrade && unit.grade <= m.maxGrade
    );
    const pool = levelMatched.length >= TOTAL_MISSIONS ? levelMatched : ALL_MISSIONS;
    return shuffle(pool).slice(0, TOTAL_MISSIONS);
  }, [unit.grade, seed]);

  const [missionIndex, setMissionIndex] = useState(0);
  const [pos, setPos] = useState<[number, number]>(() => missions[0]?.start ?? [1, 1]);
  const [showHint, setShowHint] = useState(false);
  const [feedback, setFeedback] = useState<'none' | 'correct' | 'wrong'>('none');
  const [wrongBuilding, setWrongBuilding] = useState<BuildingId | null>(null);
  const [score, setScore] = useState(0);
  const [firstTryCount, setFirstTryCount] = useState(0);
  const [hadWrongThisRound, setHadWrongThisRound] = useState(false);
  const [done, setDone] = useState(false);
  const [earnedXp, setEarnedXp] = useState(0);
  const [isAudioLoading, setIsAudioLoading] = useState(false);
  const [audioError, setAudioError] = useState<string | null>(null);
  const awardedRef = useRef(false);

  const mission = missions[missionIndex];
  const currentBuilding = getBuildingAt(pos[0], pos[1]);

  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, []);

  const playInstructionAudio = useCallback(
    (instruction: string) => {
      setAudioError(null);
      speakEnglish(
        instruction,
        LISTENING_NORMAL_RATE,
        () => setIsAudioLoading(false),
        () => setIsAudioLoading(false),
        {
          grade: unit.grade,
          onLoadingChange: setIsAudioLoading,
          onError: (msg) => {
            setIsAudioLoading(false);
            setAudioError(msg);
          },
        }
      );
    },
    [unit.grade]
  );

  useEffect(() => {
    if (mission) {
      setPos(mission.start);
      setFeedback('none');
      setWrongBuilding(null);
      setShowHint(false);
      setHadWrongThisRound(false);
      setAudioError(null);
      speakEnglish(
        mission.instructionEn,
        LISTENING_NORMAL_RATE,
        () => setIsAudioLoading(false),
        () => setIsAudioLoading(false),
        {
          grade: unit.grade,
          onLoadingChange: setIsAudioLoading,
        }
      );
    }
  }, [missionIndex, mission, unit.grade]);

  const checkDestination = useCallback(
    (building: BuildingDef) => {
      if (!mission || feedback === 'correct' || done) return;
      setPos([building.col, building.row]);

      if (building.id === mission.target) {
        const pts = hadWrongThisRound ? 80 : 150;
        setScore((s) => s + pts);
        if (!hadWrongThisRound) setFirstTryCount((c) => c + 1);
        setFeedback('correct');
        setWrongBuilding(null);
        playTone('correct');
        onCelebrate();
      } else {
        setHadWrongThisRound(true);
        setFeedback('wrong');
        setWrongBuilding(building.id);
        playTone('wrong');
        window.setTimeout(() => {
          setWrongBuilding(null);
          setFeedback((prev) => (prev === 'wrong' ? 'none' : prev));
        }, 900);
      }
    },
    [mission, feedback, done, hadWrongThisRound, onCelebrate]
  );

  const move = useCallback(
    (dx: number, dy: number) => {
      if (feedback === 'correct' || done) return;
      setPos(([c, r]) => [Math.max(0, Math.min(2, c + dx)), Math.max(0, Math.min(2, r + dy))]);
      setFeedback('none');
    },
    [feedback, done]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (done || feedback === 'correct') return;
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        move(0, -1);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        move(0, 1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        move(-1, 0);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        move(1, 0);
      } else if (e.key === 'Enter') {
        checkDestination(currentBuilding);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [done, feedback, move, checkDestination, currentBuilding]);

  const handleNext = () => {
    if (missionIndex + 1 >= missions.length) {
      const xp = Math.max(25, Math.round(score / 12));
      setEarnedXp(xp);
      if (!awardedRef.current) {
        awardedRef.current = true;
        onAwardXp(xp);
      }
      playTone('complete');
      onCelebrate();
      setDone(true);
    } else {
      setMissionIndex((i) => i + 1);
    }
  };

  const handleRestart = () => {
    stopSpeaking();
    setAudioError(null);
    awardedRef.current = false;
    setSeed((s) => s + 1);
    setMissionIndex(0);
    setScore(0);
    setFirstTryCount(0);
    setDone(false);
    setEarnedXp(0);
  };

  if (done) {
    const stars: 1 | 2 | 3 = firstTryCount >= 4 ? 3 : firstTryCount >= 2 ? 2 : 1;
    return (
      <GameSummaryModal
        gameTitle="Şehir Haritası & Yön Bulma"
        subtitle={`${unit.grade}. Sınıf · Ünite ${unit.unitNumber}: ${unit.title}`}
        stars={stars}
        score={score}
        xpEarned={earnedXp}
        stats={[
          { label: 'İlk Denemede', value: `${firstTryCount}/${missions.length}` },
          { label: 'Görev', value: `${missions.length}/${missions.length}` },
        ]}
        onPlayAgain={handleRestart}
        onBackToHub={onBackToHub}
      />
    );
  }

  const charX = CELL_CENTERS_X[pos[0]];
  const charY = CELL_CENTERS_Y[pos[1]];

  return (
    <div className="space-y-4">
      {/* Compact HUD */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm tabular-nums">
        <div className="flex items-center gap-3 text-slate-600">
          <span>
            Görev <strong className="text-slate-900">{missionIndex + 1}/{missions.length}</strong>
          </span>
          <span aria-hidden="true" className="text-slate-300">·</span>
          <span>
            Konum: <strong className="text-slate-900">{currentBuilding.en} ({currentBuilding.tr})</strong>
          </span>
        </div>
        <div className="flex items-center gap-1.5 font-display text-lg font-bold text-slate-900">
          <Zap className="h-4 w-4 text-amber-500" />
          <span>{score} puan</span>
        </div>
      </div>

      {/* Instruction card */}
      {mission && (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 sm:p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                <Compass className="h-3.5 w-3.5" />
                <span>İngilizce Yön Tarifi</span>
              </div>
              <p className="mt-1 font-display text-lg font-bold leading-snug text-slate-900 sm:text-xl">
                “{mission.instructionEn}”
              </p>
              {showHint && (
                <p className="mt-1.5 text-xs font-medium text-emerald-800">{mission.hintTr}</p>
              )}
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                disabled={isAudioLoading}
                onClick={() => playInstructionAudio(mission.instructionEn)}
                className="btn-tactile inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-white px-3 py-2 text-xs font-semibold text-slate-800 shadow-xs hover:bg-slate-50 disabled:opacity-75 cursor-pointer"
              >
                {isAudioLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin text-emerald-600" />
                    <span>Hazırlanıyor...</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="h-4 w-4 text-emerald-600" />
                    <span>Dinle</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => setShowHint((h) => !h)}
                className="btn-tactile inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-emerald-200 bg-white px-3 py-2 text-xs font-semibold text-emerald-800 hover:bg-emerald-50 cursor-pointer"
              >
                <HelpCircle className="h-4 w-4" />
                <span>İpucu</span>
              </button>
            </div>
          </div>
          {audioError && (
            <div className="mt-3 flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{audioError}</span>
            </div>
          )}
        </div>
      )}

      {/* Map + Controls */}
      <div className="grid items-start gap-5 lg:grid-cols-12">
        {/* Interactive SVG Town Map */}
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-[#DCFCE7] shadow-xs lg:col-span-9">
          <svg
            viewBox="0 0 660 444"
            className="h-auto w-full touch-manipulation select-none"
            role="img"
            aria-label="İnteraktif şehir haritası"
          >
            {/* Background grass */}
            <rect width="660" height="444" fill="#DCFCE7" />

            {/* Paved roads grid */}
            {/* Horizontal avenues */}
            <rect x="0" y="136" width="660" height="36" fill="#475569" />
            <rect x="0" y="272" width="660" height="36" fill="#475569" />
            {/* Vertical avenues */}
            <rect x="209" y="0" width="38" height="444" fill="#475569" />
            <rect x="413" y="0" width="38" height="444" fill="#475569" />

            {/* Dashed road markings */}
            <line x1="0" y1="154" x2="660" y2="154" stroke="#FDE68A" strokeWidth="3" strokeDasharray="14 12" />
            <line x1="0" y1="290" x2="660" y2="290" stroke="#FDE68A" strokeWidth="3" strokeDasharray="14 12" />
            <line x1="228" y1="0" x2="228" y2="444" stroke="#FDE68A" strokeWidth="3" strokeDasharray="14 12" />
            <line x1="432" y1="0" x2="432" y2="444" stroke="#FDE68A" strokeWidth="3" strokeDasharray="14 12" />

            {/* Small compass rose badge in top-left road margin */}
            <g transform="translate(26, 22)">
              <circle r="14" fill="#FFFFFF" fillOpacity="0.92" stroke="#CBD5E1" strokeWidth="1" />
              <text y="3" textAnchor="middle" fontSize="11" fontWeight="800" fill="#059669" fontFamily="Outfit, sans-serif">N</text>
            </g>

            {/* Clickable buildings */}
            {BUILDINGS.map((b) => {
              const cx = CELL_CENTERS_X[b.col];
              const cy = CELL_CENTERS_Y[b.row];
              const isSelected = pos[0] === b.col && pos[1] === b.row;
              const isCorrectTarget = feedback === 'correct' && mission?.target === b.id;
              const isWrongTap = wrongBuilding === b.id;

              return (
                <g
                  key={b.id}
                  onClick={() => checkDestination(b)}
                  className="cursor-pointer transition-opacity hover:opacity-95"
                  role="button"
                  tabIndex={0}
                  aria-label={`${b.en} (${b.tr})`}
                >
                  <BuildingArtwork b={b} />

                  {/* Highlight ring */}
                  {(isSelected || isCorrectTarget || isWrongTap) && (
                    <rect
                      x={cx - 67}
                      y={cy - 47}
                      width="134"
                      height="94"
                      rx="18"
                      fill="none"
                      stroke={isCorrectTarget ? '#059669' : isWrongTap ? '#E11D48' : '#0284C7'}
                      strokeWidth="4"
                    />
                  )}

                  {/* Label ribbon */}
                  <rect
                    x={cx - 50}
                    y={cy + 25}
                    width="100"
                    height="22"
                    rx="11"
                    fill={isCorrectTarget ? '#059669' : '#0F172A'}
                    fillOpacity="0.92"
                  />
                  <text
                    x={cx}
                    y={cy + 39.5}
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="11.5"
                    fontWeight="700"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    {b.en}
                  </text>

                  {/* Success check overlay */}
                  {isCorrectTarget && (
                    <g transform={`translate(${cx + 46}, ${cy - 30})`}>
                      <circle r="14" fill="#059669" stroke="#FFFFFF" strokeWidth="2.5" />
                      <path
                        d="M-5 0 L-1.5 3.5 L5.5 -3.5"
                        stroke="#FFFFFF"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fill="none"
                      />
                    </g>
                  )}
                </g>
              );
            })}

            {/* Cute animated explorer avatar */}
            <g
              style={{
                transform: `translate(${charX - 42}px, ${charY - 2}px)`,
                transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
              className="pointer-events-none"
            >
              <circle cx="0" cy="8" r="14" fill="#0F172A" fillOpacity="0.2" />
              <circle cx="0" cy="0" r="16" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="3" />
              <circle cx="-4.5" cy="-2" r="2" fill="#0F172A" />
              <circle cx="4.5" cy="-2" r="2" fill="#0F172A" />
              <path d="M-5 4.5 Q0 9 5 4.5" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" fill="none" />
            </g>
          </svg>
        </div>

        {/* Touch D-Pad + feedback panel */}
        <div className="rounded-3xl border border-slate-200 bg-white p-5 lg:col-span-3">
          <div className="text-center text-xs font-semibold text-slate-500">
            Haritada binaya tıkla veya yön tuşlarıyla yürü
          </div>

          <div className="mx-auto mt-4 grid w-44 grid-cols-3 gap-2">
            <div />
            <button
              type="button"
              onClick={() => move(0, -1)}
              aria-label="Yukarı (Kuzey)"
              className="btn-tactile flex h-12 w-full items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-800 hover:bg-emerald-50 hover:text-emerald-700 cursor-pointer"
            >
              <ArrowUp className="h-5 w-5" />
            </button>
            <div />

            <button
              type="button"
              onClick={() => move(-1, 0)}
              aria-label="Sola (Batı)"
              className="btn-tactile flex h-12 w-full items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-800 hover:bg-emerald-50 hover:text-emerald-700 cursor-pointer"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => checkDestination(currentBuilding)}
              aria-label="Buraya geldim, kontrol et"
              className="btn-tactile flex h-12 w-full items-center justify-center rounded-xl bg-emerald-600 text-white shadow-xs hover:bg-emerald-700 cursor-pointer"
            >
              <Check className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => move(1, 0)}
              aria-label="Sağa (Doğu)"
              className="btn-tactile flex h-12 w-full items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-800 hover:bg-emerald-50 hover:text-emerald-700 cursor-pointer"
            >
              <ArrowRight className="h-5 w-5" />
            </button>

            <div />
            <button
              type="button"
              onClick={() => move(0, 1)}
              aria-label="Aşağı (Güney)"
              className="btn-tactile flex h-12 w-full items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-800 hover:bg-emerald-50 hover:text-emerald-700 cursor-pointer"
            >
              <ArrowDown className="h-5 w-5" />
            </button>
            <div />
          </div>

          <button
            type="button"
            onClick={() => checkDestination(currentBuilding)}
            disabled={feedback === 'correct'}
            className="btn-tactile mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-slate-800 disabled:bg-slate-300 cursor-pointer"
          >
            <Check className="h-4 w-4" />
            <span>Buraya Geldim ({currentBuilding.en})</span>
          </button>

          {feedback === 'correct' && (
            <div className="animate-pop mt-4 rounded-2xl bg-emerald-50 p-3.5 text-center">
              <div className="text-sm font-bold text-emerald-800">
                Harika! Doğru yere ulaştın!
              </div>
              <button
                type="button"
                onClick={handleNext}
                className="btn-tactile mt-2.5 inline-flex min-h-[40px] w-full items-center justify-center rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700 cursor-pointer"
              >
                {missionIndex + 1 >= missions.length ? 'Sonucu Gör' : 'Sonraki Görev'}
              </button>
            </div>
          )}

          {feedback === 'wrong' && (
            <div className="animate-shake mt-4 rounded-2xl bg-rose-50 p-3 text-center text-xs font-semibold text-rose-700">
              Burası hedef değil, tekrar dene! İstersen “İpucu” butonuna bas.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
