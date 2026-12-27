import { ArrowRight, GraduationCap } from 'lucide-react';

interface TutoringSupportCardProps {
  onOpenContact: () => void;
}

export function TutoringSupportCard({ onOpenContact }: TutoringSupportCardProps) {
  return (
    <section
      aria-label="Birebir özel ders desteği"
      className="mt-8 flex flex-col items-start justify-between gap-5 rounded-3xl border border-emerald-200 bg-gradient-to-br from-emerald-50 via-white to-slate-50 p-6 shadow-xs sm:flex-row sm:items-center sm:p-7"
    >
      <div className="flex items-start gap-4 min-w-0">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-600 text-white shadow-xs">
          <GraduationCap className="h-6 w-6" />
        </div>
        <div className="min-w-0">
          <div className="text-xs font-bold uppercase tracking-wider text-emerald-700">
            Birebir Rehberlik
          </div>
          <h3 className="mt-1 font-display text-lg font-bold leading-snug text-slate-900 sm:text-xl">
            Eksik kaldığın konularda birebir rehberlik ve özel ders desteği almak ister misin?
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
            2. sınıftan 8. sınıf LGS’ye kadar seviyene özel ders planı ve randevu bilgisi için hemen ulaşabilirsin.
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={onOpenContact}
        className="btn-tactile inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-emerald-700 sm:w-auto cursor-pointer whitespace-nowrap"
      >
        <span>Ücretsiz Tanışma / Bilgi Al</span>
        <ArrowRight className="h-4 w-4" />
      </button>
    </section>
  );
}
