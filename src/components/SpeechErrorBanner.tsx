import { useEffect, useState } from 'react';
import { AlertCircle, X } from 'lucide-react';

export function SpeechErrorBanner() {
  const [errorCode, setErrorCode] = useState<string | null>(null);

  useEffect(() => {
    const onError = (event: Event) => {
      const code = (event as CustomEvent<string>).detail || 'unknown';
      setErrorCode(code);
    };
    const onClear = () => setErrorCode(null);

    window.addEventListener('ia-tts-error', onError);
    window.addEventListener('ia-tts-clear', onClear);
    return () => {
      window.removeEventListener('ia-tts-error', onError);
      window.removeEventListener('ia-tts-clear', onClear);
    };
  }, []);

  if (!errorCode) return null;

  return (
    <div
      role="alert"
      className="fixed bottom-4 left-1/2 z-[60] flex w-[calc(100%-2rem)] max-w-md -translate-x-1/2 items-center gap-2.5 rounded-2xl border border-rose-300 bg-rose-600 px-4 py-3 text-sm font-semibold text-white shadow-xl"
    >
      <AlertCircle className="h-5 w-5 shrink-0" />
      <span className="min-w-0 flex-1 break-words">
        Seslendirme hatası: <code className="rounded bg-rose-800/70 px-1.5 py-0.5 font-mono text-xs">{errorCode}</code>
      </span>
      <button
        type="button"
        onClick={() => setErrorCode(null)}
        aria-label="Hata mesajını kapat"
        className="rounded-lg p-1 text-white/90 transition-colors hover:bg-rose-700 hover:text-white cursor-pointer"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
