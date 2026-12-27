import { Mail, ShieldCheck } from 'lucide-react';
import {
  CONTACT_DESCRIPTION,
  CONTACT_TITLE,
  ContactForm,
} from '@/src/components/LegalModal';

export function ContactView() {
  return (
    <div className="mx-auto max-w-3xl px-4 pb-16 pt-6 sm:px-6 sm:pt-8">
      <div className="mb-6">
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
          <Mail className="h-4 w-4" />
          <span>İletişim & Özel Ders</span>
        </div>
        <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          {CONTACT_TITLE}
        </h1>
      </div>

      <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xs sm:p-8">
        <p className="mb-6 text-sm leading-relaxed text-slate-700 sm:text-base">
          {CONTACT_DESCRIPTION}
        </p>

        <ContactForm />

        <div className="mt-6 flex items-start gap-2.5 rounded-2xl border border-emerald-200/80 bg-emerald-50/70 p-4 text-xs leading-relaxed text-emerald-900">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
          <span>
            Form yalnızca güvenli mesaj iletimi amacıyla çalışır; sitemizde üyelik veya kişisel veri depolama yapılmaz.
          </span>
        </div>
      </section>
    </div>
  );
}
