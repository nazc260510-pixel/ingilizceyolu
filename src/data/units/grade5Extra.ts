import type { UnitContent } from '@/src/types/curriculum';

export const GRADE_5_EXTRA_CONTENT: Record<string, UnitContent> = {
  'g5-u3': {
    unitId: 'g5-u3',
    grammar: {
      summary: 'Oyunları, hobilerimizi, sevdiğimiz/sevmediğimiz etkinlikleri ("like / dislike / hate + V-ing") ve yeteneklerimizi ("can / can’t") anlatmayı öğreniyoruz.',
      rules: [
        {
          title: 'like / love / dislike + V-ing & can / can’t',
          tone: 'rose',
          explanation: 'Hobilerimizden bahsederken "like / love / enjoy / dislike / hate" fiillerinden sonra gelen fiil "-ing" alır. Yetenek için ise "can / can’t + V1" (yalın fiil) kullanılır.',
          formula: [
            { label: 'Özne', example: 'I / He', role: 'subject' },
            { label: 'Fiil', example: 'enjoy(s)', role: 'verb' },
            { label: 'Etkinlik + ing', example: 'playing blind man’s buff.', role: 'object' },
          ],
          examples: [
            { en: 'I enjoy doing origami and playing checkers.', tr: 'Origami yapmaktan ve dama oynamaktan keyif alırım.' },
            { en: 'Can you play dodgeball? — Yes, I can.', tr: 'Yakan top oynayabilir misin? — Evet.' },
          ],
          tip: 'Dikkat: "can"den sonra fiil "-ing" ALMAZ! ❌ I can swimming — ✅ I can swim.',
        },
      ],
      dialogue: {
        title: 'Hobi Kulübünde',
        lines: [
          { speaker: 'Beren', en: 'What are your favorite hobbies, Efe?', tr: 'En sevdiğin hobilerin neler Efe?' },
          { speaker: 'Efe', en: 'I love camping, fishing, and playing tic-tac-toe!', tr: 'Kamp yapmayı, balık tutmayı ve X-O-X oynamayı çok severim!' },
          { speaker: 'Beren', en: 'Can you do origami?', tr: 'Origami yapabilir misin?' },
          { speaker: 'Efe', en: 'Yes, I can make paper birds and boats!', tr: 'Evet, kağıttan kuş ve tekne yapabilirim!' },
        ],
      },
    },
    vocabulary: [
      { id: 'v53-1', en: 'blind man’s buff', tr: 'körebe', pronunciation: 'blaynd menz baf', category: 'Oyun', exampleEn: 'Let’s play blind man’s buff.', exampleTr: 'Hadi körebe oynayalım.' },
      { id: 'v53-2', en: 'dodgeball', tr: 'yakan top', pronunciation: 'dac-bol', category: 'Oyun', exampleEn: 'We play dodgeball in P.E.', exampleTr: 'Beden dersinde yakan top oynarız.' },
      { id: 'v53-3', en: 'hopscotch', tr: 'seksek', pronunciation: 'hap-skaç', category: 'Oyun', exampleEn: 'She loves playing hopscotch.', exampleTr: 'Seksek oynamayı çok sever.' },
      { id: 'v53-4', en: 'checkers', tr: 'dama', pronunciation: 'çe-kırz', category: 'Oyun', exampleEn: 'My grandpa teaches me checkers.', exampleTr: 'Dedem bana dama öğretir.' },
      { id: 'v53-5', en: 'origami', tr: 'kağıt katlama sanatı', pronunciation: 'o-ri-ga-mi', category: 'Hobi', exampleEn: 'I can do origami.', exampleTr: 'Origami yapabilirim.' },
      { id: 'v53-6', en: 'sculpting', tr: 'heykeltıraşlık', pronunciation: 'skalp-ting', category: 'Hobi', exampleEn: 'Sculpting is creative.', exampleTr: 'Heykeltıraşlık yaratıcıdır.' },
      { id: 'v53-7', en: 'camping', tr: 'kamp yapma', pronunciation: 'kem-ping', category: 'Hobi', exampleEn: 'We go camping in summer.', exampleTr: 'Yazın kampa gideriz.' },
      { id: 'v53-8', en: 'fishing', tr: 'balık tutma', pronunciation: 'fi-şing', category: 'Hobi', exampleEn: 'Dad enjoys fishing.', exampleTr: 'Babam balık tutmaktan hoşlanır.' },
      { id: 'v53-9', en: 'collect stamps', tr: 'pul biriktirmek', pronunciation: 'kı-lekt stemps', category: 'Hobi', exampleEn: 'I collect stamps.', exampleTr: 'Pul biriktiririm.' },
      { id: 'v53-10', en: 'tic-tac-toe', tr: 'X-O-X oyunu', pronunciation: 'tik-tek-to', category: 'Oyun', exampleEn: 'Play tic-tac-toe with me.', exampleTr: 'Benimle X-O-X oyna.' },
    ],
    matching: [
      { id: 'm53-1', left: 'blind man’s buff', right: 'körebe' },
      { id: 'm53-2', left: 'dodgeball', right: 'yakan top' },
      { id: 'm53-3', left: 'hopscotch', right: 'seksek' },
      { id: 'm53-4', left: 'checkers', right: 'dama' },
      { id: 'm53-5', left: 'origami', right: 'kağıt katlama sanatı' },
      { id: 'm53-6', left: 'collect stamps', right: 'pul biriktirmek' },
    ],
    fillInBlanks: [
      { id: 'fb53-1', before: 'I love', after: 'hopscotch in the garden.', answer: 'playing', options: ['play', 'playing', 'do'], translationTr: 'Bahçede seksek oynamayı çok severim.', explanationTr: '"love" sonrası fiil "-ing" alır.' },
      { id: 'fb53-2', before: 'She can', after: 'origami very well.', answer: 'do', options: ['do', 'doing', 'play'], translationTr: 'Çok iyi origami yapabilir.', explanationTr: '"can" sonrası yalın fiil ve origami için "do" kullanılır.' },
      { id: 'fb53-3', before: 'My brother dislikes', after: 'stamps.', answer: 'collecting', options: ['collect', 'collecting', 'playing'], translationTr: 'Kardeşim pul biriktirmeyi sevmez.', explanationTr: '"dislike" + V-ing ve "collect stamps" kullanılır.' },
      { id: 'fb53-4', before: 'Can you play', after: '? — Yes, checkmate!', answer: 'chess', options: ['chess', 'camping', 'fishing'], translationTr: 'Satranç oynayabilir misin? — Evet, şah mat!', explanationTr: '"checkmate" (şah mat) satrançla ilgilidir.' },
    ],
    listening: {
      title: 'Geleneksel ve Modern Oyunlar',
      contextTr: 'Arkadaşların en sevdiği oyunları dinle.',
      script: 'Hi! I am Zeynep. After school, my friends and I play traditional games outdoors. We love playing dodgeball, hopscotch, and blind man’s buff. On rainy days, we stay indoors and do origami or play checkers!',
      scriptTr: 'Selam! Ben Zeynep. Okuldan sonra arkadaşlarımla dışarıda geleneksel oyunlar oynarız. Yakan top, seksek ve körebe oynamayı çok severiz. Yağmurlu günlerde içeride kalıp origami yapar veya dama oynarız!',
      questions: [
        { id: 'lq53-1', question: 'What do they do on rainy days?', options: ['Play dodgeball', 'Do origami or play checkers', 'Go fishing'], correctIndex: 1, explanationTr: 'Yağmurlu günlerde içeride origami yapıp dama oynuyorlar.' },
        { id: 'lq53-2', question: 'Which is an outdoor game they love?', options: ['Hopscotch', 'Chess', 'Sculpting'], correctIndex: 0, explanationTr: 'Dışarıda oynadıkları oyunlar arasında seksek var.' },
      ],
      orderTask: {
        id: 'lo53-1',
        audioText: 'I enjoy doing origami with friends.',
        translationTr: 'Arkadaşlarımla origami yapmaktan keyif alırım.',
        words: ['friends.', 'with', 'origami', 'doing', 'enjoy', 'I'],
      },
    },
    speaking: [
      { id: 'sp53-1', sentence: 'My favorite outdoor game is dodgeball.', translationTr: 'En sevdiğim açık hava oyunu yakan toptur.', phoneticTip: '"dodgeball" → DAC-bol.', focusWord: 'dodgeball' },
      { id: 'sp53-2', sentence: 'I can do origami and play checkers.', translationTr: 'Origami yapabilir ve dama oynayabilirim.', phoneticTip: '"checkers" → ÇE-kırz.', focusWord: 'checkers' },
      { id: 'sp53-3', sentence: 'Do you enjoy collecting stamps?', translationTr: 'Pul biriktirmekten hoşlanır mısın?', phoneticTip: '"collecting" → kı-LEK-ting.', focusWord: 'collecting' },
      { id: 'sp53-4', sentence: 'I love playing blind man’s buff.', translationTr: 'Körebe oynamayı çok severim.', phoneticTip: '"blind" → BLAYND.', focusWord: 'blind' },
      { id: 'sp53-5', sentence: 'Can you sculpt clay or do puzzles?', translationTr: 'Kille şekil yapabilir veya yapboz çözebilir misin?', phoneticTip: '"puzzles" → PA-zılz.', focusWord: 'puzzles' },
    ],
    reading: {
      title: 'Games Around My Neighborhood',
      levelLabel: 'A1',
      paragraphs: [
        'In our neighborhood, children never get bored! In spring, we draw squares on the ground to play hopscotch.',
        'Boys and girls love blind man’s buff because it makes everyone laugh. When we feel tired, we sit on the grass and play tic-tac-toe.',
        'Playing real games together is better than staring at screens all day!',
      ],
      glossary: [
        { word: 'get bored', tr: 'sıkılmak' },
        { word: 'squares', tr: 'kareler' },
        { word: 'ground', tr: 'zemin / yer' },
        { word: 'screens', tr: 'ekranlar' },
      ],
      questions: [
        { id: 'rq53-1', question: 'What do they draw on the ground?', options: ['Circles', 'Squares for hopscotch', 'Stars'], correctIndex: 1, explanationTr: 'Seksek için yere kareler çiziyorlar.' },
        { id: 'rq53-2', question: 'What do they play when they feel tired?', options: ['Dodgeball', 'Tic-tac-toe', 'Camping'], correctIndex: 1, explanationTr: 'Yorulunca çimlerde oturup X-O-X oynuyorlar.' },
      ],
    },
    writing: {
      scramble: [
        { id: 'ws53-1', promptTr: 'Balık tutmayı sevmem.', correctSentence: 'I dislike fishing.', words: ['fishing.', 'dislike', 'I'] },
        { id: 'ws53-2', promptTr: 'Körebe oynayabilir misin?', correctSentence: 'Can you play blind man’s buff?', words: ['buff?', 'man’s', 'blind', 'play', 'you', 'Can'] },
      ],
      translate: [
        { id: 'wt53-1', promptTr: 'Origami yapabilirim.', acceptedAnswers: ['I can do origami', 'I can make origami'], hintEn: 'I can do o...', explanationTr: '"do origami" kalıbı kullanılır.' },
        { id: 'wt53-2', promptTr: 'Dama oynamayı severim.', acceptedAnswers: ['I like playing checkers', 'I love playing checkers'], hintEn: 'I like playing c...', explanationTr: '"like + V-ing".' },
      ],
    },
    quiz: [
      { id: 'q53-1', question: 'You need a paper sheet to do _____.', options: ['dodgeball', 'origami', 'fishing', 'hopscotch'], correctIndex: 1, explanationTr: 'Origami kağıt katlama sanatıdır.' },
      { id: 'q53-2', question: 'My sister enjoys _____ camping in nature.', options: ['go', 'going', 'goes', 'to going'], correctIndex: 1, explanationTr: '"enjoy" fiilinden sonra "-ing" gelir.' },
      { id: 'q53-3', question: 'Can Arda _____ checkers?', options: ['play', 'playing', 'do', 'doing'], correctIndex: 0, explanationTr: '"Can" sonrasında fiil yalın haldedir ("play").' },
      { id: 'q53-4', question: 'Which game is played indoors?', options: ['blind man’s buff', 'hopscotch', 'tic-tac-toe', 'dodgeball'], correctIndex: 2, explanationTr: 'X-O-X ("tic-tac-toe") masa başında/içeride oynanır.' },
    ],
  },

  'g5-u4': {
    unitId: 'g5-u4',
    grammar: {
      summary: 'Günlük rutinlerimizi (Simple Present Tense), saatleri (quarter past / half past / quarter to) ve 100’e kadar sayıları öğreniyoruz.',
      rules: [
        {
          title: 'Simple Present Tense (Geniş Zaman) ve Saatler',
          tone: 'indigo',
          explanation: 'Her gün yaptığımız işlerde He / She / It özneleri fiile "-s / -es / -ies" alır. Soru ve olumsuzda "do / does" kullanılır.',
          examples: [
            { en: 'I get on the school bus at 7:45 (quarter to eight).', tr: 'Saat sekize çeyrek kala okul servisine binerim.' },
            { en: 'She combs her hair and arrives at school at 8:15.', tr: 'Saçını tarar ve 8:15’te okula varır.' },
          ],
          tip: '08:15 = quarter past eight | 08:30 = half past eight | 08:45 = quarter to nine.',
        },
      ],
      dialogue: {
        title: 'Okula Gidiş',
        lines: [
          { speaker: 'Cem', en: 'What time do you get up on weekdays?', tr: 'Hafta içi saat kaçta kalkarsın?' },
          { speaker: 'Asya', en: 'I get up at quarter past seven.', tr: 'Yediyi çeyrek geçe kalkarım.' },
          { speaker: 'Cem', en: 'How do you go to school?', tr: 'Okula nasıl gidersin?' },
          { speaker: 'Asya', en: 'I get on the bus at half past seven.', tr: 'Yedi buçukta otobüse binerim.' },
        ],
      },
    },
    vocabulary: [
      { id: 'v54-1', en: 'comb hair', tr: 'saç taramak', pronunciation: 'kom her', category: 'Rutin', exampleEn: 'I comb my hair every morning.', exampleTr: 'Her sabah saçımı tararım.' },
      { id: 'v54-2', en: 'get on the bus', tr: 'otobüse binmek', pronunciation: 'get an dı bas', category: 'Rutin', exampleEn: 'She gets on the bus at 8.', exampleTr: '8’de otobüse biner.' },
      { id: 'v54-3', en: 'get off the bus', tr: 'otobüsten inmek', pronunciation: 'get of dı bas', category: 'Rutin', exampleEn: 'We get off near the school.', exampleTr: 'Okulun yanında ineriz.' },
      { id: 'v54-4', en: 'arrive home', tr: 'eve varmak', pronunciation: 'ı-rayv hom', category: 'Rutin', exampleEn: 'I arrive home at 3:30.', exampleTr: '3 buçukta eve varırım.' },
      { id: 'v54-5', en: 'have dinner', tr: 'akşam yemeği yemek', pronunciation: 'hev di-nır', category: 'Rutin', exampleEn: 'We have dinner at 7 p.m.', exampleTr: 'Akşam 7’de yemek yeriz.' },
      { id: 'v54-6', en: 'call friends', tr: 'arkadaşları aramak', pronunciation: 'kol frendz', category: 'Rutin', exampleEn: 'I call my friends on Fridays.', exampleTr: 'Cuma günleri arkadaşlarımı ararım.' },
      { id: 'v54-7', en: 'go online', tr: 'internete girmek', pronunciation: 'go an-layn', category: 'Rutin', exampleEn: 'He goes online for homework.', exampleTr: 'Ödev için internete girer.' },
      { id: 'v54-8', en: 'sixty / seventy', tr: 'altmış / yetmiş', pronunciation: 'siks-ti / se-vın-ti', category: 'Sayı', exampleEn: 'Count to seventy.', exampleTr: 'Yetmişe kadar say.' },
      { id: 'v54-9', en: 'eighty / ninety', tr: 'seksen / doksan', pronunciation: 'ey-ti / nayn-ti', category: 'Sayı', exampleEn: 'Forty + fifty is ninety.', exampleTr: 'Kırk + elli doksan eder.' },
      { id: 'v54-10', en: 'a hundred', tr: 'yüz (100)', pronunciation: 'ı han-drıd', category: 'Sayı', exampleEn: 'One hundred points!', exampleTr: 'Yüz puan!' },
    ],
    matching: [
      { id: 'm54-1', left: 'comb hair', right: 'saç taramak' },
      { id: 'm54-2', left: 'get on the bus', right: 'otobüse binmek' },
      { id: 'm54-3', left: 'arrive home', right: 'eve varmak' },
      { id: 'm54-4', left: 'have dinner', right: 'akşam yemeği yemek' },
      { id: 'm54-5', left: 'ninety', right: 'doksan (90)' },
      { id: 'm54-6', left: 'a hundred', right: 'yüz (100)' },
    ],
    fillInBlanks: [
      { id: 'fb54-1', before: 'My brother', after: 'home at four o’clock.', answer: 'arrives', options: ['arrive', 'arrives', 'arriving'], translationTr: 'Kardeşim saat dörtte eve varır.', explanationTr: 'Özne "he" olduğu için fiil "-s" alır.' },
      { id: 'fb54-2', before: 'Fifty + thirty =', after: '.', answer: 'eighty', options: ['seventy', 'eighty', 'ninety'], translationTr: 'Elli + otuz = seksen.', explanationTr: '50 + 30 = 80 (eighty).' },
      { id: 'fb54-3', before: 'What time', after: 'she wake up?', answer: 'does', options: ['do', 'does', 'is'], translationTr: 'O saat kaçta uyanır?', explanationTr: 'He/She öznelerinde soru yardımcı fiili "does"dur.' },
      { id: 'fb54-4', before: 'I get', after: 'the school bus at 7:30.', answer: 'on', options: ['on', 'in', 'under'], translationTr: '7:30’da okul servisine binerim.', explanationTr: 'Otobüse binmek "get on the bus"tır.' },
    ],
    listening: {
      title: 'Kaan’ın Tipik Günü',
      contextTr: 'Kaan’ın gün içindeki saatlerini dinle.',
      script: 'Hello! I am Kaan. Every weekday, I get up at 7:00, comb my hair, and have breakfast. I get on the bus at quarter to eight. My school finishes at half past three. After dinner, I read thirty pages of my book and sleep at 9:45!',
      scriptTr: 'Merhaba! Ben Kaan. Hafta içi her gün 7’de kalkar, saçımı tarar ve kahvaltı yaparım. Sekize çeyrek kala otobüse binerim. Okulum üç buçukta biter. Akşam yemeğinden sonra kitabımdan otuz sayfa okur ve 9:45’te uyurum!',
      questions: [
        { id: 'lq54-1', question: 'What time does Kaan get on the bus?', options: ['07:15', '07:45', '08:15'], correctIndex: 1, explanationTr: '"quarter to eight" = 07:45.' },
        { id: 'lq54-2', question: 'How many pages does he read?', options: ['Thirty', 'Sixty', 'A hundred'], correctIndex: 0, explanationTr: 'Otuz sayfa ("thirty pages") okuyor.' },
      ],
      orderTask: {
        id: 'lo54-1',
        audioText: 'He arrives home at half past three.',
        translationTr: 'O üç buçukta eve varır.',
        words: ['three.', 'past', 'half', 'at', 'home', 'arrives', 'He'],
      },
    },
    speaking: [
      { id: 'sp54-1', sentence: 'I get on the bus at quarter to eight.', translationTr: 'Sekize çeyrek kala otobüse binerim.', phoneticTip: '"quarter" → KVOR-tır.', focusWord: 'quarter' },
      { id: 'sp54-2', sentence: 'She combs her hair every morning.', translationTr: 'Her sabah saçını tarar.', phoneticTip: '"combs" kelimesinde "b" okunmaz: KOMZ.', focusWord: 'combs' },
      { id: 'sp54-3', sentence: 'Fifty plus fifty equals a hundred.', translationTr: 'Elli artı elli yüz eder.', phoneticTip: '"hundred" → HAN-drıd.', focusWord: 'hundred' },
      { id: 'sp54-4', sentence: 'I arrive home at half past three.', translationTr: 'Saat üç buçukta eve varırım.', phoneticTip: '"arrive" → ı-RAYV.', focusWord: 'arrive' },
      { id: 'sp54-5', sentence: 'We have dinner with my family at seven.', translationTr: 'Ailemle saat yedide akşam yemeği yeriz.', phoneticTip: '"dinner" → Dİ-nır.', focusWord: 'dinner' },
    ],
    reading: {
      title: 'A Day in the Life of Ela',
      levelLabel: 'A1',
      paragraphs: [
        'Ela is a fifth-grade student in Bursa. Her day starts early at seven o’clock. After getting dressed, she drinks milk and eats toast.',
        'Between 8:30 and 3:00, she has lessons at school. Her favorite break is lunchtime at quarter past twelve.',
        'In the evening, she helps set the table, has dinner with her family at 7:00, and studies until 8:30.',
      ],
      glossary: [
        { word: 'starts early', tr: 'erken başlar' },
        { word: 'break', tr: 'teneffüs / ara' },
        { word: 'lunchtime', tr: 'öğle yemeği saati' },
        { word: 'until', tr: '...-e kadar' },
      ],
      questions: [
        { id: 'rq54-1', question: 'What time is lunchtime?', options: ['12:15', '12:30', '11:45'], correctIndex: 0, explanationTr: '"quarter past twelve" = 12:15.' },
        { id: 'rq54-2', question: 'When does Ela have dinner?', options: ['6:00', '7:00', '8:30'], correctIndex: 1, explanationTr: 'Akşam yemeğini 7:00’de yiyor.' },
      ],
    },
    writing: {
      scramble: [
        { id: 'ws54-1', promptTr: 'Saat kaçta eve varırsın?', correctSentence: 'What time do you arrive home?', words: ['home?', 'arrive', 'you', 'do', 'time', 'What'] },
        { id: 'ws54-2', promptTr: 'O sekizde otobüse biner.', correctSentence: 'He gets on the bus at eight.', words: ['eight.', 'at', 'bus', 'the', 'on', 'gets', 'He'] },
      ],
      translate: [
        { id: 'wt54-1', promptTr: 'Saat dokuzu çeyrek geçiyor.', acceptedAnswers: ['It is quarter past nine', "It's quarter past nine", 'It is 9:15'], hintEn: 'It is quarter p... nine.', explanationTr: 'Çeyrek geçe = quarter past.' },
        { id: 'wt54-2', promptTr: 'Her akşam yemek yeriz.', acceptedAnswers: ['We have dinner every evening', 'We eat dinner every evening'], hintEn: 'We have d... every evening.', explanationTr: '"have dinner" akşam yemeği yemektir.' },
      ],
    },
    quiz: [
      { id: 'q54-1', question: 'Sixty + forty = _____', options: ['eighty', 'ninety', 'a hundred', 'seventy'], correctIndex: 2, explanationTr: '60 + 40 = 100 (a hundred).' },
      { id: 'q54-2', question: 'My dad _____ online after dinner.', options: ['go', 'goes', 'going', 'to go'], correctIndex: 1, explanationTr: 'Tekil "he" öznesiyle "goes" kullanılır.' },
      { id: 'q54-3', question: 'What time is "half past six"?', options: ['06:15', '06:30', '06:45', '05:30'], correctIndex: 1, explanationTr: '"half past six" 06:30 demektir.' },
      { id: 'q54-4', question: 'I get _____ the bus near my house and go to school.', options: ['on', 'off', 'up', 'to'], correctIndex: 0, explanationTr: 'Otobüse binmek "get on the bus"tır.' },
    ],
  },

  'g5-u5': {
    unitId: 'g5-u5',
    grammar: {
      summary: 'Hastalıkları ve sağlık sorunlarını anlatmayı, tavsiye verirken "should / shouldn’t" kalıbını kullanmayı öğreniyoruz.',
      rules: [
        {
          title: 'should / shouldn’t (Tavsiye Verme)',
          tone: 'emerald',
          explanation: 'Birine yapması gereken iyi şeyleri önerirken "should", yapmaması gerekenleri söylerken "shouldn’t" kullanırız.',
          formula: [
            { label: 'Özne', example: 'You', role: 'subject' },
            { label: 'Tavsiye', example: 'should / shouldn’t', role: 'aux' },
            { label: 'Fiil', example: 'see a doctor.', role: 'verb' },
          ],
          examples: [
            { en: 'I have a toothache. — You should see a dentist.', tr: 'Dişim ağrıyor. — Dişçiye gitmelisin.' },
            { en: 'You shouldn’t drink cold water if you have a sore throat.', tr: 'Boğazın ağrıyorsa soğuk su içmemelisin.' },
          ],
        },
      ],
      dialogue: {
        title: 'Geçmiş Olsun!',
        lines: [
          { speaker: 'Mom', en: 'What is the matter with you, Mert?', tr: 'Neyin var Mert?' },
          { speaker: 'Mert', en: 'I have a bad stomachache and I feel cold.', tr: 'Karnım çok ağrıyor ve üşüyorum.' },
          { speaker: 'Mom', en: 'You shouldn’t eat junk food. You should have mint and lemon tea.', tr: 'Abur cubur yememelisin. Nane limon çayı içmelisin.' },
          { speaker: 'Mert', en: 'Okay, Mom. Thanks!', tr: 'Tamam anne. Teşekkürler!' },
        ],
      },
    },
    vocabulary: [
      { id: 'v55-1', en: 'toothache', tr: 'diş ağrısı', pronunciation: 'tuut-eyk', category: 'Hastalık', exampleEn: 'I have a toothache.', exampleTr: 'Dişim ağrıyor.' },
      { id: 'v55-2', en: 'headache', tr: 'baş ağrısı', pronunciation: 'hed-eyk', category: 'Hastalık', exampleEn: 'She has a headache.', exampleTr: 'Başı ağrıyor.' },
      { id: 'v55-3', en: 'stomachache', tr: 'karın ağrısı', pronunciation: 'sta-mık-eyk', category: 'Hastalık', exampleEn: 'He has a stomachache.', exampleTr: 'Karnı ağrıyor.' },
      { id: 'v55-4', en: 'sore throat', tr: 'boğaz ağrısı', pronunciation: 'sor trot', category: 'Hastalık', exampleEn: 'I have a sore throat.', exampleTr: 'Boğazım ağrıyor.' },
      { id: 'v55-5', en: 'fever', tr: 'yüksek ateş', pronunciation: 'fii-vır', category: 'Hastalık', exampleEn: 'Take medicine for your fever.', exampleTr: 'Ateşin için ilaç al.' },
      { id: 'v55-6', en: 'cough', tr: 'öksürük', pronunciation: 'kof', category: 'Hastalık', exampleEn: 'He has a bad cough.', exampleTr: 'Kötü bir öksürüğü var.' },
      { id: 'v55-7', en: 'tissue', tr: 'kağıt mendil', pronunciation: 'ti-şuu', category: 'Eşya', exampleEn: 'Give me a tissue, please.', exampleTr: 'Bana mendil ver lütfen.' },
      { id: 'v55-8', en: 'blanket', tr: 'battaniye', pronunciation: 'blen-kıt', category: 'Eşya', exampleEn: 'Use a warm blanket.', exampleTr: 'Sıcak bir battaniye kullan.' },
      { id: 'v55-9', en: 'plaster', tr: 'yara bandı', pronunciation: 'plas-tır', category: 'Eşya', exampleEn: 'Put a plaster on the cut.', exampleTr: 'Kesik yere yara bandı yapıştır.' },
      { id: 'v55-10', en: 'get well soon', tr: 'geçmiş olsun', pronunciation: 'get vel suun', category: 'İfade', exampleEn: 'Get well soon, friend!', exampleTr: 'Geçmiş olsun arkadaşım!' },
    ],
    matching: [
      { id: 'm55-1', left: 'toothache', right: 'diş ağrısı' },
      { id: 'm55-2', left: 'sore throat', right: 'boğaz ağrısı' },
      { id: 'm55-3', left: 'fever', right: 'ateş' },
      { id: 'm55-4', left: 'tissue', right: 'mendil' },
      { id: 'm55-5', left: 'plaster', right: 'yara bandı' },
      { id: 'm55-6', left: 'get well soon', right: 'geçmiş olsun' },
    ],
    fillInBlanks: [
      { id: 'fb55-1', before: 'You have a toothache. You', after: 'see a dentist.', answer: 'should', options: ['should', "shouldn't", 'must not'], translationTr: 'Dişin ağrıyor. Dişçiye gitmelisin.', explanationTr: 'Olumlu tavsiye için "should" kullanılır.' },
      { id: 'fb55-2', before: 'You have a sore throat. You', after: 'eat ice cream.', answer: "shouldn't", options: ['should', "shouldn't", 'can'], translationTr: 'Boğazın ağrıyor. Dondurma yememelisin.', explanationTr: 'Yapılmaması gereken tavsiye için "shouldn’t" kullanılır.' },
      { id: 'fb55-3', before: 'What is the', after: 'with you?', answer: 'matter', options: ['matter', 'blanket', 'fever'], translationTr: 'Neyin var?', explanationTr: '"What is the matter with you?" sabit sorudur.' },
      { id: 'fb55-4', before: 'I cut my finger. I need a', after: '.', answer: 'plaster', options: ['plaster', 'tissue', 'cough'], translationTr: 'Parmağımı kestim. Yara bandına ihtiyacım var.', explanationTr: 'Kesik için yara bandı ("plaster") kullanılır.' },
    ],
    listening: {
      title: 'Doktor Ziyareti',
      contextTr: 'Hastanın şikayetlerini ve doktorun tavsiyelerini dinle.',
      script: 'Doctor, I feel terrible. I have a runny nose, a cough, and a fever. The doctor says: You have the flu! You should stay in bed, drink lots of warm soup, and use tissues. You shouldn’t go to school today. Get well soon!',
      scriptTr: 'Doktor, berbat hissediyorum. Burun akıntım, öksürüğüm ve ateşim var. Doktor şöyle diyor: Grip olmuşsun! Yatakta kalmalı, bol sıcak çorba içmeli ve mendil kullanmalısın. Bugün okula gitmemelisin. Geçmiş olsun!',
      questions: [
        { id: 'lq55-1', question: 'What illness does the patient have?', options: ['A toothache', 'The flu', 'A cut finger'], correctIndex: 1, explanationTr: 'Doktor "You have the flu!" diyor.' },
        { id: 'lq55-2', question: 'What should the patient NOT do?', options: ['Stay in bed', 'Go to school today', 'Drink soup'], correctIndex: 1, explanationTr: 'Bugün okula gitmemeli.' },
      ],
      orderTask: {
        id: 'lo55-1',
        audioText: 'You should stay in bed.',
        translationTr: 'Yatakta dinlenmelisin.',
        words: ['bed.', 'in', 'stay', 'should', 'You'],
      },
    },
    speaking: [
      { id: 'sp55-1', sentence: 'What is the matter with you?', translationTr: 'Neyin var?', phoneticTip: '"matter" → ME-tır.', focusWord: 'matter' },
      { id: 'sp55-2', sentence: 'You should see a dentist.', translationTr: 'Bir dişçiye görünmelisin.', phoneticTip: '"should" kelimesinde "l" okunmaz: ŞUD.', focusWord: 'should' },
      { id: 'sp55-3', sentence: 'Get well soon, my friend!', translationTr: 'Geçmiş olsun arkadaşım!', phoneticTip: '"soon" → SUUN.', focusWord: 'soon' },
      { id: 'sp55-4', sentence: 'I have a terrible sore throat.', translationTr: 'Berbat bir boğaz ağrım var.', phoneticTip: '"throat" → TROT.', focusWord: 'throat' },
      { id: 'sp55-5', sentence: 'Drink warm mint and lemon tea.', translationTr: 'Ilık nane limon çayı iç.', phoneticTip: '"mint" → MİNT.', focusWord: 'mint' },
    ],
    reading: {
      title: 'How to Stay Healthy',
      levelLabel: 'A1',
      paragraphs: [
        'Being healthy helps us enjoy school and games! First, wash your hands with soap before every meal.',
        'Second, eat fresh fruit and vegetables instead of candies. You shouldn’t eat too much chocolate because it hurts your teeth.',
        'Finally, sleep at least nine hours every night and stay active outdoors!',
      ],
      glossary: [
        { word: 'soap', tr: 'sabun' },
        { word: 'hurts', tr: 'zarar verir / acıtır' },
        { word: 'at least', tr: 'en az' },
        { word: 'active', tr: 'hareketli' },
      ],
      questions: [
        { id: 'rq55-1', question: 'Why shouldn’t you eat too much chocolate?', options: ['It hurts your teeth', 'It makes you tall', 'It gives fever'], correctIndex: 0, explanationTr: 'Çok çikolata dişlere zarar verir.' },
        { id: 'rq55-2', question: 'How many hours should we sleep?', options: ['Five hours', 'At least nine hours', 'Two hours'], correctIndex: 1, explanationTr: 'En az dokuz saat uyumalıyız.' },
      ],
    },
    writing: {
      scramble: [
        { id: 'ws55-1', promptTr: 'Soğuk su içmemelisin.', correctSentence: 'You shouldn’t drink cold water.', words: ['water.', 'cold', 'drink', 'shouldn’t', 'You'] },
        { id: 'ws55-2', promptTr: 'Sıcak çorba içmelisin.', correctSentence: 'You should have warm soup.', words: ['soup.', 'warm', 'have', 'should', 'You'] },
      ],
      translate: [
        { id: 'wt55-1', promptTr: 'Dişim ağrıyor.', acceptedAnswers: ['I have a toothache', "I've got a toothache"], hintEn: 'I have a t...', explanationTr: '"toothache" diş ağrısıdır.' },
        { id: 'wt55-2', promptTr: 'Geçmiş olsun!', acceptedAnswers: ['Get well soon'], hintEn: 'Get well s...', explanationTr: '"Get well soon!"' },
      ],
    },
    quiz: [
      { id: 'q55-1', question: 'A: I have a terrible backache.\nB: You _____ carry heavy things.', options: ['should', "shouldn't", 'can', 'like'], correctIndex: 1, explanationTr: 'Sırtı ağrıyan biri ağır kaldırmamalıdır ("shouldn’t").' },
      { id: 'q55-2', question: 'Ali has a runny nose. He needs some _____.', options: ['tissues', 'plasters', 'candies', 'books'], correctIndex: 0, explanationTr: 'Burun akıntısında mendil ("tissues") gerekir.' },
      { id: 'q55-3', question: 'A: I have the flu.\nB: Oh, I’m sorry! _____.', options: ['Get well soon!', 'Happy birthday!', 'See you in class.', 'Yummy!'], correctIndex: 0, explanationTr: 'Hasta birine "Get well soon!" denir.' },
      { id: 'q55-4', question: 'You should brush your teeth to avoid a _____.', options: ['fever', 'toothache', 'cough', 'cut'], correctIndex: 1, explanationTr: 'Diş ağrısını ("toothache") önlemek için dişler fırçalanır.' },
    ],
  },

  'g5-u6': {
    unitId: 'g5-u6',
    grammar: {
      summary: 'Film türlerini (comedy, animation, sci-fi), karakterler hakkında düşüncelerimizi ("I think he is brave/honest") ve film yorumlarını öğreniyoruz.',
      rules: [
        {
          title: 'Fikir Bildirme (I think ...) & Sıfatlar',
          tone: 'rose',
          explanation: 'Bir film ya da karakter hakkında görüş söylerken "I think it is exciting / boring / funny." kalıbını kullanırız.',
          examples: [
            { en: 'What kind of movies do you like? — I love animations and comedies.', tr: 'Ne tür filmler seversin? — Animasyon ve komedi filmlerini.' },
            { en: 'I think the hero is brave and helpful.', tr: 'Bence kahraman cesur ve yardımsever.' },
          ],
        },
      ],
      dialogue: {
        title: 'Sinema Planı',
        lines: [
          { speaker: 'Elif', en: 'What is on at the cinema tonight?', tr: 'Bu gece sinemada ne var?' },
          { speaker: 'Bora', en: 'A new sci-fi movie! Let’s watch it.', tr: 'Yeni bir bilim kurgu filmi! Hadi izleyelim.' },
          { speaker: 'Elif', en: 'What is it about?', tr: 'Konusu ne?' },
          { speaker: 'Bora', en: 'It is about brave astronauts saving Earth. It sounds exciting!', tr: 'Dünyayı kurtaran cesur astronotlar hakkında. Heyecanlı görünüyor!' },
        ],
      },
    },
    vocabulary: [
      { id: 'v56-1', en: 'animation', tr: 'animasyon', pronunciation: 'e-ni-mey-şın', category: 'Tür', exampleEn: 'I love Pixar animations.', exampleTr: 'Animasyonları çok severim.' },
      { id: 'v56-2', en: 'comedy', tr: 'komedi', pronunciation: 'ka-mı-di', category: 'Tür', exampleEn: 'Comedies are funny.', exampleTr: 'Komediler komiktir.' },
      { id: 'v56-3', en: 'horror', tr: 'korku filmi', pronunciation: 'ho-rır', category: 'Tür', exampleEn: 'I dislike horror movies.', exampleTr: 'Korku filmlerini sevmem.' },
      { id: 'v56-4', en: 'sci-fi', tr: 'bilim kurgu', pronunciation: 'say-fay', category: 'Tür', exampleEn: 'Sci-fi movies have robots.', exampleTr: 'Bilim kurgu filmlerinde robotlar olur.' },
      { id: 'v56-5', en: 'brave', tr: 'cesur', pronunciation: 'breyv', category: 'Sıfat', exampleEn: 'Superman is brave.', exampleTr: 'Süpermen cesurdur.' },
      { id: 'v56-6', en: 'evil', tr: 'kötü kalpli', pronunciation: 'ii-vıl', category: 'Sıfat', exampleEn: 'The evil wizard.', exampleTr: 'Kötü büyücü.' },
      { id: 'v56-7', en: 'frightening', tr: 'korkutucu', pronunciation: 'fray-tı-ning', category: 'Sıfat', exampleEn: 'That monster is frightening.', exampleTr: 'O canavar korkutucu.' },
      { id: 'v56-8', en: 'exciting', tr: 'heyecan verici', pronunciation: 'ik-say-ting', category: 'Sıfat', exampleEn: 'Action films are exciting.', exampleTr: 'Aksiyon filmleri heyecanlıdır.' },
      { id: 'v56-9', en: 'boring', tr: 'sıkıcı', pronunciation: 'bo-ring', category: 'Sıfat', exampleEn: 'This drama is boring.', exampleTr: 'Bu drama sıkıcı.' },
      { id: 'v56-10', en: 'honest', tr: 'dürüst', pronunciation: 'a-nıst', category: 'Sıfat', exampleEn: 'She is an honest girl.', exampleTr: 'Dürüst bir kızdır.' },
    ],
    matching: [
      { id: 'm56-1', left: 'horror', right: 'korku filmi' },
      { id: 'm56-2', left: 'sci-fi', right: 'bilim kurgu' },
      { id: 'm56-3', left: 'brave', right: 'cesur' },
      { id: 'm56-4', left: 'evil', right: 'kötü kalpli' },
      { id: 'm56-5', left: 'frightening', right: 'korkutucu' },
      { id: 'm56-6', left: 'exciting', right: 'heyecan verici' },
    ],
    fillInBlanks: [
      { id: 'fb56-1', before: 'I love', after: 'movies because they make me laugh.', answer: 'comedy', options: ['comedy', 'horror', 'evil'], translationTr: 'Beni güldürdükleri için komedi filmlerini severim.', explanationTr: 'Güldüren film türü "comedy"dir.' },
      { id: 'fb56-2', before: 'Horror movies are', after: '. I can’t watch them!', answer: 'frightening', options: ['frightening', 'funny', 'brave'], translationTr: 'Korku filmleri korkutucu. İzleyemem!', explanationTr: 'Korku filmleri korkutucu ("frightening") olur.' },
      { id: 'fb56-3', before: 'What is the movie', after: '? — It is about space.', answer: 'about', options: ['about', 'time', 'kind'], translationTr: 'Film ne hakkında? — Uzay hakkında.', explanationTr: '"What is it about?" filmin konusunu sorar.' },
      { id: 'fb56-4', before: 'The hero is', after: 'and always helps people.', answer: 'brave', options: ['brave', 'evil', 'boring'], translationTr: 'Kahraman cesurdur ve hep insanlara yardım eder.', explanationTr: 'Olumlu kahraman sıfatı "brave"dir.' },
    ],
    listening: {
      title: 'Haftanın Filmleri',
      contextTr: 'İki filmin türünü ve saatini dinle.',
      script: 'Welcome to Star Cinema! In Hall 1, we have "Space Rescue", a terrific sci-fi movie about brave robots, starting at 5 p.m. In Hall 2, watch "Happy Pandas", a funny animation for families, starting at 3:30 p.m.!',
      scriptTr: 'Star Sinema’ya hoş geldiniz! Salon 1’de saat 17.00’de cesur robotlarla ilgili müthiş bilim kurgu filmi "Space Rescue" var. Salon 2’de saat 15.30’da aileler için komik animasyon "Happy Pandas"ı izleyin!',
      questions: [
        { id: 'lq56-1', question: 'What type of movie is "Happy Pandas"?', options: ['Horror', 'Animation', 'Sci-fi'], correctIndex: 1, explanationTr: 'Komik bir animasyon ("animation") filmi.' },
        { id: 'lq56-2', question: 'What time does "Space Rescue" start?', options: ['3:30 p.m.', '5:00 p.m.', '7:00 p.m.'], correctIndex: 1, explanationTr: 'Saat 17.00’de başlıyor.' },
      ],
      orderTask: {
        id: 'lo56-1',
        audioText: 'I think comedy movies are funny.',
        translationTr: 'Bence komedi filmleri komiktir.',
        words: ['funny.', 'are', 'movies', 'comedy', 'think', 'I'],
      },
    },
    speaking: [
      { id: 'sp56-1', sentence: 'What kind of movies do you like?', translationTr: 'Ne tür filmler seversin?', phoneticTip: '"movies" → MUU-viiz.', focusWord: 'movies' },
      { id: 'sp56-2', sentence: 'I think the hero is brave and honest.', translationTr: 'Bence kahraman cesur ve dürüsttür.', phoneticTip: '"honest" → A-nıst.', focusWord: 'honest' },
      { id: 'sp56-3', sentence: 'Horror films are frightening.', translationTr: 'Korku filmleri korkutucudur.', phoneticTip: '"frightening" → FRAY-tı-ning.', focusWord: 'frightening' },
      { id: 'sp56-4', sentence: 'The comedy starts at five o’clock.', translationTr: 'Komedi filmi saat beşte başlıyor.', phoneticTip: '"comedy" → KA-mı-di.', focusWord: 'comedy' },
      { id: 'sp56-5', sentence: 'She thinks the cartoon is amusing.', translationTr: 'O, çizgi filmin eğlenceli olduğunu düşünüyor.', phoneticTip: '"amusing" → ı-MYU-zing.', focusWord: 'amusing' },
    ],
    reading: {
      title: 'My Favorite Movie Review',
      levelLabel: 'A1',
      paragraphs: [
        'Last Saturday, I watched an exciting animation called "The Brave Fox". The main character is a clever and honest fox named Leo.',
        'Leo saves his forest from an evil dragon with the help of his loyal friends. The ending is very funny and heartwarming!',
        'I definitely recommend this movie to all kids!',
      ],
      glossary: [
        { word: 'main character', tr: 'ana karakter' },
        { word: 'clever', tr: 'zeki' },
        { word: 'dragon', tr: 'ejderha' },
        { word: 'recommend', tr: 'tavsiye etmek' },
      ],
      questions: [
        { id: 'rq56-1', question: 'What is the fox’s name?', options: ['Max', 'Leo', 'Tom'], correctIndex: 1, explanationTr: 'Tilkinin adı Leo.' },
        { id: 'rq56-2', question: 'What kind of movie is "The Brave Fox"?', options: ['Animation', 'Horror', 'Drama'], correctIndex: 0, explanationTr: 'Heyecan verici bir animasyon filmi.' },
      ],
    },
    writing: {
      scramble: [
        { id: 'ws56-1', promptTr: 'Korku filmlerini sevmem.', correctSentence: 'I hate horror movies.', words: ['movies.', 'horror', 'hate', 'I'] },
        { id: 'ws56-2', promptTr: 'Bence bu film sıkıcı.', correctSentence: 'I think this movie is boring.', words: ['boring.', 'is', 'movie', 'this', 'think', 'I'] },
      ],
      translate: [
        { id: 'wt56-1', promptTr: 'Film ne hakkında?', acceptedAnswers: ['What is the movie about', "What's the movie about", 'What is the film about'], hintEn: 'What is the movie a...?', explanationTr: '"about" hakkında demektir.' },
        { id: 'wt56-2', promptTr: 'Kahraman çok cesur.', acceptedAnswers: ['The hero is very brave'], hintEn: 'The hero is very b...', explanationTr: '"brave" cesurdur.' },
      ],
    },
    quiz: [
      { id: 'q56-1', question: 'A _____ movie is about space, aliens, and robots.', options: ['comedy', 'sci-fi', 'horror', 'drama'], correctIndex: 1, explanationTr: 'Uzay ve robot filmleri bilim kurgudur ("sci-fi").' },
      { id: 'q56-2', question: 'Opposite of "exciting":', options: ['funny', 'boring', 'brave', 'honest'], correctIndex: 1, explanationTr: 'Heyecan vericinin zıttı sıkıcıdır ("boring").' },
      { id: 'q56-3', question: 'A: What do you think about the dragon?\nB: It is _____ and evil!', options: ['friendly', 'frightening', 'funny', 'honest'], correctIndex: 1, explanationTr: '"evil" ile uyumlu olumsuz sıfat "frightening"tir.' },
      { id: 'q56-4', question: 'A: _____ is the movie?\nB: It is at 6 p.m.', options: ['What time', 'What kind', 'Who', 'Where'], correctIndex: 0, explanationTr: 'Saat sorusu "What time"dır.' },
    ],
  },

  'g5-u7': {
    unitId: 'g5-u7',
    grammar: {
      summary: 'Ayları, doğum günlerini ("When is your birthday?"), parti malzemelerini ve izin isteme ("Can I...?") kalıplarını öğreniyoruz.',
      rules: [
        {
          title: 'Aylar ve İzin İsteme (Can I / May I ...?)',
          tone: 'indigo',
          explanation: 'Aylardan önce "in", tam gün tarihlerinden önce "on" kullanılır: in May, on May 12th. İzin isterken "Must" yerine nazikçe "Can I throw a party?" deriz.',
          examples: [
            { en: 'When is your birthday? — It is in October.', tr: 'Doğum günün ne zaman? — Ekimde.' },
            { en: 'Can I invite my classmates? — Of course, you can!', tr: 'Sınıf arkadaşlarımı davet edebilir miyim? — Tabii!' },
          ],
        },
      ],
      dialogue: {
        title: 'Doğum Günü Hazırlığı',
        lines: [
          { speaker: 'Deniz', en: 'Mom, can I throw a birthday party on Saturday?', tr: 'Anne cumartesi doğum günü partisi verebilir miyim?' },
          { speaker: 'Mom', en: 'Sure! First, we should make a to-do list.', tr: 'Tabii! Önce bir yapılacaklar listesi yapmalıyız.' },
          { speaker: 'Deniz', en: 'I will buy balloons, party hats, and invitations!', tr: 'Balon, parti şapkası ve davetiyeler alacağım!' },
        ],
      },
    },
    vocabulary: [
      { id: 'v57-1', en: 'invitation card', tr: 'davetiye kartı', pronunciation: 'in-vi-tey-şın kard', category: 'Parti', exampleEn: 'Send invitation cards.', exampleTr: 'Davetiye kartlarını gönder.' },
      { id: 'v57-2', en: 'gift / present', tr: 'hediye', pronunciation: 'gift / pre-zınt', category: 'Parti', exampleEn: 'Buy a nice gift.', exampleTr: 'Güzel bir hediye al.' },
      { id: 'v57-3', en: 'candles', tr: 'mumlar', pronunciation: 'ken-dılz', category: 'Parti', exampleEn: 'Blow out the candles!', exampleTr: 'Mumları üfle!' },
      { id: 'v57-4', en: 'beverages', tr: 'içecekler', pronunciation: 'be-vı-rı-cız', category: 'Parti', exampleEn: 'Cold beverages.', exampleTr: 'Soğuk içecekler.' },
      { id: 'v57-5', en: 'decorate', tr: 'süslemek', pronunciation: 'de-kı-reyt', category: 'Fiil', exampleEn: 'Decorate the room.', exampleTr: 'Odayı süsle.' },
      { id: 'v57-6', en: 'invite', tr: 'davet etmek', pronunciation: 'in-vayt', category: 'Fiil', exampleEn: 'Invite your friends.', exampleTr: 'Arkadaşlarını davet et.' },
      { id: 'v57-7', en: 'to-do list', tr: 'yapılacaklar listesi', pronunciation: 'tu-duu list', category: 'Parti', exampleEn: 'Write a to-do list.', exampleTr: 'Yapılacaklar listesi yaz.' },
      { id: 'v57-8', en: 'party hat', tr: 'parti şapkası', pronunciation: 'par-ti het', category: 'Parti', exampleEn: 'Wear a party hat.', exampleTr: 'Parti şapkası tak.' },
      { id: 'v57-9', en: 'clown', tr: 'palyaço', pronunciation: 'klaun', category: 'Parti', exampleEn: 'A funny clown.', exampleTr: 'Komik bir palyaço.' },
      { id: 'v57-10', en: 'wrap', tr: 'paketlemek', pronunciation: 'rep', category: 'Fiil', exampleEn: 'Wrap the present.', exampleTr: 'Hediyeyi paketle.' },
    ],
    matching: [
      { id: 'm57-1', left: 'invitation card', right: 'davetiye' },
      { id: 'm57-2', left: 'candles', right: 'mumlar' },
      { id: 'm57-3', left: 'beverages', right: 'içecekler' },
      { id: 'm57-4', left: 'decorate', right: 'süslemek' },
      { id: 'm57-5', left: 'clown', right: 'palyaço' },
      { id: 'm57-6', left: 'wrap', right: 'paketlemek' },
    ],
    fillInBlanks: [
      { id: 'fb57-1', before: 'My birthday is', after: 'May.', answer: 'in', options: ['in', 'on', 'at'], translationTr: 'Doğum günüm mayıs ayında.', explanationTr: 'Aylardan önce "in" kullanılır.' },
      { id: 'fb57-2', before: 'We must buy', after: 'and balloons for the party.', answer: 'candles', options: ['candles', 'invite', 'decorate'], translationTr: 'Parti için mumlar ve balonlar almalıyız.', explanationTr: 'Pasta için "candles" (mumlar) gerekir.' },
      { id: 'fb57-3', before: 'Can I', after: 'my friends? — Sure!', answer: 'invite', options: ['invite', 'wrap', 'clown'], translationTr: 'Arkadaşlarımı davet edebilir miyim? — Tabii!', explanationTr: '"invite" davet etmektir.' },
      { id: 'fb57-4', before: 'First, let’s', after: 'the living room.', answer: 'decorate', options: ['decorate', 'beverages', 'hat'], translationTr: 'Önce oturma odasını süsleyelim.', explanationTr: '"decorate" süslemektir.' },
    ],
    listening: {
      title: 'Sürpriz Doğum Günü',
      contextTr: 'Parti tarihini ve yapılacakları dinle.',
      script: 'Hi! My sister’s birthday is on June 15th. We are organizing a surprise party! Dad orders a big chocolate cake with candles, Mom prepares beverages, and I wrap her present and write invitation cards!',
      scriptTr: 'Selam! Kız kardeşimin doğum günü 15 Haziran’da. Sürpriz bir parti düzenliyoruz! Babam mumlu büyük bir çikolatalı pasta sipariş ediyor, annem içecekleri hazırlıyor ve ben hediyesini paketleyip davetiyeleri yazıyorum!',
      questions: [
        { id: 'lq57-1', question: 'When is the sister’s birthday?', options: ['June 5th', 'June 15th', 'July 15th'], correctIndex: 1, explanationTr: 'Doğum günü 15 Haziran’da.' },
        { id: 'lq57-2', question: 'Who prepares the beverages?', options: ['Dad', 'Mom', 'The sister'], correctIndex: 1, explanationTr: 'Anne içecekleri hazırlıyor.' },
      ],
      orderTask: {
        id: 'lo57-1',
        audioText: 'Can I throw a birthday party?',
        translationTr: 'Doğum günü partisi verebilir miyim?',
        words: ['party?', 'birthday', 'a', 'throw', 'I', 'Can'],
      },
    },
    speaking: [
      { id: 'sp57-1', sentence: 'When is your birthday?', translationTr: 'Doğum günün ne zaman?', phoneticTip: '"birthday" → BÖRT-dey.', focusWord: 'birthday' },
      { id: 'sp57-2', sentence: 'We need balloons, candles, and beverages.', translationTr: 'Balon, mum ve içeceklere ihtiyacımız var.', phoneticTip: '"beverages" → BE-vı-rı-cız.', focusWord: 'beverages' },
      { id: 'sp57-3', sentence: 'Let’s decorate the room.', translationTr: 'Odayı süsleyelim.', phoneticTip: '"decorate" → DE-kı-reyt.', focusWord: 'decorate' },
      { id: 'sp57-4', sentence: 'I must buy a gift for my cousin.', translationTr: 'Kuzenim için bir hediye almalıyım.', phoneticTip: '"cousin" → KA-zın.', focusWord: 'cousin' },
      { id: 'sp57-5', sentence: 'May I throw a surprise party?', translationTr: 'Sürpriz bir parti verebilir miyim?', phoneticTip: '"surprise" → sır-PRAYZ.', focusWord: 'surprise' },
    ],
    reading: {
      title: 'The Best Party Ever',
      levelLabel: 'A1',
      paragraphs: [
        'Last Sunday, my friends threw a surprise party for my eleventh birthday! When I opened the door, colorful balloons were everywhere.',
        'There was a funny clown making animals from balloons, tasty snacks, and cold beverages on the table.',
        'I blew out the eleven candles and thanked everyone for the wonderful gifts!',
      ],
      glossary: [
        { word: 'threw', tr: 'düzenledi' },
        { word: 'tasty', tr: 'lezzetli' },
        { word: 'blew out', tr: 'üfledi' },
        { word: 'wonderful', tr: 'harika' },
      ],
      questions: [
        { id: 'rq57-1', question: 'How old did the writer turn?', options: ['Ten', 'Eleven', 'Twelve'], correctIndex: 1, explanationTr: 'On bir mum ("eleven candles") üfledi.' },
        { id: 'rq57-2', question: 'What was the clown doing?', options: ['Making balloon animals', 'Wrapping gifts', 'Baking cake'], correctIndex: 0, explanationTr: 'Balonlardan hayvanlar yapıyordu.' },
      ],
    },
    writing: {
      scramble: [
        { id: 'ws57-1', promptTr: 'Odayı süsleyebilir miyiz?', correctSentence: 'Can we decorate the room?', words: ['room?', 'the', 'decorate', 'we', 'Can'] },
        { id: 'ws57-2', promptTr: 'Doğum günüm ekimde.', correctSentence: 'My birthday is in October.', words: ['October.', 'in', 'is', 'birthday', 'My'] },
      ],
      translate: [
        { id: 'wt57-1', promptTr: 'Arkadaşlarımı davet edebilir miyim?', acceptedAnswers: ['Can I invite my friends', 'May I invite my friends'], hintEn: 'Can I i... my friends?', explanationTr: '"invite" davet etmektir.' },
        { id: 'wt57-2', promptTr: 'Doğum günün ne zaman?', acceptedAnswers: ['When is your birthday', "When's your birthday"], hintEn: 'When is your b...?', explanationTr: '"When" ne zaman demektir.' },
      ],
    },
    quiz: [
      { id: 'q57-1', question: 'We must send _____ before the party.', options: ['invitation cards', 'clowns', 'candles', 'months'], correctIndex: 0, explanationTr: 'Partiden önce davetiyeler ("invitation cards") gönderilir.' },
      { id: 'q57-2', question: 'His birthday is _____ March.', options: ['on', 'at', 'in', 'to'], correctIndex: 2, explanationTr: 'Aylardan önce "in" kullanılır.' },
      { id: 'q57-3', question: 'A: Can I buy some balloons?\nB: _____. (İzin verme)', options: ['Sorry, you can’t.', 'Sure, of course!', 'No, thanks.', 'I am full.'], correctIndex: 1, explanationTr: '"Sure, of course!" (Tabii ki!) izin verme ifadesidir.' },
      { id: 'q57-4', question: 'Orange juice and lemonade are _____.', options: ['gifts', 'beverages', 'candles', 'hats'], correctIndex: 1, explanationTr: 'İçecekler "beverages" demektir.' },
    ],
  },

  'g5-u8': {
    unitId: 'g5-u8',
    grammar: {
      summary: 'Spor etkinliklerini ve öneri kalıplarını ("Let’s / How about / Would you like to...?") kabul ve red ifadeleriyle öğreniyoruz.',
      rules: [
        {
          title: 'Spor Önerme (Making Suggestions)',
          tone: 'emerald',
          explanation: 'Hadi yapalım demek için "Let’s + V1", ne dersin demek için "How about + V-ing" kullanırız.',
          examples: [
            { en: 'Let’s go jogging in the park!', tr: 'Hadi parkta tempolu yürüyüş yapalım!' },
            { en: 'How about doing workout? — That sounds great!', tr: 'Antrenman yapmaya ne dersin? — Harika fikir!' },
            { en: 'Sorry, I must finish my homework.', tr: 'Üzgünüm, ödevimi bitirmeliyim.' },
          ],
        },
      ],
      dialogue: {
        title: 'Hafta Sonu Sporu',
        lines: [
          { speaker: 'Arda', en: 'Let’s go cycling tomorrow morning!', tr: 'Hadi yarın sabah bisiklet sürmeye gidelim!' },
          { speaker: 'Selin', en: 'I’d love to, but my bike is broken.', tr: 'Çok isterdim ama bisikletim bozuk.' },
          { speaker: 'Arda', en: 'Then how about playing badminton?', tr: 'O zaman badminton oynamaya ne dersin?' },
          { speaker: 'Selin', en: 'Awesome! See you at 10 a.m.', tr: 'Harika! Saat 10’da görüşürüz.' },
        ],
      },
    },
    vocabulary: [
      { id: 'v58-1', en: 'jogging', tr: 'tempolu koşu', pronunciation: 'ca-ging', category: 'Spor', exampleEn: 'Let’s go jogging.', exampleTr: 'Hadi koşuya gidelim.' },
      { id: 'v58-2', en: 'hiking', tr: 'doğa yürüyüşü', pronunciation: 'hay-king', category: 'Spor', exampleEn: 'Hiking in the mountains.', exampleTr: 'Dağlarda yürüyüş.' },
      { id: 'v58-3', en: 'cycling', tr: 'bisiklet sürme', pronunciation: 'sayk-ling', category: 'Spor', exampleEn: 'Wear a helmet for cycling.', exampleTr: 'Bisiklet için kask tak.' },
      { id: 'v58-4', en: 'workout', tr: 'antrenman / egzersiz', pronunciation: 'vörk-aut', category: 'Spor', exampleEn: 'Do a morning workout.', exampleTr: 'Sabah egzersizi yap.' },
      { id: 'v58-5', en: 'weightlifting', tr: 'halter / ağırlık kaldırma', pronunciation: 'veyt-lif-ting', category: 'Spor', exampleEn: 'Weightlifting needs strength.', exampleTr: 'Halter güç gerektirir.' },
      { id: 'v58-6', en: 'ice skating', tr: 'buz pateni', pronunciation: 'ays skey-ting', category: 'Spor', exampleEn: 'Let’s try ice skating.', exampleTr: 'Hadi buz patenini deneyelim.' },
      { id: 'v58-7', en: 'horse riding', tr: 'binicilik / ata binme', pronunciation: 'hors ray-ding', category: 'Spor', exampleEn: 'She loves horse riding.', exampleTr: 'Ata binmeyi çok sever.' },
      { id: 'v58-8', en: 'trekking', tr: 'uzun doğa yürüyüşü', pronunciation: 'tre-king', category: 'Spor', exampleEn: 'Go trekking on Sunday.', exampleTr: 'Pazar günü yürüyüşe git.' },
      { id: 'v58-9', en: 'sounds great', tr: 'kulağa harika geliyor', pronunciation: 'saundz greyt', category: 'İfade', exampleEn: 'That sounds great!', exampleTr: 'Harika fikir!' },
      { id: 'v58-10', en: 'fit', tr: 'zinde / formda', pronunciation: 'fit', category: 'Sıfat', exampleEn: 'Sports keep us fit.', exampleTr: 'Spor bizi formda tutar.' },
    ],
    matching: [
      { id: 'm58-1', left: 'jogging', right: 'tempolu koşu' },
      { id: 'm58-2', left: 'cycling', right: 'bisiklet sürme' },
      { id: 'm58-3', left: 'weightlifting', right: 'halter' },
      { id: 'm58-4', left: 'horse riding', right: 'ata binme' },
      { id: 'm58-5', left: 'sounds great', right: 'kulağa harika geliyor' },
      { id: 'm58-6', left: 'fit', right: 'zinde / formda' },
    ],
    fillInBlanks: [
      { id: 'fb58-1', before: 'How about', after: 'jogging?', answer: 'going', options: ['go', 'going', 'do'], translationTr: 'Koşuya gitmeye ne dersin?', explanationTr: '"How about" sonrası fiil "-ing" alır.' },
      { id: 'fb58-2', before: 'Let’s', after: 'workout at the gym.', answer: 'do', options: ['do', 'go', 'play'], translationTr: 'Hadi spor salonunda egzersiz yapalım.', explanationTr: '"do workout" kullanılır.' },
      { id: 'fb58-3', before: 'Shall we go', after: 'on the ice rink?', answer: 'ice skating', options: ['ice skating', 'hiking', 'cycling'], translationTr: 'Buz pistinde paten kayalım mı?', explanationTr: 'Buz pisti = ice skating.' },
      { id: 'fb58-4', before: 'That', after: 'great! Let’s meet at 3.', answer: 'sounds', options: ['sounds', 'plays', 'goes'], translationTr: 'Kulağa harika geliyor! 3’te buluşalım.', explanationTr: '"That sounds great!" sabit kabul ifadesidir.' },
    ],
    listening: {
      title: 'Spor Hafta Sonu',
      contextTr: 'Arkadaşların hangi sporu seçtiğini dinle.',
      script: 'Hi Ela! Would you like to go weightlifting with me? Ela says, "No, thanks. It is too hard for me." What about cycling or jogging in the park? "Jogging sounds great! Let’s wear our sneakers and meet at 9 a.m.!"',
      scriptTr: 'Selam Ela! Benimle halter çalışmak ister misin? Ela "Hayır sağ ol, benim için çok zor." diyor. Parkta bisiklet sürmeye veya tempolu koşuya ne dersin? "Tempolu koşu harika fikir! Spor ayakkabılarımızı giyip sabah 9’da buluşalım!"',
      questions: [
        { id: 'lq58-1', question: 'Why does Ela refuse weightlifting?', options: ['It is too hard', 'It is rainy', 'She is sleeping'], correctIndex: 0, explanationTr: 'Onun için çok zor olduğu için reddediyor.' },
        { id: 'lq58-2', question: 'Which sport do they agree to do?', options: ['Cycling', 'Jogging', 'Hiking'], correctIndex: 1, explanationTr: 'Tempolu koşu ("jogging") konusunda anlaşıyorlar.' },
      ],
      orderTask: {
        id: 'lo58-1',
        audioText: 'How about going hiking on Sunday?',
        translationTr: 'Pazar günü yürüyüşe gitmeye ne dersin?',
        words: ['Sunday?', 'on', 'hiking', 'going', 'about', 'How'],
      },
    },
    speaking: [
      { id: 'sp58-1', sentence: 'Let’s go jogging to stay fit.', translationTr: 'Formda kalmak için koşuya gidelim.', phoneticTip: '"jogging" → CA-ging.', focusWord: 'jogging' },
      { id: 'sp58-2', sentence: 'How about doing workout today?', translationTr: 'Bugün egzersiz yapmaya ne dersin?', phoneticTip: '"workout" → VÖRK-aut.', focusWord: 'workout' },
      { id: 'sp58-3', sentence: 'That sounds great! Count me in.', translationTr: 'Harika fikir! Ben de varım.', phoneticTip: '"sounds" → SAUNDZ.', focusWord: 'sounds' },
      { id: 'sp58-4', sentence: 'Do you want to go hiking on Sunday?', translationTr: 'Pazar günü doğa yürüyüşüne gitmek ister misin?', phoneticTip: '"hiking" → HAY-king.', focusWord: 'hiking' },
      { id: 'sp58-5', sentence: 'Sorry, I must finish my homework first.', translationTr: 'Üzgünüm, önce ödevimi bitirmeliyim.', phoneticTip: '"finish" → Fİ-niş.', focusWord: 'finish' },
    ],
    reading: {
      title: 'Stay Fit and Happy',
      levelLabel: 'A1',
      paragraphs: [
        'Doing regular sports is the best way to stay fit! Every weekend, my family goes hiking or cycling outside.',
        'My dad prefers weightlifting and morning workouts, while my mom loves swimming and jogging near the lake.',
        'What is your favorite fitness activity?',
      ],
      glossary: [
        { word: 'regular', tr: 'düzenli' },
        { word: 'way', tr: 'yol / yöntem' },
        { word: 'prefers', tr: 'tercih eder' },
        { word: 'lake', tr: 'göl' },
      ],
      questions: [
        { id: 'rq58-1', question: 'What does the mom love doing?', options: ['Weightlifting', 'Swimming and jogging', 'Skating'], correctIndex: 1, explanationTr: 'Anne yüzme ve koşuyu seviyor.' },
        { id: 'rq58-2', question: 'What do they do every weekend?', options: ['Watch TV', 'Go hiking or cycling', 'Stay in bed'], correctIndex: 1, explanationTr: 'Her hafta sonu yürüyüşe veya bisiklete gidiyorlar.' },
      ],
    },
    writing: {
      scramble: [
        { id: 'ws58-1', promptTr: 'Hadi bisiklet sürmeye gidelim.', correctSentence: 'Let’s go cycling.', words: ['cycling.', 'go', 'Let’s'] },
        { id: 'ws58-2', promptTr: 'Bu kulağa harika geliyor!', correctSentence: 'That sounds great!', words: ['great!', 'sounds', 'That'] },
      ],
      translate: [
        { id: 'wt58-1', promptTr: 'Yüzmeye ne dersin?', acceptedAnswers: ['How about swimming', 'What about swimming', 'How about going swimming'], hintEn: 'How about s...?', explanationTr: '"How about + V-ing".' },
        { id: 'wt58-2', promptTr: 'Spor bizi zinde tutar.', acceptedAnswers: ['Sports keep us fit', 'Sport keeps us fit'], hintEn: 'Sports keep us f...', explanationTr: '"fit" zinde/formda demektir.' },
      ],
    },
    quiz: [
      { id: 'q58-1', question: 'A: Let’s go horse riding!\nB: _____ I am afraid of horses.', options: ['Sounds great!', 'Sorry, I can’t.', 'Sure!', 'Let’s go!'], correctIndex: 1, explanationTr: 'Atlardan korktuğu için nazikçe reddeder ("Sorry, I can’t.").' },
      { id: 'q58-2', question: 'How about _____ trekking this weekend?', options: ['go', 'going', 'goes', 'to go'], correctIndex: 1, explanationTr: '"How about" sonrası V-ing gelir.' },
      { id: 'q58-3', question: 'You need a helmet and a bike for _____.', options: ['jogging', 'cycling', 'weightlifting', 'hiking'], correctIndex: 1, explanationTr: 'Kask ve bisiklet bisiklet sporu ("cycling") içindir.' },
      { id: 'q58-4', question: 'Which is an accepting expression?', options: ['Maybe later.', 'Sorry, I’m tired.', 'That sounds awesome!', 'I dislike it.'], correctIndex: 2, explanationTr: '"That sounds awesome!" kabul ifadesidir.' },
    ],
  },

  'g5-u9': {
    unitId: 'g5-u9',
    grammar: {
      summary: 'Şimdiki zamanı (Present Continuous Tense: am/is/are + V-ing) kullanarak hayvan barınağında şu an yapılan eylemleri anlatmayı öğreniyoruz.',
      rules: [
        {
          title: 'Present Continuous Tense (Şimdiki Zaman)',
          tone: 'rose',
          explanation: 'Şu anda yapılan eylemleri "am / is / are + fiil-ing" yapısıyla ifade ederiz.',
          formula: [
            { label: 'Özne', example: 'The vet', role: 'subject' },
            { label: 'am/is/are', example: 'is', role: 'aux' },
            { label: 'Fiil + ing', example: 'examining', role: 'verb' },
            { label: 'Nesne', example: 'the puppy.', role: 'object' },
          ],
          examples: [
            { en: 'I am feeding the kittens right now.', tr: 'Şu anda yavru kedileri besliyorum.' },
            { en: 'What are you doing? — We are cleaning the barn.', tr: 'Ne yapıyorsunuz? — Ahırı temizliyoruz.' },
          ],
        },
      ],
      dialogue: {
        title: 'Barınakta Gönüllüler',
        lines: [
          { speaker: 'Maya', en: 'Look! What is the vet doing?', tr: 'Bak! Veteriner ne yapıyor?' },
          { speaker: 'Ali', en: 'He is examining a cute puppy.', tr: 'Sevimli bir yavru köpeği muayene ediyor.' },
          { speaker: 'Maya', en: 'Can I adopt that white kitten?', tr: 'Şu beyaz yavru kediyi sahiplenebilir miyim?' },
          { speaker: 'Ali', en: 'Ask the shelter keeper first!', tr: 'Önce barınak görevlisine sor!' },
        ],
      },
    },
    vocabulary: [
      { id: 'v59-1', en: 'examine', tr: 'muayene etmek', pronunciation: 'ig-ze-min', category: 'Fiil', exampleEn: 'The vet is examining the dog.', exampleTr: 'Veteriner köpeği muayene ediyor.' },
      { id: 'v59-2', en: 'feed', tr: 'beslemek', pronunciation: 'fiid', category: 'Fiil', exampleEn: 'I am feeding the birds.', exampleTr: 'Kuşları besliyorum.' },
      { id: 'v59-3', en: 'adopt', tr: 'sahiplenmek', pronunciation: 'ı-dapt', category: 'Fiil', exampleEn: 'Adopt a homeless pet.', exampleTr: 'Evsiz bir hayvan sahiplen.' },
      { id: 'v59-4', en: 'donate', tr: 'bağış yapmak', pronunciation: 'do-neyt', category: 'Fiil', exampleEn: 'Donate money to the shelter.', exampleTr: 'Barınağa bağış yap.' },
      { id: 'v59-5', en: 'bark', tr: 'havlamak', pronunciation: 'bark', category: 'Fiil', exampleEn: 'The dog is barking.', exampleTr: 'Köpek havlıyor.' },
      { id: 'v59-6', en: 'puppy / kitten', tr: 'yavru köpek / yavru kedi', pronunciation: 'pa-pi / ki-tın', category: 'Hayvan', exampleEn: 'A playful puppy.', exampleTr: 'Oyuncu bir yavru köpek.' },
      { id: 'v59-7', en: 'claw', tr: 'pençe', pronunciation: 'kloo', category: 'Hayvan', exampleEn: 'Sharp claws.', exampleTr: 'Keskin pençeler.' },
      { id: 'v59-8', en: 'wing', tr: 'kanat', pronunciation: 'ving', category: 'Hayvan', exampleEn: 'The bird hurt its wing.', exampleTr: 'Kuş kanadını incitti.' },
      { id: 'v59-9', en: 'barn', tr: 'ahır', pronunciation: 'barn', category: 'Yer', exampleEn: 'Cleaning the barn.', exampleTr: 'Ahırı temizlemek.' },
      { id: 'v59-10', en: 'milk the cow', tr: 'inek sağmak', pronunciation: 'milk dı kav', category: 'Fiil', exampleEn: 'She is milking the cow.', exampleTr: 'İneği sağıyor.' },
    ],
    matching: [
      { id: 'm59-1', left: 'examine', right: 'muayene etmek' },
      { id: 'm59-2', left: 'adopt', right: 'sahiplenmek' },
      { id: 'm59-3', left: 'donate', right: 'bağış yapmak' },
      { id: 'm59-4', left: 'feed', right: 'beslemek' },
      { id: 'm59-5', left: 'puppy', right: 'yavru köpek' },
      { id: 'm59-6', left: 'wing', right: 'kanat' },
    ],
    fillInBlanks: [
      { id: 'fb59-1', before: 'The vet is', after: 'the puppy right now.', answer: 'examining', options: ['examine', 'examining', 'examines'], translationTr: 'Veteriner şu an yavru köpeği muayene ediyor.', explanationTr: 'Şimdiki zaman: is + V-ing.' },
      { id: 'fb59-2', before: 'They are', after: 'the ducks near the lake.', answer: 'feeding', options: ['feed', 'feeding', 'barking'], translationTr: 'Göl kenarındaki ördekleri besliyorlar.', explanationTr: '"feed" beslemek → "are feeding".' },
      { id: 'fb59-3', before: 'We want to', after: 'a kitten from the shelter.', answer: 'adopt', options: ['adopt', 'bark', 'milk'], translationTr: 'Barınaktan bir yavru kedi sahiplenmek istiyoruz.', explanationTr: '"adopt" sahiplenmektir.' },
      { id: 'fb59-4', before: 'Listen! The dog is', after: '.', answer: 'barking', options: ['barking', 'flying', 'donating'], translationTr: 'Dinle! Köpek havlıyor.', explanationTr: 'Köpek havlar ("barking").' },
    ],
    listening: {
      title: 'Hayvan Barınağında Bir Gün',
      contextTr: 'Barınakta şu an herkesin ne yaptığını dinle.',
      script: 'Today we are visiting the animal shelter! Right now, my brother is feeding the hungry puppies. My mom is donating dog food, and the vet is examining a parrot with a broken wing. Everyone is helping kindly!',
      scriptTr: 'Bugün hayvan barınağını ziyaret ediyoruz! Şu anda kardeşim aç yavru köpekleri besliyor. Annem köpek maması bağışlıyor ve veteriner kanadı kırık bir papağanı muayene ediyor. Herkes nazikçe yardım ediyor!',
      questions: [
        { id: 'lq59-1', question: 'What is the vet doing?', options: ['Feeding puppies', 'Examining a parrot', 'Cleaning the barn'], correctIndex: 1, explanationTr: 'Kanadı kırık papağanı muayene ediyor.' },
        { id: 'lq59-2', question: 'What is the mom donating?', options: ['Toys', 'Dog food', 'Money'], correctIndex: 1, explanationTr: 'Köpek maması ("dog food") bağışlıyor.' },
      ],
      orderTask: {
        id: 'lo59-1',
        audioText: 'The girl is feeding the kittens.',
        translationTr: 'Kız yavru kedileri besliyor.',
        words: ['kittens.', 'the', 'feeding', 'is', 'girl', 'The'],
      },
    },
    speaking: [
      { id: 'sp59-1', sentence: 'The vet is examining the dog.', translationTr: 'Veteriner köpeği muayene ediyor.', phoneticTip: '"examining" → ig-ZE-mi-ning.', focusWord: 'examining' },
      { id: 'sp59-2', sentence: 'We are adopting a cute puppy.', translationTr: 'Sevimli bir yavru köpek sahipleniyoruz.', phoneticTip: '"adopting" → ı-DAP-ting.', focusWord: 'adopting' },
      { id: 'sp59-3', sentence: 'Let’s donate food to the shelter.', translationTr: 'Barınağa mama bağışlayalım.', phoneticTip: '"donate" → DO-neyt.', focusWord: 'donate' },
      { id: 'sp59-4', sentence: 'The kittens are sleeping in the basket.', translationTr: 'Yavru kediler sepette uyuyor.', phoneticTip: '"kittens" → Kİ-tınz.', focusWord: 'kittens' },
      { id: 'sp59-5', sentence: 'Can I feed the birds in the garden?', translationTr: 'Bahçedeki kuşları besleyebilir miyim?', phoneticTip: '"feed" → FİİD.', focusWord: 'feed' },
    ],
    reading: {
      title: 'Kind Hearts at the Shelter',
      levelLabel: 'A1',
      paragraphs: [
        'Every Saturday, students from our school volunteer at the city animal shelter. There are dogs, cats, rabbits, and even injured birds there.',
        'Right now, Deniz is brushing a friendly puppy, and Mert is giving fresh water to the kittens.',
        'Remember: "Adopt, don’t shop!" Every animal deserves a loving home.',
      ],
      glossary: [
        { word: 'volunteer', tr: 'gönüllü olmak' },
        { word: 'injured', tr: 'yaralı' },
        { word: 'brushing', tr: 'tarıyor' },
        { word: 'deserves', tr: 'hak eder' },
      ],
      questions: [
        { id: 'rq59-1', question: 'What is Mert doing right now?', options: ['Giving fresh water', 'Brushing a puppy', 'Cleaning cages'], correctIndex: 0, explanationTr: 'Mert yavru kedilere taze su veriyor.' },
        { id: 'rq59-2', question: 'What is the message at the end?', options: ['Adopt, don’t shop', 'Run fast', 'Stay indoors'], correctIndex: 0, explanationTr: '"Satın alma, sahiplen!" mesajı veriliyor.' },
      ],
    },
    writing: {
      scramble: [
        { id: 'ws59-1', promptTr: 'Şu anda kuşları besliyorum.', correctSentence: 'I am feeding the birds now.', words: ['now.', 'birds', 'the', 'feeding', 'am', 'I'] },
        { id: 'ws59-2', promptTr: 'Köpekler havlıyor.', correctSentence: 'The dogs are barking.', words: ['barking.', 'are', 'dogs', 'The'] },
      ],
      translate: [
        { id: 'wt59-1', promptTr: 'Kedi uyuyor.', acceptedAnswers: ['The cat is sleeping', 'Cat is sleeping'], hintEn: 'The cat is s...', explanationTr: 'Şimdiki zaman: is + V-ing.' },
        { id: 'wt59-2', promptTr: 'Bağış yapmak istiyoruz.', acceptedAnswers: ['We want to donate'], hintEn: 'We want to d...', explanationTr: '"donate" bağış yapmaktır.' },
      ],
    },
    quiz: [
      { id: 'q59-1', question: 'Look! The kittens _____ with a ball.', options: ['play', 'plays', 'are playing', 'is playing'], correctIndex: 2, explanationTr: 'Çoğul özne + "Look!" → "are playing".' },
      { id: 'q59-2', question: 'A baby dog is called a _____.', options: ['kitten', 'puppy', 'wing', 'barn'], correctIndex: 1, explanationTr: 'Yavru köpek "puppy"dir.' },
      { id: 'q59-3', question: 'People can _____ money or food to help the shelter.', options: ['bark', 'donate', 'climb', 'fly'], correctIndex: 1, explanationTr: 'Barınağa yardım için bağış ("donate") yapılır.' },
      { id: 'q59-4', question: 'A bird flies using its _____.', options: ['claws', 'wings', 'tail', 'barn'], correctIndex: 1, explanationTr: 'Kuşlar kanatlarıyla ("wings") uçar.' },
    ],
  },

  'g5-u10': {
    unitId: 'g5-u10',
    grammar: {
      summary: 'Ulusal ve dini bayramları, kutlama geleneklerini ve 100’den 1000’e kadar büyük sayıları okumayı öğreniyoruz.',
      rules: [
        {
          title: 'Büyük Sayılar (100 – 1000) ve Bayram Kutlamaları',
          tone: 'indigo',
          explanation: 'Büyük sayıları okurken yüzler basamağını "hundred", binler basamağını "thousand" ile birleştiririz. Bayram adlarını büyük harfle yazarız.',
          examples: [
            { en: '245 = two hundred and forty-five.', tr: 'İki yüz kırk beş.' },
            { en: 'We decorate our classrooms on Children’s Day.', tr: 'Çocuk Bayramında sınıflarımızı süsleriz.' },
          ],
        },
      ],
      dialogue: {
        title: '23 Nisan Hazırlığı',
        lines: [
          { speaker: 'Zeynep', en: 'How do you celebrate Children’s Day?', tr: 'Çocuk Bayramını nasıl kutlarsınız?' },
          { speaker: 'Can', en: 'We decorate schools with flags and perform folk dances!', tr: 'Okulları bayraklarla süsler ve halk dansları sergileriz!' },
          { speaker: 'Zeynep', en: 'How many students are in the stadium?', tr: 'Stadyumda kaç öğrenci var?' },
          { speaker: 'Can', en: 'About five hundred and fifty students!', tr: 'Yaklaşık beş yüz elli öğrenci!' },
        ],
      },
    },
    vocabulary: [
      { id: 'v510-1', en: 'Children’s Day', tr: '23 Nisan Çocuk Bayramı', pronunciation: 'çil-drınz dey', category: 'Bayram', exampleEn: 'April 23rd is Children’s Day.', exampleTr: '23 Nisan Çocuk Bayramıdır.' },
      { id: 'v510-2', en: 'Republic Day', tr: '29 Ekim Cumhuriyet Bayramı', pronunciation: 'ri-pab-lik dey', category: 'Bayram', exampleEn: 'We celebrate Republic Day.', exampleTr: 'Cumhuriyet Bayramını kutlarız.' },
      { id: 'v510-3', en: 'Victory Day', tr: '30 Ağustos Zafer Bayramı', pronunciation: 'vik-tı-ri dey', category: 'Bayram', exampleEn: 'August 30th is Victory Day.', exampleTr: '30 Ağustos Zafer Bayramıdır.' },
      { id: 'v510-4', en: 'Ramadan Feast', tr: 'Ramazan Bayramı', pronunciation: 'ra-ma-zan fiist', category: 'Bayram', exampleEn: 'Visit relatives on Ramadan Feast.', exampleTr: 'Ramazan Bayramında akrabaları ziyaret et.' },
      { id: 'v510-5', en: 'fireworks', tr: 'havai fişekler', pronunciation: 'fayır-vörks', category: 'Kutlama', exampleEn: 'Watch the fireworks at night.', exampleTr: 'Gece havai fişekleri izle.' },
      { id: 'v510-6', en: 'parade', tr: 'geçit töreni', pronunciation: 'pı-reyd', category: 'Kutlama', exampleEn: 'Walk in the parade.', exampleTr: 'Geçit töreninde yürü.' },
      { id: 'v510-7', en: 'flag', tr: 'bayrak', pronunciation: 'fleg', category: 'Kutlama', exampleEn: 'Hang Turkish flags.', exampleTr: 'Türk bayrakları as.' },
      { id: 'v510-8', en: 'read poems', tr: 'şiir okumak', pronunciation: 'riid po-ımz', category: 'Etkinlik', exampleEn: 'Students read poems.', exampleTr: 'Öğrenciler şiir okur.' },
      { id: 'v510-9', en: 'kiss hands', tr: 'el öpmek', pronunciation: 'kis hendz', category: 'Gelenek', exampleEn: 'Kiss elders’ hands.', exampleTr: 'Büyüklerin ellerini öpmek.' },
      { id: 'v510-10', en: 'one thousand', tr: 'bin (1000)', pronunciation: 'van tau-zınd', category: 'Sayı', exampleEn: 'One thousand balloons!', exampleTr: 'Bin tane balon!' },
    ],
    matching: [
      { id: 'm510-1', left: 'Republic Day', right: 'Cumhuriyet Bayramı' },
      { id: 'm510-2', left: 'fireworks', right: 'havai fişekler' },
      { id: 'm510-3', left: 'parade', right: 'geçit töreni' },
      { id: 'm510-4', left: 'flag', right: 'bayrak' },
      { id: 'm510-5', left: 'read poems', right: 'şiir okumak' },
      { id: 'm510-6', left: 'one thousand', right: 'bin (1000)' },
    ],
    fillInBlanks: [
      { id: 'fb510-1', before: 'On October 29th, we celebrate', after: 'Day.', answer: 'Republic', options: ['Republic', 'Victory', 'Ramadan'], translationTr: '29 Ekim’de Cumhuriyet Bayramını kutlarız.', explanationTr: '29 Ekim = Republic Day.' },
      { id: 'fb510-2', before: 'We watch colorful', after: 'in the night sky.', answer: 'fireworks', options: ['fireworks', 'poems', 'flags'], translationTr: 'Gece gökyüzünde renkli havai fişekleri izleriz.', explanationTr: '"fireworks" havai fişektir.' },
      { id: 'fb510-3', before: 'Two hundred +', after: '= five hundred.', answer: 'three hundred', options: ['three hundred', 'one thousand', 'fifty'], translationTr: 'İki yüz + üç yüz = beş yüz.', explanationTr: '200 + 300 = 500.' },
      { id: 'fb510-4', before: 'We hang', after: 'on our balconies.', answer: 'flags', options: ['flags', 'parades', 'feasts'], translationTr: 'Balkonlarımıza bayraklar asarız.', explanationTr: '"flags" bayraklardır.' },
    ],
    listening: {
      title: 'Türkiye’de Bayram Coşkusu',
      contextTr: '29 Ekim kutlamalarındaki sayıları ve etkinlikleri dinle.',
      script: 'Happy Republic Day! Every year on October 29th, people hang red flags everywhere. In our school, three hundred students walk in the parade and read poems. In the evening, we watch bright fireworks with our families!',
      scriptTr: 'Cumhuriyet Bayramımız kutlu olsun! Her yıl 29 Ekim’de insanlar her yere kırmızı bayraklar asar. Okulumuzda üç yüz öğrenci geçit töreninde yürür ve şiirler okur. Akşam ailelerimizle parlak havai fişekleri izleriz!',
      questions: [
        { id: 'lq510-1', question: 'How many students walk in the parade?', options: ['Two hundred', 'Three hundred', 'One thousand'], correctIndex: 1, explanationTr: 'Üç yüz öğrenci ("three hundred students").' },
        { id: 'lq510-2', question: 'What do they watch in the evening?', options: ['Fireworks', 'Movies', 'Matches'], correctIndex: 0, explanationTr: 'Havai fişekleri ("fireworks") izliyorlar.' },
      ],
      orderTask: {
        id: 'lo510-1',
        audioText: 'We celebrate Republic Day with flags.',
        translationTr: 'Cumhuriyet Bayramını bayraklarla kutlarız.',
        words: ['flags.', 'with', 'Day', 'Republic', 'celebrate', 'We'],
      },
    },
    speaking: [
      { id: 'sp510-1', sentence: 'We hang flags and watch fireworks.', translationTr: 'Bayrak asar ve havai fişek izleriz.', phoneticTip: '"fireworks" → FAYIR-vörks.', focusWord: 'fireworks' },
      { id: 'sp510-2', sentence: 'Students read poems on Children’s Day.', translationTr: 'Öğrenciler Çocuk Bayramında şiir okur.', phoneticTip: '"poems" → PO-ımz.', focusWord: 'poems' },
      { id: 'sp510-3', sentence: 'There are four hundred and twenty guests.', translationTr: 'Dört yüz yirmi misafir var.', phoneticTip: '"hundred" → HAN-drıd.', focusWord: 'hundred' },
      { id: 'sp510-4', sentence: 'We decorate our classroom with paper chains.', translationTr: 'Sınıfımızı kâğıt zincirlerle süsleriz.', phoneticTip: '"chains" → ÇEYNZ.', focusWord: 'chains' },
      { id: 'sp510-5', sentence: 'People visit their relatives on Ramadan Feast.', translationTr: 'İnsanlar Ramazan Bayramı’nda akrabalarını ziyaret eder.', phoneticTip: '"relatives" → RE-lı-tivz.', focusWord: 'relatives' },
    ],
    reading: {
      title: 'Festivals Bring Us Together',
      levelLabel: 'A1',
      paragraphs: [
        'Festivals are joyful times in Türkiye! On national festivals like Children’s Day and Republic Day, schools decorate classrooms with flags and balloons.',
        'On religious feasts like Ramadan Feast, families visit relatives, serve traditional desserts, and children kiss elders’ hands to get pocket money!',
        'Festivals keep our culture and friendship alive.',
      ],
      glossary: [
        { word: 'joyful', tr: 'neşeli' },
        { word: 'relatives', tr: 'akrabalar' },
        { word: 'elders', tr: 'büyükler' },
        { word: 'pocket money', tr: 'harçlık' },
      ],
      questions: [
        { id: 'rq510-1', question: 'What do children do on Ramadan Feast?', options: ['Kiss elders’ hands', 'Walk in parades', 'Read poems'], correctIndex: 0, explanationTr: 'Büyüklerin ellerini öpüp harçlık alırlar.' },
        { id: 'rq510-2', question: 'What do schools use to decorate classrooms?', options: ['Flags and balloons', 'Toys', 'Snow'], correctIndex: 0, explanationTr: 'Bayrak ve balonlarla süslüyorlar.' },
      ],
    },
    writing: {
      scramble: [
        { id: 'ws510-1', promptTr: 'Bayraklarla caddeleri süsleriz.', correctSentence: 'We decorate streets with flags.', words: ['flags.', 'with', 'streets', 'decorate', 'We'] },
        { id: 'ws510-2', promptTr: 'Öğrenciler geçit töreninde yürür.', correctSentence: 'Students walk in the parade.', words: ['parade.', 'the', 'in', 'walk', 'Students'] },
      ],
      translate: [
        { id: 'wt510-1', promptTr: 'Havai fişekleri severim.', acceptedAnswers: ['I like fireworks', 'I love fireworks'], hintEn: 'I like f...', explanationTr: '"fireworks" havai fişektir.' },
        { id: 'wt510-2', promptTr: 'Beş yüz balon.', acceptedAnswers: ['Five hundred balloons', '500 balloons'], hintEn: 'Five h... balloons.', explanationTr: '500 = five hundred.' },
      ],
    },
    quiz: [
      { id: 'q510-1', question: 'April 23rd is _____.', options: ['Republic Day', 'Children’s Day', 'Victory Day', 'Ramadan Feast'], correctIndex: 1, explanationTr: '23 Nisan = Children’s Day.' },
      { id: 'q510-2', question: 'Write 620 in English:', options: ['six hundred and twelve', 'six hundred and twenty', 'two hundred and sixty', 'sixty-two'], correctIndex: 1, explanationTr: '620 = six hundred and twenty.' },
      { id: 'q510-3', question: 'During Ramadan Feast, children kiss elders’ hands to get _____.', options: ['flags', 'pocket money', 'fireworks', 'parades'], correctIndex: 1, explanationTr: 'Harçlık = pocket money.' },
      { id: 'q510-4', question: 'Hangisi "havai fişek" demektir?', options: ['parade', 'poem', 'fireworks', 'flag'], correctIndex: 2, explanationTr: '"fireworks" havai fişektir.' },
    ],
  },
};
