import { useEffect, useState, type FormEvent, type RefObject } from 'react';
import { BookOpen, CheckCircle2, Cookie, FileText, Loader2, Mail, Send, ShieldCheck, X } from 'lucide-react';

export type LegalPageId = 'about' | 'privacy' | 'cookies' | 'terms' | 'contact';

interface LegalModalProps {
  activePage: LegalPageId | null;
  onSelectPage: (page: LegalPageId) => void;
  onOpenCookieSettings?: () => void;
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
    shortLabel: 'KVKK ve Gizlilik',
    updatedAt: 'Son güncelleme: 2026',
    icon: ShieldCheck,
    sections: [
      {
        heading: '1. Veri Sorumlusu ve İletişim Kanalı',
        paragraphs: [
          'İşbu Gizlilik Politikası ve Aydınlatma Metni, 6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) m. 10, Çocukların Çevrimiçi Gizliliğini Koruma Yasası (“COPPA”) ilkeleri ve Google AdSense politikaları kapsamında ziyaretçileri bilgilendirmek amacıyla hazırlanmıştır.',
          'Veri sorumlusu İngilizce Akademi’dir. Ziyaretçilerimiz, soru, görüş, öneri ve KVKK kapsamındaki tüm başvurularını doğrudan web sitemizde yer alan İletişim / Görüş Formu üzerinden iletebilir.',
        ],
      },
      {
        heading: '2. Üyelik Sistemi Olmaması ve Yerel Depolama',
        paragraphs: [
          'Sitemizde üyelik veya kullanıcı hesabı sistemi bulunmamaktadır. Ziyaretçilerden T.C. kimlik numarası, şifre, ev adresi veya kredi kartı bilgisi kesinlikle talep edilmez ve kendi sunucularımızda kişisel veri depolanmaz.',
        ],
        bullets: [
          'Ders ilerlemesi, XP puanları, günlük çalışma serisi, rozetler, öğrenilen kelimeler ve çerez onay tercihleri yalnızca kullanıcının kendi cihazındaki tarayıcı depolama alanında (localStorage) tutulur.',
          'Konuşma pratiği modülünde istenen mikrofon izni, yalnızca kullanıcının açık onayıyla telaffuz kontrolü amacıyla tarayıcı içinde anlık olarak işlenir; ses kayıtları sunucularımıza gönderilmez veya kaydedilmez.',
          'Kullanıcılar diledikleri zaman tarayıcı ayarlarından veya uygulama içi “Rozetler > İlerlemeyi Sıfırla” seçeneğinden yerel verilerini kalıcı olarak silebilir.',
        ],
      },
      {
        heading: '3. İletişim / Görüş Formu ve Web3Forms Altyapısı',
        paragraphs: [
          'Web sitemizdeki iletişim / görüş formuna kullanıcı tarafından isteğe bağlı olarak girilen ad ve mesaj / öneri bilgileri, yalnızca geri bildirimleri değerlendirmek ve destek taleplerini yanıtlamak amacıyla işlenir. Form mesajlarının güvenli iletimi için üçüncü taraf Web3Forms altyapısı kullanılmaktadır. Güvenliğiniz için mesajlarınızda şifre, T.C. kimlik numarası veya hassas kişisel veriler paylaşmamanız önerilir.',
        ],
      },
      {
        heading: '4. Çocukların Çevrimiçi Gizliliği (COPPA) ve Aile Dostu Yaklaşım',
        paragraphs: [
          'Platformumuz 2–8. sınıf öğrencilerine yönelik eğitim içeriği sunduğundan çocukların çevrimiçi gizliliğine azami özen gösterilir. Çocuklardan bilerek kişisel kimlik verisi toplanmaz, davranışsal profilleme yapılmaz ve çocuklara yönelik kişiselleştirilmiş (hedefli) reklam gösterimi kapalı tutulur.',
        ],
      },
      {
        heading: '5. Üçüncü Taraf Hizmet Sağlayıcılar',
        paragraphs: [
          'Platformumuzun çalışması ve geliştirilmesi kapsamında aşağıdaki üçüncü taraf hizmetlerden yararlanılabilir; bu hizmetlerin her biri kendi gizlilik politikalarına ve veri işleme şartlarına tabidir:',
        ],
        bullets: [
          'Google Gemini API: Yapay zeka destekli eğitim özelliklerinin sunulması amacıyla kullanılabilir.',
          'Google Analytics 4: Yalnızca kullanıcının açık çerez onayı vermesi hâlinde anonim ziyaretçi ve kullanım istatistiklerini ölçmek için çalışır (Google Consent Mode v2 uyumlu).',
          'Google AdSense: Gelecekte reklam gösterimi aktif edilmesi durumunda, aile dostu ve politikalara uygun reklam yayını sağlamak amacıyla kullanılabilir.',
          'Web3Forms: İletişim / görüş formuna girilen mesajların iletilmesi amacıyla kullanılır.',
        ],
      },
      {
        heading: '6. KVKK Madde 11 Kapsamındaki Haklarınız',
        paragraphs: [
          '6698 sayılı KVKK’nın 11. maddesi uyarınca kullanıcılar ve yasal temsilcileri, veri sorumlusu İngilizce Akademi’ye başvurarak aşağıdaki haklara sahiptir:',
        ],
        bullets: [
          'Kişisel verilerinin işlenip işlenmediğini öğrenme ve bilgi talep etme hakkı,',
          'Kişisel veriler işlenmişse işlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme hakkı,',
          'Yurt içinde veya yurt dışında kişisel verilerin aktarıldığı üçüncü kişileri bilme hakkı,',
          'Kişisel verilerin eksik veya yanlış işlenmiş olması hâlinde bunların düzeltilmesini isteme hakkı,',
          'KVKK m. 7 şartları çerçevesinde kişisel verilerin silinmesini veya yok edilmesini isteme hakkı,',
          'İşlenen verilerin münhasıran otomatik sistemler aracılığıyla analiz edilmesi suretiyle kişinin kendisi aleyhine bir sonucun ortaya çıkmasına itiraz etme hakkı,',
          'Kanuna aykırı olarak işlenmesi sebebiyle zarara uğraması hâlinde zararın giderilmesini talep etme hakkı.',
        ],
      },
    ],
  },
  {
    id: 'cookies',
    title: 'Çerez Politikası (Cookie Policy)',
    shortLabel: 'Çerez Politikası',
    updatedAt: 'Son güncelleme: 2026',
    icon: Cookie,
    sections: [
      {
        heading: '1. Çerez Nedir ve Hangi Amaçlarla Kullanılır?',
        paragraphs: [
          'Çerezler (cookies), ziyaret ettiğiniz web siteleri tarafından tarayıcınız aracılığıyla cihazınıza kaydedilen küçük metin dosyalarıdır. İngilizce Akademi’de yalnızca sitenin temel çalışması için zorunlu teknik çerezler / yerel depolama kayıtları ile kullanıcının açık rızasına bağlı analitik ve reklam çerezleri kullanılmaktadır.',
        ],
      },
      {
        heading: '2. Kullandığımız Çerez Türleri',
        paragraphs: [
          'Sitemizde çerezler Google Consent Mode v2 standartlarına uygun olarak yönetilir. Sayfa ilk açıldığında zorunlu olmayan tüm analitik ve reklam çerez izinleri varsayılan olarak “denied” (reddedildi) durumundadır.',
        ],
        bullets: [
          'Zorunlu Teknik Çerezler ve Yerel Depolama (localStorage): Ders ilerlemesi, XP puanı, günlük seri, rozetler, çevrimdışı PWA önbelleği ve çerez onay tercihinizin hatırlanması için kullanılır. Site işlevselliği açısından zorunludur ve onay gerektirmez.',
          'Analitik Çerezler (Google Analytics 4 — _ga, _ga_*): Yalnızca “Kabul Et” seçeneğiyle açık rıza verdiğinizde etkinleşir. Hangi sayfaların ve modüllerin anonim olarak ziyaret edildiğini istatistiksel biçimde ölçmeye yarar; varsayılan olarak saklama süresi Google Analytics ayarları kapsamında en fazla 14–24 ay aralığındadır.',
          'Reklam Çerezleri (Google AdSense ve DoubleClick DART Çerezleri): Gelecekte reklam gösterimi aktif edildiğinde, üçüncü taraf satıcı olarak Google ve iş ortakları DoubleClick DART çerezleri dâhil çerezleri kullanarak bu siteye ve diğer sitelere yapılan ziyaretlere göre reklam sunabilir. Çocuklara yönelik içerik etiketlemesi nedeniyle kişiselleştirilmiş reklamlar kapalı tutulur.',
        ],
      },
      {
        heading: '3. Çerezleri Nasıl Yönetebilir, Silebilir veya Engelleyebilirsiniz?',
        paragraphs: [
          'Kullanıcılar çerez tercihlerini diledikleri zaman ekranın altındaki çerez çubuğundan veya aşağıdaki “Çerez Tercihlerini Yönet” butonundan güncelleyebilir; “Tümünü Reddet” seçeneğiyle analitik ve reklam çerezlerini anında kapatabilir.',
          'Ayrıca Chrome, Safari, Firefox veya Edge gibi tarayıcıların “Gizlilik ve Güvenlik > Çerezler ve Site Verileri” ayarlarından mevcut çerezleri silebilir, tüm çerezleri veya yalnızca üçüncü taraf çerezlerini engelleyebilirsiniz. Google’ın reklam çerezlerini devre dışı bırakmak için Google Reklam Ayarları sayfası ziyaret edilebilir.',
        ],
      },
    ],
  },
  {
    id: 'terms',
    title: 'Kullanım Koşulları',
    shortLabel: 'Kullanım Koşulları',
    updatedAt: 'Son güncelleme: 2026',
    icon: FileText,
    sections: [
      {
        heading: '1. Genel Koşullar ve Eğitim Amacı',
        paragraphs: [
          'İngilizce Akademi web sitesini ve kurulabilir mobil web uygulamasını (PWA) ziyaret ederek işbu kullanım koşullarını kabul etmiş sayılırsınız. Sitedeki tüm İngilizce ders içerikleri, konu anlatımları, kelime listeleri, alıştırmalar, oyunlar ve testler yalnızca bireysel eğitim ve okul derslerine yardımcı olma amacıyla ücretsiz sunulmaktadır.',
        ],
      },
      {
        heading: '2. Telif Hakları ve Ticari Kullanım Yasağı',
        paragraphs: [
          'Platformun arayüz tasarımı, yazılım kodları, özgün çizimleri, kelime listeleri, ders içerikleri ve alıştırma kurguları İngilizce Akademi’ye aittir ve 5846 sayılı Fikir ve Sanat Eserleri Kanunu kapsamında korunmaktadır.',
          'Sitedeki içeriklerin izin alınmaksızın kopyalanması, başka bir web sitesi veya uygulamada yayınlanması, dağıtılması ya da ticari amaçla çoğaltılması kesinlikle yasaktır. Öğrenciler ve öğretmenler içerikleri bireysel ve sınıf içi eğitim için ücretsiz kullanabilir.',
        ],
      },
      {
        heading: '3. Yapay Zeka (Google Gemini) İçerikleri',
        paragraphs: [
          'Platformda sunulabilecek yapay zeka destekli (Google Gemini API) açıklama, öneri veya alıştırma yanıtları yalnızca eğitim destek amaçlıdır. Bu yanıtlar zaman zaman hata veya eksiklik içerebileceğinden sınav ve resmi değerlendirmelerde ders kitabı ve öğretmen rehberliği esas alınmalıdır.',
        ],
      },
      {
        heading: '4. Kötüye Kullanım Yasağı',
        paragraphs: [
          'Kullanıcılar siteyi yasalara aykırı biçimde kötüye kullanamaz; iletişim / görüş formunu spam, reklam, hakaret veya zararlı içerik göndermek amacıyla istismar edemez, sitenin güvenliğine, sunucu/istemci altyapısına veya diğer kullanıcıların deneyimine zarar verecek otomatik araçlar ve girişimler kullanamaz.',
        ],
      },
      {
        heading: '5. MEB Müfredatı Referansı ve Güncellemeler',
        paragraphs: [
          'Sınıf düzeyleri ve ünite başlıkları, Millî Eğitim Bakanlığı (MEB) İngilizce Dersi Öğretim Programı’na uyum sağlamak amacıyla referans olarak kullanılmıştır. İngilizce Akademi bağımsız bir eğitim platformudur; mevzuat veya hizmet güncellemeleri doğrultusunda bu koşulları güncelleme hakkını saklı tutar.',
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
        heading: 'Birebir Özel Ders ve Randevu',
        paragraphs: [
          'İlkokul 2. sınıftan ortaokul 8. sınıfa kadar tüm kademelerde MEB müfredatına uyumlu okul takviyesi, kelime ve gramer gelişimi, konuşma pratiği ve 8. sınıf LGS hazırlık süreçleri için birebir İngilizce özel ders veriyorum. Öğrencinizin seviyesine özel bir ders programı oluşturmak, müsaitlik durumunu öğrenmek ve randevu almak için aşağıdaki alandan bana doğrudan mesaj gönderebilirsiniz.',
        ],
      },
    ],
  },
];

