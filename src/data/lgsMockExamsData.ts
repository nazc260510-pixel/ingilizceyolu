import type { UnitQuizQuestion } from '@/src/data/unitQuizData';
import { LGS_MOCK_EXAMS_EXTRA } from '@/src/data/lgsMockExamsExtra';

export interface LgsChartBar {
  label: string;
  percent: number;
  colorHex: string;
}

export interface LgsVisualCard {
  kind: 'poster' | 'chart' | 'recipe' | 'table' | 'scenario';
  eyebrow: string;
  title: string;
  subtitle?: string;
  details?: Array<{ label: string; value: string }>;
  chartBars?: LgsChartBar[];
  steps?: string[];
  note?: string;
}

export interface LgsExamQuestionItem {
  unitNumber: number;
  unitTitle: string;
  questionTypeLabel:
    | 'Görsel / Grafik / Tablo'
    | 'Diyalog / Mesajlaşma'
    | 'Paragraf Okuma-Anlama'
    | 'Durum / Senaryo Analizi';
  question: UnitQuizQuestion;
  visualCard?: LgsVisualCard;
}

export interface LgsMockExamDefinition {
  id: 'lgs-deneme-1' | 'lgs-deneme-2' | 'lgs-deneme-3' | 'lgs-deneme-4' | 'lgs-deneme-5';
  title: string;
  subtitle: string;
  scopeLabel: string;
  durationMinutes: number;
  unitNumbers: number[];
  questions: LgsExamQuestionItem[];
}

export interface LgsExamResultRecord {
  examId: string;
  completed: boolean;
  score: number; // 0 - 100
  net: number;
  correct: number;
  wrong: number;
  blank: number;
  completedAt: number;
}

const LGS_RESULTS_STORAGE_KEY = 'ingilizceakademi_lgs_exam_results_v1';

export function loadLgsExamResults(): Record<string, LgsExamResultRecord> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(LGS_RESULTS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, LgsExamResultRecord>;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function saveLgsExamResult(record: LgsExamResultRecord): Record<string, LgsExamResultRecord> {
  const current = loadLgsExamResults();
  const prev = current[record.examId];
  const next: Record<string, LgsExamResultRecord> = {
    ...current,
    [record.examId]: {
      ...record,
      score: prev ? Math.max(prev.score, record.score) : record.score,
      net: prev ? Math.max(prev.net, record.net) : record.net,
    },
  };
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(LGS_RESULTS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage quota errors
    }
  }
  return next;
}

