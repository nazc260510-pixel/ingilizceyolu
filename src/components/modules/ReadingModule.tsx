import { useEffect, useState } from 'react';
import { BookOpen, CheckCircle2, KeyRound, Loader2, Volume2, XCircle } from 'lucide-react';
import { useTeacherMode } from '@/src/context/TeacherContext';
import type { GradeLevel, ReadingContent } from '@/src/types/curriculum';
import { LISTENING_NORMAL_RATE, speakEnglish, stopSpeaking } from '@/src/utils/audio';
import { formatBilingualTitle } from '@/src/utils/bilingualTitles';
import { playTone } from '@/src/utils/soundFx';

interface ReadingModuleProps {
  grade?: GradeLevel;
  content: ReadingContent;
  completed: boolean;
  onComplete: () => void;
}

export function ReadingModule({ grade, content, completed, onComplete }: ReadingModuleProps) {
  const { isTeacher } = useTeacherMode();
  const [showTeacherKey, setShowTeacherKey] = useState(false);
  const [activeHint, setActiveHint] = useState<{ word: string; tr: string } | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [isAudioLoading, setIsAudioLoading] = useState(false);

  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, []);

  // Highlight glossary terms safely without raw HTML injection
  const renderHighlightedParagraph = (text: string) => {
    const sorted = [...content.glossary].sort((a, b) => b.word.length - a.word.length);
    if (sorted.length === 0) return text;

    const escaped = sorted.map((g) => g.word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    const regex = new RegExp(`(${escaped.join('|')})`, 'gi');
    const parts = text.split(regex);

    return parts.map((part, idx) => {
      const match = sorted.find((g) => g.word.toLowerCase() === part.toLowerCase());
      if (!match) return <span key={idx}>{part}</span>;
      const isActive = activeHint?.word.toLowerCase() === match.word.toLowerCase();
      return (
        <button
          key={idx}
          type="button"
          onMouseEnter={() => setActiveHint(match)}
          onClick={() => setActiveHint(isActive ? null : match)}
          className={`inline rounded px-1 font-semibold underline decoration-dotted underline-offset-4 transition-colors cursor-pointer ${
            isActive
              ? 'bg-amber-200 text-amber-950 decoration-amber-700'
              : 'bg-amber-50 text-amber-900 decoration-amber-500 hover:bg-amber-100'
          }`}
        >
          {part}
        </button>
      );
    });
  };

  const handleAnswer = (qId: string, optIdx: number, correctIdx: number) => {
    if (answers[qId] !== undefined) return;
    setAnswers((prev) => ({ ...prev, [qId]: optIdx }));
    playTone(optIdx === correctIdx ? 'correct' : 'wrong');
  };

  const allAnswered = content.questions.every((q) => answers[q.id] !== undefined);

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Reading Passage */}
      <div className="space-y-4 lg:col-span-7">
        <article className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-7">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="text-xs font-semibold text-indigo-700">
                Okuma Parçası · {content.levelLabel}
              </div>
              <h2 className="mt-1 font-display text-2xl font-bold text-slate-900">
                {formatBilingualTitle(content.title)}
              </h2>
            </div>

            <button
              type="button"
              disabled={isAudioLoading}
              onClick={() =>
                speakEnglish(
                  content.paragraphs.join(' '),
                  LISTENING_NORMAL_RATE,
                  () => setIsAudioLoading(false),
                  () => setIsAudioLoading(false),
                  {
                    grade,
                    onLoadingChange: setIsAudioLoading,
                    onError: () => setIsAudioLoading(false),
                  }
                )
              }
              className="btn-tactile inline-flex items-center gap-1.5 rounded-xl bg-slate-100 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-200 disabled:opacity-75 cursor-pointer"
            >
              {isAudioLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Hazırlanıyor...
                </>
              ) : (
                <>
                  <Volume2 className="h-4 w-4" />
                  Parçayı Dinle
                </>
              )}
            </button>
          </div>

          <p className="mt-3 text-xs text-slate-500">
            İpucu: Altı çizili kelimelerin üzerine gelerek veya tıklayarak Türkçe anlamını görebilirsin.
          </p>

          <div className="mt-5 space-y-4 text-base leading-[1.8] text-slate-800">
            {content.paragraphs.map((p, idx) => (
              <p key={idx}>{renderHighlightedParagraph(p)}</p>
            ))}
          </div>

          {/* Active Glossary Definition Box */}
          <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50/70 p-4">
            {activeHint ? (
              <div className="flex items-center justify-between gap-3">
                <div>
                  <span className="text-sm font-bold text-amber-950">{activeHint.word}</span>
                  <span className="mx-2 text-amber-500">—</span>
                  <span className="text-sm font-medium text-amber-900">{activeHint.tr}</span>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    speakEnglish(activeHint.word, LISTENING_NORMAL_RATE, undefined, undefined, {
                      grade,
                    })
                  }
                  className="rounded-lg bg-white p-1.5 text-amber-800 hover:bg-amber-100 cursor-pointer"
                >
                  <Volume2 className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2 text-xs font-medium text-amber-900">
                <BookOpen className="h-4 w-4 shrink-0" />
                <span>Kelime anlamı burada görünecek. Metindeki vurgulu kelimelerden birine tıkla.</span>
              </div>
            )}
          </div>
        </article>
      </div>

      {/* Questions Side */}
      <div className="space-y-4 lg:col-span-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-lg font-bold text-slate-900">Okuduğunu Anlama <span className="text-sm font-semibold text-slate-500">/ Reading Comprehension</span></h3>
          {isTeacher && (
            <button
              type="button"
              onClick={() => setShowTeacherKey((v) => !v)}
              className={`btn-tactile inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                showTeacherKey
                  ? 'border-amber-300 bg-amber-100 text-amber-950'
                  : 'border-amber-200 bg-amber-50 text-amber-800 hover:bg-amber-100'
              }`}
            >
              <KeyRound className="h-3.5 w-3.5" />
              <span>{showTeacherKey ? 'Cevapları Gizle' : 'Cevapları Göster'}</span>
            </button>
          )}
        </div>

        {content.questions.map((q, idx) => {
          const picked = answers[q.id];
          const answered = picked !== undefined;
          const isCorrect = picked === q.correctIndex;
          return (
            <div key={q.id} className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="text-sm font-bold text-slate-900">
                {idx + 1}. {q.question}
              </div>
              <div className="mt-3 space-y-2">
                {q.options.map((opt, oIdx) => {
                  const chosen = picked === oIdx;
                  const right = oIdx === q.correctIndex;
                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={answered}
                      onClick={() => handleAnswer(q.id, oIdx, q.correctIndex)}
                      className={`w-full rounded-xl border-2 px-3.5 py-2.5 text-left text-sm font-semibold transition-colors disabled:cursor-default cursor-pointer ${
                        answered && right
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                          : answered && chosen && !right
                          ? 'border-rose-400 bg-rose-50 text-rose-900'
                          : 'border-slate-200 bg-white text-slate-800 hover:border-indigo-400 hover:bg-indigo-50/40'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              {answered && (
                <div className={`mt-3 flex items-start gap-2 text-xs font-medium ${isCorrect ? 'text-emerald-700' : 'text-rose-700'}`}>
                  {isCorrect ? <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" /> : <XCircle className="mt-0.5 h-4 w-4 shrink-0" />}
                  <span>{q.explanationTr}</span>
                </div>
              )}
              {isTeacher && showTeacherKey && (
                <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50/90 px-3 py-2 text-xs text-amber-950">
                  <div className="font-bold">
                    Doğru Cevap: <span className="text-emerald-800">{q.options[q.correctIndex]}</span>
                  </div>
                  <p className="mt-0.5 text-amber-900">{q.explanationTr}</p>
                </div>
              )}
            </div>
          );
        })}

        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <button
            type="button"
            onClick={onComplete}
            className={`btn-tactile flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold cursor-pointer ${
              completed
                ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                : allAnswered
                ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                : 'bg-slate-900 text-white hover:bg-slate-800'
            }`}
          >
            <CheckCircle2 className="h-4 w-4" />
            {completed ? 'Tamamlandı (+XP)' : 'Okumayı Tamamladım'}
          </button>
        </div>
      </div>
    </div>
  );
}
