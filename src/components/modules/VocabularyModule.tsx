import { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  Layers,
  RotateCw,
  Search,
  Table2,
  Turtle,
  Volume2,
} from 'lucide-react';
import type { GradeLevel, VocabItem } from '@/src/types/curriculum';
import {
  LISTENING_NORMAL_RATE,
  LISTENING_SLOW_RATE,
  speakEnglish,
  stopSpeaking,
} from '@/src/utils/audio';

interface VocabularyModuleProps {
  grade?: GradeLevel;
  unitTitle: string;
  items: VocabItem[];
  learnedVocabIds: string[];
  completed: boolean;
  onToggleLearned: (vocabId: string) => void;
  onComplete: () => void;
}

export function VocabularyModule({
  grade,
  unitTitle,
  items,
  learnedVocabIds,
  completed,
  onToggleLearned,
  onComplete,
}: VocabularyModuleProps) {
  const [mode, setMode] = useState<'cards' | 'table'>('cards');
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [filterText, setFilterText] = useState('');

  const safeIndex = items.length > 0 ? Math.min(index, items.length - 1) : 0;
  const current = items[safeIndex];

  const filteredItems = useMemo(() => {
    const q = filterText.trim().toLocaleLowerCase('tr');
    if (!q) return items;
    return items.filter(
      (i) =>
        i.en.toLowerCase().includes(q) ||
        i.tr.toLocaleLowerCase('tr').includes(q) ||
        i.category.toLocaleLowerCase('tr').includes(q)
    );
  }, [items, filterText]);

  const handleCsvDownload = () => {
    const header = 'Ingilizce,Turkce,Okunus,Kategori,Ornek Cumle,Turkce Anlami\n';
    const rows = items
      .map((i) =>
        [i.en, i.tr, i.pronunciation, i.category, i.exampleEn, i.exampleTr]
          .map((cell) => `"${cell.replace(/"/g, '""')}"`)
          .join(',')
      )
      .join('\n');
    const blob = new Blob([`\uFEFF${header}${rows}`], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${unitTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-kelimeler.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, []);

  const goCard = (nextIdx: number) => {
    stopSpeaking();
    setFlipped(false);
    setIndex((nextIdx + items.length) % items.length);
  };

  const isCurrentLearned = current ? learnedVocabIds.includes(current.id) : false;

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1 rounded-xl bg-slate-200/70 p-1">
          <button
            type="button"
            onClick={() => setMode('cards')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'cards' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            3D Bilgi Kartları
          </button>
          <button
            type="button"
            onClick={() => setMode('table')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'table' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Table2 className="h-3.5 w-3.5" />
            Kelime Tablosu
          </button>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold text-slate-500 tabular-nums">
            Öğrenilen: {learnedVocabIds.length} / {items.length}
          </span>
          <button
            type="button"
            onClick={handleCsvDownload}
            className="btn-tactile inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            CSV İndir
          </button>
        </div>
      </div>

      {mode === 'cards' && current ? (
        <div className="mx-auto max-w-xl">
          <div className="mb-3 flex items-center justify-between text-xs font-semibold text-slate-500 tabular-nums">
            <span>Kart {safeIndex + 1} / {items.length}</span>
            <span>{current.category} · Çevirmek için karta tıkla</span>
          </div>

          {/* 3D Flip Card */}
          <div className="perspective-1000">
            <div
              role="button"
              tabIndex={0}
              onClick={() => setFlipped((f) => !f)}
              onKeyDown={(e) => {
                if (e.key === ' ' || e.key === 'Enter') {
                  e.preventDefault();
                  setFlipped((f) => !f);
                }
              }}
              aria-label={`${current.en} kartını çevir`}
              className={`preserve-3d relative h-72 w-full cursor-pointer transition-transform duration-500 ${
                flipped ? 'rotate-y-180' : ''
              }`}
            >
              {/* Front (English) */}
              <div className="backface-hidden absolute inset-0 flex flex-col items-center justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex w-full items-center justify-between text-xs font-medium text-slate-500">
                  <span>İngilizce</span>
                  <span className="inline-flex items-center gap-1">
                    <RotateCw className="h-3.5 w-3.5" />
                    Çevir
                  </span>
                </div>

                <div className="text-center">
                  <div className="font-display text-3xl font-bold text-slate-900 sm:text-4xl">
                    {current.en}
                  </div>
                  <div className="mt-2 font-mono text-sm text-slate-500">/{current.pronunciation}/</div>
                </div>

                <div
                  className="flex items-center gap-2"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    type="button"
                    onClick={() => speakEnglish(current.en, LISTENING_NORMAL_RATE, undefined, undefined, { grade })}
                    className="btn-tactile inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700 cursor-pointer"
                  >
                    <Volume2 className="h-4 w-4" />
                    Dinle
                  </button>
                  <button
                    type="button"
                    onClick={() => speakEnglish(current.en, LISTENING_SLOW_RATE, undefined, undefined, { grade })}
                    className="btn-tactile inline-flex items-center gap-1.5 rounded-xl bg-slate-100 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-200 cursor-pointer"
                  >
                    <Turtle className="h-4 w-4" />
                    Yavaş
                  </button>
                </div>
              </div>

              {/* Back (Turkish + Example) */}
              <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col items-center justify-between rounded-3xl border border-emerald-200 bg-emerald-50 p-6 shadow-sm">
                <div className="flex w-full items-center justify-between text-xs font-semibold text-emerald-700">
                  <span>Türkçe Anlamı</span>
                  <span className="inline-flex items-center gap-1">
                    <RotateCw className="h-3.5 w-3.5" />
                    Ön Yüz
                  </span>
                </div>

                <div className="text-center">
                  <div className="font-display text-3xl font-bold text-emerald-950">
                    {current.tr}
                  </div>
                  <div className="mt-4 rounded-2xl bg-white/90 px-4 py-3 text-left">
                    <div className="text-sm font-semibold text-slate-900">{current.exampleEn}</div>
                    <div className="mt-0.5 text-xs text-slate-600">{current.exampleTr}</div>
                  </div>
                </div>

                <div onClick={(e) => e.stopPropagation()} className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => speakEnglish(current.exampleEn, LISTENING_NORMAL_RATE, undefined, undefined, { grade })}
                    className="btn-tactile inline-flex items-center gap-1.5 rounded-xl bg-white px-3.5 py-2 text-xs font-semibold text-emerald-800 hover:bg-emerald-100 cursor-pointer"
                  >
                    <Volume2 className="h-4 w-4" />
                    Cümleyi Dinle
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="mt-5 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => goCard(safeIndex - 1)}
              className="btn-tactile inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
              Önceki
            </button>

            <button
              type="button"
              onClick={() => onToggleLearned(current.id)}
              className={`btn-tactile inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-semibold cursor-pointer ${
                isCurrentLearned
                  ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                  : 'bg-slate-900 text-white hover:bg-slate-800'
              }`}
            >
              <CheckCircle2 className="h-4 w-4" />
              {isCurrentLearned ? 'Öğrenildi' : 'Biliyorum'}
            </button>

            <button
              type="button"
              onClick={() => goCard(safeIndex + 1)}
              className="btn-tactile inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              Sonraki
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <div className="border-b border-slate-100 p-4">
            <div className="relative max-w-sm">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={filterText}
                onChange={(e) => setFilterText(e.target.value)}
                placeholder="Tabloda kelime veya kategori filtrele..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-800 focus:border-emerald-500 focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="border-b border-slate-100 bg-slate-50 text-xs font-semibold text-slate-600">
                <tr>
                  <th className="px-4 py-3">İngilizce</th>
                  <th className="px-4 py-3">Türkçe</th>
                  <th className="px-4 py-3">Okunuş</th>
                  <th className="px-4 py-3">Örnek Cümle</th>
                  <th className="px-4 py-3 text-right">Ses</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredItems.map((item) => {
                  const learned = learnedVocabIds.includes(item.id);
                  return (
                    <tr key={item.id} className="hover:bg-slate-50/80">
                      <td className="px-4 py-3 font-semibold text-slate-900">
                        <button
                          type="button"
                          onClick={() => onToggleLearned(item.id)}
                          className="inline-flex items-center gap-2 text-left cursor-pointer"
                        >
                          <CheckCircle2
                            className={`h-4 w-4 shrink-0 ${
                              learned ? 'text-emerald-600' : 'text-slate-300'
                            }`}
                          />
                          <span>{item.en}</span>
                        </button>
                      </td>
                      <td className="px-4 py-3 text-slate-700">{item.tr}</td>
                      <td className="px-4 py-3 font-mono text-xs text-slate-500">{item.pronunciation}</td>
                      <td className="px-4 py-3">
                        <div className="text-xs font-medium text-slate-800">{item.exampleEn}</div>
                        <div className="text-xs text-slate-500">{item.exampleTr}</div>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="inline-flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => speakEnglish(item.en, LISTENING_NORMAL_RATE, undefined, undefined, { grade })}
                            title="Normal hızda oku"
                            className="rounded-lg p-1.5 text-emerald-700 hover:bg-emerald-50 cursor-pointer"
                          >
                            <Volume2 className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => speakEnglish(item.en, LISTENING_SLOW_RATE, undefined, undefined, { grade })}
                            title="Yavaş hızda oku"
                            className="rounded-lg p-1.5 text-slate-600 hover:bg-slate-100 cursor-pointer"
                          >
                            <Turtle className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5">
        <div className="text-sm text-slate-600">
          {completed
            ? 'Kelime çalışmasını tamamladın. Dilersen tabloyu CSV olarak indirebilirsin.'
            : 'Kelimeleri dinleyip inceledikten sonra çalışmayı tamamlayarak +25 XP kazan.'}
        </div>
        <button
          type="button"
          onClick={onComplete}
          className={`btn-tactile inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
            completed
              ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
              : 'bg-emerald-600 text-white hover:bg-emerald-700'
          }`}
        >
          <CheckCircle2 className="h-4 w-4" />
          {completed ? 'Tamamlandı (+XP)' : 'Kelimeleri Tamamladım'}
        </button>
      </div>
    </div>
  );
}
