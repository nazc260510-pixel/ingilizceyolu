import { useState } from 'react';
import { Download, Share, Smartphone, X } from 'lucide-react';
import { usePWAInstall } from '@/src/hooks/usePWAInstall';

export function PWAInstallButton() {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        title="İngilizce Akademi'yi cihazına yükle"
        aria-label="Uygulamayı Yükle"
        className="btn-tactile flex items-center gap-1.5 rounded-xl bg-emerald-600 px-2.5 py-2 text-xs font-semibold text-white hover:bg-emerald-700 whitespace-nowrap shrink-0 cursor-pointer sm:px-3"
      >
        <Download className="h-4 w-4 shrink-0" />
        <span className="hidden sm:inline">Yükle</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          title="Ana Ekrana Ekle"
          aria-label="Ana Ekrana Ekle"
          className="flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-2.5 py-2 text-xs font-semibold text-emerald-700 transition-colors hover:bg-emerald-100 whitespace-nowrap shrink-0 cursor-pointer sm:px-3"
        >
          <Smartphone className="h-4 w-4 shrink-0" />
          <span className="hidden sm:inline">Yükle</span>
        </button>

        {showIOSGuide && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
            onClick={() => setShowIOSGuide(false)}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="ios-install-title"
              onClick={(e) => e.stopPropagation()}
              className="animate-pop w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <img
                    src="/pwa-192x192.png"
                    alt="İngilizce Akademi ikonu"
                    className="h-12 w-12 rounded-2xl border border-emerald-100 shadow-sm"
                  />
                  <div>
                    <h3
                      id="ios-install-title"
                      className="font-display text-lg font-bold text-slate-900"
                    >
                      Ana Ekrana Ekle
                    </h3>
                    <p className="text-xs text-slate-500">iPhone / iPad için tam ekran kurulum</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label="Kapat"
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <ol className="mt-5 space-y-3 text-sm text-slate-700">
                <li className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-xs font-bold text-emerald-700">
                    1
                  </span>
                  <span>
                    Safari araç çubuğundaki{' '}
                    <span className="inline-flex items-center gap-1 font-semibold text-slate-900">
                      <Share className="inline h-3.5 w-3.5 text-sky-600" />
                      Paylaş
                    </span>{' '}
                    düğmesine dokun.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-xs font-bold text-emerald-700">
                    2
                  </span>
                  <span>
                    Aşağı kaydırıp <strong className="text-slate-900">Ana Ekrana Ekle</strong>{' '}
                    seçeneğini seç ve <strong className="text-slate-900">Ekle</strong> de.
                  </span>
                </li>
              </ol>

              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="btn-tactile mt-6 w-full rounded-xl bg-emerald-600 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 cursor-pointer"
              >
                Anladım
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
}