export const CONTACT_TITLE = 'Birebir Özel Ders ve Randevu';
export const CONTACT_DESCRIPTION =
  'İlkokul 2. sınıftan ortaokul 8. sınıfa kadar tüm kademelerde MEB müfredatına uyumlu okul takviyesi, kelime ve gramer gelişimi, konuşma pratiği ve 8. sınıf LGS hazırlık süreçleri için birebir İngilizce özel ders veriyorum. Öğrencinizin seviyesine özel bir ders programı oluşturmak, müsaitlik durumunu öğrenmek ve randevu almak için aşağıdaki alandan bana doğrudan mesaj gönderebilirsiniz.';

const WEB3FORMS_ACCESS_KEY = '65017d09-3e85-42a0-966a-bcb18d9d9b08';

interface ContactFormProps {
  externalMessage?: string;
  onExternalMessageChange?: (next: string) => void;
  textareaRef?: RefObject<HTMLTextAreaElement | null>;
}

export function ContactForm({
  externalMessage,
  onExternalMessageChange,
  textareaRef,
}: ContactFormProps = {}) {
  const [internalMessage, setInternalMessage] = useState('');
  const [botcheck, setBotcheck] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const isControlled =
    typeof externalMessage === 'string' && typeof onExternalMessageChange === 'function';
  const message = isControlled ? externalMessage : internalMessage;
  const setMessage = (next: string) => {
    if (isControlled && onExternalMessageChange) {
      onExternalMessageChange(next);
    } else {
      setInternalMessage(next);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg('');

    const cleanMessage = message.trim();

    if (!cleanMessage) {
      setStatus('error');
      setErrorMsg('Lütfen göndermeden önce mesajınızı yazınız.');
      return;
    }

    // Görünmez bot koruması (honeypot)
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
          subject: 'İngilizce Akademi — Birebir Özel Ders ve Randevu Talebi',
          from_name: 'İngilizce Akademi',
          message: cleanMessage,
          botcheck: false,
        }),
      });

      const result = (await response.json()) as { success?: boolean; message?: string };

      if (response.ok && result.success) {
        setStatus('success');
        setMessage('');
      } else {
        setStatus('error');
        setErrorMsg('Talebiniz gönderilirken bir sorun oluştu. Lütfen kısa süre sonra tekrar deneyin.');
      }
    } catch {
      setStatus('error');
      setErrorMsg('Bağlantı hatası oluştu. İnternet bağlantınızı kontrol edip tekrar deneyin.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-3">
      {status === 'success' && (
        <div
          role="status"
          aria-live="polite"
          className="animate-pop flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-900"
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white">
            <CheckCircle2 className="h-5 w-5" />
          </div>
          <div className="min-w-0 flex-1 pt-0.5">
            <p className="font-display text-sm font-bold leading-snug text-emerald-900 sm:text-base">
              Randevu talebiniz alınmıştır, en kısa sürede dönüş yapılacaktır.
            </p>
          </div>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5"
        noValidate
      >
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
          <label
            htmlFor="contact-message"
            className="mb-1.5 block text-xs font-semibold text-slate-700"
          >
            Mesajınız
          </label>
          <textarea
            ref={textareaRef}
            id="contact-message"
            name="message"
            rows={5}
            required
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              if (status === 'error') {
                setStatus('idle');
                setErrorMsg('');
              }
            }}
            placeholder="Lütfen mesajınızda adınızı soyadınızı, öğrencinin kaçıncı sınıf olduğunu (2-8. sınıf), ders amacını (okul takviye, LGS vb.), uygun gün/saat aralıklarını ve size dönüş yapabileceğim iletişim tercihini belirtiniz."
            className="w-full resize-y min-h-[132px] rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-100"
          />
        </div>

        {status === 'error' && errorMsg && (
          <div
            role="alert"
            className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700"
          >
            {errorMsg}
          </div>
        )}

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={submitting}
            className="btn-tactile inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-emerald-700 disabled:opacity-60 cursor-pointer sm:w-auto"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Gönderiliyor...</span>
              </>
            ) : (
              <>
                <Send className="h-4 w-4" />
                <span>Randevu Talebi Gönder</span>
              </>
            )}
          </button>
        </div>
      </form>

      <p className="px-1 text-xs leading-relaxed text-slate-500">
        Gizliliğiniz ve güvenliğiniz için kişisel bilgileriniz sitede kayıt altına alınmaz ve veri tabanında depolanmaz; yalnızca mesaj olarak tarafıma iletilir.
      </p>
    </div>
  );
}

export function LegalModal({
  activePage,
  onSelectPage,
  onOpenCookieSettings,
  onClose,
}: LegalModalProps) {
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
              {doc.id === 'cookies' &&
                section.heading.startsWith('3.') &&
                onOpenCookieSettings && (
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenCookieSettings();
                      }}
                      className="btn-tactile inline-flex min-h-[40px] items-center justify-center gap-2 rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-2 text-xs font-semibold text-emerald-800 hover:bg-emerald-100 cursor-pointer"
                    >
                      <Cookie className="h-4 w-4" />
                      <span>Çerez Tercihlerini Yönet</span>
                    </button>
                  </div>
                )}
              {doc.id === 'contact' && section.heading === 'Birebir Özel Ders ve Randevu' && (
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
