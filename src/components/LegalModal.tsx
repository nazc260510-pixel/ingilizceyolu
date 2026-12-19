import { useEffect, useState, type FormEvent } from 'react';
import { BookOpen, CheckCircle2, FileText, Loader2, Mail, Send, ShieldCheck, X } from 'lucide-react';

export type LegalPageId = 'about' | 'privacy' | 'terms' | 'contact';

interface LegalModalProps {
  activePage: LegalPageId | null;
  onSelectPage: (page: LegalPageId) => void;
  onClose: () => void;
}

interface LegalSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

interface LegalDocument {
  id: LegalPageId;
  title: string;
  shortLabel: string;
  updatedAt: string;
  icon: typeof ShieldCheck;
  sections: LegalSection[];
}

const LEGAL_DOCUMENTS: LegalDocument[] = [
  {
    id: 'about',
    title: 'Hakkımızda',
    shortLabel: 'Hakkımızda',
    updatedAt: 'Son güncelleme: 2026',
    icon: BookOpen,
    sections: [
      {
        heading: 'Misyonumuz',
        paragraphs: [
          'İngilizce Akademi; ilkokul ve ortaokul öğrencilerinin (2, 3, 4, 5, 6, 7 ve 8. sınıflar) İngilizceyi sevmesini, eğlenerek tekrar yapmasını ve okul sınavları ile LGS’ye güvenli bir şekilde hazırlanmasını amaçlayan ücretsiz bir çevrimiçi eğitim platformudur.',
          'Tüm içerikler; MEB İngilizce öğretim programındaki resmi ünite sırası esas alınarak hazırlanmış konu anlatımları, sesli kelime kartları, eşleştirme oyunları, boşluk doldurma, dinleme, konuşma, okuma, yazma ve çoktan seçmeli test modüllerinden oluşur.',
        ],
      },
      {
        heading: 'Üyelik Gerektirmeyen Güvenli Öğrenme',
        paragraphs: [
          'Öğrencilerin ve velilerin gizliliğini öncelik kabul ediyoruz. Platformumuzda hesap oluşturma, kullanıcı adı, parola, ad-soyad veya kimlik bilgisi girişi zorunluluğu bulunmaz. Kazanılan XP puanları, günlük çalışma serisi, rozetler ve ünite ilerlemeleri yalnızca kullanıcının kendi cihazındaki tarayıcı depolama alanında (localStorage) tutulur.',
        ],
      },
      {
        heading: 'Aile Dostu Yayın Anlayışı',
        paragraphs: [
          'İngilizce Akademi, çocuklara ve genç öğrencilere yönelik bir eğitim platformudur. Sayfalarda rahatsız edici, yaşa uygun olmayan veya çocukları hedefleyen davranışsal reklam içeriklerine yer verilmez; reklam gösterimi yapılması hâlinde yalnızca genel, içerik odaklı ve aile dostu reklamlar tercih edilir.',
        ],
      },
    ],
  },
  {
    id: 'privacy',
    title: 'Gizlilik Politikası ve KVKK Aydınlatma Metni',
    shortLabel: 'Gizlilik ve KVKK',
    updatedAt: 'Son güncelleme: 2026',
    icon: ShieldCheck,
    sections: [
      {
        heading: '1. Veri Sorumlusu ve Kapsam',
        paragraphs: [
          'İşbu Gizlilik Politikası ve Aydınlatma Metni, 6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) m. 10, Çocukların Çevrimiçi Gizliliğini Koruma Yasası (“COPPA”) ilkeleri ve Google AdSense çocuklara yönelik içerik politikaları kapsamında İngilizce Akademi ziyaretçilerini, öğrencileri ve velilerini bilgilendirmek amacıyla hazırlanmıştır.',
        ],
      },
      {
        heading: '2. Toplanan Veriler ve Yerel Depolama (localStorage)',
        paragraphs: [
          'İngilizce Akademi’de üyelik veya kayıt sistemi bulunmamaktadır. Ad, soyad, e-posta, telefon numarası, T.C. kimlik numarası veya kesin konum gibi doğrudan kimlik belirleyici kişisel veriler platformumuz tarafından talep edilmez ve kendi sunucularımızda saklanmaz.',
        ],
        bullets: [
          'Ders ilerlemesi, XP puanları, günlük çalışma serisi, rozetler, öğrenilen kelimeler ve çerez bilgilendirme tercihi yalnızca kullanıcının kendi cihazında tarayıcı yerel depolama alanında (localStorage) tutulur.',
          'Konuşma pratiği modülünde istenen mikrofon izni, yalnızca kullanıcının kendi açık onayıyla telaffuz kontrolü amacıyla tarayıcı içi SpeechRecognition API üzerinden anlık olarak kullanılır; ses kayıtları sunucularımıza gönderilmez, depolanmaz veya üçüncü kişilerle paylaşılmaz.',
          'Kullanıcılar diledikleri zaman tarayıcı ayarlarından veya uygulama içi “Rozetler > İlerlemeyi Sıfırla” seçeneğinden yerel olarak saklanan tüm ilerleme verilerini kalıcı olarak silebilir.',
        ],
      },
      {
        heading: '3. Çocukların Çevrimiçi Gizliliği (COPPA Uyumluluğu)',
        paragraphs: [
          'Platformumuz 2–8. sınıf öğrencilerine yönelik eğitim materyalleri sunduğundan 13 yaş altı çocukların gizliliği konusunda azami hassasiyet gösterilir. COPPA standartları doğrultusunda:',
        ],
        bullets: [
          'Çocuklardan bilerek ve isteyerek ad, adres, e-posta veya başka bir kişisel bilgi toplanmaz.',
          'Çocukların çevrimiçi davranışları profillenmez, ilgi alanlarına göre takip edilmez ve yeniden pazarlama (remarketing) listelerine eklenmez.',
          'Ebeveynler ve yasal veliler, cihazlarındaki tarayıcı ayarlarını kullanarak çerezleri ve yerel depolama verilerini her zaman denetleyebilir veya temizleyebilir.',
        ],
      },
      {
        heading: '4. Google AdSense ve Kişiselleştirilmemiş Reklam Politikası',
        paragraphs: [
          'Sitemizde çocuklara ve genç öğrencilere yönelik eğitim içeriği bulunduğundan Google AdSense ve ilgili yayıncı politikaları uyarınca kişiselleştirilmiş (hedefli / ilgi alanına dayalı) reklamlar tamamen kapalıdır.',
          'Platformda üçüncü taraf reklam gösterimi aktif edilmesi durumunda reklamlar yalnızca çocuklara yönelik içerik etiketlemesi (child-directed treatment) kapsamında, kullanıcı profili oluşturulmadan ve yalnızca genel, içerikle uyumlu ve aile dostu (non-personalized / contextual) biçimde yayınlanır. Ayrıca Google’ın üçüncü taraf çerez kullanımı ve reklam tercihleri hakkında detaylı bilgiye Google Gizlilik ve Şartlar sayfasından ulaşılabilir.',
        ],
      },
      {
        heading: '5. Çerezler ve Üçüncü Taraf Hizmetler',
        paragraphs: [
          'Sitemizde uygulamanın temel çalışması, çevrimdışı önbellekleme (PWA Service Worker), yazı tipi yükleme (Google Fonts) ve ilerleme kaydı için zorunlu yerel depolama/önbellek teknolojileri kullanılmaktadır. Ziyaretçilerin reklam amaçlı davranışsal takibi yapılmaz.',
        ],
      },
      {
        heading: '6. KVKK Kapsamındaki Haklarınız (Madde 11)',
        paragraphs: [
          '6698 sayılı KVKK’nın 11. maddesi uyarınca veri sahipleri ve yasal temsilcileri; kişisel verilerinin işlenip işlenmediğini öğrenme, işlenmişse buna ilişkin bilgi talep etme, işlenme amacını öğrenme, yurt içi veya yurt dışında aktarılan üçüncü kişileri bilme, eksik veya yanlış işlenmişse düzeltilmesini ve şartları oluştuğunda silinmesini veya yok edilmesini isteme haklarına sahiptir. Bu kapsamdaki başvurularınızı İletişim bölümündeki kanal üzerinden iletebilirsiniz.',
        ],
      },
    ],
  },
  {
    id: 'terms',
    title: 'Kullanım Koşulları ve Telif Hakları',
    shortLabel: 'Kullanım ve Telif',
    updatedAt: 'Son güncelleme: 2026',
    icon: FileText,
    sections: [
      {
        heading: '1. Genel Koşullar ve Eğitim Amacı',
        paragraphs: [
          'İngilizce Akademi web sitesini ve kurulabilir mobil web uygulamasını (PWA) ziyaret ederek işbu kullanım koşullarını kabul etmiş sayılırsınız. Platformda sunulan tüm dersler, açıklamalar, alıştırmalar ve testler yalnızca bireysel eğitim ve okul derslerine yardımcı çalışma amacıyla ücretsiz olarak sunulmaktadır.',
        ],
      },
      {
        heading: '2. Telif Hakları ve Fikri Mülkiyet',
        paragraphs: [
          'Platformun arayüz tasarımı, yazılım kodları, derleme düzeni, özgün görselleri, alıştırma kurguları ve yazılı metinleri İngilizce Akademi’ye aittir ve 5846 sayılı Fikir ve Sanat Eserleri Kanunu kapsamında korunmaktadır.',
          'İçeriklerin ticari amaçla kopyalanması, kaynak gösterilmeksizin çoğaltılması, başka bir platformda yayınlanması veya izinsiz dağıtılması yasaktır. Öğretmenler ve öğrenciler dersleri sınıf içi veya bireysel eğitim amaçlı ücretsiz olarak kullanabilir.',
        ],
      },
      {
        heading: '3. MEB Müfredatı Referansı',
        paragraphs: [
          'Sitede yer alan sınıf düzeyleri ve ünite başlıkları, Millî Eğitim Bakanlığı (MEB) İngilizce Dersi Öğretim Programı’na uyum sağlamak amacıyla referans olarak kullanılmıştır. İngilizce Akademi bağımsız bir eğitim platformudur; MEB veya herhangi bir resmi kurumla doğrudan kurumsal bağı, ortaklığı ya da resmi onay iddiası bulunmamaktadır.',
        ],
      },
      {
        heading: '4. Sorumluluk Reddi ve Tarayıcı Özellikleri',
        paragraphs: [
          'Sesli telaffuz (Web Speech API) ve konuşma tanıma (SpeechRecognition API) özellikleri kullanıcının tarayıcısı ve cihazı tarafından sağlanır; farklı cihaz/tarayıcı sürümlerinde ses kalitesi veya destek durumu değişebilir.',
          'İçeriklerin doğruluğu ve güncelliği için özen gösterilmekle birlikte, olası yazım hatalarından, kesintilerden veya sınav sonuçlarından platform sorumlu tutulamaz. Küçük yaş gruplarının internet kullanımında ebeveyn gözetimi tavsiye edilir.',
        ],
      },
      {
        heading: '5. Koşullarda Değişiklik',
        paragraphs: [
          'İngilizce Akademi, mevzuat değişiklikleri veya hizmet güncellemeleri doğrultusunda bu metinleri önceden bildirmeksizin güncelleme hakkını saklı tutar. Güncel sürüm her zaman bu bölümde yayımlanır.',
        ],
      },
    ],
  },
  {
    id: 'contact',
    title: 'İletişim',
    shortLabel: 'İletişim',
    updatedAt: 'Son güncelleme: 2026',
    icon: Mail,
    sections: [
      {
        heading: 'Bizimle İletişime Geçin',
        paragraphs: [
          'Ders içerikleriyle ilgili önerileriniz, teknik hata bildirimleriniz, telif hakkı bildirimleriniz veya 6698 sayılı KVKK kapsamındaki bilgi talepleriniz için aşağıdaki iletişim formunu doldurarak bize ulaşabilirsiniz. Mesajlara genellikle 2–3 iş günü içerisinde geri dönüş yapılır.',
        ],
      },
      {
        heading: 'Çocuklar ve Veliler İçin Not',
        paragraphs: [
          '18 yaş altındaki öğrencilerin bizimle iletişime geçmeden önce ebeveynlerinden veya öğretmenlerinden onay alması önerilir. Güvenliğiniz için mesajlarınızda parola, kimlik numarası veya hassas kişisel bilgiler paylaşmayınız.',
        ],
      },
    ],
  },
];

