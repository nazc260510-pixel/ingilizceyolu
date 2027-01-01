import {
  ArrowRight,
  BarChart3,
  BookOpen,
  BookText,
  CalendarCheck,
  Sparkles,
} from 'lucide-react';
import type { GradeLevel } from '@/src/types/curriculum';

interface HomeViewProps {
  onSelectGrade: (grade: GradeLevel) => void;
  onOpenVocabulary: () => void;
  onOpenAnalytics: () => void;
  onOpenStories: () => void;
  onOpenContact: () => void;
  onOpenAskAi: () => void;
}

interface ModuleCardItem {
  id: string;
  title: string;
  description: string;
  actionLabel: string;
  icon: typeof BookOpen;
  iconBg: string;
  iconColor: string;
  hoverBorder: string;
  hoverText: string;
  onClick: () => void;
}

export function HomeView({
  onSelectGrade,
  onOpenVocabulary,
  onOpenAnalytics,
  onOpenStories,
  onOpenContact,
  onOpenAskAi,
}: HomeViewProps) {
  const modules: ModuleCardItem[] = [
    {
      id: 'vocabulary',
      title: 'Üniteler & Kelimeler',
      description: 'Konu anlatımları ve sesli kelime pratikleri',
      actionLabel: 'Çalışmaya Geç',
      icon: BookOpen,
      iconBg: 'bg-emerald-50',
      iconColor: 'text-emerald-700',
      hoverBorder: 'hover:border-emerald-300',
      hoverText: 'group-hover:text-emerald-700',
      onClick: onOpenVocabulary,
    },
    {
      id: 'analytics',
      title: 'Ünite Testleri & Analiz',
      description: 'Açıklamalı sorular ve konu başarı raporu',
      actionLabel: 'Raporu & Testleri Aç',
      icon: BarChart3,
      iconBg: 'bg-sky-50',
      iconColor: 'text-sky-700',
      hoverBorder: 'hover:border-sky-300',
      hoverText: 'group-hover:text-sky-700',
      onClick: onOpenAnalytics,
    },
    {
      id: 'stories',
      title: 'İngilizce Hikaye Kitapları',
      description: 'Seviyeye uygun okuma kitapları ve sözlük',
      actionLabel: 'Kitaplığa Git',
      icon: BookText,
      iconBg: 'bg-amber-50',
      iconColor: 'text-amber-700',
      hoverBorder: 'hover:border-amber-300',
      hoverText: 'group-hover:text-amber-700',
      onClick: onOpenStories,
    },
    {
      id: 'contact',
      title: 'Birebir Özel Ders & İletişim',
      description: 'Birebir özel ders bilgi ve iletişim',
      actionLabel: 'İletişime Geç',
      icon: CalendarCheck,
      iconBg: 'bg-teal-50',
      iconColor: 'text-[#0F766E]',
      hoverBorder: 'hover:border-teal-300',
      hoverText: 'group-hover:text-[#0F766E]',
      onClick: onOpenContact,
    },
  ];

  return (
    <div className="animate-fade-up mx-auto flex max-w-5xl flex-col px-4 pb-16 pt-8 sm:px-6 sm:pt-12 lg:pt-16">
      {/* Clean & Focused Hero Section with Restored Illustration */}
      <section className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="mx-auto max-w-2xl text-center lg:col-span-6 lg:mx-0 lg:text-left">
          <h1 className="font-display text-3xl font-bold leading-[1.18] tracking-tight text-slate-900 [text-wrap:balance] sm:text-4xl lg:text-[40px]">
            İngilizceyi Ezberleme, Keşfederek Öğren!
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:mt-5 sm:text-lg lg:mx-0">
            Oyunlarla pratik yap, testlerle kendini dene!
          </p>

          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-3 lg:justify-start">
            <button
              type="button"
              onClick={() => onSelectGrade(2)}
              className="btn-tactile inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-5 py-3 font-display text-sm font-bold text-white shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#115E59] hover:shadow-md whitespace-nowrap cursor-pointer sm:w-auto sm:text-[15px]"
            >
              <span>Hemen Çalışmaya Başla</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </button>

            <button
              type="button"
              onClick={onOpenContact}
              className="btn-tactile inline-flex min-h-[48px] w-full items-center justify-center rounded-xl border border-slate-200 bg-white px-5 py-3 font-display text-sm font-bold text-slate-800 shadow-2xs transition-all duration-150 hover:-translate-y-0.5 hover:border-slate-300 hover:bg-slate-50 whitespace-nowrap cursor-pointer sm:w-auto sm:text-[15px]"
            >
              <span>Birebir Özel Ders &amp; İletişim</span>
            </button>
          </div>
        </div>

        <div className="mx-auto w-full max-w-xl lg:col-span-6 lg:max-w-none">
          <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm">
            <img
              src="/assets/aistudio/IMG_4664_924046e3.jpeg"
              alt="İngilizce Akademi öğrenme yolu, renkli öğrenme taşları, ABC konuşma balonları, kulaklıklar, parlak kemer kapı ve kitaplar üzerindeki yeşil baykuş maskot"
              width={961}
              height={629}
              className="block h-auto w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Hairline Section Separation */}
      <div aria-hidden="true" className="my-10 h-px w-full bg-slate-200/80 sm:my-12" />

      {/* 2x2 Equal-Height Main Module Cards */}
      <section aria-label="Ana platform bölümleri">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
          {modules.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={item.onClick}
                className={`group flex h-full flex-col justify-between rounded-2xl border border-slate-200/85 bg-white p-6 text-left shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] focus-visible:ring-offset-2 sm:p-7 ${item.hoverBorder}`}
              >
                <div>
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl ${item.iconBg} ${item.iconColor}`}
                  >
                    <Icon className="h-6 w-6" strokeWidth={2} />
                  </div>

                  <h2
                    className={`mt-5 font-display text-lg font-bold tracking-tight text-slate-900 transition-colors sm:text-xl ${item.hoverText}`}
                  >
                    {item.title}
                  </h2>

                  <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-1.5 text-sm font-semibold text-slate-700 transition-colors group-hover:text-slate-950">
                  <span>{item.actionLabel}</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Compact Ask AI Assistant Entry Card */}
      <section aria-label="Yapay zekâ asistanı" className="mt-6">
        <button
          type="button"
          onClick={onOpenAskAi}
          className="group flex w-full flex-col items-start justify-between gap-4 rounded-2xl border border-slate-200/85 bg-white p-6 text-left shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-300 hover:shadow-md cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] focus-visible:ring-offset-2 sm:flex-row sm:items-center sm:p-7"
        >
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-[#0F766E]">
              <Sparkles className="h-6 w-6" strokeWidth={2} />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold tracking-tight text-slate-900 transition-colors group-hover:text-[#0F766E] sm:text-xl">
                Yapay Zekâya Soru Sor
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                İngilizce kelime, cümle veya gramer sorunu yaz; sınıf seviyene uygun, Türkçe ve örnekli anında yanıt al.
              </p>
            </div>
          </div>

          <div className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#0F766E] transition-colors group-hover:text-[#115E59]">
            <span>Soru Sor</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </div>
        </button>
      </section>
    </div>
  );
}
