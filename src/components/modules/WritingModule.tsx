import { useState } from 'react';
import { CheckCircle2, KeyRound, Lightbulb, RotateCcw, XCircle } from 'lucide-react';
import { useTeacherMode } from '@/src/context/TeacherContext';
import type { WritingContent } from '@/src/types/curriculum';
import { normalizeText } from '@/src/utils/audio';
import { playTone } from '@/src/utils/soundFx';

interface WritingModuleProps {
  content: WritingContent;
  completed: boolean;
  onComplete: () => void;
}

export function WritingModule({ content, completed, onComplete }: WritingModuleProps) {
  const { isTeacher } = useTeacherMode();
  const [showTeacherKey, setShowTeacherKey] = useState(false);
  const [scrambleIdx, setScrambleIdx] = useState(0);
  const [pickedIndices, setPickedIndices] = useState<number[]>([]);
  const [scrambleStatus, setScrambleStatus] = useState<boolean | null>(null);
  const [scrambleDoneIds, setScrambleDoneIds] = useState<string[]>([]);

  const [translateInputs, setTranslateInputs] = useState<Record<string, string>>({});
  const [translateResults, setTranslateResults] = useState<Record<string, boolean>>({});
  const [showHints, setShowHints] = useState<Record<string, boolean>>({});

  const activeScramble = content.scramble[scrambleIdx];

  const handleToggleWord = (idx: number) => {
    if (scrambleStatus === true) return;
    setScrambleStatus(null);
    setPickedIndices((prev) => (prev.includes(idx) ? prev.filter((x) => x !== idx) : [...prev, idx]));
  };

  const handleCheckScramble = () => {
    const built = pickedIndices.map((i) => activeScramble.words[i]).join(' ');
    const ok = normalizeText(built) === normalizeText(activeScramble.correctSentence);
    setScrambleStatus(ok);
    playTone(ok ? 'correct' : 'wrong');
    if (ok && !scrambleDoneIds.includes(activeScramble.id)) {
      setScrambleDoneIds((prev) => [...prev, activeScramble.id]);
    }
  };

  const handleSwitchScramble = (nextIdx: number) => {
    setScrambleIdx(nextIdx);
    setPickedIndices([]);
    setScrambleStatus(null);
  };

  const handleCheckTranslate = (id: string, acceptedAnswers: string[]) => {
    const val = normalizeText(translateInputs[id] || '');
    if (!val) return;
    const ok = acceptedAnswers.some((ans) => normalizeText(ans) === val);
    setTranslateResults((prev) => ({ ...prev, [id]: ok }));
    playTone(ok ? 'correct' : 'wrong');
  };

  const allDone =
    scrambleDoneIds.length === content.scramble.length &&
    content.translate.every((t) => translateResults[t.id] === true);

  return (
    <div className="space-y-6">
      {isTeacher && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => setShowTeacherKey((v) => !v)}
            className={`btn-tactile inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer ${
              showTeacherKey
                ? 'border-amber-300 bg-amber-100 text-amber-950'
                : 'border-amber-200 bg-amber-50 text-amber-800 hover:bg-amber-100'
            }`}
          >
            <KeyRound className="h-3.5 w-3.5" />
            <span>{showTeacherKey ? 'Cevapları Gizle' : 'Cevapları Göster'}</span>
          </button>
        </div>
      )}

      {/* Part 1: Scrambled Sentence Builder */}
      <section className="rounded-3xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900">Karışık Kelimelerden Cümle Kur <span className="text-sm font-semibold text-slate-500">/ Unscramble Sentences</span></h2>
            <p className="mt-1 text-sm text-slate-600">
              Türkçesi: <span className="font-semibold text-slate-900">{activeScramble.promptTr}</span>
            </p>
          </div>
          <div className="flex items-center gap-1.5">
            {content.scramble.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSwitchScramble(idx)}
                className={`h-8 w-8 rounded-lg text-xs font-bold tabular-nums cursor-pointer ${
                  idx === scrambleIdx
                    ? 'bg-slate-900 text-white'
                    : scrambleDoneIds.includes(item.id)
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {idx + 1}
              </button>
            ))}
          </div>
        </div>

        <div
          className={`mt-4 flex min-h-[60px] flex-wrap items-center gap-2 rounded-2xl border-2 border-dashed p-3 ${
            scrambleStatus === true
              ? 'border-emerald-400 bg-emerald-50 border-solid'
              : scrambleStatus === false
              ? 'border-rose-400 bg-rose-50 border-solid'
              : 'border-slate-300 bg-slate-50'
          }`}
        >
          {pickedIndices.length === 0 ? (
            <span className="text-xs text-slate-400">Kelimelere sırayla tıklayarak cümleyi oluştur...</span>
          ) : (
            pickedIndices.map((idx) => (
              <button
                key={`sel-${idx}`}
                type="button"
                onClick={() => handleToggleWord(idx)}
                className="rounded-xl border border-indigo-200 bg-white px-3 py-1.5 text-sm font-semibold text-slate-900 shadow-2xs hover:bg-rose-50 cursor-pointer"
              >
                {activeScramble.words[idx]}
              </button>
            ))
          )}
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          {activeScramble.words.map((word, idx) => {
            const used = pickedIndices.includes(idx);
            return (
              <button
                key={`w-${idx}`}
                type="button"
                disabled={used || scrambleStatus === true}
                onClick={() => handleToggleWord(idx)}
                className={`rounded-xl border px-3.5 py-2 text-sm font-semibold transition-all ${
                  used
                    ? 'border-slate-200 bg-slate-100 text-slate-300 cursor-default'
                    : 'border-slate-200 bg-white text-slate-800 hover:border-indigo-400 hover:bg-indigo-50 cursor-pointer'
                }`}
              >
                {word}
              </button>
            );
          })}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={pickedIndices.length === 0 || scrambleStatus === true}
              onClick={handleCheckScramble}
              className="btn-tactile rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 disabled:opacity-40 cursor-pointer"
            >
              Kontrol Et
            </button>
            <button
              type="button"
              onClick={() => {
                setPickedIndices([]);
                setScrambleStatus(null);
              }}
              className="inline-flex items-center gap-1 rounded-xl px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Sıfırla
            </button>
          </div>

          {scrambleStatus === true && (
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700">
              <CheckCircle2 className="h-4 w-4" /> Doğru cümle: {activeScramble.correctSentence}
            </span>
          )}
          {scrambleStatus === false && (
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-700">
              <XCircle className="h-4 w-4" /> Sıralama hatalı, tekrar dene.
            </span>
          )}
        </div>

        {isTeacher && showTeacherKey && (
          <div className="animate-fade-up mt-4 rounded-xl border border-amber-200 bg-amber-50/90 p-3.5 text-xs text-amber-950">
            <div className="font-bold">
              Cevap ({scrambleIdx + 1}. Cümle):{' '}
              <span className="font-semibold text-emerald-800">{activeScramble.correctSentence}</span>
            </div>
            {content.scramble.length > 1 && (
              <div className="mt-2 space-y-1 border-t border-amber-200/70 pt-2 text-[11px] text-amber-900">
                {content.scramble.map((sc, i) => (
                  <div key={sc.id}>
                    <span className="font-bold">{i + 1}.</span> {sc.correctSentence}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </section>

      {/* Part 2: Turkish to English Translation */}
      <section className="space-y-4">
        <h2 className="font-display text-xl font-bold text-slate-900">Türkçeden İngilizceye Çevir <span className="text-sm font-semibold text-slate-500">/ Translate into English</span></h2>
        {content.translate.map((item, idx) => {
          const res = translateResults[item.id];
          return (
            <div key={item.id} className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-sm font-bold text-slate-900">
                  {idx + 1}. “{item.promptTr}”
                </div>
                <button
                  type="button"
                  onClick={() => setShowHints((h) => ({ ...h, [item.id]: !h[item.id] }))}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700 hover:underline cursor-pointer"
                >
                  <Lightbulb className="h-3.5 w-3.5" />
                  {showHints[item.id] ? 'İpucunu Gizle' : 'İpucu Göster'}
                </button>
              </div>

              {showHints[item.id] && (
                <div className="mt-2 rounded-xl bg-amber-50 px-3 py-1.5 font-mono text-xs text-amber-900 border border-amber-200/70">
                  İpucu: {item.hintEn}
                </div>
              )}

              <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                <input
                  type="text"
                  value={translateInputs[item.id] || ''}
                  onChange={(e) => {
                    setTranslateInputs((prev) => ({ ...prev, [item.id]: e.target.value }));
                    if (translateResults[item.id] !== undefined) {
                      setTranslateResults((prev) => {
                        const next = { ...prev };
                        delete next[item.id];
                        return next;
                      });
                    }
                  }}
                  onKeyDown={(e) => e.key === 'Enter' && handleCheckTranslate(item.id, item.acceptedAnswers)}
                  placeholder="İngilizce karşılığını yaz..."
                  className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-500 focus:bg-white focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => handleCheckTranslate(item.id, item.acceptedAnswers)}
                  className="btn-tactile rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Kontrol Et
                </button>
              </div>

              {res === true && (
                <div className="mt-2.5 flex items-start gap-2 text-xs font-semibold text-emerald-700">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>Harika! {item.explanationTr}</span>
                </div>
              )}
              {res === false && (
                <div className="mt-2.5 flex items-start gap-2 text-xs font-semibold text-rose-700">
                  <XCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>Örnek doğru cevap: “{item.acceptedAnswers[0]}”. {item.explanationTr}</span>
                </div>
              )}
              {isTeacher && showTeacherKey && (
                <div className="mt-2.5 rounded-xl border border-amber-200 bg-amber-50/90 px-3 py-2 text-xs text-amber-950">
                  <span className="font-bold">Cevap Anahtarı: </span>
                  <span className="font-semibold text-emerald-800">{item.acceptedAnswers[0]}</span>
                  <span className="mx-1.5 text-amber-400">·</span>
                  <span>{item.explanationTr}</span>
                </div>
              )}
            </div>
          );
        })}
      </section>

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5">
        <div className="text-sm text-slate-600">
          {completed
            ? 'Yazma modülünü tamamladın!'
            : allDone
            ? 'Tüm yazma alıştırmalarını başarıyla bitirdin! +40 XP al.'
            : 'Alıştırmaları çözüp kontrol ettikten sonra modülü tamamlayabilirsin.'}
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
          {completed ? 'Tamamlandı (+XP)' : 'Yazmayı Tamamladım'}
        </button>
      </div>
    </div>
  );
}
