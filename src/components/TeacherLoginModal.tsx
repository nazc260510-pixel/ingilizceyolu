import { useEffect, useRef, useState } from 'react';
import { Eye, EyeOff, Lock, ShieldCheck, X } from 'lucide-react';
import { verifyTeacherCode } from '@/src/utils/teacherAuth';

interface TeacherLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function TeacherLoginModal({ isOpen, onClose, onSuccess }: TeacherLoginModalProps) {
  const [code, setCode] = useState('');
  const [showCode, setShowCode] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!isOpen) {
      setCode('');
      setError(null);
      setShowCode(false);
      return;
    }
    const t = window.setTimeout(() => inputRef.current?.focus(), 60);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (verifyTeacherCode(code)) {
      setError(null);
      setCode('');
      onSuccess();
    } else {
      setError('Hatalı öğretmen kodu. Lütfen 4 haneli şifreyi tekrar deneyin.');
      inputRef.current?.focus();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="teacher-login-title"
    >
      <div
        className="fixed inset-0 bg-slate-950/60 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="animate-pop relative z-10 w-full max-w-sm rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-[#0F766E] ring-1 ring-emerald-200/80">
              <Lock className="h-5 w-5" />
            </div>
            <div>
              <h2
                id="teacher-login-title"
                className="font-display text-lg font-bold text-slate-900"
              >
                Öğretmen Girişi
              </h2>
              <p className="text-xs text-slate-500">
                Akıllı tahta ve ders içi araçlar
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Kapat"
            className="flex h-8 w-8 items-center justify-center rounded-xl text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label
              htmlFor="teacher-pin-input"
              className="block text-xs font-semibold text-slate-700"
            >
              4 Haneli Öğretmen Kodu
            </label>
            <div className="relative mt-1.5">
              <input
                ref={inputRef}
                id="teacher-pin-input"
                type={showCode ? 'text' : 'password'}
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={8}
                value={code}
                onChange={(e) => {
                  setCode(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="••••"
                className="w-full rounded-xl border border-slate-300 bg-slate-50 py-3 pl-4 pr-11 text-center font-mono text-lg font-bold tracking-[0.35em] text-slate-900 placeholder:tracking-[0.35em] focus:border-[#0F766E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-100"
              />
              <button
                type="button"
                onClick={() => setShowCode((s) => !s)}
                aria-label={showCode ? 'Kodu gizle' : 'Kodu göster'}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
              >
                {showCode ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {error && (
            <div
              role="alert"
              className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-700"
            >
              {error}
            </div>
          )}

          <div className="flex items-center justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              Vazgeç
            </button>
            <button
              type="submit"
              disabled={!code.trim()}
              className="btn-tactile inline-flex items-center gap-1.5 rounded-xl bg-[#0F766E] px-5 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-[#115E59] disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
            >
              <ShieldCheck className="h-4 w-4" />
              Giriş Yap
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
