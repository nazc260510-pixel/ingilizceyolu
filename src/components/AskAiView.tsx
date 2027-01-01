import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from 'react';
import {
  AlertCircle,
  Loader2,
  Send,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { GRADES_META } from '@/src/data/curriculumData';
import type { GradeLevel } from '@/src/types/curriculum';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  grade: GradeLevel;
}

const MAX_QUESTION_CHARS = 600;

const QUICK_PROMPTS_BY_LEVEL: Record<'elem' | 'mid', string[]> = {
  elem: [
    "'What is your name?' ne demek?",
    "am, is, are nasıl kullanılır?",
    "'I like apples' cümlesi nasıl olumsuz yapılır?",
    "Renklerle ilgili 3 İngilizce cümle örneği ver.",
  ],
  mid: [
    "Simple Present ile Present Continuous farkı nedir?",
    "should ve must arasındaki farkı örnekle anlat.",
    "'used to' kalıbı nasıl kullanılır?",
    "LGS'de sık çıkan 'because' ve 'so' farkı nedir?",
  ],
};

function renderInlineFormatting(line: string): ReactNode[] {
  const parts = line.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className="font-bold text-slate-900">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return (
        <em key={idx} className="italic text-slate-800">
          {part.slice(1, -1)}
        </em>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

function renderFormattedText(text: string): ReactNode {
  const lines = text.split('\n');
  const blocks: ReactNode[] = [];
  let listItems: string[] = [];

  const flushList = (keyBase: string) => {
    if (listItems.length === 0) return;
    blocks.push(
      <ul key={`list-${keyBase}`} className="my-2 list-disc space-y-1 pl-5 text-slate-700">
        {listItems.map((item, idx) => (
          <li key={idx} className="leading-relaxed">
            {renderInlineFormatting(item)}
          </li>
        ))}
      </ul>
    );
    listItems = [];
  };

  lines.forEach((rawLine, index) => {
    const trimmed = rawLine.trim();
    const bulletMatch = trimmed.match(/^[-*•]\s+(.+)$/);
    if (bulletMatch) {
      listItems.push(bulletMatch[1]);
      return;
    }

    flushList(String(index));

    if (!trimmed) {
      return;
    }

    blocks.push(
      <p key={`p-${index}`} className="leading-relaxed text-slate-700">
        {renderInlineFormatting(trimmed)}
      </p>
    );
  });

  flushList('end');

  return <div className="space-y-2">{blocks}</div>;
}

export function AskAiView() {
  const [selectedGrade, setSelectedGrade] = useState<GradeLevel>(5);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (messages.length > 0 || isLoading) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  }, [messages, isLoading]);

  const sendQuestion = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || isLoading) return;
    if (trimmed.length > MAX_QUESTION_CHARS) {
      setErrorMsg(`Sorunuz en fazla ${MAX_QUESTION_CHARS} karakter olabilir.`);
      return;
    }

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
      grade: selectedGrade,
    };

    const historyPayload = messages.slice(-6).map((m) => ({
      role: m.role,
      text: m.text,
    }));

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setErrorMsg(null);
    setIsLoading(true);

    try {
      const response = await fetch('/api/ask-ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: trimmed,
          grade: selectedGrade,
          history: historyPayload,
        }),
      });

      let data: { answer?: string; error?: string } = {};
      try {
        data = (await response.json()) as { answer?: string; error?: string };
      } catch {
        data = {};
      }

      if (!response.ok || !data.answer) {
        setErrorMsg(
          data.error ||
            'Yapay zekâdan şu anda yanıt alınamadı. Lütfen birkaç saniye sonra tekrar deneyin.'
        );
        return;
      }

      const aiMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        text: data.answer,
        grade: selectedGrade,
      };
      setMessages((prev) => [...prev, aiMsg]);
    } catch {
      setErrorMsg('Sunucuya bağlanılamadı. İnternet bağlantınızı kontrol edip tekrar deneyin.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendQuestion(input);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      void sendQuestion(input);
    }
  };

  const handleClear = () => {
    setMessages([]);
    setErrorMsg(null);
  };

  const quickPrompts =
    selectedGrade <= 4 ? QUICK_PROMPTS_BY_LEVEL.elem : QUICK_PROMPTS_BY_LEVEL.mid;

  return (
    <div id="ask-ai-section" className="animate-fade-up mx-auto max-w-4xl px-4 pb-16 pt-6 sm:px-6 sm:pt-8">
      {/* Header */}
      <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F766E]">
            <Sparkles className="h-4 w-4" />
            <span>İngilizce Öğrenme Asistanı</span>
          </div>
          <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Yapay Zekâya Soru Sor
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            İngilizce kelime, cümle veya gramer sorunu yaz; sınıf seviyene uygun, Türkçe ve örnekli anında yanıt al.
          </p>
        </div>

        {messages.length > 0 && (
          <button
            type="button"
            onClick={handleClear}
            className="btn-tactile inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-600 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700 cursor-pointer"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>Sohbeti Temizle</span>
          </button>
        )}
      </div>

      {/* Main Card */}
      <section className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-xs">
        {/* Grade Selector Strip */}
        <div className="border-b border-slate-100 bg-slate-50/70 px-4 py-3.5 sm:px-6">
          <div className="mb-2 text-xs font-bold text-slate-600">
            Sınıf seviyeni seç (anlatım buna göre ayarlanır):
          </div>
          <div
            className="no-scrollbar flex flex-nowrap items-center gap-1.5 overflow-x-auto pb-0.5 sm:gap-2"
            role="tablist"
            aria-label="Sınıf seviyesi seçimi"
          >
            {GRADES_META.map((meta) => {
              const active = selectedGrade === meta.grade;
              return (
                <button
                  key={meta.grade}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedGrade(meta.grade)}
                  style={
                    active
                      ? { backgroundColor: meta.accentHex, borderColor: meta.accentHex }
                      : undefined
                  }
                  className={`min-h-[36px] shrink-0 whitespace-nowrap rounded-xl border px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                    active
                      ? 'text-white shadow-2xs'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {meta.grade === 8 ? '8. Sınıf (LGS)' : meta.title}
                </button>
              );
            })}
          </div>
        </div>

        {/* Conversation Area */}
        <div className="min-h-[280px] max-h-[520px] overflow-y-auto px-4 py-5 sm:px-6">
          {messages.length === 0 ? (
            <div className="flex flex-col items-center py-6 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-50 text-[#0F766E]">
                <Sparkles className="h-7 w-7" />
              </div>
              <h2 className="mt-4 font-display text-lg font-bold text-slate-900">
                Bugün ne öğrenmek istersin?
              </h2>
              <p className="mt-1 max-w-md text-sm text-slate-600">
                Aşağıya kendi sorunu yazabilir veya hazır örnek sorulardan birine dokunabilirsin.
              </p>

              <div className="mt-5 grid w-full max-w-2xl grid-cols-1 gap-2.5 sm:grid-cols-2">
                {quickPrompts.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    disabled={isLoading}
                    onClick={() => void sendQuestion(prompt)}
                    className="btn-tactile rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-left text-xs font-semibold text-slate-700 transition-colors hover:border-teal-300 hover:bg-teal-50/60 hover:text-[#0F766E] cursor-pointer sm:text-sm"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {messages.map((msg) =>
                msg.role === 'user' ? (
                  <div key={msg.id} className="flex justify-end">
                    <div className="max-w-[85%] rounded-2xl rounded-br-sm bg-[#0F766E] px-4 py-3 text-sm font-medium leading-relaxed text-white shadow-2xs sm:max-w-[75%]">
                      <div className="mb-1 text-[11px] font-semibold text-teal-100">
                        Sen · {msg.grade}. Sınıf
                      </div>
                      <p className="whitespace-pre-wrap">{msg.text}</p>
                    </div>
                  </div>
                ) : (
                  <div key={msg.id} className="flex items-start gap-2.5">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-[#0F766E] ring-1 ring-teal-200/70">
                      <Sparkles className="h-4 w-4" />
                    </div>
                    <div className="max-w-[88%] rounded-2xl rounded-tl-sm border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm shadow-2xs sm:max-w-[80%]">
                      <div className="mb-1.5 text-[11px] font-bold text-[#0F766E]">
                        İngilizce Asistanı
                      </div>
                      {renderFormattedText(msg.text)}
                    </div>
                  </div>
                )
              )}

              {isLoading && (
                <div className="flex items-start gap-2.5">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-[#0F766E] ring-1 ring-teal-200/70">
                    <Loader2 className="h-4 w-4 animate-spin" />
                  </div>
                  <div className="rounded-2xl rounded-tl-sm border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm font-medium text-slate-600">
                    Yapay zekâ sorunuzu analiz ediyor...
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        {/* Error Message */}
        {errorMsg && (
          <div
            role="alert"
            className="mx-4 mb-3 flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-800 sm:mx-6 sm:text-sm"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Composer */}
        <form
          onSubmit={handleSubmit}
          className="border-t border-slate-100 bg-slate-50/70 p-4 sm:px-6"
        >
          <div className="flex items-end gap-2.5">
            <div className="flex-1">
              <label htmlFor="ask-ai-input" className="sr-only">
                İngilizce sorunuzu yazın
              </label>
              <textarea
                id="ask-ai-input"
                rows={2}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                maxLength={MAX_QUESTION_CHARS}
                disabled={isLoading}
                placeholder="Örn: 'She doesn't like milk' neden 'likes' olmuyor?"
                className="w-full resize-none rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 shadow-2xs focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-teal-100 disabled:opacity-70"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              aria-label="Soruyu gönder"
              className="btn-tactile inline-flex h-[48px] shrink-0 items-center justify-center gap-2 rounded-2xl bg-[#0F766E] px-5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#115E59] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              {isLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Send className="h-4 w-4" />
              )}
              <span className="hidden sm:inline">Gönder</span>
            </button>
          </div>
          <div className="mt-2 flex items-center justify-between text-[11px] text-slate-500">
            <span>Enter ile gönder, Shift+Enter ile alt satıra geç.</span>
            <span className="tabular-nums">
              {input.length} / {MAX_QUESTION_CHARS}
            </span>
          </div>
        </form>
      </section>
    </div>
  );
}
