import { useRef, useState } from 'react';
import {
  ArrowDown,
  BookOpenCheck,
  ChevronDown,
  Compass,
  GraduationCap,
  HelpCircle,
  Laptop,
  Mail,
  ShieldCheck,
  Sparkles,
  Target,
} from 'lucide-react';
import {
  CONTACT_DESCRIPTION,
  CONTACT_TITLE,
  ContactForm,
} from '@/src/components/LegalModal';
import { TutoringCalendar } from '@/src/components/TutoringCalendar';

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'platform',
    question: 'Dersler nasıl ve hangi platformda işleniyor?',
    answer:
      'Derslerimiz ekran paylaşımı ile Zoom veya Google Meet üzerinden, doğrudan kendi sitemizdeki etkileşimli ders tahtası, sesli kelime kartları ve çizim kalemi araçları kullanılarak birebir ve uygulamalı olarak işleniyor.',
  },
  {
    id: 'books',
    question: 'Ekstra kitap almamız gerekiyor mu?',
    answer:
      'Hayır. Ekstra kitap veya yardımcı kaynak masrafı yapmanıza gerek yoktur; 2–8. sınıf tüm konu anlatımları, diyaloglar, kelime oyunları ve ünite testleri sitemizde ücretsiz ve eksiksiz olarak sunulmaktadır.',
  },
  {
    id: 'duration',
    question: 'Ders süresi kaç dakika ve ödev takibi nasıl yapılıyor?',
    answer:
      'Her ders 40 dakika sürmektedir. Ders sonrasında öğrencilerimize yine bu platform üzerinden ilgili ünitenin testleri, kelime kartları ve Hata Defterim tekrarları ile pekiştirme ve düzenli ödev takibi yapılır.',
  },
  {
    id: 'trial',
    question: 'Tanışma dersi ve seviye tespiti için nasıl başvurabilirim?',
    answer:
      'Aşağıdaki iletişim formuna öğrencinin sınıfını ve müsait olduğunuz zamanı yazmanız yeterlidir. Talebiniz bize ulaştıktan sonra en kısa sürede sizinle iletişime geçilir.',
  },
];

const APPOINTMENT_LINE_REGEX =
  /^Merhaba,\s+.+?\s+-\s+Saat\s+\d{1,2}:\d{2}\s+için online özel ders \/ tanışma dersi randevu talebi oluşturmak istiyorum\.\s*(?:Öğrencinin sınıfı ve iletişim bilgim:\s*)?/;

