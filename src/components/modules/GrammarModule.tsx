import { CheckCircle2, Lightbulb, Volume2 } from 'lucide-react';
import { InteractiveDialogueCard } from '@/src/components/dialogue/InteractiveDialogueCard';
import type {
  GradeLevel,
  GrammarContent,
  GrammarFormulaPart,
  GrammarRule,
} from '@/src/types/curriculum';
import { LISTENING_NORMAL_RATE, speakEnglish } from '@/src/utils/audio';

interface GrammarModuleProps {
  grade?: GradeLevel;
  content: GrammarContent;
  completed: boolean;
  onComplete: () => void;
}

const TONE_STYLES: Record<GrammarRule['tone'], { bg: string; border: string; title: string }> = {
  emerald: { bg: 'bg-emerald-50/70', border: 'border-emerald-200', title: 'text-emerald-900' },
  sky: { bg: 'bg-sky-50/70', border: 'border-sky-200', title: 'text-sky-900' },
  amber: { bg: 'bg-amber-50/70', border: 'border-amber-200', title: 'text-amber-900' },
  rose: { bg: 'bg-rose-50/70', border: 'border-rose-200', title: 'text-rose-900' },
  indigo: { bg: 'bg-indigo-50/70', border: 'border-indigo-200', title: 'text-indigo-900' },
  teal: { bg: 'bg-teal-50/70', border: 'border-teal-200', title: 'text-teal-900' },
  orange: { bg: 'bg-orange-50/70', border: 'border-orange-200', title: 'text-orange-900' },
};

const FORMULA_ROLE_STYLES: Record<GrammarFormulaPart['role'], string> = {
  subject: 'bg-sky-100 text-sky-900 border-sky-200',
  verb: 'bg-emerald-100 text-emerald-900 border-emerald-200',
  object: 'bg-amber-100 text-amber-900 border-amber-200',
  negative: 'bg-rose-100 text-rose-900 border-rose-200',
  aux: 'bg-indigo-100 text-indigo-900 border-indigo-200',
  time: 'bg-slate-200 text-slate-800 border-slate-300',
};

export function GrammarModule({ grade, content, completed, onComplete }: GrammarModuleProps) {
  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <h2 className="font-display text-xl font-bold text-slate-900">Konu Özeti <span className="text-sm font-semibold text-slate-500">/ Grammar Summary</span></h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
          {content.summary}
        </p>
      </div>

      {/* Rule boxes */}
      <div className="space-y-4">
        {content.rules.map((rule, idx) => {
          const style = TONE_STYLES[rule.tone];
          return (
            <section
              key={idx}
              className={`rounded-2xl border p-5 sm:p-6 ${style.bg} ${style.border}`}
            >
              <h3 className={`font-display text-lg font-bold ${style.title}`}>{rule.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">{rule.explanation}</p>

              {/* Sentence Formula blocks */}
              {rule.formula && rule.formula.length > 0 && (
                <div className="mt-4">
                  <div className="mb-2 text-xs font-semibold text-slate-600">Cümle Formülü</div>
                  <div className="flex flex-wrap items-center gap-2">
                    {rule.formula.map((part, pIdx) => (
                      <div key={pIdx} className="flex items-center gap-2">
                        <div className={`rounded-xl border px-3 py-2 ${FORMULA_ROLE_STYLES[part.role]}`}>
                          <div className="text-[11px] font-semibold opacity-75">{part.label}</div>
                          <div className="font-mono text-sm font-semibold">{part.example}</div>
                        </div>
                        {pIdx < rule.formula!.length - 1 && (
                          <span className="font-mono text-sm font-bold text-slate-400">+</span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Examples */}
              <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                {rule.examples.map((ex, eIdx) => (
                  <div
                    key={eIdx}
                    className="flex items-start justify-between gap-3 rounded-xl border border-white/80 bg-white p-3.5 shadow-2xs"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-slate-900">{ex.en}</div>
                      <div className="mt-0.5 text-xs text-slate-600">{ex.tr}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        speakEnglish(ex.en, LISTENING_NORMAL_RATE, undefined, undefined, { grade })
                      }
                      aria-label="Örneği sesli dinle"
                      className="shrink-0 rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-emerald-700 cursor-pointer"
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>

              {rule.tip && (
                <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-200/80 bg-white/90 px-3.5 py-2.5 text-xs leading-relaxed text-slate-700">
                  <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                  <span>{rule.tip}</span>
                </div>
              )}
            </section>
          );
        })}
      </div>

      {/* Interactive Dialogue Section with Person A & B Speech Bubbles */}
      {content.dialogue && content.dialogue.lines.length > 0 && (
        <InteractiveDialogueCard grade={grade} dialogue={content.dialogue} />
      )}

      {/* Completion Action */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5">
        <div className="text-sm text-slate-600">
          {completed
            ? 'Bu konu anlatımını tamamladın. Dilediğin zaman tekrar edebilirsin.'
            : 'Kuralları ve diyalogları incelediysen bu adımı tamamlayıp +20 XP kazan.'}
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
          {completed ? 'Tamamlandı (+XP)' : 'Konuyu Tamamladım'}
        </button>
      </div>
    </div>
  );
}