const WEB3FORMS_ACCESS_KEY = '65017d09-3e85-42a0-966a-bcb18d9d9b08';

function ContactForm() {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [botcheck, setBotcheck] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg('');

    const cleanName = name.trim();
    const cleanMessage = message.trim();

    if (!cleanName || !cleanMessage) {
      setStatus('error');
      setErrorMsg('Lütfen Adınız ve Mesajınız / Öneriniz alanlarını doldurun.');
      return;
    }

    if (botcheck) {
      return;
    }

    setSubmitting(true);
    setStatus('idle');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: 'İngilizce Akademi — İletişim Formu Mesajı',
          from_name: 'İngilizce Akademi',
          name: cleanName,
          message: cleanMessage,
          botcheck: false,
        }),
      });

      const result = (await response.json()) as { success?: boolean; message?: string };

      if (response.ok && result.success) {
        setStatus('success');
        setName('');
        setMessage('');
      } else {
        setStatus('error');
        setErrorMsg('Mesaj gönderilirken bir sorun oluştu. Lütfen kısa süre sonra tekrar deneyin.');
      }
    } catch {
      setStatus('error');
      setErrorMsg('Bağlantı hatası oluştu. İnternet bağlantınızı kontrol edip tekrar deneyin.');
    } finally {
      setSubmitting(false);
    }
  };

  if (status === 'success') {
    return (
      <div
        role="status"
        aria-live="polite"
        className="animate-pop rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-center"
      >
        <div className="mx-auto mb-2.5 flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-600 text-white">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <div className="font-display text-base font-bold text-emerald-900">
          Mesajınız başarıyla iletildi
        </div>
        <p className="mt-1 text-xs text-emerald-800">
          Geri bildiriminiz için teşekkür ederiz. En kısa sürede dönüş yapılacaktır.
        </p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="btn-tactile mt-4 inline-flex items-center justify-center rounded-xl border border-emerald-300 bg-white px-4 py-2 text-xs font-semibold text-emerald-800 hover:bg-emerald-100/60 cursor-pointer"
        >
          Yeni Mesaj Gönder
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5" noValidate>
      <input
        type="checkbox"
        name="botcheck"
        checked={botcheck}
        onChange={(e) => setBotcheck(e.target.checked)}
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <div>
        <label htmlFor="contact-name" className="mb-1.5 block text-xs font-semibold text-slate-700">
          Adınız
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Adınız"
          className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-100"
        />
      </div>

      <div>
        <label htmlFor="contact-message" className="mb-1.5 block text-xs font-semibold text-slate-700">
          Mesajınız / Öneriniz
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Mesajınızı veya önerinizi buraya yazabilirsiniz..."
          className="w-full resize-none rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-100"
        />
      </div>

      {status === 'error' && errorMsg && (
        <div role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
          {errorMsg}
        </div>
      )}

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={submitting}
          className="btn-tactile inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-emerald-700 disabled:opacity-60 cursor-pointer sm:w-auto"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Gönderiliyor...</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              <span>Mesajı Gönder</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}

export function LegalModal({ activePage, onSelectPage, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!activePage) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [activePage, onClose]);

  if (!activePage) return null;

  const doc = LEGAL_DOCUMENTS.find((item) => item.id === activePage) || LEGAL_DOCUMENTS[0];
  const Icon = doc.icon;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-fade-up relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 px-6 py-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200">
              <Icon className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <h2
                id="legal-modal-title"
                className="font-display text-lg font-bold leading-snug text-slate-900 sm:text-xl"
              >
                {doc.title}
              </h2>
              <p className="text-xs text-slate-500">{doc.updatedAt}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Kapat"
            className="rounded-xl p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-800 cursor-pointer shrink-0"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Quick navigation tabs between the 4 legal pages */}
        <div className="flex gap-1.5 overflow-x-auto border-b border-slate-100 bg-slate-50/70 px-6 py-2.5">
          {LEGAL_DOCUMENTS.map((item) => {
            const isActive = item.id === doc.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectPage(item.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'text-slate-600 hover:bg-white hover:text-slate-900'
                }`}
              >
                {item.shortLabel}
              </button>
            );
          })}
        </div>

        <div className="overflow-y-auto px-6 py-5 space-y-5 text-sm leading-relaxed text-slate-700">
          {doc.sections.map((section) => (
            <section key={section.heading} className="space-y-2">
              <h3 className="font-display text-base font-bold text-slate-900">
                {section.heading}
              </h3>
              {section.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
              {section.bullets && (
                <ul className="list-disc space-y-1.5 pl-5 text-slate-700">
                  {section.bullets.map((bullet, idx) => (
                    <li key={idx}>{bullet}</li>
                  ))}
                </ul>
              )}
              {doc.id === 'contact' && section.heading === 'Bizimle İletişime Geçin' && (
                <div className="pt-2">
                  <ContactForm />
                </div>
              )}
            </section>
          ))}
        </div>

        <div className="flex items-center justify-end border-t border-slate-100 bg-slate-50/70 px-6 py-3.5">
          <button
            type="button"
            onClick={onClose}
            className="btn-tactile rounded-xl bg-slate-900 px-5 py-2 text-xs font-semibold text-white hover:bg-slate-800 cursor-pointer"
          >
            Kapat
          </button>
        </div>
      </div>
    </div>
  );
}