export function ContactView() {
  const [openFaqId, setOpenFaqId] = useState<string | null>('platform');
  const [contactMessage, setContactMessage] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const scrollToForm = () => {
    const el = document.getElementById('randevu-formu');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectAppointment = (formattedDate: string, timeSlot: string) => {
    const newHeader = `Merhaba, ${formattedDate} - Saat ${timeSlot} için online özel ders / tanışma dersi randevu talebi oluşturmak istiyorum. Öğrencinin sınıfı ve iletişim bilgim: `;

    setContactMessage((prev) => {
      if (!prev.trim()) {
        return newHeader;
      }
      if (APPOINTMENT_LINE_REGEX.test(prev)) {
        const rest = prev.replace(APPOINTMENT_LINE_REGEX, '');
        return `${newHeader}${rest}`;
      }
      return `${newHeader}\n${prev}`;
    });

    const formSection = document.getElementById('randevu-formu');
    if (formSection) {
      formSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    window.setTimeout(() => {
      const textarea = textareaRef.current;
      if (textarea) {
        textarea.focus({ preventScroll: true });
        const len = textarea.value.length;
        textarea.setSelectionRange(len, len);
      }
    }, 350);
  };

  return (
    <div className="animate-fade-up mx-auto max-w-4xl px-4 pb-16 pt-6 sm:px-6 sm:pt-8">
      {/* Page Title */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F766E]">
            <Mail className="h-4 w-4" />
            <span>İletişim & Özel Ders</span>
          </div>
          <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            {CONTACT_TITLE}
          </h1>
        </div>

        <button
          type="button"
          onClick={scrollToForm}
          className="btn-tactile inline-flex self-start sm:self-auto items-center gap-1.5 rounded-xl bg-[#0F766E] px-4 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-[#115E59] transition-colors cursor-pointer"
        >
          <span>Randevu Formuna Geç</span>
          <ArrowDown className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Corporate Parent Info & System Presentation Area */}
      <div className="mb-8 space-y-6">
        {/* 1. Dijital Platform ve Ders İşleyiş Kartı */}
        <section className="overflow-hidden rounded-3xl border border-teal-200/80 bg-gradient-to-br from-white via-teal-50/35 to-emerald-50/50 p-5 shadow-xs sm:p-7">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#0F766E] text-white shadow-xs">
              <Laptop className="h-6 w-6" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-teal-200 bg-teal-50 px-2.5 py-0.5 text-[11px] font-bold text-[#0F766E]">
                <Sparkles className="h-3 w-3" />
                <span>Özel Ders Bilgi ve Sistem Tanıtımı</span>
              </div>
              <h2 className="mt-2 font-display text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
                Dijital Platform ve Etkileşimli Ders İşleyişi
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-700 sm:text-base">
                <span className="font-semibold text-slate-900">
                  Ekstra kitap veya kaynak masrafı olmadan, tüm konular, kelime oyunları ve ünite testleri bu platform üzerinden etkileşimli olarak işlenir.
                </span>{' '}
                Öğrencimiz ders boyunca ekran başında pasif dinleyici değil; aktif çözen, dinleyen ve konuşan konumundadır.
              </p>

              <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
                <div className="rounded-2xl border border-slate-200/80 bg-white/90 px-3.5 py-3">
                  <div className="text-xs font-bold text-[#0F766E]">Sıfır Kaynak Masrafı</div>
                  <div className="mt-0.5 text-xs text-slate-600">
                    Tüm ünite notları, sesli kartlar ve testler tek platformda ücretsiz hazır.
                  </div>
                </div>
                <div className="rounded-2xl border border-slate-200/80 bg-white/90 px-3.5 py-3">
                  <div className="text-xs font-bold text-[#0F766E]">Canlı Akıllı Tahta</div>
                  <div className="mt-0.5 text-xs text-slate-600">
                    Ders Modu çizim kalemleriyle cümle analizi ve diyalog pratiği.
                  </div>
                </div>
                <div className="rounded-2xl border border-slate-200/80 bg-white/90 px-3.5 py-3">
                  <div className="text-xs font-bold text-[#0F766E]">Anlık Ölçme & Takip</div>
                  <div className="mt-0.5 text-xs text-slate-600">
                    Hata Defterim ve konu analizleriyle eksik kazanımların takibi.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Eğitim Yol Haritası (2–8. Sınıf ve LGS) */}
        <section className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-xs sm:p-7">
          <div className="mb-4 flex items-center gap-2.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-[#0F766E]">
              <Compass className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">
                Eğitim Yol Haritası (2–8. Sınıf ve LGS)
              </h2>
              <p className="text-xs text-slate-500">
                MEB müfredatına %100 uyumlu, sınıf düzeyine göre kademeli ve oyunlaştırılmış ders sistemi
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {/* Primary School */}
            <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/40 p-4">
              <div className="flex items-center justify-between gap-2">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800">
                  <BookOpenCheck className="h-4 w-4 text-emerald-600" />
                  <span>İlkokul Kademesi (2–4. Sınıf)</span>
                </div>
                <span className="rounded-md bg-white px-2 py-0.5 text-[11px] font-bold text-emerald-700 border border-emerald-200">
                  30 MEB Ünitesi
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-700 sm:text-sm">
                İngilizceyi sevdirmeye ve kalıcı temel atmaya odaklıdır. Sesli 3D kelime kartları, diyaloglar ve oyunlaştırılmış eşleştirme etkinlikleriyle dinleme–konuşma alışkanlığı kazandırılır.
              </p>
            </div>

            {/* Middle School & LGS */}
            <div className="rounded-2xl border border-amber-200/80 bg-amber-50/40 p-4">
              <div className="flex items-center justify-between gap-2">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-900">
                  <Target className="h-4 w-4 text-[#D97706]" />
                  <span>Ortaokul & LGS (5–8. Sınıf)</span>
                </div>
                <span className="rounded-md bg-white px-2 py-0.5 text-[11px] font-bold text-[#D97706] border border-amber-200">
                  40 MEB Ünitesi
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-700 sm:text-sm">
                Okul yazılılarına güçlü takviye sağlar; 8. sınıfta yeni nesil LGS paragraf, diyalog tamamlama, grafik okuma ve süreli deneme sınavı stratejileriyle tam sınav başarısı hedeflenir.
              </p>
            </div>
          </div>
        </section>

        {/* 3. Sıkça Sorulan Sorular (SSS - Akordiyon Menü) */}
        <section className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-xs sm:p-7">
          <div className="mb-4 flex items-center gap-2.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-[#0F766E]">
              <HelpCircle className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">
                Sıkça Sorulan Sorular (SSS)
              </h2>
              <p className="text-xs text-slate-500">
                Velilerimizin özel ders işleyişi hakkında en sık merak ettiği konular
              </p>
            </div>
          </div>

          <div className="divide-y divide-slate-100 rounded-2xl border border-slate-200/80 bg-slate-50/40">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id} className="transition-colors">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                    className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left text-sm font-bold text-slate-900 hover:bg-white/80 transition-colors cursor-pointer sm:px-5 sm:py-4"
                  >
                    <span className="leading-snug">{item.question}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#0F766E]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="animate-fade-up border-t border-slate-100 bg-white px-4 py-3.5 text-xs leading-relaxed text-slate-700 sm:px-5 sm:text-sm">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Interactive Tutoring Availability & Appointment Request Calendar */}
      <TutoringCalendar onSelectAppointment={handleSelectAppointment} />

      {/* Preserved Single-Message Privacy-Focused Contact & Appointment Form */}
      <section
        id="randevu-formu"
        className="scroll-mt-20 rounded-3xl border border-slate-200 bg-white p-5 shadow-xs sm:p-8"
      >
        <div className="mb-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#0F766E]">
          <GraduationCap className="h-4 w-4" />
          <span>Tanışma Dersi & Birebir Randevu Başvurusu</span>
        </div>

        <p className="mb-6 text-sm leading-relaxed text-slate-700 sm:text-base">
          {CONTACT_DESCRIPTION}
        </p>

        <ContactForm
          externalMessage={contactMessage}
          onExternalMessageChange={setContactMessage}
          textareaRef={textareaRef}
        />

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
