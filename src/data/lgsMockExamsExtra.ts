import type { LgsMockExamDefinition } from '@/src/data/lgsMockExamsData';

export const LGS_MOCK_EXAMS_EXTRA: LgsMockExamDefinition[] = [
  // =========================================================================
  // LGS DENEME 3 — GENEL TARAMA (ORTA/ZOR SEVİYE · 1–10. ÜNİTELER)
  // =========================================================================
  {
    id: 'lgs-deneme-3',
    title: 'LGS Deneme 3 (Genel Tarama - Orta/Zor Seviye)',
    subtitle:
      '8. sınıfın 10 ünitesini orta ve zor düzeyde tarayan; karakter analizi, grafik okuma, broşür inceleme ve çıkarım sorularından oluşan kapsamlı LGS sınavı.',
    scopeLabel: 'Orta / Zor · Tüm Üniteler',
    durationMinutes: 15,
    unitNumbers: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    questions: [
      // Q1 — Unit 1 (Friendship) · Durum / Senaryo Analizi
      {
        unitNumber: 1,
        unitTitle: 'Friendship',
        questionTypeLabel: 'Durum / Senaryo Analizi',
        visualCard: {
          kind: 'scenario',
          eyebrow: 'PERSONALITY MATCHING',
          title: 'Who Should Kerem Choose as a Best Friend?',
          subtitle:
            'Kerem looks for a true friend who never tells lies, always backs him up when he is in trouble, and keeps his secrets. Here are comments about four classmates:\n• Ceren: "She loves sharing her notes, but she sometimes tells others what I told her in private."\n• Tolga: "He is super funny and makes great jokes, yet he refuses to help when things get serious."\n• Ozan: "You can always trust him. He tells the truth, protects his friends, and never reveals a secret."\n• Melis: "She never forgets birthdays, though she occasionally stretches the truth to avoid problems."',
        },
        question: {
          id: 'lgs-d3-q1',
          topic: 'Arkadaşlık Özellikleri & Senaryo Analizi (Friendship)',
          format: 'reading',
          badge: 'LGS · Scenario Analysis',
          passage:
            'Kerem looks for a true friend who never tells lies, always backs him up when he is in trouble, and keeps his secrets.\n• Ceren: Shares notes, but sometimes tells others private secrets.\n• Tolga: Funny, yet refuses to help in serious situations.\n• Ozan: Trustworthy, tells the truth, supports his friends, and never reveals secrets.\n• Melis: Remembers birthdays, though occasionally stretches the truth.',
          question: 'According to Kerem’s expectations, who is the most suitable friend for him?',
          options: ['Ceren', 'Tolga', 'Ozan', 'Melis'],
          correctIndex: 2,
          explanationTr:
            'Doğru Cevap C (Ozan): Kerem dürüst olan ("never tells lies"), zor durumda destek veren ("backs him up") ve sır saklayan ("keeps his secrets") bir arkadaş aramaktadır. Ozan bu üç özelliğin tamamına sahiptir.\n• A (Ceren) yanlıştır çünkü gizli anlatılanları başkalarına söylemektedir (sır tutamaz).\n• B (Tolga) yanlıştır çünkü ciddi durumlarda yardım etmeyi reddeder.\n• D (Melis) yanlıştır çünkü zaman zaman gerçeği çarpıtmaktadır.',
        },
      },

      // Q2 — Unit 2 (Teen Life) · Görsel / Grafik
      {
        unitNumber: 2,
        unitTitle: 'Teen Life',
        questionTypeLabel: 'Görsel / Grafik / Tablo',
        visualCard: {
          kind: 'chart',
          eyebrow: 'SCHOOL LIBRARY SURVEY',
          title: 'Favorite Book Genres Among 8th Graders',
          subtitle: 'Results from 200 middle school students in Ankara',
          chartBars: [
            { label: 'Detective & Mystery Novels', percent: 45, colorHex: '#0F766E' },
            { label: 'Science Fiction Stories', percent: 25, colorHex: '#0284C7' },
            { label: 'Biographical Books', percent: 20, colorHex: '#D97706' },
            { label: 'Fantasy & Adventure', percent: 10, colorHex: '#E11D48' },
          ],
        },
        question: {
          id: 'lgs-d3-q2',
          topic: 'Kitap Türleri & Grafik Analizi (Teen Life)',
          format: 'table',
          badge: 'LGS · Chart Analysis',
          table: {
            caption: 'Favorite Book Genres Among 200 8th Graders',
            headers: ['Book Genre', 'Preference Rate'],
            rows: [
              ['Detective & Mystery Novels', '45%'],
              ['Science Fiction Stories', '25%'],
              ['Biographical Books', '20%'],
              ['Fantasy & Adventure', '10%'],
            ],
          },
          question: 'Which of the following is NOT correct according to the chart?',
          options: [
            'Nearly half of the students prefer reading detective and mystery novels.',
            'Science fiction is more popular than biographical books among the teens.',
            'Biographical books are the least favorite genre among 8th graders.',
            'The total rate of biographical and fantasy books is lower than detective novels.',
          ],
          correctIndex: 2,
          explanationTr:
            'Doğru Cevap C: Grafikte en az sevilen kitap türü %10 ile "Fantasy & Adventure"dır. Biyografik kitaplar ise %20 oranıyla üçüncü sıradadır; dolayısıyla en az sevilen tür olduğu ifadesi YANLIŞTIR.\n• A doğrudur çünkü %45 neredeyse yarıya (%50) yakındır.\n• B doğrudur çünkü bilim kurgu (%25) biyografiden (%20) yüksektir.\n• D doğrudur çünkü %20 + %10 = %30 eder ve bu oran %45’ten düşüktür.',
        },
      },

      // Q3 — Unit 3 (In the Kitchen) · Diyalog Tamamlama
      {
        unitNumber: 3,
        unitTitle: 'In the Kitchen',
        questionTypeLabel: 'Diyalog / Mesajlaşma',
        question: {
          id: 'lgs-d3-q3',
          topic: 'Restoran Siparişi & Diyalog (In the Kitchen)',
          format: 'dialogue',
          badge: 'LGS · Restaurant Dialogue',
          dialogueLines: [
            {
              speaker: 'Waiter',
              text: 'Welcome to Olive Garden Bistro. May I take your order?',
            },
            {
              speaker: 'Ece',
              text: "Yes, please. I'd like a bowl of lentil soup first, followed by grilled chicken with steamed vegetables.",
            },
            {
              speaker: 'Waiter',
              text: 'Great choice! Would you like to order any dessert after your main course?',
            },
            {
              speaker: 'Ece',
              text: '________. Could I just have a bottle of mineral water, please?',
            },
          ],
          question: 'Which sentence completes the conversation correctly?',
          options: [
            'Yes, bring me two slices of chocolate cake right away',
            'No, thank you. I am trying to avoid sugary food today',
            'Actually, I prefer boiling the chicken in spicy tomato sauce',
            'First, chop the onions and mix them in a large bowl',
          ],
          correctIndex: 1,
          explanationTr:
            'Doğru Cevap B: Garson tatlı isteyip istemediğini sorduğunda Ece hemen ardından "Could I just have a bottle of mineral water, please?" (Sadece bir şişe maden suyu alabilir miyim?) diyerek tatlıyı kibarca reddetmiştir. Bu akışa yalnızca B ("Hayır, teşekkürler. Bugün şekerli yiyeceklerden kaçınmaya çalışıyorum.") uyar.\n• A tatlıyı kabul ettiği için devamındaki "just mineral water" ile çelişir.\n• C ve D müşteri siparişi değil yemek tarifi cümleleridir.',
        },
      },

      // Q4 — Unit 4 (On the Phone) · Paragraf Okuma-Anlama (Specific Information)
      {
        unitNumber: 4,
        unitTitle: 'On the Phone',
        questionTypeLabel: 'Paragraf Okuma-Anlama',
        question: {
          id: 'lgs-d3-q4',
          topic: 'Akıllı Telefon Kullanımı & Okuma (On the Phone)',
          format: 'reading',
          badge: 'LGS · Specific Information',
          passage:
            'Smartphones make daily communication faster, but teenagers need clear habits to use them responsibly. In a recent school workshop, students listed three golden rules: First, always turn phones to silent mode during classes and library hours so nobody gets distracted. Second, keep conversations short in public places like buses. Third, call elderly relatives regularly instead of only sending short emojis, because hearing a warm voice means a lot to them.',
          question: 'According to the text, why should teenagers prefer calling elderly relatives instead of sending emojis?',
          options: [
            'Because elderly people do not know how to turn on silent mode',
            'Because talking on the phone makes bus rides much shorter',
            'Because hearing a warm voice makes elderly relatives feel valued',
            'Because sending short emojis is forbidden in school libraries',
          ],
          correctIndex: 2,
          explanationTr:
            'Doğru Cevap C: Metinde yaşlı akrabaları emoji göndermek yerine düzenli aramanın nedeni "...because hearing a warm voice means a lot to them" (çünkü sıcak bir ses duymak onlar için çok şey ifade eder / kendilerini değerli hissettirir) cümlesiyle verilmiştir.\n• A, B ve D şıkları metindeki farklı kuralları yanlış biçimde birleştiren çeldiricilerdir.',
        },
      },

      // Q5 — Unit 5 (The Internet) · Diyalog / Mesajlaşma Ekranı
      {
        unitNumber: 5,
        unitTitle: 'The Internet',
        questionTypeLabel: 'Diyalog / Mesajlaşma',
        question: {
          id: 'lgs-d3-q5',
          topic: 'Dosya Paylaşımı & Mesajlaşma (The Internet)',
          format: 'chat',
          badge: 'LGS · Tech Chat',
          chatMessages: [
            {
              sender: 'Yiğit',
              time: '20:15',
              text: "Are you there, Emre? I'm trying to email our 45 MB science slideshow to Mr. Demir, but the system keeps giving a file-size error.",
            },
            {
              sender: 'Emre',
              time: '20:17',
              text: 'Oh, most email services do not allow attachments bigger than 25 MB!',
              isMe: true,
            },
            {
              sender: 'Yiğit',
              time: '20:18',
              text: 'What should I do now? The deadline is tonight at 11 p.m.',
            },
            {
              sender: 'Emre',
              time: '20:20',
              text: 'Upload the file to our cloud drive folder, copy the link, and paste it into your email.',
              isMe: true,
            },
          ],
          question: 'Why does Yiğit fail to send the email at first, and how does Emre solve it?',
          options: [
            'The internet connection is broken; Emre restarts the school modem.',
            'The attachment is too large for email; Emre suggests sharing a cloud drive link.',
            'Mr. Demir changed his email password; Emre sends him a new password.',
            'The slideshow was deleted by a virus; Emre writes a brand-new project.',
          ],
          correctIndex: 1,
          explanationTr:
            'Doğru Cevap B: Yiğit 45 MB’lık sunumu e-posta eki olarak göndermeye çalışırken dosya boyutu hatası almıştır ("file-size error"). Emre ise dosyayı bulut sürücüye (cloud drive) yükleyip bağlantısını e-postaya yapıştırmasını önermiştir.\n• A, C ve D şıklarında geçen modem arızası, şifre değişimi veya virüs gibi durumlar mesajlarda yoktur.',
        },
      },

      // Q6 — Unit 6 (Adventures) · Paragraf Okuma-Anlama (Inference)
      {
        unitNumber: 6,
        unitTitle: 'Adventures',
        questionTypeLabel: 'Paragraf Okuma-Anlama',
        question: {
          id: 'lgs-d3-q6',
          topic: 'Macera Sporları & Çıkarım (Adventures)',
          format: 'reading',
          badge: 'LGS · Inference',
          passage:
            'Nina and Ken are planning a summer holiday together, yet they have very different tastes in extreme sports. Nina loves water adventures; she enjoys scuba diving to watch colorful sea creatures and goes white-water rafting with her friends. Ken, on the other hand, prefers sky-high challenges and mountain views. He finds underwater sports boring and slightly scary, so he dreams of trying hang-gliding and rock climbing instead.',
          question: 'What can we infer about Nina and Ken from the passage?',
          options: [
            'They both want to spend all day exploring underwater caves.',
            'Ken enjoys high-altitude activities, whereas Nina prefers water sports.',
            'Nina is too afraid to try any kind of water adventure.',
            'They agree that hang-gliding is the most boring sport on Earth.',
          ],
          correctIndex: 1,
          explanationTr:
            'Doğru Cevap B: Parçada Nina’nın su sporlarını (scuba diving, rafting) sevdiği, Ken’in ise su altı sporlarını sıkıcı bulup yüksekten yapılan etkinlikleri ve dağ manzaralarını (hang-gliding, rock climbing) tercih ettiği net biçimde anlatılmaktadır.\n• A, C ve D şıkları metindeki kişilerin tercihlerinin tam tersidir.',
        },
      },

      // Q7 — Unit 7 (Tourism) · Görsel / Broşür
      {
        unitNumber: 7,
        unitTitle: 'Tourism',
        questionTypeLabel: 'Görsel / Grafik / Tablo',
        visualCard: {
          kind: 'poster',
          eyebrow: 'ANATOLIA HERITAGE TOURS',
          title: '3-Day Ancient Ephesus & Pamukkale Tour',
          subtitle: 'Explore historic ruins, travertine terraces, and Aegean culture!',
          details: [
            { label: 'Duration', value: '3 Days / 2 Nights' },
            { label: 'Accommodation', value: '4-Star Boutique Hotel (Breakfast & Dinner included)' },
            { label: 'Included', value: 'Museum entrance tickets, air-conditioned bus & English guide' },
            { label: 'Excluded', value: 'Flight tickets and daily lunches' },
            { label: 'Price', value: '€180 per person' },
          ],
          note: 'Early booking discount of 15% applies until April 30.',
        },
        question: {
          id: 'lgs-d3-q7',
          topic: 'Turizm Broşürü Yorumlama (Tourism)',
          format: 'invitation',
          badge: 'LGS · Tour Brochure',
          invitation: {
            title: '3-Day Ancient Ephesus & Pamukkale Tour',
            subtitle: 'Explore historic ruins, travertine terraces, and Aegean culture!',
            date: '3 Days / 2 Nights (15% discount before April 30)',
            time: '4-Star Boutique Hotel (Breakfast & Dinner included)',
            place: 'Ephesus & Pamukkale',
            fee: '€180 per person',
            rsvp: 'Included: Museum tickets, bus & guide · Excluded: Flight tickets & daily lunches',
          },
          question: 'Which of the following does a tourist have to pay EXTRA money for during the tour?',
          options: [
            'Museum entrance fees at Ephesus',
            'Breakfast and dinner at the 4-star hotel',
            'Daily lunches and flight tickets',
            'Transportation on the air-conditioned tour bus',
          ],
          correctIndex: 2,
          explanationTr:
            'Doğru Cevap C: Broşürde "Excluded" (Fiyata Dahil Olmayanlar) başlığı altında açıkça uçak biletleri ("Flight tickets") ve öğle yemekleri ("daily lunches") yazmaktadır; dolayısıyla turist bunları ekstra ödemelidir.\n• A, B ve D şıklarındaki müze girişleri, kahvaltı/akşam yemeği ve klimalı otobüs ulaşımı fiyata dahildir ("Included").',
        },
      },

      // Q8 — Unit 8 (Chores) · Diyalog Tamamlama
      {
        unitNumber: 8,
        unitTitle: 'Chores',
        questionTypeLabel: 'Diyalog / Mesajlaşma',
        question: {
          id: 'lgs-d3-q8',
          topic: 'Ev İşleri Paylaşımı & Diyalog (Chores)',
          format: 'dialogue',
          badge: 'LGS · Family Dialogue',
          dialogueLines: [
            {
              speaker: 'Mom',
              text: 'Aunt Zeynep and her family are arriving at 6 p.m., and the house still needs a lot of work.',
            },
            {
              speaker: 'Barış',
              text: "Don't worry, Mom! I've already vacuumed the carpets and watered the plants. What should I do next?",
            },
            {
              speaker: 'Mom',
              text: '________. I will prepare the dinner in the kitchen at the same time.',
            },
            {
              speaker: 'Barış',
              text: 'Sure, I will put the clean plates, forks, and napkins on the dining table right away.',
            },
          ],
          question: 'Which option best completes the dialogue?',
          options: [
            'Could you please set the table before they arrive',
            'Why don’t you vacuum the living room carpet first',
            'Have you finished watering the plants on the balcony yet',
            'You must study for your English test in your bedroom',
          ],
          correctIndex: 0,
          explanationTr:
            'Doğru Cevap A: Barış bir sonraki satırda "Elbette, temiz tabakları, çatalları ve peçeteleri hemen yemek masasına koyacağım." dediği için annesi ondan masayı kurmasını ("Could you please set the table before they arrive?") istemiş olmalıdır.\n• B ve C şıklarındaki halıyı süpürme ve çiçek sulama işlerini Barış zaten bitirdiğini söylemiştir.\n• D şıkkı ise masayı kurma yanıtıyla ilgisizdir.',
        },
      },

      // Q9 — Unit 9 (Science) · Durum / Senaryo Analizi
      {
        unitNumber: 9,
        unitTitle: 'Science',
        questionTypeLabel: 'Durum / Senaryo Analizi',
        visualCard: {
          kind: 'scenario',
          eyebrow: 'SCIENCE MUSEUM EXHIBITION',
          title: 'Milestone Discoveries & Inventions Gallery',
          subtitle:
            'Welcome to the Science Museum! Explore our four special rooms:\n• Room 1 (1440): The Printing Press — Helped books spread rapidly across the world.\n• Room 2 (1769): The Steam Engine — Powered factories, trains, and early ships.\n• Room 3 (1876): The Telephone — Enabled instant voice communication over long distances.\n• Room 4 (1928): Penicillin — The first antibiotic discovered by Alexander Fleming, saving millions of patients from deadly infections.',
        },
        question: {
          id: 'lgs-d3-q9',
          topic: 'Buluşlar & Müze Senaryosu (Science)',
          format: 'reading',
          badge: 'LGS · Scenario Analysis',
          passage:
            'Science Museum Special Rooms:\n• Room 1 (1440): The Printing Press — Spread books rapidly.\n• Room 2 (1769): The Steam Engine — Powered factories and trains.\n• Room 3 (1876): The Telephone — Instant voice communication.\n• Room 4 (1928): Penicillin — First antibiotic discovered by Alexander Fleming, saving millions from deadly infections.',
          question:
            'Aslı is writing a science report about medical breakthroughs that improved human survival. Which museum room should she visit first?',
          options: [
            'Room 1 (The Printing Press)',
            'Room 2 (The Steam Engine)',
            'Room 3 (The Telephone)',
            'Room 4 (Penicillin)',
          ],
          correctIndex: 3,
          explanationTr:
            'Doğru Cevap D (Room 4 - Penicillin): Aslı insanların hayatta kalmasını sağlayan tıbbi gelişmeler ("medical breakthroughs") üzerine rapor hazırlamaktadır. İlk antibiyotik olan ve milyonlarca hastayı ölümcül enfeksiyonlardan kurtaran Penisilin 4. odada sergilenmektedir.\n• A basım/yayıncılık, B ulaşım/sanayi, C ise iletişim alanındaki icatlardır.',
        },
      },

      // Q10 — Unit 10 (Natural Forces) · Paragraf Okuma-Anlama (Specific Info)
      {
        unitNumber: 10,
        unitTitle: 'Natural Forces',
        questionTypeLabel: 'Paragraf Okuma-Anlama',
        question: {
          id: 'lgs-d3-q10',
          topic: 'Deprem Hazırlığı & Okuma (Natural Forces)',
          format: 'reading',
          badge: 'LGS · Disaster Preparedness',
          passage:
            'Living in an earthquake zone requires careful preparation before a tremor ever happens. Experts advise families to fix heavy bookshelves to the walls so they cannot fall over, and to prepare an emergency kit containing bottled water, canned food, a flashlight, batteries, a whistle, and basic first-aid supplies. During the shaking, everyone should stay calm, follow the "Drop, Cover, and Hold On" rule under a sturdy desk, and never use elevators.',
          question: 'Which action is recommended BEFORE an earthquake occurs?',
          options: [
            'Taking the elevator quickly to reach the ground floor',
            'Fixing heavy furniture to the walls and packing an emergency kit',
            'Running outside onto balconies while the building is shaking',
            'Turning off flashlights to save electricity after a flood',
          ],
          correctIndex: 1,
          explanationTr:
            'Doğru Cevap B: Parçada deprem olmadan ÖNCE ("before a tremor ever happens") ağır kitaplıkların duvarlara sabitlenmesi ve içinde su, konserve, el feneri, düdük ve ilk yardım malzemeleri bulunan acil durum çantası hazırlanması tavsiye edilmektedir.\n• A ve C yanlıştır çünkü asansör kullanmak ve sarsıntı anında koşmak yasak/tehlikelidir.\n• D yanlıştır çünkü el feneri acil durum çantası için gereklidir ve metinde selden bahsedilmemektedir.',
        },
      },
    ],
  },

  // =========================================================================
  // LGS DENEME 4 — YENİ NESİL PARAGRAF VE TABLO ODAKLI (1–10. ÜNİTELER)
  // =========================================================================
  {
    id: 'lgs-deneme-4',
    title: 'LGS Deneme 4 (Yeni Nesil Paragraf ve Tablo Odaklı)',
    subtitle:
      'Tablo eşleştirme, anket istatistiği, uzun okuma parçaları, hava uyarısı ve görev çizelgeleri üzerine kurgulanmış yüksek dikkat gerektiren LGS denemesi.',
    scopeLabel: 'Paragraf & Tablo Odaklı',
    durationMinutes: 15,
    unitNumbers: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    questions: [
      // Q1 — Unit 1 (Friendship) · Görsel / Tablo
      {
        unitNumber: 1,
        unitTitle: 'Friendship',
        questionTypeLabel: 'Görsel / Grafik / Tablo',
        visualCard: {
          kind: 'table',
          eyebrow: 'STUDENT CLUB PROFILES',
          title: 'Personal Traits & Weekend Interests',
        },
        question: {
          id: 'lgs-d4-q1',
          topic: 'Kişilik & İlgi Alanı Tablosu (Friendship)',
          format: 'table',
          badge: 'LGS · Profile Table',
          table: {
            caption: 'Classmates’ Personality Traits & Weekend Interests',
            headers: ['Student', 'Personality', 'Loves', 'Dislikes'],
            rows: [
              ['Alper', 'Punctual, helpful', 'Visiting art exhibitions', 'Loud concerts'],
              ['Derya', 'Easygoing, creative', 'Painting & visiting galleries', 'Crowded stadiums'],
              ['Sinan', 'Outgoing, energetic', 'Watching football matches', 'Quiet museums'],
              ['Yaren', 'Ambitious, serious', 'Playing chess tournaments', 'Art exhibitions'],
            ],
          },
          question: 'Which two students share similar interests and would enjoy going to an art gallery together?',
          options: [
            'Alper and Sinan',
            'Derya and Yaren',
            'Alper and Derya',
            'Sinan and Yaren',
          ],
          correctIndex: 2,
          explanationTr:
            'Doğru Cevap C (Alper and Derya): Tabloda Alper sanat sergilerini gezmekten ("Visiting art exhibitions"), Derya ise resim yapmaktan ve galeri gezmekten ("Painting & visiting galleries") hoşlanmaktadır; ikisi de kalabalık ve gürültülü yerlerden hoşlanmadığı için harika anlaşırlar.\n• A, B ve D şıklarındaki Sinan sessiz müzelerden, Yaren ise sanat sergilerinden hoşlanmamaktadır ("Dislikes").',
        },
      },

      // Q2 — Unit 2 (Teen Life) · Paragraf Okuma-Anlama (Inference)
      {
        unitNumber: 2,
        unitTitle: 'Teen Life',
        questionTypeLabel: 'Paragraf Okuma-Anlama',
        question: {
          id: 'lgs-d4-q2',
          topic: 'İlgi Alanları & Karşılaştırma (Teen Life)',
          format: 'reading',
          badge: 'LGS · Inference',
          passage:
            'Twin sisters Lara and Mira look very similar, yet their daily routines could not be more different. Lara prefers casual clothes like hoodies and sneakers, listens to energetic hip-hop tracks, and loves cycling along the seaside before breakfast. Mira, on the other hand, wears classic outfits, enjoys quiet violin melodies, and spends her mornings sketching nature scenes in a notebook. Despite these differences, they always have dinner together and share stories about their day.',
          question: 'What can we understand about Lara and Mira from the passage?',
          options: [
            'They have identical tastes in music, sports, and fashion.',
            'Even though they have opposite hobbies, they have a warm relationship.',
            'Mira prefers hip-hop music and cycling to classical instruments.',
            'They never talk to each other because their routines are different.',
          ],
          correctIndex: 1,
          explanationTr:
            'Doğru Cevap B: İkiz kardeşlerin kıyafet, müzik ve hobi tercihleri tamamen farklı olmasına rağmen ("could not be more different"), her akşam birlikte yemek yiyip günlerini paylaştıkları ("Despite these differences, they always have dinner together and share stories") ifade edilmiştir.\n• A ve C metindeki bilgilere zıttır.\n• D ise birbirleriyle konuşmadıklarını iddia ettiği için yanlıştır.',
        },
      },

      // Q3 — Unit 3 (In the Kitchen) · Görsel / Tarif Kartı
      {
        unitNumber: 3,
        unitTitle: 'In the Kitchen',
        questionTypeLabel: 'Görsel / Grafik / Tablo',
        visualCard: {
          kind: 'recipe',
          eyebrow: 'CHEF SPECIAL MENU',
          title: 'Oven-Baked Salmon & Roasted Veggies',
          subtitle: 'Oven Temperature: 200°C · Baking Time: 25 minutes · Serves: 3',
          details: [
            {
              label: 'Ingredients',
              value: '3 salmon fillets, 2 potatoes, 1 head of broccoli, 3 tbsp olive oil, lemon juice, rosemary',
            },
            {
              label: 'Important Tip',
              value: 'Preheat the oven for 10 minutes before placing the baking tray inside.',
            },
          ],
          steps: [
            '1. Cut the potatoes into small cubes and separate the broccoli florets.',
            '2. Season the fish and vegetables with olive oil, lemon juice, salt, and rosemary.',
            '3. Bake at 200°C for 25 minutes until the salmon turns tender and golden.',
          ],
        },
        question: {
          id: 'lgs-d4-q3',
          topic: 'Fırın Yemeği Tarifi Analizi (In the Kitchen)',
          format: 'table',
          badge: 'LGS · Recipe Card',
          table: {
            caption: 'Oven-Baked Salmon & Roasted Veggies (200°C · 25 mins)',
            headers: ['Detail', 'Information'],
            rows: [
              ['Ingredients', '3 salmon fillets, 2 potatoes, 1 broccoli, 3 tbsp olive oil, lemon juice, rosemary'],
              ['Preparation', 'Preheat oven 10 mins -> Cut potatoes & broccoli -> Season with oil, lemon & rosemary'],
              ['Cooking', 'Bake in the preheated oven at 200°C for 25 minutes'],
            ],
          },
          question: 'Which statement is CORRECT according to the recipe card?',
          options: [
            'You should fry the salmon fillets in a deep pan of butter.',
            'The oven must be heated beforehand before you bake the tray.',
            'This meal takes at least two hours to bake at 100°C.',
            'No vegetables are used in this homemade dish.',
          ],
          correctIndex: 1,
          explanationTr:
            'Doğru Cevap B: Karttaki önemli ipucunda ("Preheat the oven for 10 minutes before placing the baking tray inside") fırının tepsiyi koymadan önce ısıtılması gerektiği açıkça yazmaktadır.\n• A yanlıştır çünkü yemek yağda kızartılmaz, fırında pişirilir ("Oven-Baked") ve tereyağı yerine zeytinyağı kullanılır.\n• C yanlıştır çünkü pişirme süresi 25 dakika, sıcaklık ise 200°C’dir.\n• D yanlıştır çünkü patates ve brokoli kullanılmaktadır.',
        },
      },

      // Q4 — Unit 4 (On the Phone) · Mesajlaşma Ekranı
      {
        unitNumber: 4,
        unitTitle: 'On the Phone',
        questionTypeLabel: 'Diyalog / Mesajlaşma',
        question: {
          id: 'lgs-d4-q4',
          topic: 'Telefon Görüşmesi & Mesajlaşma (On the Phone)',
          format: 'chat',
          badge: 'LGS · Text Messages',
          chatMessages: [
            {
              sender: 'Can',
              time: '14:02',
              text: 'Hey Bora, are we still meeting at the history museum entrance at 3:30 p.m.?',
            },
            {
              sender: 'Bora',
              time: '14:04',
              text: "Yes, definitely! Just one thing: my phone battery is down to 2%, so it might shut off on the bus.",
              isMe: true,
            },
            {
              sender: 'Can',
              time: '14:05',
              text: 'No problem! Wait near the ticket booth if you arrive earlier.',
            },
            {
              sender: 'Bora',
              time: '14:06',
              text: "Okay, I'll bring my museum card too. See you at 3:30!",
              isMe: true,
            },
          ],
          question: 'Why might Can NOT be able to reach Bora on his mobile phone while Bora is on the bus?',
          options: [
            'Because Bora forgot his museum card at home',
            'Because Bora’s phone battery is nearly empty and may turn off',
            'Because Bora refuses to meet Can at the history museum',
            'Because buses do not allow passengers to speak on the phone',
          ],
          correctIndex: 1,
          explanationTr:
            'Doğru Cevap B: Bora mesajında telefonunun şarjının %2’ye düştüğünü ve otobüste kapanabileceğini ("my phone battery is down to 2%, so it might shut off on the bus") söylemiştir.\n• A yanlıştır çünkü müze kartını getireceğini söylemiştir.\n• C yanlıştır çünkü buluşmayı onaylamıştır.\n• D metinde yer almayan bir uydurma bilgidir.',
        },
      },

      // Q5 — Unit 5 (The Internet) · Görsel / Grafik
      {
        unitNumber: 5,
        unitTitle: 'The Internet',
        questionTypeLabel: 'Görsel / Grafik / Tablo',
        visualCard: {
          kind: 'chart',
          eyebrow: 'INTERNET USAGE REPORT',
          title: 'How 8th-Grade Students Use the Internet Weekly',
          subtitle: 'Survey conducted across 120 students',
          chartBars: [
            { label: 'Researching Homework & Projects', percent: 35, colorHex: '#0F766E' },
            { label: 'Watching Educational Videos', percent: 25, colorHex: '#0284C7' },
            { label: 'Messaging Friends & Family', percent: 25, colorHex: '#D97706' },
            { label: 'Online Shopping', percent: 15, colorHex: '#E11D48' },
          ],
        },
        question: {
          id: 'lgs-d4-q5',
          topic: 'İnternet Alışkanlıkları Grafiği (The Internet)',
          format: 'table',
          badge: 'LGS · Bar Chart',
          table: {
            caption: 'How 8th-Grade Students Use the Internet Weekly',
            headers: ['Purpose', 'Percentage'],
            rows: [
              ['Researching Homework & Projects', '35%'],
              ['Watching Educational Videos', '25%'],
              ['Messaging Friends & Family', '25%'],
              ['Online Shopping', '15%'],
            ],
          },
          question: 'Which of the following is CORRECT according to the chart?',
          options: [
            'More students use the Internet for online shopping than for messaging.',
            'Watching educational videos and messaging friends share the exact same rate.',
            'Researching homework is the least common reason to go online.',
            'Over half of the students spend their time buying things online.',
          ],
          correctIndex: 1,
          explanationTr:
            'Doğru Cevap B: Grafikte "Watching Educational Videos" (%25) ve "Messaging Friends & Family" (%25) tamamen aynı orana sahiptir.\n• A yanlıştır çünkü çevrimiçi alışveriş (%15) mesajlaşmadan (%25) düşüktür.\n• C yanlıştır çünkü ödev araştırması %35 ile en yüksek orandır.\n• D yanlıştır çünkü alışveriş %15’tir, yarısından fazla değildir.',
        },
      },

      // Q6 — Unit 6 (Adventures) · Paragraf Okuma-Anlama (Specific Info)
      {
        unitNumber: 6,
        unitTitle: 'Adventures',
        questionTypeLabel: 'Paragraf Okuma-Anlama',
        question: {
          id: 'lgs-d4-q6',
          topic: 'Mağaracılık & Güvenlik Ekipmanları (Adventures)',
          format: 'reading',
          badge: 'LGS · Specific Information',
          passage:
            'Last month, an experienced adventure club explored a deep limestone cave near Antalya. Since sunlight cannot reach inside the underground tunnels, every caver had to wear a protective helmet with a powerful headlamp attached to it. Furthermore, the temperature inside the cave stayed around 8°C even though it was a sunny summer day outside, so everyone packed waterproof thermal jackets and sturdy hiking boots.',
          question: 'Why did the explorers wear helmets with headlamps and pack thermal jackets?',
          options: [
            'Because the cave was completely dark and quite cold inside',
            'Because there was heavy snowfall outside the cave entrance',
            'Because they wanted to swim across warm tropical rivers',
            'Because sunlight inside the cave made the rocks very hot',
          ],
          correctIndex: 0,
          explanationTr:
            'Doğru Cevap A: Parçada tünellere güneş ışığı girmediği için kasklara takılı güçlü kafa lambaları ("headlamp") kullandıkları, dışarısı sıcak yaz günü olsa bile mağara içi 8°C olduğu için termal ceketler giydikleri açıklanmaktadır.\n• B, C ve D şıkları metindeki hava ve ortam bilgileriyle çelişmektedir.',
        },
      },

      // Q7 — Unit 7 (Tourism) · Paragraf Okuma-Anlama (Main Idea)
      {
        unitNumber: 7,
        unitTitle: 'Tourism',
        questionTypeLabel: 'Paragraf Okuma-Anlama',
        question: {
          id: 'lgs-d4-q7',
          topic: 'Kültür Turizmi & Okuma (Tourism)',
          format: 'reading',
          badge: 'LGS · Travel Blog',
          passage:
            'While many tourists choose sunny seaside resorts for swimming and sunbathing, historic cities like Mardin offer a completely different experience. Walking through Mardin’s narrow streets, visitors admire centuries-old stone houses, ancient monasteries, and traditional handicrafts. Local restaurants serve authentic dishes cooked with spices and almonds. Travelers who seek history, architecture, and cultural heritage find Mardin truly fascinating.',
          question: 'What is the passage mainly about?',
          options: [
            'Why seaside resorts in Europe are becoming too expensive for families',
            'The rich historical, architectural, and culinary attractions of Mardin',
            'How to build modern stone houses in large industrial cities',
            'Why tourists prefer swimming to visiting historic places in summer',
          ],
          correctIndex: 1,
          explanationTr:
            'Doğru Cevap B: Parçanın ana konusu Mardin’in taş evleri, tarihi manastırları, el sanatları ve özgün yemekleriyle sunduğu zengin tarih, mimari ve kültür turizmi deneyimidir.\n• A, C ve D şıkları metnin genel odak noktasını yansıtmamaktadır.',
        },
      },

      // Q8 — Unit 8 (Chores) · Görsel / Tablo
      {
        unitNumber: 8,
        unitTitle: 'Chores',
        questionTypeLabel: 'Durum / Senaryo Analizi',
        visualCard: {
          kind: 'table',
          eyebrow: '8-B CLASSROOM ROSTER',
          title: 'Weekly Classroom Responsibility Chart',
        },
        question: {
          id: 'lgs-d4-q8',
          topic: 'Sınıf Görev Çizelgesi (Chores)',
          format: 'table',
          badge: 'LGS · Duty Roster',
          table: {
            caption: '8-B Weekly Classroom Duties',
            headers: ['Day', 'Responsible Student', 'Assigned Duty'],
            rows: [
              ['Monday', 'Nehir', 'Clean the whiteboard and collect homework'],
              ['Tuesday', 'Kuzey', 'Water the classroom plants and open windows'],
              ['Wednesday', 'İdil', 'Organize the reading corner bookshelves'],
              ['Friday', 'Ege', 'Empty the paper recycling bin'],
            ],
          },
          question: 'Which of the following is NOT correct according to the classroom duty chart?',
          options: [
            'Nehir cleans the board and gathers students’ homework on Monday.',
            'Kuzey is in charge of taking care of the plants on Tuesday.',
            'İdil empties the recycling bin on Wednesday afternoon.',
            'Ege has a responsibility related to recycling at the end of the week.',
          ],
          correctIndex: 2,
          explanationTr:
            'Doğru Cevap C: Tabloda İdil’in Çarşamba günkü görevi geri dönüşüm kutusunu boşaltmak değil, okuma köşesindeki kitap raflarını düzenlemektir ("Organize the reading corner bookshelves"). Geri dönüşüm kutusunu Cuma günü Ege boşaltmaktadır.\n• A, B ve D seçenekleri tablodaki verilerle tamamen örtüşen doğru ifadelerdir.',
        },
      },

      // Q9 — Unit 9 (Science) · Paragraf Okuma-Anlama (Inference)
      {
        unitNumber: 9,
        unitTitle: 'Science',
        questionTypeLabel: 'Paragraf Okuma-Anlama',
        question: {
          id: 'lgs-d4-q9',
          topic: 'Bilim Tarihi & Çıkarım (Science)',
          format: 'reading',
          badge: 'LGS · Biography Inference',
          passage:
            'Marie Curie was a pioneering physicist and chemist whose work changed modern science forever. Together with her husband Pierre, she discovered two radioactive elements: polonium and radium. She became the first woman to win a Nobel Prize, and remains the only person to earn Nobel Prizes in two different scientific fields—Physics and Chemistry. During World War I, she even designed mobile X-ray vehicles to help doctors treat injured soldiers quickly.',
          question: 'Which inference can we make about Marie Curie from the text?',
          options: [
            'She won Nobel Prizes exclusively in the field of Literature.',
            'She worked alone without collaborating with anyone during her career.',
            'She made groundbreaking contributions to both theoretical science and practical medicine.',
            'She stopped doing scientific work before World War I began.',
          ],
          correctIndex: 2,
          explanationTr:
            'Doğru Cevap C: Marie Curie hem fizik ve kimya alanlarında elementler keşfedip iki Nobel Ödülü kazanarak teorik bilime, hem de Birinci Dünya Savaşı’nda yaralı askerler için mobil röntgen araçları geliştirerek pratik tıbba büyük katkılar sağlamıştır.\n• A yanlıştır çünkü ödülleri Fizik ve Kimya alanındadır.\n• B yanlıştır çünkü eşi Pierre ile birlikte çalışmıştır.\n• D yanlıştır çünkü savaş sırasında da aktif olarak çalışmıştır.',
        },
      },

      // Q10 — Unit 10 (Natural Forces) · Durum / Senaryo Analizi
      {
        unitNumber: 10,
        unitTitle: 'Natural Forces',
        questionTypeLabel: 'Durum / Senaryo Analizi',
        visualCard: {
          kind: 'poster',
          eyebrow: 'METEOROLOGY WEATHER BULLETIN',
          title: 'Heavy Rainfall & Flash Flood Alert',
          subtitle: 'Issued for coastal districts for the next 48 hours',
          details: [
            { label: 'Warning', value: 'Heavy rainfall may cause flash floods in low-lying valleys' },
            { label: 'Rule 1', value: 'Stay indoors and avoid walking or driving near rivers and bridges' },
            { label: 'Rule 2', value: 'Keep phones charged and place important documents in waterproof bags' },
            { label: 'Rule 3', value: 'Follow official emergency updates on local radio or TV' },
          ],
          note: 'Call 112 immediately if water enters ground-floor rooms.',
        },
        question: {
          id: 'lgs-d4-q10',
          topic: 'Sel Uyarısı & Güvenlik Senaryosu (Natural Forces)',
          format: 'reading',
          badge: 'LGS · Weather Alert',
          passage:
            'Heavy Rainfall & Flash Flood Alert (Next 48 Hours):\n1. Stay indoors and avoid walking or driving near rivers and bridges.\n2. Keep phones charged and store important documents in waterproof bags.\n3. Follow official emergency updates on TV or radio and call 112 if water enters ground floors.',
          question: 'Which behavior goes AGAINST the safety rules in the weather alert?',
          options: [
            'Keeping your mobile phone battery full in case of power cuts',
            'Driving your car across a flooded bridge near the river to save time',
            'Putting family documents inside a waterproof plastic bag',
            'Listening to official updates while waiting safely inside at home',
          ],
          correctIndex: 1,
          explanationTr:
            'Doğru Cevap B: Uyarıdaki 1. kural açıkça nehirlerin ve köprülerin yakınında yürümekten veya araç sürmekten kaçınılmasını ("avoid walking or driving near rivers and bridges") söylemektedir; bu yüzden su basmış bir köprüden arabayla geçmek kurallara AYKIRIDIR.\n• A, C ve D seçenekleri ise duyuruda önerilen doğru davranışlardır.',
        },
      },
    ],
  },

  // =========================================================================
  // LGS DENEME 5 — LGS PROVASI (TÜM ÜNİTELER · 1–10. ÜNİTELER)
  // =========================================================================
  {
    id: 'lgs-deneme-5',
    title: 'LGS Deneme 5 (LGS Provası - Tüm Üniteler)',
    subtitle:
      'Sınav öncesi son prova! Tüm 10 üniteden harmanlanmış kulüp programları, bilim fuarı oylaması, şehir rehberi sohbeti ve çevre duyarlılığı senaryolarıyla tam LGS simülasyonu.',
    scopeLabel: 'Genel LGS Provası',
    durationMinutes: 15,
    unitNumbers: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    questions: [
      // Q1 — Unit 1 (Friendship) · Diyalog Tamamlama
      {
        unitNumber: 1,
        unitTitle: 'Friendship',
        questionTypeLabel: 'Diyalog / Mesajlaşma',
        question: {
          id: 'lgs-d5-q1',
          topic: 'Veda Partisi & Diyalog (Friendship)',
          format: 'dialogue',
          badge: 'LGS · Dialogue',
          dialogueLines: [
            {
              speaker: 'Sarp',
              text: "Tuna is moving to Ankara next Friday. Let's throw a surprise farewell party for him this Sunday!",
            },
            {
              speaker: 'Ada',
              text: 'That’s a thoughtful idea! ________?',
            },
            {
              speaker: 'Sarp',
              text: 'We can decorate our garden at 4 p.m. and order his favorite pepperoni pizza.',
            },
            {
              speaker: 'Ada',
              text: "Count me in! I'll also prepare a photo album of our class memories for him.",
            },
          ],
          question: 'Which question completes the dialogue?',
          options: [
            'Why is Tuna moving to another city next month',
            'Where and when shall we organize the party',
            'Do you think Tuna dislikes eating Italian pizza',
            'Who forgot to invite our math teacher to the picnic',
          ],
          correctIndex: 1,
          explanationTr:
            'Doğru Cevap B: Sarp yanıtında partinin yerini ve saatini ("our garden at 4 p.m.") söylemektedir. Dolayısıyla Ada’nın sorduğu soru "Partiyi nerede ve ne zaman düzenleyelim?" (Where and when shall we organize the party?) olmalıdır.\n• A taşınma sebebini, C pizza sevip sevmediğini, D ise alakasız bir piknik davetini sormaktadır.',
        },
      },

      // Q2 — Unit 2 (Teen Life) · Durum / Senaryo Analizi
      {
        unitNumber: 2,
        unitTitle: 'Teen Life',
        questionTypeLabel: 'Durum / Senaryo Analizi',
        visualCard: {
          kind: 'poster',
          eyebrow: 'YOUTH CENTER SCHEDULE',
          title: 'After-School & Weekend Clubs',
          subtitle: 'Choose a club that matches your schedule!',
          details: [
            { label: 'Drama Club', value: 'Tuesday · 15:30 – 17:00 (Indoor Stage)' },
            { label: 'Robotics Club', value: 'Wednesday · 16:00 – 17:30 (Computer Lab)' },
            { label: 'Acoustic Guitar', value: 'Thursday · 15:00 – 16:30 (Music Room)' },
            { label: 'Nature Cycling Trip', value: 'Saturday · 10:00 – 13:00 (Forest Trail)' },
          ],
        },
        question: {
          id: 'lgs-d5-q2',
          topic: 'Kulüp Programı & Senaryo (Teen Life)',
          format: 'invitation',
          badge: 'LGS · Schedule Match',
          invitation: {
            title: 'Youth Center Weekly Clubs',
            subtitle: 'Choose a club that matches your free time!',
            date: 'Tue: Drama | Wed: Robotics | Thu: Guitar | Sat: Cycling',
            time: 'Weekdays after 15:00 · Saturday morning 10:00–13:00',
            place: 'Youth Center & Forest Trail',
            rsvp: 'Outdoor option: Saturday Nature Cycling Trip',
          },
          question:
            'Kaan has basketball practice on Tuesday and Thursday afternoons, and he prefers outdoor activities rather than staying inside a lab. Which club suits him?',
          options: [
            'Drama Club',
            'Robotics Club',
            'Acoustic Guitar',
            'Nature Cycling Trip',
          ],
          correctIndex: 3,
          explanationTr:
            'Doğru Cevap D (Nature Cycling Trip): Kaan Salı (Drama) ve Perşembe (Acoustic Guitar) öğleden sonraları antrenmanda olduğu için meşguldür. Ayrıca kapalı bir laboratuvarda kalmak yerine açık hava etkinliklerini tercih ettiği için Çarşamba günkü Robotics Club da uygun değildir. Cumartesi sabahı yapılan doğa bisikleti turu tam aradığı seçenektir.',
        },
      },

      // Q3 — Unit 3 (In the Kitchen) · Paragraf Okuma-Anlama (Inference)
      {
        unitNumber: 3,
        unitTitle: 'In the Kitchen',
        questionTypeLabel: 'Paragraf Okuma-Anlama',
        question: {
          id: 'lgs-d5-q3',
          topic: 'Yemek Tercihleri & Çıkarım (In the Kitchen)',
          format: 'reading',
          badge: 'LGS · Culinary Inference',
          passage:
            'At the Turkish Food Festival, two regional booths attracted huge crowds. The Southeastern Booth served hot spicy lamb kebabs, lentil meatballs with chili, and pistachio baklava. Across the square, the Aegean Booth offered olive-oil-cooked artichokes, stuffed vine leaves with herbs, fresh green salads, and baked pumpkin dessert without heavy spices. Visitors with different diets easily found tasty options.',
          question:
            'Which visitor would definitely choose the Aegean Booth instead of the Southeastern Booth?',
          options: [
            'Someone who loves very spicy meat dishes every day',
            'A vegetarian who prefers light, olive-oil dishes without hot spices',
            'A traveler looking for hot chili meatballs and lamb kebab',
            'Someone who only eats pistachio baklava for lunch',
          ],
          correctIndex: 1,
          explanationTr:
            'Doğru Cevap B: Ege Standı (Aegean Booth) etsiz, zeytinyağlı enginar, otlu yaprak sarma ve yeşil salata gibi baharatsız hafif yemekler sunmaktadır; bu yüzden et yemeyen (vejetaryen) ve acı sevmeyen bir ziyaretçi kesinlikle Ege Standını seçer.\n• A, C ve D şıklarındaki tercihler Güneydoğu Standı (Southeastern Booth) yemekleridir.',
        },
      },

      // Q4 — Unit 4 (On the Phone) · Diyalog Tamamlama
      {
        unitNumber: 4,
        unitTitle: 'On the Phone',
        questionTypeLabel: 'Diyalog / Mesajlaşma',
        question: {
          id: 'lgs-d5-q4',
          topic: 'Restoran Rezervasyonu & Telefon (On the Phone)',
          format: 'dialogue',
          badge: 'LGS · Phone Booking',
          dialogueLines: [
            {
              speaker: 'Receptionist',
              text: 'Good afternoon, Marina Restaurant. How can I assist you?',
            },
            {
              speaker: 'Mrs. Demir',
              text: "Hello, I'd like to book a table for four people on Saturday evening at 7:30 p.m.",
            },
            {
              speaker: 'Receptionist',
              text: 'Certainly, madam. ________?',
            },
            {
              speaker: 'Mrs. Demir',
              text: 'Yes, an outdoor table overlooking the sea would be wonderful.',
            },
          ],
          question: 'Which question did the receptionist ask Mrs. Demir?',
          options: [
            'Would you prefer sitting indoors or on the terrace',
            'How many people are coming to the wedding',
            'What time did you leave our restaurant yesterday',
            'Could you send me the recipe for lentil soup',
          ],
          correctIndex: 0,
          explanationTr:
            'Doğru Cevap A: Bayan Demir "Evet, deniz manzaralı açık alanda bir masa harika olur." yanıtını verdiğine göre resepsiyon görevlisi "İçeride mi yoksa terasta mı oturmayı tercih edersiniz?" (Would you prefer sitting indoors or on the terrace?) diye sormuştur.\n• B düğün davetli sayısını (zaten 4 kişi olduğu söylenmişti), C dün ayrılma saatini, D ise çorba tarifini sorduğu için uygun değildir.',
        },
      },

      // Q5 — Unit 5 (The Internet) · Paragraf Okuma-Anlama (Main Idea)
      {
        unitNumber: 5,
        unitTitle: 'The Internet',
        questionTypeLabel: 'Paragraf Okuma-Anlama',
        question: {
          id: 'lgs-d5-q5',
          topic: 'Dijital Ayak İzi & Ana Fikir (The Internet)',
          format: 'reading',
          badge: 'LGS · Main Idea',
          passage:
            'Every photo you upload, comment you post, and website you visit leaves a trace known as a "digital footprint." Because information shared online can remain visible for years, smart internet users think carefully before posting anything. They treat others kindly in comment sections, verify whether a news headline is true before sharing it, and review their privacy settings regularly.',
          question: 'What is the main message of the paragraph?',
          options: [
            'Teenagers should stop reading news websites altogether.',
            'Being polite, checking facts, and managing privacy protects our digital footprint.',
            'Photos deleted from a phone never appear anywhere on the Internet.',
            'Only famous celebrities need to check their social media privacy settings.',
          ],
          correctIndex: 1,
          explanationTr:
            'Doğru Cevap B: Parçanın ana mesajı internette paylaştığımız her şeyin uzun süre kalıcı bir "dijital ayak izi" bıraktığı; bu nedenle nazik davranmanın, haberleri doğrulamanın ve gizlilik ayarlarını düzenli kontrol etmenin önemli olduğudur.\n• A, C ve D metindeki bilginin tersi veya çarpıtılmış yargılardır.',
        },
      },

      // Q6 — Unit 6 (Adventures) · Görsel / Tablo
      {
        unitNumber: 6,
        unitTitle: 'Adventures',
        questionTypeLabel: 'Görsel / Grafik / Tablo',
        visualCard: {
          kind: 'table',
          eyebrow: 'OUTDOOR ADVENTURE GUIDE',
          title: 'Seasonal Extreme Sports Directory',
        },
        question: {
          id: 'lgs-d5-q6',
          topic: 'Ekstrem Sporlar Rehberi Tablosu (Adventures)',
          format: 'table',
          badge: 'LGS · Directory Table',
          table: {
            caption: 'Seasonal Extreme Sports Guide',
            headers: ['Sport', 'Best Season', 'Location', 'Main Safety Gear'],
            rows: [
              ['Rafting', 'Spring & Summer', 'Fast-flowing river', 'Helmet, life jacket, paddle'],
              ['Ice Climbing', 'Winter', 'Frozen waterfall', 'Ice axe, crampons, helmet'],
              ['Skydiving', 'Summer', 'High altitude sky', 'Parachute, goggles, jumpsuit'],
              ['Trekking', 'Spring & Autumn', 'Mountain forest trail', 'Backpack, hiking boots, map'],
            ],
          },
          question: 'Which of the following is CORRECT based on the guide?',
          options: [
            'Ice climbing is best experienced on fast rivers during hot summer days.',
            'Both trekking and rafting can be done in the spring season.',
            'You do not need any safety equipment when going skydiving or rafting.',
            'Skydiving takes place inside frozen mountain forests.',
          ],
          correctIndex: 1,
          explanationTr:
            'Doğru Cevap B: Tabloda Rafting için en iyi mevsim "Spring & Summer", Trekking için ise "Spring & Autumn" olarak verilmiştir; dolayısıyla her ikisi de ilkbahar ("spring") mevsiminde yapılabilir.\n• A yanlıştır çünkü Ice Climbing kışın donmuş şelalede yapılır.\n• C yanlıştır çünkü her sporun zorunlu güvenlik ekipmanları ("Main Safety Gear") sütunu vardır.\n• D yanlıştır çünkü Skydiving yüksek irtifada gökyüzünde yapılır.',
        },
      },

      // Q7 — Unit 7 (Tourism) · Mesajlaşma Ekranı
      {
        unitNumber: 7,
        unitTitle: 'Tourism',
        questionTypeLabel: 'Diyalog / Mesajlaşma',
        question: {
          id: 'lgs-d5-q7',
          topic: 'Şehir Turu Sohbeti & Mesajlaşma (Tourism)',
          format: 'chat',
          badge: 'LGS · Travel Chat',
          chatMessages: [
            {
              sender: 'Emma',
              time: '09:40',
              text: "Good morning, Nil! I've just arrived in Istanbul for a two-day visit. What should I see first?",
            },
            {
              sender: 'Nil',
              time: '09:42',
              text: 'Welcome to Istanbul! Start with the Historical Peninsula—visit Hagia Sophia and the Basilica Cistern.',
              isMe: true,
            },
            {
              sender: 'Emma',
              time: '09:43',
              text: "Sounds amazing! And what's a relaxing way to see both Europe and Asia in one afternoon?",
            },
            {
              sender: 'Nil',
              time: '09:45',
              text: 'Take a public ferry across the Bosphorus and drink hot Turkish tea on the deck!',
              isMe: true,
            },
          ],
          question: 'What does Nil suggest Emma do to view two continents at the same time?',
          options: [
            'Stay inside a museum all afternoon',
            'Ride a Bosphorus ferry and enjoy Turkish tea on deck',
            'Fly back to Europe on a two-day ticket',
            'Wait at the hotel until tomorrow morning',
          ],
          correctIndex: 1,
          explanationTr:
            'Doğru Cevap B: Emma aynı öğleden sonra hem Avrupa’yı hem Asya’yı görmenin rahatlatıcı bir yolunu sorduğunda Nil, Boğaz vapuruna binmesini ve güvertede sıcak Türk çayı içmesini ("Take a public ferry across the Bosphorus and drink hot Turkish tea on the deck!") önermiştir.\n• A, C ve D şıkları mesajlardaki öneriyle örtüşmemektedir.',
        },
      },

      // Q8 — Unit 8 (Chores) · Paragraf Okuma-Anlama (Specific Info)
      {
        unitNumber: 8,
        unitTitle: 'Chores',
        questionTypeLabel: 'Paragraf Okuma-Anlama',
        question: {
          id: 'lgs-d5-q8',
          topic: 'Sorumluluk Bilinci & Okuma (Chores)',
          format: 'reading',
          badge: 'LGS · Specific Information',
          passage:
            'Psychologists believe that giving teenagers age-appropriate household chores helps them grow into independent adults. Simple tasks such as making their bed every morning, sorting plastic and paper into recycling bins, and helping prepare dinner teach time management and teamwork. When teens share daily duties at home, they also feel proud of contributing to their family’s comfort.',
          question: 'According to psychologists, how do household chores benefit teenagers?',
          options: [
            'They help teens learn teamwork, manage time, and become independent.',
            'They prevent students from finishing their school assignments on time.',
            'They make family members argue more about recycling bins.',
            'They force teenagers to stay away from preparing meals.',
          ],
          correctIndex: 0,
          explanationTr:
            'Doğru Cevap A: Parçada psikologlara göre ev işlerinin gençlere bağımsız bireyler olmayı, zaman yönetimini ("time management") ve takım çalışmasını ("teamwork") öğrettiği belirtilmiştir.\n• B, C ve D şıkları metindeki olumlu etkinin tersi iddialar sunmaktadır.',
        },
      },

      // Q9 — Unit 9 (Science) · Görsel / Grafik
      {
        unitNumber: 9,
        unitTitle: 'Science',
        questionTypeLabel: 'Görsel / Grafik / Tablo',
        visualCard: {
          kind: 'chart',
          eyebrow: 'ANNUAL SCIENCE FAIR',
          title: 'Student Votes for Best Invention Project',
          subtitle: 'Total of 100 student votes at Atatürk Middle School',
          chartBars: [
            { label: 'Solar-Powered Water Purifier', percent: 42, colorHex: '#0F766E' },
            { label: 'Smart Sensor Recycling Bin', percent: 28, colorHex: '#0284C7' },
            { label: 'Braille E-Book Reader', percent: 20, colorHex: '#D97706' },
            { label: 'Automated Balcony Waterer', percent: 10, colorHex: '#E11D48' },
          ],
        },
        question: {
          id: 'lgs-d5-q9',
          topic: 'Bilim Fuarı Oylama Grafiği (Science)',
          format: 'table',
          badge: 'LGS · Fair Votes Chart',
          table: {
            caption: 'Student Votes for Best Science Fair Project (100 Votes)',
            headers: ['Invention Project', 'Votes (%)'],
            rows: [
              ['Solar-Powered Water Purifier', '42%'],
              ['Smart Sensor Recycling Bin', '28%'],
              ['Braille E-Book Reader', '20%'],
              ['Automated Balcony Waterer', '10%'],
            ],
          },
          question: 'Which statement is TRUE according to the science fair voting chart?',
          options: [
            'The Braille E-Book Reader received twice as many votes as the Automated Balcony Waterer.',
            'The Automated Balcony Waterer won first place with 42% of the votes.',
            'More students voted for the Smart Recycling Bin than for the Solar Water Purifier.',
            'Less than half of the votes went to the top two projects combined.',
          ],
          correctIndex: 0,
          explanationTr:
            'Doğru Cevap A: Grafikte Braille E-Book Reader %20 oy almıştır, Automated Balcony Waterer ise %10 oy almıştır (%20, %10’un tam iki katıdır -> "twice as many votes").\n• B yanlıştır çünkü birinci olan proje %42 ile Solar-Powered Water Purifier’dır.\n• C yanlıştır çünkü Smart Recycling Bin (%28), Solar Water Purifier’dan (%42) az oy almıştır.\n• D yanlıştır çünkü ilk iki projenin toplamı %42 + %28 = %70’tir (%50’den çok fazladır).',
        },
      },

      // Q10 — Unit 10 (Natural Forces) · Durum / Senaryo Analizi
      {
        unitNumber: 10,
        unitTitle: 'Natural Forces',
        questionTypeLabel: 'Durum / Senaryo Analizi',
        visualCard: {
          kind: 'scenario',
          eyebrow: 'ECO-CLUB CAMPAIGN',
          title: 'Whose Daily Habit Harms the Environment?',
          subtitle:
            'Four students shared what they do at home to fight climate change and drought:\n• Elif: "I always turn off the tap while brushing my teeth and take short showers."\n• Doruk: "I cycle to school instead of going by car and unplug unused chargers."\n• Batu: "I leave all the bedroom lights on when I go out and throw plastic bottles into regular trash."\n• İpek: "I use both sides of every notebook sheet and carry a cloth shopping bag."',
        },
        question: {
          id: 'lgs-d5-q10',
          topic: 'Çevre Koruma Alışkanlıkları (Natural Forces)',
          format: 'reading',
          badge: 'LGS · Eco Scenario',
          passage:
            'Daily Habits of Four Students:\n• Elif: Turns off the tap while brushing teeth and takes short showers.\n• Doruk: Cycles to school and unplugs unused chargers.\n• Batu: Leaves bedroom lights on when going out and throws plastic bottles into regular trash.\n• İpek: Uses both sides of paper and carries a cloth bag.',
          question: 'Which student’s habit actually wastes energy and harms the environment?',
          options: ['Elif', 'Doruk', 'Batu', 'İpek'],
          correctIndex: 2,
          explanationTr:
            'Doğru Cevap C (Batu): Batu evden çıkarken odanın ışıklarını açık bırakarak elektrik israfı yapmakta ve plastik şişeleri geri dönüşüm yerine normal çöpe atarak çevreye zarar vermektedir.\n• Elif (su tasarrufu), Doruk (bisiklet kullanımı ve elektrik tasarrufu) ve İpek (kağıt tasarrufu ve bez çanta) ise çevre dostu alışkanlıklar sergilemektedir.',
        },
      },
    ],
  },
];