export const LGS_MOCK_EXAMS: LgsMockExamDefinition[] = [
  // =========================================================================
  // LGS DENEME 1 — 1–5. ÜNİTELER SARMAL (10 Özgün Soru)
  // Dağılım: 2 Görsel/Grafik/Tablo · 3 Diyalog/Mesajlaşma · 3 Paragraf · 2 Senaryo
  // Üniteler: 1. Friendship, 2. Teen Life, 3. In the Kitchen, 4. On the Phone, 5. The Internet
  // =========================================================================
  {
    id: 'lgs-deneme-1',
    title: 'LGS Deneme 1 (1–5. Üniteler Sarmal)',
    subtitle:
      '1–5. ünitelerin MEB kazanımlarını ölçen; afiş, anket grafiği, mesajlaşma ekranı, telefon görüşmesi, paragraf ve senaryo analizlerinden oluşan sarmal LGS provası.',
    scopeLabel: '1–5. Üniteler Sarmal',
    durationMinutes: 15,
    unitNumbers: [1, 2, 3, 4, 5],
    questions: [
      // Q1 — Unit 1 (Friendship) · Görsel / Poster
      {
        unitNumber: 1,
        unitTitle: 'Friendship',
        questionTypeLabel: 'Görsel / Grafik / Tablo',
        visualCard: {
          kind: 'poster',
          eyebrow: 'WEEKEND FRIENDSHIP EVENT',
          title: 'Riverside Youth Cafe Gathering',
          subtitle: 'Meet your buddies, play board games, and enjoy acoustic music!',
          details: [
            { label: 'Date', value: 'Saturday, May 14' },
            { label: 'Time', value: '14:00 – 17:00' },
            { label: 'Place', value: 'Riverside Park Cafe, Main Hall' },
            { label: 'Fee', value: 'Free for all 8th-grade students' },
            { label: 'Activities', value: 'Board games, acoustic music & snacks' },
          ],
          note: 'Please inform us by Thursday if you are planning to join.',
        },
        question: {
          id: 'lgs-d1-q1',
          topic: 'Davetiye & Afiş Yorumlama (Friendship)',
          format: 'invitation',
          badge: 'LGS · Poster Analysis',
          invitation: {
            title: 'Riverside Youth Cafe Gathering',
            subtitle: 'Meet your buddies, play board games, and enjoy acoustic music!',
            date: 'Saturday, May 14',
            time: '14:00 – 17:00',
            place: 'Riverside Park Cafe, Main Hall',
            fee: 'Free for all 8th-grade students',
            rsvp: 'Inform us by Thursday · Activities: Board games, acoustic music & snacks',
          },
          question: 'Which of the following questions does NOT have an answer on the poster above?',
          options: [
            'When does the gathering take place?',
            'How much do 8th-grade students pay to join?',
            'What kind of activities are offered at the cafe?',
            'Who is performing the acoustic music at the event?',
          ],
          correctIndex: 3,
          explanationTr:
            'Doğru Cevap D: Afişte akustik müzik olacağı ("acoustic music") belirtilmiştir ancak müziği kimin çalacağına dair hiçbir isim veya bilgi yoktur.\n• A yanlıştır çünkü tarih ve saat bilgisi verilmiştir (Saturday, May 14 · 14:00 – 17:00).\n• B yanlıştır çünkü ücret bilgisi açıktır (Free for all 8th-grade students).\n• C yanlıştır çünkü etkinlikler listelenmiştir (Board games, acoustic music & snacks).',
        },
      },

      // Q2 — Unit 1 (Friendship) · Diyalog / Mesajlaşma Ekranı
      {
        unitNumber: 1,
        unitTitle: 'Friendship',
        questionTypeLabel: 'Diyalog / Mesajlaşma',
        question: {
          id: 'lgs-d1-q2',
          topic: 'Mesajlaşma & Davet Kabul/Red (Friendship)',
          format: 'chat',
          badge: 'LGS · Group Chat',
          chatMessages: [
            {
              sender: 'Selin',
              time: '16:10',
              text: 'Hey guys! Are you doing anything on Sunday afternoon? How about going to the bowling alley at 3 p.m.?',
            },
            {
              sender: 'Kaan',
              time: '16:12',
              text: "I'd love to come, but my grandparents are visiting us on Sunday.",
            },
            {
              sender: 'Mert',
              time: '16:14',
              text: "That sounds awesome! I'll definitely be there. Can I bring my cousin, too?",
              isMe: true,
            },
            {
              sender: 'Defne',
              time: '16:16',
              text: "I'm sorry, I have a basketball training until 4 p.m. Maybe next time!",
            },
          ],
          question: 'According to the messages above, who accepts Selin’s invitation?',
          options: [
            'Only Mert accepts the invitation.',
            'Both Kaan and Defne accept the invitation.',
            'Mert and Kaan decide to go bowling together.',
            'All of Selin’s friends refuse the invitation.',
          ],
          correctIndex: 0,
          explanationTr:
            'Doğru Cevap A: Grupta yalnızca Mert "That sounds awesome! I’ll definitely be there." diyerek daveti kabul etmiştir.\n• B yanlıştır çünkü Kaan büyükanne ve büyükbabasının ziyaretini, Defne ise basketbol antrenmanını mazeret göstererek daveti reddetmiştir.\n• C yanlıştır çünkü Kaan katılamamaktadır.\n• D yanlıştır çünkü Mert daveti kabul ettiği için herkes reddetmiş sayılmaz.',
        },
      },

      // Q3 — Unit 2 (Teen Life) · Görsel / Grafik
      {
        unitNumber: 2,
        unitTitle: 'Teen Life',
        questionTypeLabel: 'Görsel / Grafik / Tablo',
        visualCard: {
          kind: 'chart',
          eyebrow: 'TEEN SURVEY REPORT',
          title: 'Free-Time Preferences of 100 Teens in İzmir',
          subtitle: 'Percentage of students choosing each activity as their favorite',
          chartBars: [
            { label: 'Listening to pop & rock music', percent: 40, colorHex: '#0F766E' },
            { label: 'Doing outdoor sports (cycling, skating)', percent: 30, colorHex: '#0284C7' },
            { label: 'Reading sci-fi & detective books', percent: 20, colorHex: '#D97706' },
            { label: 'Going to the theater or concerts', percent: 10, colorHex: '#E11D48' },
          ],
        },
        question: {
          id: 'lgs-d1-q3',
          topic: 'Anket & Grafik Yorumlama (Teen Life)',
          format: 'table',
          badge: 'LGS · Survey Chart',
          table: {
            caption: 'Free-Time Preferences of 100 Teens in İzmir',
            headers: ['Free-Time Activity', 'Percentage'],
            rows: [
              ['Listening to pop & rock music', '40%'],
              ['Doing outdoor sports (cycling, skating)', '30%'],
              ['Reading sci-fi & detective books', '20%'],
              ['Going to the theater or concerts', '10%'],
            ],
          },
          question: 'Which of the following is CORRECT according to the survey results?',
          options: [
            'Going to the theater is the most popular activity among teens.',
            'Reading books is more popular than doing outdoor sports.',
            'Listening to music is the most preferred free-time activity.',
            'Half of the teenagers enjoy cycling and skating in their free time.',
          ],
          correctIndex: 2,
          explanationTr:
            'Doğru Cevap C: Grafikte %40 ile en yüksek orana sahip etkinlik "Listening to pop & rock music" (müzik dinleme) olduğu için en çok tercih edilen aktivitedir.\n• A yanlıştır çünkü tiyatroya gitme %10 ile en az tercih edilen etkinliktir.\n• B yanlıştır çünkü kitap okuma %20, açık hava sporları %30 oranındadır.\n• D yanlıştır çünkü bisiklet ve paten gibi açık hava sporları yarısı (%50) değil, %30’udur.',
        },
      },

      // Q4 — Unit 2 (Teen Life) · Paragraf Okuma-Anlama (Specific Information)
      {
        unitNumber: 2,
        unitTitle: 'Teen Life',
        questionTypeLabel: 'Paragraf Okuma-Anlama',
        question: {
          id: 'lgs-d1-q4',
          topic: 'Günlük Rutin & Okuduğunu Anlama (Teen Life)',
          format: 'reading',
          badge: 'LGS · Specific Information',
          passage:
            "Hi, I'm Arda. I usually wake up at 7:15 a.m. on weekdays. After school, I attend a chess club on Tuesdays and Thursdays. I never stay up late on school nights because I need to feel energetic in the morning. At weekends, I love meeting my buddies at the skatepark, and I sometimes watch documentaries with my dad on Sunday evenings. However, I can't stand loud heavy metal music.",
          question: 'According to the text, what does Arda do at the weekend?',
          options: [
            'He joins the school chess club with his classmates.',
            'He listens to loud heavy metal music in his room.',
            'He meets his friends at the skatepark and watches documentaries.',
            'He stays up late playing online games on school nights.',
          ],
          correctIndex: 2,
          explanationTr:
            'Doğru Cevap C: Parçada hafta sonları ("At weekends") arkadaşlarıyla kaykay parkında buluştuğu ve pazar akşamları babasıyla belgesel izlediği açıkça yazmaktadır.\n• A yanlıştır çünkü satranç kulübüne hafta içi (Salı ve Perşembe) katılmaktadır.\n• B yanlıştır çünkü yüksek sesli heavy metal müziğe katlanamadığını ("can’t stand") söylemektedir.\n• D yanlıştır çünkü okul geceleri asla geç yatmaz ve çevrimiçi oyunlardan bahsedilmemiştir.',
        },
      },

      // Q5 — Unit 3 (In the Kitchen) · Diyalog Tamamlama
      {
        unitNumber: 3,
        unitTitle: 'In the Kitchen',
        questionTypeLabel: 'Diyalog / Mesajlaşma',
        question: {
          id: 'lgs-d1-q5',
          topic: 'Yemek Tarifi & Diyalog Tamamlama (In the Kitchen)',
          format: 'dialogue',
          badge: 'LGS · Cooking Dialogue',
          dialogueLines: [
            {
              speaker: 'Chef Leo',
              text: 'Today we are making healthy vegetable soup. First, peel and chop two carrots and a potato.',
            },
            {
              speaker: 'Mia',
              text: 'Got it! What is the next step?',
            },
            {
              speaker: 'Chef Leo',
              text: '________. After that, add four glasses of hot water and boil for 20 minutes.',
            },
            {
              speaker: 'Mia',
              text: 'That sounds super easy!',
            },
          ],
          question: 'Which of the following completes the dialogue correctly?',
          options: [
            'Serve the soup hot with fresh mint leaves on top',
            'Put the chopped vegetables into a pot with two spoons of olive oil and fry them lightly',
            'Turn off the stove and place the empty pan in the fridge',
            'Crack three eggs and mix them with sugar in a large bowl',
          ],
          correctIndex: 1,
          explanationTr:
            'Doğru Cevap B: Havuç ve patates soyulup doğrandıktan sonraki mantıklı adım, doğranmış sebzeleri tencereye alıp zeytinyağıyla hafifçe kavurmak, ardından sıcak su ekleyip kaynatmaktır.\n• A yanlıştır çünkü "Serve the soup hot" çorba piştikten sonraki en son servis aşamasıdır.\n• C yanlıştır çünkü yemek yapmaya başlamadan ocağı kapatıp boş tavayı buzdolabına koymak anlamsızdır.\n• D yanlıştır çünkü yumurta ve şeker çırpmak sebze çorbası değil kek/tatlı yapımı adımıdır.',
        },
      },

      // Q6 — Unit 3 (In the Kitchen) · Durum / Senaryo Analizi
      {
        unitNumber: 3,
        unitTitle: 'In the Kitchen',
        questionTypeLabel: 'Durum / Senaryo Analizi',
        visualCard: {
          kind: 'scenario',
          eyebrow: 'COOKING HABITS PROFILE',
          title: 'Emir’s Kitchen Preferences',
          subtitle:
            'Emir loves preparing meals for his family. He always prefers healthy cooking methods such as steaming and grilling because he thinks fried food is too greasy and unhealthy. He usually buys fresh ingredients from the local market on Saturdays. His favorite dessert is homemade apple pie, though he never adds too much sugar to it. He dislikes spicy dishes, so he never uses red chili pepper in his recipes.',
        },
        question: {
          id: 'lgs-d1-q6',
          topic: 'Senaryo & Mutfak Tercihleri (In the Kitchen)',
          format: 'reading',
          badge: 'LGS · Scenario Analysis',
          passage:
            'Emir loves preparing meals for his family. He always prefers healthy cooking methods such as steaming and grilling because he thinks fried food is too greasy and unhealthy. He usually buys fresh ingredients from the local market on Saturdays. His favorite dessert is homemade apple pie, though he never adds too much sugar to it. He dislikes spicy dishes, so he never uses red chili pepper in his recipes.',
          question: 'Which of the following is NOT correct about Emir?',
          options: [
            'He avoids frying food because he thinks it is unhealthy.',
            'He shops for fresh ingredients at the weekend.',
            'He enjoys eating spicy meals with plenty of chili pepper.',
            'He likes making apple pie without using too much sugar.',
          ],
          correctIndex: 2,
          explanationTr:
            'Doğru Cevap C: Metinde Emir’in baharatlı yemekleri sevmediği ve tariflerinde asla kırmızı acı biber kullanmadığı ("dislikes spicy dishes, so he never uses red chili pepper") yazılıdır; bu yüzden C seçeneği YANLIŞTIR.\n• A doğrudur çünkü kızartmayı yağlı ve sağlıksız bulduğu için buharda pişirme ve ızgarayı seçer.\n• B doğrudur çünkü alışverişini cumartesi günleri (hafta sonu) yapar.\n• D doğrudur çünkü elmalı turtasına çok fazla şeker eklemez.',
        },
      },

      // Q7 — Unit 4 (On the Phone) · Telefon Diyaloğu Tamamlama
      {
        unitNumber: 4,
        unitTitle: 'On the Phone',
        questionTypeLabel: 'Diyalog / Mesajlaşma',
        question: {
          id: 'lgs-d1-q7',
          topic: 'Telefon Görüşmesi & Mesaj Bırakma (On the Phone)',
          format: 'dialogue',
          badge: 'LGS · Phone Call',
          dialogueLines: [
            {
              speaker: 'Secretary',
              text: 'Good morning, Star Dental Clinic. How may I help you?',
            },
            {
              speaker: 'Mr. Kaya',
              text: 'Hello, this is Kerem Kaya. Could I speak to Dr. Aydın, please?',
            },
            {
              speaker: 'Secretary',
              text: "Hold on a moment, please. Let me check... I'm sorry, he is examining a patient right now. ________?",
            },
            {
              speaker: 'Mr. Kaya',
              text: 'Yes, please. Could you tell him to call me back after 2 p.m.?',
            },
          ],
          question: 'Choose the best option to complete the phone conversation.',
          options: [
            'Could you repeat your clinic address, please',
            'Would you like to leave a message',
            'Why did you hang up the phone so quickly',
            'Are you inviting him to a birthday party',
          ],
          correctIndex: 1,
          explanationTr:
            'Doğru Cevap B: Doktorun şu an hasta muayene ettiği belirtildikten sonra Bay Kaya "Yes, please. Could you tell him to call me back after 2 p.m.?" (Evet lütfen, saat 14.00’ten sonra beni geri aramasını söyler misiniz?) diye yanıt vermiştir. Bu yanıta uyan soru "Mesaj bırakmak ister misiniz?" (Would you like to leave a message?) kalıbıdır.\n• A, C ve D seçenekleri telefon görüşmesinin akışı ve Bay Kaya’nın cevabıyla uyuşmamaktadır.',
        },
      },

      // Q8 — Unit 4 (On the Phone) · Paragraf Okuma-Anlama (Inference)
      {
        unitNumber: 4,
        unitTitle: 'On the Phone',
        questionTypeLabel: 'Paragraf Okuma-Anlama',
        question: {
          id: 'lgs-d1-q8',
          topic: 'İletişim Alışkanlıkları & Çıkarım (On the Phone)',
          format: 'reading',
          badge: 'LGS · Inference',
          passage:
            "Yesterday, 8th-grade students discussed how they keep in touch with friends. Ece said she prefers sending text messages because she thinks talking on the phone takes too much time. Berk prefers making video calls so he can see his friends' facial expressions. Meanwhile, Tuna likes writing emails for school projects, and Zeynep enjoys meeting face-to-face at a cafe whenever possible.",
          question: 'We can understand from the text that ________.',
          options: [
            'Ece spends hours talking on the phone every day',
            'Berk wants to see the person he is communicating with',
            'Tuna never uses the Internet for his school assignments',
            'Zeynep prefers texting to meeting her friends in person',
          ],
          correctIndex: 1,
          explanationTr:
            'Doğru Cevap B: Metinde Berk’in arkadaşlarının yüz ifadelerini görebilmek için görüntülü arama yapmayı ("making video calls so he can see his friends’ facial expressions") tercih ettiği söylenmektedir; buradan konuştuğu kişiyi görmek istediği çıkarımı yapılır.\n• A yanlıştır çünkü Ece telefonda konuşmanın çok zaman aldığını düşünmektedir.\n• C yanlıştır çünkü Tuna okul projeleri için e-posta yazmaktadır (internet kullanır).\n• D yanlıştır çünkü Zeynep mesajlaşmayı değil, yüz yüze buluşmayı sevmektedir.',
        },
      },

      // Q9 — Unit 5 (The Internet) · Durum / Senaryo Analizi
      {
        unitNumber: 5,
        unitTitle: 'The Internet',
        questionTypeLabel: 'Durum / Senaryo Analizi',
        visualCard: {
          kind: 'scenario',
          eyebrow: 'ONLINE SAFETY SCENARIO',
          title: 'What Happened to Deniz’s Laptop?',
          subtitle:
            'Deniz wanted to download a popular racing game for free. Instead of checking an official store, he clicked on a strange pop-up link from an unknown website and downloaded a file without using any antivirus software. Soon after, his laptop slowed down, and strangers sent messages from his social media account. His older sister warned him immediately.',
        },
        question: {
          id: 'lgs-d1-q9',
          topic: 'İnternet Güvenliği Senaryosu (The Internet)',
          format: 'reading',
          badge: 'LGS · Scenario Analysis',
          passage:
            'Deniz wanted to download a popular racing game for free. Instead of checking an official store, he clicked on a strange pop-up link from an unknown website and downloaded a file without using any antivirus software. Soon after, his laptop slowed down, and strangers sent messages from his social media account. His older sister warned him immediately.',
          question: 'Which safety advice should Deniz’s sister give him first to avoid this problem in the future?',
          options: [
            'Never download files from untrusted sites and always use antivirus protection.',
            'Share your social media password with friends so they can check your account.',
            'Click on every pop-up advertisement to get faster internet speed.',
            'Stop using computers for school projects and delete all your educational apps.',
          ],
          correctIndex: 0,
          explanationTr:
            'Doğru Cevap A: Deniz bilinmeyen bir siteden dosya indirip antivirüs kullanmadığı için bilgisayarına virüs bulaşmış ve hesabı ele geçirilmiştir. Gelecekte bunu önlemek için güvenilmeyen sitelerden dosya indirmemeli ve mutlaka antivirüs koruması kullanmalıdır.\n• B yanlıştır çünkü şifre paylaşmak güvenliği daha da tehlikeye atar.\n• C yanlıştır çünkü pop-up reklamlara tıklamak zaten sorunun kaynağıdır.\n• D yanlıştır çünkü eğitim uygulamalarını silmek konuyla ilgisizdir.',
        },
      },

      // Q10 — Unit 5 (The Internet) · Paragraf Okuma-Anlama (Main Idea)
      {
        unitNumber: 5,
        unitTitle: 'The Internet',
        questionTypeLabel: 'Paragraf Okuma-Anlama',
        question: {
          id: 'lgs-d1-q10',
          topic: 'İnternet Güvenliği & Ana Fikir (The Internet)',
          format: 'reading',
          badge: 'LGS · Main Idea',
          passage:
            'Nowadays, students use the Internet for researching homework, watching educational videos, and staying connected. However, internet safety experts warn teens about sharing private information such as home addresses, phone numbers, or school schedules with online strangers. They also recommend creating strong passwords with letters, numbers, and symbols, and never clicking suspicious attachments in emails.',
          question: 'What is the main purpose of the text?',
          options: [
            'To advertise a new social media application for high school students',
            'To explain how to repair broken Wi-Fi modems and cables at home',
            'To inform teenagers about staying safe while using the Internet',
            'To show why students should not use computers for school homework',
          ],
          correctIndex: 2,
          explanationTr:
            'Doğru Cevap C: Parçanın tamamında gençlerin internette kişisel bilgilerini paylaşmaması, güçlü şifreler oluşturması ve şüpheli eklere tıklamaması anlatılmaktadır; yani ana amaç interneti kullanırken güvende kalma konusunda bilgilendirmektir.\n• A, B ve D şıkları metinde geçmeyen tamamen alakasız veya ters amaçlardır.',
        },
      },
    ],
  },

  // =========================================================================
  // LGS DENEME 2 — 1–10. ÜNİTELER GENEL (10 Özgün Soru · Her Üniteden 1 Soru)
  // Dağılım: 2 Görsel/Grafik/Tablo · 3 Diyalog/Mesajlaşma · 3 Paragraf · 2 Senaryo
  // Üniteler: 1..10 eksiksiz kapsam
  // =========================================================================
  {
    id: 'lgs-deneme-2',
    title: 'LGS Deneme 2 (1–10. Üniteler Genel)',
    subtitle:
      '8. sınıfın 10 ünitesinin tamamını kapsayan gerçek MEB LGS provası. Tablo/tarif yorumlama, telefon ve mesaj diyalogları, paragraf çıkarımları ve senaryo analizleri içerir.',
    scopeLabel: '1–10. Üniteler Genel',
    durationMinutes: 15,
    unitNumbers: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    questions: [
      // Q1 — Unit 1 (Friendship) · Mesajlaşma Ekranı
      {
        unitNumber: 1,
        unitTitle: 'Friendship',
        questionTypeLabel: 'Diyalog / Mesajlaşma',
        question: {
          id: 'lgs-d2-q1',
          topic: 'Mesajlaşma & Parti Organizasyonu (Friendship)',
          format: 'chat',
          badge: 'LGS · Messaging Screen',
          chatMessages: [
            {
              sender: 'Ayşe',
              time: '15:20',
              text: "Hi Buse! I'm organizing a surprise slumber party for Elif on Friday night. Can you make it?",
            },
            {
              sender: 'Buse',
              time: '15:22',
              text: "I'd love to, Ayşe, thanks for inviting me! Do you need anything?",
              isMe: true,
            },
            {
              sender: 'Ayşe',
              time: '15:23',
              text: 'Could you bring some fruit juice and chips? Melis is bringing the birthday cake.',
            },
            {
              sender: 'Buse',
              time: '15:24',
              text: 'Sure, no problem! See you at 7 p.m. at your house.',
              isMe: true,
            },
          ],
          question: 'Which of the following is CORRECT according to the text messages?',
          options: [
            'Buse makes an excuse and refuses Ayşe’s invitation.',
            'Melis is responsible for bringing fruit juice and chips.',
            'The surprise slumber party is going to be at Buse’s house.',
            'Buse accepts the invitation and agrees to bring snacks and drinks.',
          ],
          correctIndex: 3,
          explanationTr:
            'Doğru Cevap D: Buse "I’d love to... Sure, no problem!" diyerek pijama partisi davetini kabul etmiş ve meyve suyu ile cips getirmeyi onaylamıştır.\n• A yanlıştır çünkü daveti reddetmemiş, kabul etmiştir.\n• B yanlıştır çünkü meyve suyu ve cipsi Buse getirecek, Melis ise doğum günü pastasını getirecektir.\n• C yanlıştır çünkü Buse "at your house" (senin evinde) diyerek partinin Ayşe’nin evinde olacağını belirtmektedir.',
        },
      },

      // Q2 — Unit 2 (Teen Life) · Paragraf Okuma-Anlama (Inference)
      {
        unitNumber: 2,
        unitTitle: 'Teen Life',
        questionTypeLabel: 'Paragraf Okuma-Anlama',
        question: {
          id: 'lgs-d2-q2',
          topic: 'Genç Yaşamı & Çıkarım (Teen Life)',
          format: 'reading',
          badge: 'LGS · Inference',
          passage:
            'Cem is a busy eighth-grader. Every morning before school, he goes jogging in the neighborhood park for thirty minutes. In the afternoons, he plays the acoustic guitar with his school band because he finds classical and pop rhythms very relaxing. Although his classmates play online video games until midnight, Cem prefers reading science magazines before going to sleep at 10 p.m.',
          question: 'What can we infer about Cem from the paragraph?',
          options: [
            'He prefers a healthy and balanced lifestyle to staying up late playing games.',
            'He cannot stand playing musical instruments in his free time.',
            'He stays awake past midnight every evening to play online games.',
            'He runs in the park with his school band every night.',
          ],
          correctIndex: 0,
          explanationTr:
            'Doğru Cevap A: Cem her sabah koşu yapmakta, öğleden sonraları gitar çalmakta ve gece yarısına kadar oyun oynayan arkadaşlarının aksine akşam saat 10’da bilim dergisi okuyup uyumaktadır; buradan sağlıklı ve dengeli bir yaşam tarzını tercih ettiği çıkarılır.\n• B yanlıştır çünkü gitar çalmayı rahatlatıcı bulmaktadır.\n• C yanlıştır çünkü gece yarısına kadar ayakta kalan Cem değil sınıf arkadaşlarıdır.\n• D yanlıştır çünkü koşuyu sabahları tek başına yapmaktadır.',
        },
      },

      // Q3 — Unit 3 (In the Kitchen) · Görsel / Tarif Kartı
      {
        unitNumber: 3,
        unitTitle: 'In the Kitchen',
        questionTypeLabel: 'Görsel / Grafik / Tablo',
        visualCard: {
          kind: 'recipe',
          eyebrow: 'HOMEMADE RECIPE CARD',
          title: 'Fresh Basil & Tomato Pasta',
          subtitle: 'Prep Time: 10 mins · Cook Time: 15 mins · Serves: 2',
          details: [
            {
              label: 'Ingredients',
              value: '250g pasta, 2 tomatoes, 1 clove of garlic, 2 tbsp olive oil, salt, fresh basil',
            },
            { label: 'Kitchen Tools', value: 'A deep pot, a frying pan, a strainer, a wooden spoon' },
          ],
          steps: [
            '1. Boil 1 liter of salted water in a deep pot and cook the pasta for 10 minutes.',
            '2. Chop the tomatoes and garlic, then fry them gently in olive oil in a pan.',
            '3. Drain the pasta with a strainer, mix it with the tomato sauce, and top with fresh basil.',
          ],
        },
        question: {
          id: 'lgs-d2-q3',
          topic: 'Tarif Kartı Yorumlama (In the Kitchen)',
          format: 'table',
          badge: 'LGS · Recipe Card',
          table: {
            caption: 'Fresh Basil & Tomato Pasta (Prep: 10 mins · Cook: 15 mins)',
            headers: ['Category', 'Details'],
            rows: [
              ['Ingredients', '250g pasta, 2 tomatoes, 1 clove of garlic, 2 tbsp olive oil, salt, fresh basil'],
              ['Tools', 'Deep pot, frying pan, strainer, wooden spoon'],
              ['Process', 'Boil pasta 10 mins -> Fry chopped garlic & tomatoes in olive oil -> Drain & mix'],
            ],
          },
          question: 'According to the recipe card, which of the following is NOT needed to prepare this dish?',
          options: [
            'A deep pot and a strainer for the pasta',
            'Fresh basil leaves and two tablespoons of olive oil',
            'Two hundred grams of butter and white sugar',
            'Chopped tomatoes and a clove of garlic',
          ],
          correctIndex: 2,
          explanationTr:
            'Doğru Cevap C: Tarif kartındaki malzemeler listesinde tereyağı ("butter") ve beyaz şeker ("sugar") kesinlikle yer almamaktadır.\n• A yanlıştır çünkü derin tencere ve süzgeç araçlar arasında geçer.\n• B yanlıştır çünkü zeytinyağı ve taze fesleğen malzemelerde vardır.\n• D yanlıştır çünkü domates ve sarımsak tarifte doğranıp sos yapımında kullanılır.',
        },
      },

      // Q4 — Unit 4 (On the Phone) · Telefon Diyaloğu Tamamlama
      {
        unitNumber: 4,
        unitTitle: 'On the Phone',
        questionTypeLabel: 'Diyalog / Mesajlaşma',
        question: {
          id: 'lgs-d2-q4',
          topic: 'Müşteri Hizmetleri & Telefon Görüşmesi (On the Phone)',
          format: 'dialogue',
          badge: 'LGS · Call Center',
          dialogueLines: [
            {
              speaker: 'Customer',
              text: "Hello, I bought a wireless speaker from your online store three days ago, but it doesn't turn on.",
            },
            {
              speaker: 'Agent',
              text: "I'm sorry to hear that, sir. ________?",
            },
            {
              speaker: 'Customer',
              text: 'Yes, it is 4829-TR.',
            },
            {
              speaker: 'Agent',
              text: 'Thank you. I see your purchase now. We will send a courier to replace your defective product tomorrow.',
            },
          ],
          question: 'Which question did the call center agent ask?',
          options: [
            'Would you like to buy a brand-new television today',
            'May I have your order number, please',
            'How long does it take to listen to pop music',
            'Can I speak to your science teacher right now',
          ],
          correctIndex: 1,
          explanationTr:
            'Doğru Cevap B: Müşteri hemen ardından "Yes, it is 4829-TR." şeklinde bir kod/numara vermiş ve görevli bu numarayla siparişi sistemde görmüştür. Dolayısıyla sorulan soru "Sipariş numaranızı alabilir miyim?" (May I have your order number, please?) olmalıdır.\n• A, C ve D şıkları verilen kod yanıtıyla hiçbir mantıksal bağ kurmaz.',
        },
      },

      // Q5 — Unit 5 (The Internet) · Durum / Senaryo Analizi
      {
        unitNumber: 5,
        unitTitle: 'The Internet',
        questionTypeLabel: 'Durum / Senaryo Analizi',
        visualCard: {
          kind: 'scenario',
          eyebrow: 'DIGITAL CITIZENSHIP CASE',
          title: 'Eda’s Online Research & Security Check',
          subtitle:
            'Eda has to prepare a presentation about renewable energy for her science class tomorrow. She connects to the Internet, searches reliable educational websites, takes short notes, and downloads two high-resolution charts. However, she receives an email saying "You won a free tablet! Click here and enter your credit card details." She immediately deletes the email without clicking the link.',
        },
        question: {
          id: 'lgs-d2-q5',
          topic: 'İnternet Kullanımı & Dolandırıcılık Senaryosu (The Internet)',
          format: 'reading',
          badge: 'LGS · Scenario Analysis',
          passage:
            'Eda has to prepare a presentation about renewable energy for her science class tomorrow. She connects to the Internet, searches reliable educational websites, takes short notes, and downloads two high-resolution charts. However, she receives an email saying "You won a free tablet! Click here and enter your credit card details." She immediately deletes the email without clicking the link.',
          question: 'Which of the following is NOT true about Eda?',
          options: [
            'She uses the Internet to do research for her school assignment.',
            'She acts carefully when she receives a suspicious email.',
            'She shares her credit card information to win a free tablet.',
            'She downloads helpful visual charts for her presentation.',
          ],
          correctIndex: 2,
          explanationTr:
            'Doğru Cevap C: Metnin sonunda Eda’nın linke tıklamadan e-postayı hemen sildiği ("immediately deletes the email without clicking the link") belirtilmiştir; yani kredi kartı bilgilerini ASLA paylaşmamıştır. Bu nedenle C seçeneği YANLIŞTIR.\n• A, B ve D seçenekleri metindeki ifadelerle birebir örtüşen doğru bilgilerdir.',
        },
      },

      // Q6 — Unit 6 (Adventures) · Görsel / Karşılaştırma Tablosu
      {
        unitNumber: 6,
        unitTitle: 'Adventures',
        questionTypeLabel: 'Görsel / Grafik / Tablo',
        visualCard: {
          kind: 'table',
          eyebrow: 'EXTREME SPORTS CAMP',
          title: 'Adrenaline Activities Comparison Chart',
          subtitle: 'Check minimum age, price, and required gear before booking',
        },
        question: {
          id: 'lgs-d2-q6',
          topic: 'Ekstrem Sporlar & Tablo Yorumlama (Adventures)',
          format: 'table',
          badge: 'LGS · Comparison Table',
          table: {
            caption: 'Adrenaline Sports Camp — Activity Options',
            headers: ['Activity', 'Difficulty', 'Equipment', 'Min. Age', 'Price'],
            rows: [
              ['Paragliding', 'High', 'Helmet, parachute, harness', '16', '$120'],
              ['Kayaking', 'Medium', 'Kayak, paddle, life jacket', '12', '$45'],
              ['Caving', 'Medium', 'Helmet, flashlight, boots', '14', '$60'],
              ['Bungee Jumping', 'Very High', 'Elastic rope, harness', '18', '$95'],
            ],
          },
          question:
            'Tarık is 15 years old and has a budget of $70. Which extreme sports can he join according to the table?',
          options: [
            'Only Paragliding is suitable for his age and budget.',
            'Both Kayaking and Caving fit his age and budget.',
            'Bungee Jumping and Caving are the best options for him.',
            'Only Bungee Jumping is affordable with his budget.',
          ],
          correctIndex: 1,
          explanationTr:
            'Doğru Cevap B: Tarık 15 yaşındadır ve 70 dolar bütçesi vardır.\n• Kayaking: Yaş sınırı 12 (15 >= 12 ✓) ve ücret $45 (45 <= 70 ✓).\n• Caving: Yaş sınırı 14 (15 >= 14 ✓) ve ücret $60 (60 <= 70 ✓).\nHer iki koşulu da sağlayan etkinlikler yalnızca Kayaking ve Caving’dir.\n• A yanlıştır çünkü Paragliding için yaş en az 16 ve fiyat $120’dır.\n• C ve D yanlıştır çünkü Bungee Jumping için yaş 18 ve fiyat $95’tir.',
        },
      },

      // Q7 — Unit 7 (Tourism) · Diyalog Tamamlama
      {
        unitNumber: 7,
        unitTitle: 'Tourism',
        questionTypeLabel: 'Diyalog / Mesajlaşma',
        question: {
          id: 'lgs-d2-q7',
          topic: 'Turizm Deneyimleri & Diyalog Tamamlama (Tourism)',
          format: 'dialogue',
          badge: 'LGS · Dialogue',
          dialogueLines: [
            {
              speaker: 'Liam',
              text: 'Have you ever visited Cappadocia in Türkiye?',
            },
            {
              speaker: 'Sude',
              text: 'Yes, I went there last autumn with my family. It was unforgettable!',
            },
            {
              speaker: 'Liam',
              text: 'Really? ________?',
            },
            {
              speaker: 'Sude',
              text: 'The fairy chimneys, the ancient underground cities, and taking a hot-air balloon ride at sunrise!',
            },
          ],
          question: 'Which question completes the conversation?',
          options: [
            'How long did you stay in Rome last summer',
            'What did you like most about the trip',
            'What is the weather forecast for London today',
            'How much did your flight ticket cost',
          ],
          correctIndex: 1,
          explanationTr:
            'Doğru Cevap B: Sude’nin cevabı ("Peri bacaları, antik yeraltı şehirleri ve gün doğumunda sıcak hava balonu turu!") gezide en çok beğendiği şeyleri sıralamaktadır. Bu cevaba uygun soru "Gezide en çok neyi sevdin?" (What did you like most about the trip?) sorusudur.\n• A Roma’da kalış süresini, C Londra hava durumunu, D uçak bileti fiyatını sorduğu için bağlama uymaz.',
        },
      },

      // Q8 — Unit 8 (Chores) · Durum / Senaryo Analizi
      {
        unitNumber: 8,
        unitTitle: 'Chores',
        questionTypeLabel: 'Durum / Senaryo Analizi',
        visualCard: {
          kind: 'scenario',
          eyebrow: 'HOUSEHOLD CHORES',
          title: 'The Yılmaz Family Weekly Duties',
          subtitle:
            'In the Yılmaz family, everyone shares the household chores fairly. Mr. Yılmaz is responsible for taking out the garbage every evening and mowing the lawn on Sundays. Mrs. Yılmaz does the grocery shopping and cooks dinner. Their son, Emre, must set the table before meals and feed their cat, Pamuk. Their daughter, İrem, is in charge of loading the dishwasher and tidying up the living room.',
        },
        question: {
          id: 'lgs-d2-q8',
          topic: 'Ev İşleri & Sorumluluk Dağılımı (Chores)',
          format: 'reading',
          badge: 'LGS · Scenario Analysis',
          passage:
            'In the Yılmaz family, everyone shares the household chores fairly. Mr. Yılmaz is responsible for taking out the garbage every evening and mowing the lawn on Sundays. Mrs. Yılmaz does the grocery shopping and cooks dinner. Their son, Emre, must set the table before meals and feed their cat, Pamuk. Their daughter, İrem, is in charge of loading the dishwasher and tidying up the living room.',
          question: 'According to the text, which of the following is CORRECT?',
          options: [
            'Emre is responsible for doing the grocery shopping on Sundays.',
            'Mrs. Yılmaz has to mow the lawn and take out the garbage.',
            'İrem loads the dishwasher and keeps the living room neat.',
            'Nobody in the family takes care of their pet cat.',
          ],
          correctIndex: 2,
          explanationTr:
            'Doğru Cevap C: Metinde kızları İrem’in bulaşık makinesini doldurmaktan ve oturma odasını toplamaktan ("loading the dishwasher and tidying up the living room") sorumlu olduğu açıkça belirtilmektedir.\n• A yanlıştır çünkü market alışverişini Bayan Yılmaz yapar.\n• B yanlıştır çünkü çimleri biçmek ve çöpü çıkarmak Bay Yılmaz’ın görevidir.\n• D yanlıştır çünkü Emre kedileri Pamuk’u beslemekle sorumludur.',
        },
      },

      // Q9 — Unit 9 (Science) · Paragraf Okuma-Anlama (Main Idea)
      {
        unitNumber: 9,
        unitTitle: 'Science',
        questionTypeLabel: 'Paragraf Okuma-Anlama',
        question: {
          id: 'lgs-d2-q9',
          topic: 'Bilimsel Araştırmalar & Ana Fikir (Science)',
          format: 'reading',
          badge: 'LGS · Main Idea',
          passage:
            'Scientific discoveries have transformed human health and daily life over the past century. For example, Nobel Prize-winning scientist Aziz Sancar spent years researching how cells repair damaged DNA. His work has helped doctors better understand cancer and develop more effective treatments. Scientists remind young students that great inventions begin with asking questions, working patiently in laboratories, and never giving up after failed experiments.',
          question: 'What is the main idea of the passage?',
          options: [
            'DNA research is too boring for young students to learn at school.',
            'Patient scientific research leads to discoveries that improve human life.',
            'Only Nobel Prize winners are allowed to work inside laboratories.',
            'Most important inventions happen by accident without any hard work.',
          ],
          correctIndex: 1,
          explanationTr:
            'Doğru Cevap B: Paragrafta Aziz Sancar örneği üzerinden bilimsel keşiflerin insan sağlığını ve yaşamını nasıl geliştirdiği, büyük buluşların merak, sabırlı laboratuvar çalışması ve vazgeçmeme ile gerçekleştiği vurgulanmaktadır.\n• A, C ve D şıkları metindeki düşüncenin tam tersi veya çarpıtılmış yargılardır.',
        },
      },

      // Q10 — Unit 10 (Natural Forces) · Paragraf Okuma-Anlama (Specific Information)
      {
        unitNumber: 10,
        unitTitle: 'Natural Forces',
        questionTypeLabel: 'Paragraf Okuma-Anlama',
        question: {
          id: 'lgs-d2-q10',
          topic: 'Doğal Afetler & Neden-Sonuç (Natural Forces)',
          format: 'reading',
          badge: 'LGS · Cause & Effect',
          passage:
            'Climate change and human activities are increasing the risk of natural disasters around the world. Deforestation—cutting down too many trees—destroys animal habitats and makes landslides and floods much more dangerous because tree roots hold the soil together. To reduce these risks, environmental organizations encourage citizens to plant more trees, recycle waste, save water, and switch to clean solar or wind energy.',
          question: 'According to the passage, why does cutting down trees increase the danger of landslides and floods?',
          options: [
            'Because solar and wind energy use large amounts of forest water',
            'Because tree roots are needed to keep the soil firmly in place',
            'Because recycling waste creates harmful storms in mountain areas',
            'Because wild animals build dams across major city rivers',
          ],
          correctIndex: 1,
          explanationTr:
            'Doğru Cevap B: Parçada ormansızlaşmanın heyelan ve selleri daha tehlikeli hale getirmesinin nedeni açıkça "...because tree roots hold the soil together" (çünkü ağaç kökleri toprağı bir arada tutar) ifadesiyle verilmiştir.\n• A, C ve D şıklarında böyle bir neden-sonuç ilişkisi metinde yer almamaktadır.',
        },
      },
    ],
  },
  ...LGS_MOCK_EXAMS_EXTRA,
];
