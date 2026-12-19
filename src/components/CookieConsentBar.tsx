import { useEffect, useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { applyConsent, getSavedConsent } from '@/src/utils/consent';

interface CookieConsentBarProps {
  forceOpen?: boolean;
  onDismissForceOpen?: () => void;
  onOpenCookiesPolicy: () => void;
}

export function CookieConsentBar({
  forceOpen = false,
  onDismissForceOpen,
  onOpenCookiesPolicy,
}: CookieConsentBarProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (forceOpen) {
      setVisible(true);
      return;
    }
    const saved = getSavedConsent();
    if (!saved) {
      setVisible(true);
    }
  }, [forceOpen]);

  const handleChoice = (choice: 'accepted' | 'rejected') => {
    applyConsent(choice);
    setVisible(false);
    onDismissForceOpen?.();
  };

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Çerez Onay ve Gizlilik Tercihleri"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/98 backdrop-blur-md shadow-[0_-6px_24px_-6px_rgba(15,23,42,0.12)]"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-3.5 px-4 py-3.5 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-600 lg:items-center">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 lg:mt-0" />
          <p>
            <strong className="font-semibold text-slate-900">Çerez Tercihleri:</strong>{' '}
            Ders ilerlemeni saklamak için zorunlu teknik depolama kullanılır. Analitik (Google Analytics 4) ve reklam çerezleri varsayılan olarak kapalıdır ve yalnızca açık rızanızla etkinleştirilir.{' '}
            <button
              type="button"
              onClick={onOpenCookiesPolicy}
              className="font-semibold text-emerald-700 underline underline-offset-2 hover:text-emerald-800 cursor-pointer"
            >
              Çerez Politikası
            </button>
          </p>
        </div>

        {/* Equal-prominence Accept and Reject buttons */}
        <div className="grid grid-cols-2 gap-2.5 shrink-0 sm:flex sm:items-center">
          <button
            type="button"
            onClick={() => handleChoice('rejected')}
            className="btn-tactile inline-flex min-h-[40px] items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 whitespace-nowrap cursor-pointer"
          >
            Tümünü Reddet
          </button>
          <button
            type="button"
            onClick={() => handleChoice('accepted')}
            className="btn-tactile inline-flex min-h-[40px] items-center justify-center rounded-xl border border-emerald-600 bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700 whitespace-nowrap cursor-pointer"
          >
            Kabul Et
          </button>
        </div>
      </div>
    </div>
  );
}
