import { useState } from 'react';
import { Check, Copy, Share2 } from 'lucide-react';

interface ShareResultCardProps {
  title: string;
  shareText: string;
  summaryLine: string;
}

function fallbackCopyText(text: string): boolean {
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', 'true');
    textarea.style.position = 'fixed';
    textarea.style.top = '-9999px';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function ShareResultCard({ title, shareText, summaryLine }: ShareResultCardProps) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'shared'>('idle');

  const copyToClipboard = async (): Promise<boolean> => {
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(shareText);
        return true;
      }
    } catch {
      // fallback below
    }
    return fallbackCopyText(shareText);
  };

  const handleShare = async () => {
    try {
      if (typeof navigator.share === 'function') {
        await navigator.share({
          title,
          text: shareText,
          url: window.location.origin,
        });
        setStatus('shared');
        window.setTimeout(() => setStatus('idle'), 2600);
        return;
      }
    } catch (err) {
      // User cancelled share sheet; do not show false error or overwrite clipboard
      if (err instanceof DOMException && err.name === 'AbortError') {
        return;
      }
      // Otherwise fall through to clipboard copy
    }

    const copied = await copyToClipboard();
    if (copied) {
      setStatus('copied');
      window.setTimeout(() => setStatus('idle'), 2600);
    }
  };

  const handleCopyOnly = async () => {
    const copied = await copyToClipboard();
    if (copied) {
      setStatus('copied');
      window.setTimeout(() => setStatus('idle'), 2600);
    }
  };

  return (
    <section
      aria-label="Başarı sonucunu paylaş"
      className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-xs sm:flex-row sm:items-center sm:px-6"
    >
      <div className="min-w-0">
        <div className="text-sm font-bold text-slate-900">Başarını Paylaş</div>
        <p className="mt-0.5 truncate text-xs text-slate-600 sm:text-sm">{summaryLine}</p>
      </div>

      <div className="flex w-full shrink-0 items-center gap-2 sm:w-auto">
        <button
          type="button"
          onClick={handleCopyOnly}
          aria-label="Sonuç metnini kopyala"
          className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 cursor-pointer whitespace-nowrap"
        >
          {status === 'copied' ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-600" />
              <span className="text-emerald-700">Kopyalandı</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>Kopyala</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={handleShare}
          className="btn-tactile inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-slate-800 sm:flex-initial sm:text-sm cursor-pointer whitespace-nowrap"
        >
          {status === 'shared' ? (
            <>
              <Check className="h-4 w-4 text-emerald-400" />
              <span>Paylaşıldı!</span>
            </>
          ) : status === 'copied' ? (
            <>
              <Check className="h-4 w-4 text-emerald-400" />
              <span>Sonuç Kopyalandı!</span>
            </>
          ) : (
            <>
              <Share2 className="h-4 w-4" />
              <span>Sonucu Paylaş</span>
            </>
          )}
        </button>
      </div>
    </section>
  );
}
