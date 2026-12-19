import { useEffect, useState } from 'react';
import { ShieldCheck } from 'lucide-react';

const COOKIE_STORAGE_KEY = 'ingilizceakademi_cookie_notice_v1';

interface CookieConsentBarProps {
  onOpenPrivacy: () => void;
}

export function CookieConsentBar({ onOpenPrivacy }: CookieConsentBarProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const accepted = window.localStorage.getItem(COOKIE_STORAGE_KEY);
      if (!accepted) {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }
  }, []);

  const handleAccept = () => {
    try {
      window.localStorage.setItem(COOKIE_STORAGE_KEY, 'accepted');
    } catch {
      // Ignore storage quota or restricted-mode errors
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Çerez Bilgilendirme"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur-md shadow-[0_-4px_20px_-6px_rgba(15,23,42,0.08)]"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-600 sm:items-center">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 sm:mt-0" />
          <p>
            <strong className="font-semibold text-slate-800">Çerez Bilgilendirme:</strong>{' '}
            Ders ilerlemeni saklamak için yalnızca zorunlu tarayıcı depolaması kullanılır; çocuklara yönelik içerik nedeniyle kişiselleştirilmiş reklamlar kapalıdır.{' '}
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="font-semibold text-emerald-700 underline underline-offset-2 hover:text-emerald-800 cursor-pointer"
            >
              Detaylı Bilgi (KVKK &amp; Gizlilik)
            </button>
          </p>
        </div>
        <button
          type="button"
          onClick={handleAccept}
          className="btn-tactile shrink-0 self-end rounded-xl bg-emerald-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700 cursor-pointer sm:self-center"
        >
          Anladım
        </button>
      </div>
    </div>
  );
}
