import type { UnitContent } from '@/src/types/curriculum';

export const GRADE_3_EXTRA_CONTENT: Record<string, UnitContent> = {
  'g3-u3': {
    unitId: 'g3-u3',
    grammar: {
      summary: 'Sevdiğimiz insanların fiziksel özelliklerini ve yeteneklerini ("is tall / can run fast") anlatmayı öğreniyoruz.',
      rules: [
        {
          title: 'Fiziksel Özellikler (tall / short / strong)',
          tone: 'sky',
          explanation: 'İnsanları tanımlarken "he / she is + sıfat" kullanırız. Zıt sıfatları çift halinde öğrenmek çok kolaydır: tall ↔ short, big ↔ small, old ↔ young.',
          examples: [
            { en: 'My father is tall and strong.', tr: 'Babam uzun ve güçlüdür.' },
            { en: 'My sister is young and fast.', tr: 'Kız kardeşim genç ve hızlıdır.' },
          ],
          tip: 'Yeteneklerden bahsederken "can / can’t" kullanırız: "He can lift heavy boxes."',
        },
      ],
      dialogue: {
        title: 'Süper Kahramanım',
        lines: [
          { speaker: 'Efe', en: 'Is your uncle tall?', tr: 'Amcan uzun mu?' },
          { speaker: 'Sena', en: 'Yes, he is very tall and strong!', tr: 'Evet, çok uzun ve güçlüdür!' },
          { speaker: 'Efe', en: 'Can he play basketball?', tr: 'Basketbol oynayabilir mi?' },
          { speaker: 'Sena', en: 'Yes, he can play very well!', tr: 'Evet, çok iyi oynayabilir!' },
        ],
      },
    },
    vocabulary: [
      { id: 'v33-1', en: 'tall', tr: 'uzun boylu', pronunciation: 'tool', category: 'Görünüş', exampleEn: 'He is tall.', exampleTr: 'O uzun boylu.' },
      { id: 'v33-2', en: 'short', tr: 'kısa boylu', pronunciation: 'şort', category: 'Görünüş', exampleEn: 'She is short.', exampleTr: 'O kısa boylu.' },
      { id: 'v33-3', en: 'strong', tr: 'güçlü', pronunciation: 'strong', category: 'Görünüş', exampleEn: 'My dad is strong.', exampleTr: 'Babam güçlüdür.' },
      { id: 'v33-4', en: 'weak', tr: 'güçsüz / zayıf', pronunciation: 'viik', category: 'Görünüş', exampleEn: 'The baby is weak.', exampleTr: 'Bebek güçsüzdür.' },
      { id: 'v33-5', en: 'old', tr: 'yaşlı', pronunciation: 'old', category: 'Görünüş', exampleEn: 'Grandpa is old.', exampleTr: 'Dede yaşlıdır.' },
      { id: 'v33-6', en: 'young', tr: 'genç', pronunciation: 'yang', category: 'Görünüş', exampleEn: 'My cousin is young.', exampleTr: 'Kuzenim gençtir.' },
      { id: 'v33-7', en: 'fast', tr: 'hızlı', pronunciation: 'fest', category: 'Yetenek', exampleEn: 'She can run fast.', exampleTr: 'Hızlı koşabilir.' },
      { id: 'v33-8', en: 'slow', tr: 'yavaş', pronunciation: 'slo', category: 'Yetenek', exampleEn: 'He walks slow.', exampleTr: 'Yavaş yürür.' },
      { id: 'v33-9', en: 'slim', tr: 'ince / zayıf', pronunciation: 'slim', category: 'Görünüş', exampleEn: 'She is slim.', exampleTr: 'O zayıftır.' },
      { id: 'v33-10', en: 'ride a bike', tr: 'bisiklet sürmek', pronunciation: 'rayd ı bayk', category: 'Yetenek', exampleEn: 'I can ride a bike.', exampleTr: 'Bisiklet sürebilirim.' },
    ],
    matching: [
      { id: 'm33-1', left: 'tall', right: 'uzun boylu' },
      { id: 'm33-2', left: 'strong', right: 'güçlü' },
      { id: 'm33-3', left: 'young', right: 'genç' },
      { id: 'm33-4', left: 'fast', right: 'hızlı' },
      { id: 'm33-5', left: 'slim', right: 'ince / zayıf' },
      { id: 'm33-6', left: 'ride a bike', right: 'bisiklet sürmek' },
    ],
    fillInBlanks: [
      { id: 'fb33-1', before: 'He is not short. He is', after: '.', answer: 'tall', options: ['tall', 'weak', 'slow'], translationTr: 'Kısa değil. Uzun boyludur.', explanationTr: '"short" kelimesinin zıttı "tall"dır.' },
      { id: 'fb33-2', before: 'My brother can', after: 'a bike.', answer: 'ride', options: ['ride', 'swim', 'tall'], translationTr: 'Kardeşim bisiklet sürebilir.', explanationTr: '"ride a bike" bisiklet sürmektir.' },
      { id: 'fb33-3', before: 'My grandma is', after: ', not young.', answer: 'old', options: ['old', 'fast', 'slim'], translationTr: 'Büyükannem yaşlıdır, genç değil.', explanationTr: '"young" zıttı "old"dur.' },
      { id: 'fb33-4', before: 'Can you run fast? — Yes, I', after: '.', answer: 'can', options: ['can', "can't", 'am'], translationTr: 'Hızlı koşabilir misin? — Evet.', explanationTr: 'Olumlu cevap "Yes, I can."dır.' },
    ],
    listening: {
      title: 'İki Yakın Arkadaş',
      contextTr: 'Çocukların fiziksel özelliklerini ve yeteneklerini dinle.',
      script: 'Hi! This is my friend Mert. He is tall and slim. He can play basketball and run very fast. His little sister Ela is short and young. She can swim and draw great pictures!',
      scriptTr: 'Selam! Bu arkadaşım Mert. O uzun ve zayıf. Basketbol oynayabilir ve çok hızlı koşabilir. Küçük kız kardeşi Ela kısa ve genç. Yüzebilir ve harika resimler çizebilir!',
      questions: [
        { id: 'lq33-1', question: 'What can Mert do?', options: ['Swim and cook', 'Play basketball and run fast', 'Drive a car'], correctIndex: 1, explanationTr: 'Mert basketbol oynar ve hızlı koşar.' },
        { id: 'lq33-2', question: 'Is Ela tall?', options: ['Yes, she is.', 'No, she is short.', 'She is old.'], correctIndex: 1, explanationTr: 'Ela kısa ve gençtir.' },
      ],
      orderTask: {
        id: 'lo33-1',
        audioText: 'My father is tall and strong.',
        translationTr: 'Babam uzun ve güçlüdür.',
        words: ['strong.', 'and', 'tall', 'is', 'father', 'My'],
      },
    },
    speaking: [
      { id: 'sp33-1', sentence: 'He is tall and strong.', translationTr: 'O uzun ve güçlüdür.', phoneticTip: '"strong" → STRONG.', focusWord: 'strong' },
      { id: 'sp33-2', sentence: 'Can she ride a bike?', translationTr: 'Bisiklet sürebilir mi?', phoneticTip: '"ride" → RAYD.', focusWord: 'ride' },
      { id: 'sp33-3', sentence: 'My cousin is young and fast.', translationTr: 'Kuzenim genç ve hızlıdır.', phoneticTip: '"young" → YANG.', focusWord: 'young' },
      { id: 'sp33-4', sentence: 'He is short, but very strong.', translationTr: 'O kısa ama çok güçlü.', phoneticTip: '"short" → ŞORT.', focusWord: 'short' },
      { id: 'sp33-5', sentence: 'My grandfather is old and wise.', translationTr: 'Dedem yaşlı ve bilgedir.', phoneticTip: '"wise" → VAYZ.', focusWord: 'wise' },
    ],
    reading: {
      title: 'People I Love',
      levelLabel: 'A1-',
      paragraphs: [
        'I love my family very much. My grandfather is old and slow, but he tells wonderful stories.',
        'My mother is slim and kind. She can speak English and bake yummy cakes.',
        'My little brother is strong for his age and can jump high!',
      ],
      glossary: [
        { word: 'wonderful', tr: 'harika' },
        { word: 'stories', tr: 'hikayeler' },
        { word: 'kind', tr: 'nazik / iyi kalpli' },
        { word: 'bake', tr: 'pişirmek' },
      ],
      questions: [
        { id: 'rq33-1', question: 'What can the mother do?', options: ['Speak English and bake cakes', 'Fly a plane', 'Lift cars'], correctIndex: 0, explanationTr: 'Anne İngilizce konuşur ve kek pişirir.' },
        { id: 'rq33-2', question: 'Who tells wonderful stories?', options: ['The brother', 'The grandfather', 'The mother'], correctIndex: 1, explanationTr: 'Dede harika hikayeler anlatıyor.' },
      ],
    },
    writing: {
      scramble: [
        { id: 'ws33-1', promptTr: 'O hızlı koşabilir.', correctSentence: 'She can run fast.', words: ['fast.', 'run', 'can', 'She'] },
        { id: 'ws33-2', promptTr: 'Dedem yaşlıdır.', correctSentence: 'My grandpa is old.', words: ['old.', 'is', 'grandpa', 'My'] },
      ],
      translate: [
        { id: 'wt33-1', promptTr: 'Babam güçlüdür.', acceptedAnswers: ['My father is strong', 'My dad is strong'], hintEn: 'My father is s...', explanationTr: '"strong" güçlü demektir.' },
        { id: 'wt33-2', promptTr: 'Bisiklet sürebilirim.', acceptedAnswers: ['I can ride a bike'], hintEn: 'I can r... a bike.', explanationTr: '"ride a bike"' },
      ],
    },
    quiz: [
      { id: 'q33-1', question: 'Opposite of "tall" (uzun):', options: ['strong', 'short', 'fast', 'young'], correctIndex: 1, explanationTr: 'Uzunun zıttı kısadır ("short").' },
      { id: 'q33-2', question: 'Opposite of "old" (yaşlı):', options: ['young', 'slow', 'weak', 'slim'], correctIndex: 0, explanationTr: 'Yaşlının zıttı gençtir ("young").' },
      { id: 'q33-3', question: 'I can _____ a bike.', options: ['ride', 'swim', 'tall', 'old'], correctIndex: 0, explanationTr: 'Bisiklet sürmek "ride a bike"tır.' },
      { id: 'q33-4', question: 'A: Is he weak?\nB: No, he is _____.', options: ['slow', 'strong', 'short', 'small'], correctIndex: 1, explanationTr: 'Güçsüzün zıttı güçlüdür ("strong").' },
    ],
  },

  'g3-u4': {
    unitId: 'g3-u4',
    grammar: {
      summary: 'Duygularımızı ifade etmeyi ("I feel happy / tired / hungry") ve başkalarının nasıl hissettiğini sormayı öğreniyoruz.',
      rules: [
        {
          title: 'How do you feel? (Nasıl hissediyorsun?)',
          tone: 'amber',
          explanation: 'Duygu durumumuzu söylerken "I am + duygu" veya "I feel + duygu" kalıbını kullanırız.',
          examples: [
            { en: 'How do you feel? — I feel happy!', tr: 'Nasıl hissediyorsun? — Mutlu hissediyorum!' },
            { en: 'I am thirsty. Let’s drink water.', tr: 'Susadım. Hadi su içelim.' },
            { en: 'She is tired.', tr: 'O yorgun.' },
          ],
        },
      ],
      dialogue: {
        title: 'Oyun Sonrası',
        lines: [
          { speaker: 'Ada', en: 'How do you feel, Mert?', tr: 'Nasıl hissediyorsun Mert?' },
          { speaker: 'Mert', en: 'I am very tired and thirsty!', tr: 'Çok yorgunum ve susadım!' },
          { speaker: 'Ada', en: 'Let’s drink juice and sit down.', tr: 'Hadi meyve suyu içelim ve oturalım.' },
          { speaker: 'Mert', en: 'Good idea! Now I feel happy.', tr: 'İyi fikir! Şimdi mutlu hissediyorum.' },
        ],
      },
    },
    vocabulary: [
      { id: 'v34-1', en: 'happy', tr: 'mutlu', pronunciation: 'he-pi', category: 'Duygu', exampleEn: 'I am happy today.', exampleTr: 'Bugün mutluyum.' },
      { id: 'v34-2', en: 'sad', tr: 'üzgün', pronunciation: 'sed', category: 'Duygu', exampleEn: 'Don’t be sad.', exampleTr: 'Üzülme.' },
      { id: 'v34-3', en: 'angry', tr: 'kızgın', pronunciation: 'eng-ri', category: 'Duygu', exampleEn: 'He looks angry.', exampleTr: 'Kızgın görünüyor.' },
      { id: 'v34-4', en: 'tired', tr: 'yorgun', pronunciation: 'ta-yırd', category: 'Duygu', exampleEn: 'I feel tired.', exampleTr: 'Yorgun hissediyorum.' },
      { id: 'v34-5', en: 'hungry', tr: 'aç', pronunciation: 'hang-ri', category: 'Duygu', exampleEn: 'I am hungry.', exampleTr: 'Acıktım.' },
      { id: 'v34-6', en: 'thirsty', tr: 'susamış', pronunciation: 'törs-ti', category: 'Duygu', exampleEn: 'She is thirsty.', exampleTr: 'O susamış.' },
      { id: 'v34-7', en: 'surprised', tr: 'şaşırmış', pronunciation: 'sır-prayzd', category: 'Duygu', exampleEn: 'I am surprised!', exampleTr: 'Şaşırdım!' },
      { id: 'v34-8', en: 'energetic', tr: 'enerjik', pronunciation: 'e-nır-ce-tik', category: 'Duygu', exampleEn: 'We feel energetic.', exampleTr: 'Enerjik hissediyoruz.' },
      { id: 'v34-9', en: 'okay', tr: 'iyi / fena değil', pronunciation: 'o-key', category: 'Duygu', exampleEn: 'I feel okay.', exampleTr: 'İyi hissediyorum.' },
      { id: 'v34-10', en: 'unhappy', tr: 'mutsuz', pronunciation: 'an-he-pi', category: 'Duygu', exampleEn: 'He is unhappy.', exampleTr: 'O mutsuz.' },
    ],
    matching: [
      { id: 'm34-1', left: 'happy', right: 'mutlu' },
      { id: 'm34-2', left: 'tired', right: 'yorgun' },
      { id: 'm34-3', left: 'hungry', right: 'aç' },
      { id: 'm34-4', left: 'thirsty', right: 'susamış' },
      { id: 'm34-5', left: 'angry', right: 'kızgın' },
      { id: 'm34-6', left: 'surprised', right: 'şaşırmış' },
    ],
    fillInBlanks: [
      { id: 'fb34-1', before: 'I am', after: '. Let’s eat a sandwich.', answer: 'hungry', options: ['hungry', 'thirsty', 'happy'], translationTr: 'Acıktım. Hadi sandviç yiyelim.', explanationTr: 'Yemek yemek için "hungry" (aç) olmalıdır.' },
      { id: 'fb34-2', before: 'I am', after: '. Let’s drink water.', answer: 'thirsty', options: ['thirsty', 'hungry', 'angry'], translationTr: 'Susadım. Hadi su içelim.', explanationTr: 'Su içmek için "thirsty" (susamış) uygundur.' },
      { id: 'fb34-3', before: 'How do you', after: '?', answer: 'feel', options: ['feel', 'is', 'like'], translationTr: 'Nasıl hissediyorsun?', explanationTr: '"How do you feel?" doğru sorudur.' },
      { id: 'fb34-4', before: 'Let’s sleep. I am very', after: '.', answer: 'tired', options: ['tired', 'energetic', 'okay'], translationTr: 'Hadi uyuyalım. Çok yorgunum.', explanationTr: 'Uyumak isteyen kişi yorgundur ("tired").' },
    ],
    listening: {
      title: 'Duygu Günlüğüm',
      contextTr: 'Çocukların nasıl hissettiğini dinle.',
      script: 'Today is a busy day! In the morning, I feel energetic and happy. After football, I am hungry and thirsty. At night, I feel tired and ready to sleep!',
      scriptTr: 'Bugün yoğun bir gün! Sabah enerjik ve mutlu hissediyorum. Futboldan sonra acıkıyor ve susuyorum. Gece yorgun hissediyor ve uyumaya hazır oluyorum!',
      questions: [
        { id: 'lq34-1', question: 'How does the speaker feel in the morning?', options: ['Tired', 'Energetic and happy', 'Angry'], correctIndex: 1, explanationTr: 'Sabah enerjik ve mutlu hissediyor.' },
        { id: 'lq34-2', question: 'How does he feel after football?', options: ['Hungry and thirsty', 'Sad', 'Surprised'], correctIndex: 0, explanationTr: 'Acıkmış ve susamış hissediyor.' },
      ],
      orderTask: {
        id: 'lo34-1',
        audioText: 'I feel happy and energetic.',
        translationTr: 'Mutlu ve enerjik hissediyorum.',
        words: ['energetic.', 'and', 'happy', 'feel', 'I'],
      },
    },
    speaking: [
      { id: 'sp34-1', sentence: 'How do you feel today?', translationTr: 'Bugün nasıl hissediyorsun?', phoneticTip: '"feel" → FİİL.', focusWord: 'feel' },
      { id: 'sp34-2', sentence: 'I am hungry and thirsty.', translationTr: 'Acıktım ve susadım.', phoneticTip: '"thirsty" → TÖRS-ti.', focusWord: 'thirsty' },
      { id: 'sp34-3', sentence: 'She is surprised!', translationTr: 'O şaşırmış!', phoneticTip: '"surprised" → sır-PRAYZD.', focusWord: 'surprised' },
      { id: 'sp34-4', sentence: 'I feel happy and energetic.', translationTr: 'Mutlu ve enerjik hissediyorum.', phoneticTip: '"happy" → HE-pi.', focusWord: 'happy' },
      { id: 'sp34-5', sentence: 'Let’s eat some fruit; I am hungry.', translationTr: 'Hadi biraz meyve yiyelim; açım.', phoneticTip: '"hungry" → HAN-gri.', focusWord: 'hungry' },
    ],
    reading: {
      title: 'Birthday Surprise',
      levelLabel: 'A1-',
      paragraphs: [
        'It is my birthday! When I come home, the lights are off. I feel a little sad.',
        'Suddenly, my friends shout, "Surprise!" I am very surprised and happy!',
        'We eat cake because we are hungry, and we dance all evening!',
      ],
      glossary: [
        { word: 'lights are off', tr: 'ışıklar kapalı' },
        { word: 'suddenly', tr: 'aniden' },
        { word: 'shout', tr: 'bağırmak' },
        { word: 'evening', tr: 'akşam' },
      ],
      questions: [
        { id: 'rq34-1', question: 'Why is the writer surprised?', options: ['Friends planned a surprise', 'He lost his bag', 'It rained'], correctIndex: 0, explanationTr: 'Arkadaşları sürpriz parti hazırlamış.' },
        { id: 'rq34-2', question: 'Why do they eat cake?', options: ['They are hungry', 'They are angry', 'They are tired'], correctIndex: 0, explanationTr: 'Aç oldukları için ("because we are hungry") pasta yiyorlar.' },
      ],
    },
    writing: {
      scramble: [
        { id: 'ws34-1', promptTr: 'Nasıl hissediyorsun?', correctSentence: 'How do you feel?', words: ['feel?', 'you', 'do', 'How'] },
        { id: 'ws34-2', promptTr: 'Ben çok yorgunum.', correctSentence: 'I am very tired.', words: ['tired.', 'very', 'am', 'I'] },
      ],
      translate: [
        { id: 'wt34-1', promptTr: 'Acıktım.', acceptedAnswers: ['I am hungry', "I'm hungry", 'I feel hungry'], hintEn: 'I am h...', explanationTr: '"I am hungry."' },
        { id: 'wt34-2', promptTr: 'Susadım.', acceptedAnswers: ['I am thirsty', "I'm thirsty", 'I feel thirsty'], hintEn: 'I am t...', explanationTr: '"I am thirsty."' },
      ],
    },
    quiz: [
      { id: 'q34-1', question: 'I want to drink water. I am _____.', options: ['hungry', 'thirsty', 'happy', 'angry'], correctIndex: 1, explanationTr: 'Su içmek isteyen kişi susamıştır ("thirsty").' },
      { id: 'q34-2', question: 'I want to eat pizza. I am _____.', options: ['hungry', 'tired', 'sad', 'surprised'], correctIndex: 0, explanationTr: 'Yemek isteyen kişi açtır ("hungry").' },
      { id: 'q34-3', question: 'Opposite of "happy":', options: ['okay', 'energetic', 'sad', 'hungry'], correctIndex: 2, explanationTr: 'Mutlunun zıttı üzgündür ("sad").' },
      { id: 'q34-4', question: 'Let’s rest! You look _____.', options: ['tired', 'hungry', 'thirsty', 'happy'], correctIndex: 0, explanationTr: 'Dinlenmesi önerilen kişi yorgundur ("tired").' },
    ],
  },

  'g3-u5': {
    unitId: 'g3-u5',
    grammar: {
      summary: 'Oyuncaklarımızı ve sahip olduğumuz şeyleri anlatmak için "have got / has got" yapısını öğreniyoruz.',
      rules: [
        {
          title: 'have got / has got (Sahip olmak)',
          tone: 'sky',
          explanation: 'I, You, We, They özneleriyle "have got"; He, She, It özneleriyle "has got" kullanırız.',
          formula: [
            { label: 'Özne', example: 'I / She', role: 'subject' },
            { label: 'Sahiplik', example: 'have got / has got', role: 'aux' },
            { label: 'Oyuncak', example: 'a teddy bear.', role: 'object' },
          ],
          examples: [
            { en: 'I have got three toy cars.', tr: 'Üç oyuncak arabam var.' },
            { en: 'Have you got a kite? — Yes, I have.', tr: 'Uçurtman var mı? — Evet, var.' },
          ],
        },
      ],
      dialogue: {
        title: 'Oyuncak Odam',
        lines: [
          { speaker: 'Bora', en: 'Have you got a robot?', tr: 'Robotun var mı?' },
          { speaker: 'Defne', en: 'No, I haven’t. But I have got a doll and a kite.', tr: 'Hayır, yok. Ama bir bebeğim ve uçurtmam var.' },
          { speaker: 'Bora', en: 'How many marbles have you got?', tr: 'Kaç tane misketin var?' },
          { speaker: 'Defne', en: 'I have got ten marbles!', tr: 'On tane misketim var!' },
        ],
      },
    },
    vocabulary: [
      { id: 'v35-1', en: 'teddy bear', tr: 'oyuncak ayı', pronunciation: 'te-di ber', category: 'Oyuncak', exampleEn: 'I love my teddy bear.', exampleTr: 'Oyuncak ayımı severim.' },
      { id: 'v35-2', en: 'doll', tr: 'oyuncak bebek', pronunciation: 'dal', category: 'Oyuncak', exampleEn: 'She has got a doll.', exampleTr: 'Onun bir bebeği var.' },
      { id: 'v35-3', en: 'kite', tr: 'uçurtma', pronunciation: 'kayt', category: 'Oyuncak', exampleEn: 'Let’s fly a kite.', exampleTr: 'Hadi uçurtma uçuralım.' },
      { id: 'v35-4', en: 'marble', tr: 'misket / bilye', pronunciation: 'mar-bıl', category: 'Oyuncak', exampleEn: 'Five blue marbles.', exampleTr: 'Beş mavi misket.' },
      { id: 'v35-5', en: 'playing card', tr: 'oyun kartı', pronunciation: 'ple-ying kard', category: 'Oyun', exampleEn: 'Playing cards are fun.', exampleTr: 'Oyun kartları eğlenceli.' },
      { id: 'v35-6', en: 'chess', tr: 'satranç', pronunciation: 'çes', category: 'Oyun', exampleEn: 'Can you play chess?', exampleTr: 'Satranç oynayabilir misin?' },
      { id: 'v35-7', en: 'toy car', tr: 'oyuncak araba', pronunciation: 'toy kar', category: 'Oyuncak', exampleEn: 'A red toy car.', exampleTr: 'Kırmızı oyuncak araba.' },
      { id: 'v35-8', en: 'block', tr: 'oyun bloğu', pronunciation: 'blak', category: 'Oyuncak', exampleEn: 'Colorful blocks.', exampleTr: 'Renkli bloklar.' },
      { id: 'v35-9', en: 'ball', tr: 'top', pronunciation: 'bol', category: 'Oyuncak', exampleEn: 'Pass the ball.', exampleTr: 'Topu at.' },
      { id: 'v35-10', en: 'button', tr: 'düğme', pronunciation: 'ba-tın', category: 'Nesne', exampleEn: 'Six buttons.', exampleTr: 'Altı düğme.' },
    ],
    matching: [
      { id: 'm35-1', left: 'teddy bear', right: 'oyuncak ayı' },
      { id: 'm35-2', left: 'kite', right: 'uçurtma' },
      { id: 'm35-3', left: 'marble', right: 'misket' },
      { id: 'm35-4', left: 'chess', right: 'satranç' },
      { id: 'm35-5', left: 'doll', right: 'oyuncak bebek' },
      { id: 'm35-6', left: 'block', right: 'oyun bloğu' },
    ],
    fillInBlanks: [
      { id: 'fb35-1', before: 'I', after: 'got a red kite.', answer: 'have', options: ['have', 'has', 'is'], translationTr: 'Kırmızı bir uçurtmam var.', explanationTr: '"I" öznesiyle "have got" kullanılır.' },
      { id: 'fb35-2', before: 'She', after: 'got two dolls.', answer: 'has', options: ['have', 'has', 'are'], translationTr: 'Onun iki bebeği var.', explanationTr: '"She" öznesiyle "has got" kullanılır.' },
      { id: 'fb35-3', before: 'How many', after: 'have you got?', answer: 'marbles', options: ['marbles', 'ball', 'kite'], translationTr: 'Kaç tane misketin var?', explanationTr: '"How many" sonrası çoğul isim ("marbles") gelir.' },
      { id: 'fb35-4', before: 'Have you got a teddy bear? — No, I', after: '.', answer: "haven't", options: ["haven't", "hasn't", "don't"], translationTr: 'Oyuncak ayın var mı? — Hayır, yok.', explanationTr: '"Have you got...?" olumsuz cevabı "No, I haven’t."dır.' },
    ],
    listening: {
      title: 'Oyuncak Kutusu',
      contextTr: 'Kutuda hangi oyuncaklardan kaç tane olduğunu dinle.',
      script: 'Let’s open my toy box! I have got two teddy bears, four toy cars, one big kite, and twelve marbles. My favorite game is chess!',
      scriptTr: 'Hadi oyuncak kutumu açalım! İki oyuncak ayım, dört oyuncak arabam, bir büyük uçurtmam ve on iki misketim var. En sevdiğim oyun satranç!',
      questions: [
        { id: 'lq35-1', question: 'How many marbles has the speaker got?', options: ['Four', 'Ten', 'Twelve'], correctIndex: 2, explanationTr: 'On iki misket ("twelve marbles") var.' },
        { id: 'lq35-2', question: 'What is the favorite game?', options: ['Chess', 'Football', 'Cards'], correctIndex: 0, explanationTr: 'En sevdiği oyun satrançtır.' },
      ],
      orderTask: {
        id: 'lo35-1',
        audioText: 'I have got a blue kite.',
        translationTr: 'Mavi bir uçurtmam var.',
        words: ['kite.', 'blue', 'a', 'got', 'have', 'I'],
      },
    },
    speaking: [
      { id: 'sp35-1', sentence: 'I have got a brown teddy bear.', translationTr: 'Kahverengi bir oyuncak ayım var.', phoneticTip: '"teddy" → TE-di.', focusWord: 'teddy' },
      { id: 'sp35-2', sentence: 'Have you got a kite?', translationTr: 'Uçurtman var mı?', phoneticTip: '"kite" → KAYT.', focusWord: 'kite' },
      { id: 'sp35-3', sentence: 'Let’s play chess!', translationTr: 'Hadi satranç oynayalım!', phoneticTip: '"chess" → ÇES.', focusWord: 'chess' },
      { id: 'sp35-4', sentence: 'There are four blocks on the rug.', translationTr: 'Halının üstünde dört blok var.', phoneticTip: '"blocks" → BLAKS.', focusWord: 'blocks' },
      { id: 'sp35-5', sentence: 'My toy train is red and green.', translationTr: 'Oyuncak trenim kırmızı ve yeşil.', phoneticTip: '"train" → TREYN.', focusWord: 'train' },
    ],
    reading: {
      title: 'My Toy Shelf',
      levelLabel: 'A1-',
      paragraphs: [
        'I have a big toy shelf in my room. On the top shelf, there are colorful blocks and my robot.',
        'I have also got a chess set. Every Friday, my dad and I play chess together.',
        'I love sharing my toys with my friends!',
      ],
      glossary: [
        { word: 'shelf', tr: 'raf' },
        { word: 'top', tr: 'üst' },
        { word: 'chess set', tr: 'satranç takımı' },
        { word: 'sharing', tr: 'paylaşmak' },
      ],
      questions: [
        { id: 'rq35-1', question: 'Who does the writer play chess with?', options: ['Dad', 'Sister', 'Teacher'], correctIndex: 0, explanationTr: 'Babasıyla satranç oynuyor.' },
        { id: 'rq35-2', question: 'What is on the top shelf?', options: ['Blocks and robot', 'Kite and ball', 'Marbles'], correctIndex: 0, explanationTr: 'Üst rafta bloklar ve robot var.' },
      ],
    },
    writing: {
      scramble: [
        { id: 'ws35-1', promptTr: 'Bir topum var.', correctSentence: 'I have got a ball.', words: ['ball.', 'a', 'got', 'have', 'I'] },
        { id: 'ws35-2', promptTr: 'Uçurtman var mı?', correctSentence: 'Have you got a kite?', words: ['kite?', 'a', 'got', 'you', 'Have'] },
      ],
      translate: [
        { id: 'wt35-1', promptTr: 'Üç oyuncak arabam var.', acceptedAnswers: ['I have got three toy cars', 'I have three toy cars'], hintEn: 'I have got three t... c...', explanationTr: 'Çoğul: toy cars.' },
        { id: 'wt35-2', promptTr: 'Onun bir bebeği var.', acceptedAnswers: ['She has got a doll', 'He has got a doll'], hintEn: 'She has got a d...', explanationTr: 'He/She ile "has got" kullanılır.' },
      ],
    },
    quiz: [
      { id: 'q35-1', question: 'My brother _____ got a big robot.', options: ['have', 'has', 'is', 'are'], correctIndex: 1, explanationTr: 'Tekil "he" öznesi için "has got" kullanılır.' },
      { id: 'q35-2', question: 'Hangisi "uçurtma" demektir?', options: ['ball', 'doll', 'kite', 'chess'], correctIndex: 2, explanationTr: '"kite" uçurtmadır.' },
      { id: 'q35-3', question: 'A: Have you got marbles?\nB: Yes, _____.', options: ['I have', 'I am', 'I do', 'it is'], correctIndex: 0, explanationTr: 'Kısa cevap "Yes, I have."dır.' },
      { id: 'q35-4', question: 'How many _____ have you got?', options: ['kite', 'ball', 'blocks', 'doll'], correctIndex: 2, explanationTr: '"How many" ile çoğul isim ("blocks") kullanılır.' },
    ],
  },

  'g3-u6': {
    unitId: 'g3-u6',
    grammar: {
      summary: 'Evimizdeki odaları, eşyaları ve konumlarını ("Where is the...?") sormayı ve boyutlarını söylemeyi öğreniyoruz.',
      rules: [
        {
          title: 'Odalar ve Yer Edatları (in / on / under)',
          tone: 'emerald',
          explanation: 'Bir eşyanın veya kişinin evde nerede olduğunu sorarken "Where is...?" sorusunu kullanırız.',
          examples: [
            { en: 'Where is the sofa? — It is in the living room.', tr: 'Kanepe nerede? — Oturma odasında.' },
            { en: 'The bed is big and the lamp is small.', tr: 'Yatak büyük ve lamba küçüktür.' },
          ],
        },
      ],
      dialogue: {
        title: 'Yeni Evimiz',
        lines: [
          { speaker: 'Ali', en: 'Is your house big?', tr: 'Eviniz büyük mü?' },
          { speaker: 'Ece', en: 'Yes! It has a kitchen, a living room, two bedrooms, and a bathroom.', tr: 'Evet! Bir mutfak, bir salon, iki yatak odası ve bir banyosu var.' },
          { speaker: 'Ali', en: 'Where is the TV?', tr: 'Televizyon nerede?' },
          { speaker: 'Ece', en: 'It is in the living room, on the table.', tr: 'Salonda, masanın üstünde.' },
        ],
      },
    },
    vocabulary: [
      { id: 'v36-1', en: 'kitchen', tr: 'mutfak', pronunciation: 'ki-çın', category: 'Oda', exampleEn: 'Mom is in the kitchen.', exampleTr: 'Annem mutfakta.' },
      { id: 'v36-2', en: 'living room', tr: 'oturma odası', pronunciation: 'li-ving ruum', category: 'Oda', exampleEn: 'Watch TV in the living room.', exampleTr: 'Salonda TV izle.' },
      { id: 'v36-3', en: 'bedroom', tr: 'yatak odası', pronunciation: 'bed-ruum', category: 'Oda', exampleEn: 'My bed is in the bedroom.', exampleTr: 'Yatağım yatak odasında.' },
      { id: 'v36-4', en: 'bathroom', tr: 'banyo', pronunciation: 'bat-ruum', category: 'Oda', exampleEn: 'Wash your hands in the bathroom.', exampleTr: 'Ellerini banyoda yıka.' },
      { id: 'v36-5', en: 'playroom', tr: 'oyun odası', pronunciation: 'pley-ruum', category: 'Oda', exampleEn: 'Toys are in the playroom.', exampleTr: 'Oyuncaklar oyun odasında.' },
      { id: 'v36-6', en: 'sofa', tr: 'kanepe', pronunciation: 'so-fı', category: 'Eşya', exampleEn: 'A soft sofa.', exampleTr: 'Yumuşak bir kanepe.' },
      { id: 'v36-7', en: 'fridge', tr: 'buzdolabı', pronunciation: 'fric', category: 'Eşya', exampleEn: 'Milk is in the fridge.', exampleTr: 'Süt buzdolabında.' },
      { id: 'v36-8', en: 'carpet', tr: 'halı', pronunciation: 'kar-pıt', category: 'Eşya', exampleEn: 'A red carpet.', exampleTr: 'Kırmızı bir halı.' },
      { id: 'v36-9', en: 'cup', tr: 'fincan / kupa', pronunciation: 'kap', category: 'Eşya', exampleEn: 'A cup of tea.', exampleTr: 'Bir fincan çay.' },
      { id: 'v36-10', en: 'round / square', tr: 'yuvarlak / kare', pronunciation: 'raund / skver', category: 'Şekil', exampleEn: 'A round table.', exampleTr: 'Yuvarlak bir masa.' },
    ],
    matching: [
      { id: 'm36-1', left: 'kitchen', right: 'mutfak' },
      { id: 'm36-2', left: 'living room', right: 'oturma odası' },
      { id: 'm36-3', left: 'bedroom', right: 'yatak odası' },
      { id: 'm36-4', left: 'fridge', right: 'buzdolabı' },
      { id: 'm36-5', left: 'carpet', right: 'halı' },
      { id: 'm36-6', left: 'sofa', right: 'kanepe' },
    ],
    fillInBlanks: [
      { id: 'fb36-1', before: 'The fridge is in the', after: '.', answer: 'kitchen', options: ['kitchen', 'bedroom', 'bathroom'], translationTr: 'Buzdolabı mutfaktadır.', explanationTr: 'Buzdolabı mutfakta bulunur.' },
      { id: 'fb36-2', before: 'I sleep in my', after: '.', answer: 'bedroom', options: ['kitchen', 'bedroom', 'living room'], translationTr: 'Yatak odamda uyurum.', explanationTr: 'Uyumak için yatak odası ("bedroom") kullanılır.' },
      { id: 'fb36-3', before: 'The carpet is', after: 'the table.', answer: 'under', options: ['under', 'in', 'tall'], translationTr: 'Halı masanın altındadır.', explanationTr: '"under" altında demektir.' },
      { id: 'fb36-4', before: 'The sofa is in the', after: 'room.', answer: 'living', options: ['living', 'bed', 'bath'], translationTr: 'Kanepe oturma odasındadır.', explanationTr: '"living room" oturma odasıdır.' },
    ],
    listening: {
      title: 'Evimizi Tanıyalım',
      contextTr: 'Konuşmacının odalarını ve eşyalarını dinle.',
      script: 'Welcome to my house! The living room is big and has a blue sofa and a round table. The kitchen is next to it with a white fridge. My favorite room is my bedroom because it is cozy and quiet!',
      scriptTr: 'Evime hoş geldin! Oturma odası büyük ve mavi bir kanepe ile yuvarlak bir masaya sahip. Mutfak hemen yanında ve beyaz bir buzdolabı var. En sevdiğim oda yatak odam çünkü sıcak ve sakin!',
      questions: [
        { id: 'lq36-1', question: 'What color is the sofa?', options: ['Red', 'Blue', 'Green'], correctIndex: 1, explanationTr: 'Mavi bir kanepe ("blue sofa") var.' },
        { id: 'lq36-2', question: 'What shape is the table?', options: ['Square', 'Round', 'Triangle'], correctIndex: 1, explanationTr: 'Yuvarlak bir masa ("round table").' },
      ],
      orderTask: {
        id: 'lo36-1',
        audioText: 'The bed is in the bedroom.',
        translationTr: 'Yatak yatak odasındadır.',
        words: ['bedroom.', 'the', 'in', 'is', 'bed', 'The'],
      },
    },
    speaking: [
      { id: 'sp36-1', sentence: 'The fridge is in the kitchen.', translationTr: 'Buzdolabı mutfaktadır.', phoneticTip: '"fridge" → FRİC.', focusWord: 'fridge' },
      { id: 'sp36-2', sentence: 'My table is round and big.', translationTr: 'Masam yuvarlak ve büyüktür.', phoneticTip: '"round" → RAUND.', focusWord: 'round' },
      { id: 'sp36-3', sentence: 'There is a sofa in the living room.', translationTr: 'Salonda bir kanepe var.', phoneticTip: '"sofa" → SO-fı.', focusWord: 'sofa' },
      { id: 'sp36-4', sentence: 'My bedroom is clean and tidy.', translationTr: 'Yatak odam temiz ve düzenli.', phoneticTip: '"tidy" → TAY-di.', focusWord: 'tidy' },
      { id: 'sp36-5', sentence: 'The cup is in the cupboard.', translationTr: 'Fincan dolabın içinde.', phoneticTip: '"cupboard" → KA-bırd.', focusWord: 'cupboard' },
    ],
    reading: {
      title: 'My Cozy Bedroom',
      levelLabel: 'A1-',
      paragraphs: [
        'My bedroom is small but very nice. There is a blue bed near the window and a green carpet on the floor.',
        'On my desk, there is a yellow lamp and a cup of pencils. My toys are in a big square box.',
        'I always keep my room clean!',
      ],
      glossary: [
        { word: 'near', tr: 'yakınında' },
        { word: 'floor', tr: 'zemin / yer' },
        { word: 'lamp', tr: 'lamba' },
        { word: 'clean', tr: 'temiz' },
      ],
      questions: [
        { id: 'rq36-1', question: 'What color is the carpet?', options: ['Blue', 'Green', 'Yellow'], correctIndex: 1, explanationTr: 'Yeşil bir halı ("green carpet") var.' },
        { id: 'rq36-2', question: 'Where are the toys?', options: ['In a square box', 'Under the bed', 'In the kitchen'], correctIndex: 0, explanationTr: 'Büyük kare bir kutunun içinde.' },
      ],
    },
    writing: {
      scramble: [
        { id: 'ws36-1', promptTr: 'Buzdolabı nerede?', correctSentence: 'Where is the fridge?', words: ['fridge?', 'the', 'is', 'Where'] },
        { id: 'ws36-2', promptTr: 'Kanepe büyüktür.', correctSentence: 'The sofa is big.', words: ['big.', 'is', 'sofa', 'The'] },
      ],
      translate: [
        { id: 'wt36-1', promptTr: 'Annem mutfakta.', acceptedAnswers: ['My mom is in the kitchen', 'My mother is in the kitchen'], hintEn: 'My mom is in the k...', explanationTr: '"kitchen" mutfaktır.' },
        { id: 'wt36-2', promptTr: 'O yuvarlaktır.', acceptedAnswers: ['It is round', "It's round"], hintEn: 'It is r...', explanationTr: '"round" yuvarlak demektir.' },
      ],
    },
    quiz: [
      { id: 'q36-1', question: 'We cook food in the _____.', options: ['bedroom', 'bathroom', 'kitchen', 'playroom'], correctIndex: 2, explanationTr: 'Yemek mutfakta ("kitchen") pişirilir.' },
      { id: 'q36-2', question: 'You keep milk cold in the _____.', options: ['sofa', 'carpet', 'fridge', 'cup'], correctIndex: 2, explanationTr: 'Buzdolabı "fridge"tir.' },
      { id: 'q36-3', question: 'Hangisi bir oda değildir?', options: ['living room', 'bedroom', 'kitchen', 'carpet'], correctIndex: 3, explanationTr: '"carpet" (halı) bir eşyadır.' },
      { id: 'q36-4', question: 'The ball is _____ the box. (içinde)', options: ['in', 'on', 'under', 'at'], correctIndex: 0, explanationTr: '"in" içinde demektir.' },
    ],
  },

  'g3-u7': {
    unitId: 'g3-u7',
    grammar: {
      summary: 'Şehrimizdeki önemli yerleri ve bu yerlerin nerede olduğunu ("Where is the hospital?") sormayı öğreniyoruz.',
      rules: [
        {
          title: 'Where is the ...? / I am at the ...',
          tone: 'sky',
          explanation: 'Şehirdeki bir yeri sorarken "Where is the...?", bulunduğumuz yeri söylerken "I am at the..." veya "He is in the..." kullanırız.',
          examples: [
            { en: 'Where are you? — I am at the cinema.', tr: 'Neredesin? — Sinemadayım.' },
            { en: 'He is at the museum.', tr: 'O müzededir.' },
            { en: 'I don’t know.', tr: 'Bilmiyorum.' },
          ],
        },
      ],
      dialogue: {
        title: 'Şehirde Nerede?',
        lines: [
          { speaker: 'Maya', en: 'Where is Ali?', tr: 'Ali nerede?' },
          { speaker: 'Cem', en: 'I think he is at the library.', tr: 'Sanırım kütüphanede.' },
          { speaker: 'Maya', en: 'And where is your mom?', tr: 'Peki annen nerede?' },
          { speaker: 'Cem', en: 'She is at the shopping center.', tr: 'O alışveriş merkezinde.' },
        ],
      },
    },
    vocabulary: [
      { id: 'v37-1', en: 'hospital', tr: 'hastane', pronunciation: 'has-pi-tıl', category: 'Şehir', exampleEn: 'Doctors work at the hospital.', exampleTr: 'Doktorlar hastanede çalışır.' },
      { id: 'v37-2', en: 'school', tr: 'okul', pronunciation: 'skuul', category: 'Şehir', exampleEn: 'I am at school.', exampleTr: 'Okuldayım.' },
      { id: 'v37-3', en: 'museum', tr: 'müze', pronunciation: 'myu-zi-ım', category: 'Şehir', exampleEn: 'Visit the museum.', exampleTr: 'Müzeyi ziyaret et.' },
      { id: 'v37-4', en: 'cinema', tr: 'sinema', pronunciation: 'si-nı-mı', category: 'Şehir', exampleEn: 'Watch a movie at the cinema.', exampleTr: 'Sinemada film izle.' },
      { id: 'v37-5', en: 'zoo', tr: 'hayvanat bahçesi', pronunciation: 'zuu', category: 'Şehir', exampleEn: 'Animals live at the zoo.', exampleTr: 'Hayvanlar hayvanat bahçesinde yaşar.' },
      { id: 'v37-6', en: 'bank', tr: 'banka', pronunciation: 'benk', category: 'Şehir', exampleEn: 'He is at the bank.', exampleTr: 'O bankada.' },
      { id: 'v37-7', en: 'mosque', tr: 'cami', pronunciation: 'mosk', category: 'Şehir', exampleEn: 'The mosque is big.', exampleTr: 'Cami büyüktür.' },
      { id: 'v37-8', en: 'park', tr: 'park', pronunciation: 'park', category: 'Şehir', exampleEn: 'Play at the park.', exampleTr: 'Parkta oyna.' },
      { id: 'v37-9', en: 'shopping center', tr: 'alışveriş merkezi', pronunciation: 'şa-ping sen-tır', category: 'Şehir', exampleEn: 'At the shopping center.', exampleTr: 'Alışveriş merkezinde.' },
      { id: 'v37-10', en: 'over there', tr: 'işte şurada', pronunciation: 'o-vır der', category: 'İfade', exampleEn: 'It is over there!', exampleTr: 'İşte şurada!' },
    ],
    matching: [
      { id: 'm37-1', left: 'hospital', right: 'hastane' },
      { id: 'm37-2', left: 'museum', right: 'müze' },
      { id: 'm37-3', left: 'zoo', right: 'hayvanat bahçesi' },
      { id: 'm37-4', left: 'cinema', right: 'sinema' },
      { id: 'm37-5', left: 'shopping center', right: 'alışveriş merkezi' },
      { id: 'm37-6', left: 'over there', right: 'işte şurada' },
    ],
    fillInBlanks: [
      { id: 'fb37-1', before: 'You can see lions at the', after: '.', answer: 'zoo', options: ['zoo', 'bank', 'cinema'], translationTr: 'Aslanları hayvanat bahçesinde görebilirsin.', explanationTr: 'Hayvanlar "zoo"dadır.' },
      { id: 'fb37-2', before: 'I am watching a film at the', after: '.', answer: 'cinema', options: ['cinema', 'hospital', 'school'], translationTr: 'Sinemada film izliyorum.', explanationTr: 'Film sinemada izlenir.' },
      { id: 'fb37-3', before: 'The hospital is', after: 'there.', answer: 'over', options: ['over', 'under', 'in'], translationTr: 'Hastane işte şurada.', explanationTr: '"over there" işte şurada demektir.' },
      { id: 'fb37-4', before: 'Where are you? — I am', after: 'the park.', answer: 'at', options: ['at', 'on', 'under'], translationTr: 'Neredesin? — Parktayım.', explanationTr: 'Şehirdeki yerlerde bulunurken "at the..." kullanılır.' },
    ],
    listening: {
      title: 'Şehir Turu',
      contextTr: 'Ailenin şehirde nerelere gittiğini dinle.',
      script: 'Today is a sunny Saturday in my city! In the morning, we are at the museum. At noon, my dad goes to the bank and my mom visits the shopping center. In the afternoon, we go to the zoo!',
      scriptTr: 'Bugün şehrimde güneşli bir cumartesi! Sabah müzedeyiz. Öğlen babam bankaya gidiyor ve annem alışveriş merkezini ziyaret ediyor. Öğleden sonra hayvanat bahçesine gidiyoruz!',
      questions: [
        { id: 'lq37-1', question: 'Where are they in the morning?', options: ['At the zoo', 'At the museum', 'At the bank'], correctIndex: 1, explanationTr: 'Sabah müzedeler.' },
        { id: 'lq37-2', question: 'Where does Dad go at noon?', options: ['To the bank', 'To the park', 'To school'], correctIndex: 0, explanationTr: 'Baba bankaya gidiyor.' },
      ],
      orderTask: {
        id: 'lo37-1',
        audioText: 'We are at the zoo today.',
        translationTr: 'Bugün hayvanat bahçesindeyiz.',
        words: ['today.', 'zoo', 'the', 'at', 'are', 'We'],
      },
    },
    speaking: [
      { id: 'sp37-1', sentence: 'Excuse me, where is the hospital?', translationTr: 'Affedersiniz, hastane nerede?', phoneticTip: '"hospital" → HAS-pi-tıl.', focusWord: 'hospital' },
      { id: 'sp37-2', sentence: 'It is over there!', translationTr: 'İşte şurada!', phoneticTip: '"there" → DER.', focusWord: 'there' },
      { id: 'sp37-3', sentence: 'I am at the shopping center.', translationTr: 'Alışveriş merkezindeyim.', phoneticTip: '"center" → SEN-tır.', focusWord: 'center' },
      { id: 'sp37-4', sentence: 'The zoo is next to the park.', translationTr: 'Hayvanat bahçesi parkın yanında.', phoneticTip: '"park" → PARK.', focusWord: 'park' },
      { id: 'sp37-5', sentence: 'Let’s meet at the museum.', translationTr: 'Hadi müzede buluşalım.', phoneticTip: '"museum" → myu-Zİİ-ım.', focusWord: 'museum' },
    ],
    reading: {
      title: 'A Fun Day in My City',
      levelLabel: 'A1-',
      paragraphs: [
        'My city is lively and clean. There is a big park next to my school.',
        'On weekends, my friends meet at the cinema or visit the zoo to see elephants and monkeys.',
        'I love living in my city!',
      ],
      glossary: [
        { word: 'lively', tr: 'canlı' },
        { word: 'weekends', tr: 'hafta sonları' },
        { word: 'meet', tr: 'buluşmak' },
        { word: 'living', tr: 'yaşamak' },
      ],
      questions: [
        { id: 'rq37-1', question: 'What is next to the school?', options: ['A bank', 'A big park', 'A zoo'], correctIndex: 1, explanationTr: 'Okulun yanında büyük bir park var.' },
        { id: 'rq37-2', question: 'Where do they see monkeys?', options: ['At the zoo', 'At the cinema', 'At the park'], correctIndex: 0, explanationTr: 'Maymunları hayvanat bahçesinde görüyorlar.' },
      ],
    },
    writing: {
      scramble: [
        { id: 'ws37-1', promptTr: 'Ben okuldayım.', correctSentence: 'I am at school.', words: ['school.', 'at', 'am', 'I'] },
        { id: 'ws37-2', promptTr: 'Müze nerede?', correctSentence: 'Where is the museum?', words: ['museum?', 'the', 'is', 'Where'] },
      ],
      translate: [
        { id: 'wt37-1', promptTr: 'Bilmiyorum.', acceptedAnswers: ["I don't know", 'I do not know'], hintEn: "I don't k...", explanationTr: '"I don’t know."' },
        { id: 'wt37-2', promptTr: 'Ben sinemadayım.', acceptedAnswers: ['I am at the cinema', "I'm at the cinema"], hintEn: 'I am at the c...', explanationTr: '"at the cinema"' },
      ],
    },
    quiz: [
      { id: 'q37-1', question: 'Doctors work at the _____.', options: ['zoo', 'hospital', 'cinema', 'park'], correctIndex: 1, explanationTr: 'Doktorlar hastanede ("hospital") çalışır.' },
      { id: 'q37-2', question: 'You watch movies at the _____.', options: ['cinema', 'bank', 'mosque', 'school'], correctIndex: 0, explanationTr: 'Film sinemada ("cinema") izlenir.' },
      { id: 'q37-3', question: 'A: Where is the park?\nB: Sorry, _____.', options: ["I don't know.", 'I am ten.', 'Yes, I do.', 'Good night.'], correctIndex: 0, explanationTr: 'Bilmediğimizde "Sorry, I don’t know." deriz.' },
      { id: 'q37-4', question: 'Hangisi "hayvanat bahçesi" demektir?', options: ['bank', 'park', 'zoo', 'museum'], correctIndex: 2, explanationTr: '"zoo" hayvanat bahçesidir.' },
    ],
  },

  'g3-u8': {
    unitId: 'g3-u8',
    grammar: {
      summary: 'Ulaşım araçlarını ve bir yere nasıl gittiğimizi ("by bus / by plane / on foot") söylemeyi öğreniyoruz.',
      rules: [
        {
          title: 'How can I get to ...? (by + araç / on foot)',
          tone: 'sky',
          explanation: 'Taşıtlarla giderken "by" kullanırız (by car, by bus, by ship). Yürüyerek giderken "on foot" deriz.',
          examples: [
            { en: 'How can I get to Ankara? — You can go by train.', tr: 'Ankara’ya nasıl giderim? — Trenle gidebilirsin.' },
            { en: 'I go to school on foot.', tr: 'Okula yürüyerek giderim.' },
          ],
          tip: 'Ulaşım araçlarının yerleri: at the airport (plane), in the sea (ship), on the road (bus/car).',
        },
      ],
      dialogue: {
        title: 'Tatil Yolculuğu',
        lines: [
          { speaker: 'Kaan', en: 'How can I get to İzmir?', tr: 'İzmir’e nasıl gidebilirim?' },
          { speaker: 'Mert', en: 'You can go by plane or by bus.', tr: 'Uçakla veya otobüsle gidebilirsin.' },
          { speaker: 'Kaan', en: 'Where is the plane?', tr: 'Uçak nerede?' },
          { speaker: 'Mert', en: 'It is at the airport!', tr: 'Havaalanında!' },
        ],
      },
    },
    vocabulary: [
      { id: 'v38-1', en: 'plane', tr: 'uçak', pronunciation: 'pleyn', category: 'Araç', exampleEn: 'Go by plane.', exampleTr: 'Uçakla git.' },
      { id: 'v38-2', en: 'helicopter', tr: 'helikopter', pronunciation: 'he-li-kap-tır', category: 'Araç', exampleEn: 'A fast helicopter.', exampleTr: 'Hızlı bir helikopter.' },
      { id: 'v38-3', en: 'ship', tr: 'gemi', pronunciation: 'şip', category: 'Araç', exampleEn: 'The ship is in the sea.', exampleTr: 'Gemi denizdedir.' },
      { id: 'v38-4', en: 'boat', tr: 'tekne / sandal', pronunciation: 'bot', category: 'Araç', exampleEn: 'A small boat.', exampleTr: 'Küçük bir tekne.' },
      { id: 'v38-5', en: 'train', tr: 'tren', pronunciation: 'treyn', category: 'Araç', exampleEn: 'Travel by train.', exampleTr: 'Trenle seyahat et.' },
      { id: 'v38-6', en: 'bus', tr: 'otobüs', pronunciation: 'bas', category: 'Araç', exampleEn: 'Go by bus.', exampleTr: 'Otobüsle git.' },
      { id: 'v38-7', en: 'bike', tr: 'bisiklet', pronunciation: 'bayk', category: 'Araç', exampleEn: 'I ride my bike.', exampleTr: 'Bisikletimi sürerim.' },
      { id: 'v38-8', en: 'motorcycle', tr: 'motosiklet', pronunciation: 'mo-tır-say-kıl', category: 'Araç', exampleEn: 'A red motorcycle.', exampleTr: 'Kırmızı motosiklet.' },
      { id: 'v38-9', en: 'on foot', tr: 'yürüyerek', pronunciation: 'an fut', category: 'İfade', exampleEn: 'Go on foot.', exampleTr: 'Yürüyerek git.' },
      { id: 'v38-10', en: 'airport', tr: 'havaalanı', pronunciation: 'er-port', category: 'Yer', exampleEn: 'At the airport.', exampleTr: 'Havaalanında.' },
    ],
    matching: [
      { id: 'm38-1', left: 'plane', right: 'uçak' },
      { id: 'm38-2', left: 'ship', right: 'gemi' },
      { id: 'm38-3', left: 'train', right: 'tren' },
      { id: 'm38-4', left: 'bike', right: 'bisiklet' },
      { id: 'm38-5', left: 'on foot', right: 'yürüyerek' },
      { id: 'm38-6', left: 'airport', right: 'havaalanı' },
    ],
    fillInBlanks: [
      { id: 'fb38-1', before: 'I go to İstanbul', after: 'plane.', answer: 'by', options: ['by', 'on', 'in'], translationTr: 'İstanbul’a uçakla giderim.', explanationTr: 'Taşıtlardan önce "by" kullanılır.' },
      { id: 'fb38-2', before: 'I go to school', after: 'foot.', answer: 'on', options: ['on', 'by', 'at'], translationTr: 'Okula yürüyerek giderim.', explanationTr: '"on foot" sabit kalıptır (yürüyerek).' },
      { id: 'fb38-3', before: 'The', after: 'is in the sea.', answer: 'ship', options: ['ship', 'bus', 'car'], translationTr: 'Gemi denizdedir.', explanationTr: 'Denizde giden araç gemidir ("ship").' },
      { id: 'fb38-4', before: 'The plane is at the', after: '.', answer: 'airport', options: ['airport', 'sea', 'park'], translationTr: 'Uçak havaalanındadır.', explanationTr: 'Uçaklar havaalanındadır ("airport").' },
    ],
    listening: {
      title: 'Nasıl Gidiyoruz?',
      contextTr: 'Ailenin farklı şehirlere nasıl gittiğini dinle.',
      script: 'My family loves travelling! My dad goes to work by car. My sister goes to school on foot. In summer, we go to Antalya by plane, and sometimes we take a boat trip on the blue sea!',
      scriptTr: 'Ailem seyahat etmeyi çok sever! Babam işe arabayla gider. Kız kardeşim okula yürüyerek gider. Yazın Antalya’ya uçakla gideriz ve bazen mavi denizde tekne turu yaparız!',
      questions: [
        { id: 'lq38-1', question: 'How does the sister go to school?', options: ['By bus', 'On foot', 'By bike'], correctIndex: 1, explanationTr: 'Kız kardeş okula yürüyerek ("on foot") gidiyor.' },
        { id: 'lq38-2', question: 'How do they go to Antalya?', options: ['By train', 'By plane', 'By ship'], correctIndex: 1, explanationTr: 'Antalya’ya uçakla ("by plane") gidiyorlar.' },
      ],
      orderTask: {
        id: 'lo38-1',
        audioText: 'You can go by train.',
        translationTr: 'Trenle gidebilirsin.',
        words: ['train.', 'by', 'go', 'can', 'You'],
      },
    },
    speaking: [
      { id: 'sp38-1', sentence: 'You can go to Antalya by plane.', translationTr: 'Antalya’ya uçakla gidebilirsin.', phoneticTip: '"plane" → PLEYN.', focusWord: 'plane' },
      { id: 'sp38-2', sentence: 'I go to school on foot.', translationTr: 'Okula yürüyerek giderim.', phoneticTip: '"foot" → FUT.', focusWord: 'foot' },
      { id: 'sp38-3', sentence: 'The ship is in the sea.', translationTr: 'Gemi denizdedir.', phoneticTip: '"ship" → ŞİP.', focusWord: 'ship' },
      { id: 'sp38-4', sentence: 'Where is the train station?', translationTr: 'Tren istasyonu nerede?', phoneticTip: '"station" → STEY-şın.', focusWord: 'station' },
      { id: 'sp38-5', sentence: 'The helicopter is in the sky.', translationTr: 'Helikopter gökyüzünde.', phoneticTip: '"sky" → SKAY.', focusWord: 'sky' },
    ],
    reading: {
      title: 'Planes, Trains, and Boats',
      levelLabel: 'A1-',
      paragraphs: [
        'We use different vehicles every day! Cars, buses, and bikes move on the road.',
        'Ships and boats travel on the sea and rivers. Planes and helicopters fly high in the sky!',
        'My favorite vehicle is the fast train!',
      ],
      glossary: [
        { word: 'vehicles', tr: 'taşıtlar' },
        { word: 'road', tr: 'yol' },
        { word: 'rivers', tr: 'nehirler' },
        { word: 'travel', tr: 'seyahat etmek' },
      ],
      questions: [
        { id: 'rq38-1', question: 'Where do helicopters fly?', options: ['On the road', 'In the sky', 'In the sea'], correctIndex: 1, explanationTr: 'Helikopterler gökyüzünde uçar.' },
        { id: 'rq38-2', question: 'What is the writer’s favorite vehicle?', options: ['The fast train', 'The boat', 'The bike'], correctIndex: 0, explanationTr: 'En sevdiği araç hızlı tren.' },
      ],
    },
    writing: {
      scramble: [
        { id: 'ws38-1', promptTr: 'Otobüsle gidebilirsin.', correctSentence: 'You can go by bus.', words: ['bus.', 'by', 'go', 'can', 'You'] },
        { id: 'ws38-2', promptTr: 'Gemi denizdedir.', correctSentence: 'The ship is in the sea.', words: ['sea.', 'the', 'in', 'is', 'ship', 'The'] },
      ],
      translate: [
        { id: 'wt38-1', promptTr: 'Yürüyerek giderim.', acceptedAnswers: ['I go on foot'], hintEn: 'I go on f...', explanationTr: '"on foot" yürüyerek demektir.' },
        { id: 'wt38-2', promptTr: 'Uçakla git.', acceptedAnswers: ['Go by plane'], hintEn: 'Go by p...', explanationTr: '"by plane"' },
      ],
    },
    quiz: [
      { id: 'q38-1', question: 'We go to school _____ foot.', options: ['by', 'in', 'on', 'at'], correctIndex: 2, explanationTr: '"on foot" yürüyerek demektir.' },
      { id: 'q38-2', question: 'Which vehicle flies in the sky?', options: ['ship', 'train', 'helicopter', 'bus'], correctIndex: 2, explanationTr: 'Helikopter gökyüzünde uçar.' },
      { id: 'q38-3', question: 'Where is the plane?', options: ['In the sea', 'At the airport', 'Under the bed', 'At the zoo'], correctIndex: 1, explanationTr: 'Uçak havaalanındadır ("at the airport").' },
      { id: 'q38-4', question: 'You can go to London _____ plane.', options: ['by', 'on', 'under', 'at'], correctIndex: 0, explanationTr: 'Taşıtlarla "by" kullanılır.' },
    ],
  },

  'g3-u9': {
    unitId: 'g3-u9',
    grammar: {
      summary: 'Hava durumunu sormayı ("How is the weather?") ve farklı hava koşullarını tarif etmeyi öğreniyoruz.',
      rules: [
        {
          title: 'How is the weather? (Hava nasıl?)',
          tone: 'amber',
          explanation: 'Hava durumunu sorarken "How is the weather?" veya "What is the weather like?" deriz. Cevap verirken "It is + hava sıfatı" kullanırız.',
          examples: [
            { en: 'How is the weather in İzmir? — It is sunny and hot.', tr: 'İzmir’de hava nasıl? — Güneşli ve sıcak.' },
            { en: 'It is raining today. Take your umbrella!', tr: 'Bugün yağmur yağıyor. Şemsiyeni al!' },
          ],
        },
      ],
      dialogue: {
        title: 'Hava Durumu Raporu',
        lines: [
          { speaker: 'Ela', en: 'How is the weather in Erzurum?', tr: 'Erzurum’da hava nasıl?' },
          { speaker: 'Cem', en: 'It is snowy and freezing!', tr: 'Karlı ve dondurucu soğuk!' },
          { speaker: 'Ela', en: 'And how is it in Antalya?', tr: 'Peki Antalya’da nasıl?' },
          { speaker: 'Cem', en: 'It is sunny and warm.', tr: 'Güneşli ve ılık.' },
        ],
      },
    },
    vocabulary: [
      { id: 'v39-1', en: 'sunny', tr: 'güneşli', pronunciation: 'sa-ni', category: 'Hava', exampleEn: 'It is sunny today.', exampleTr: 'Bugün hava güneşli.' },
      { id: 'v39-2', en: 'rainy', tr: 'yağmurlu', pronunciation: 'rey-ni', category: 'Hava', exampleEn: 'It is rainy.', exampleTr: 'Hava yağmurlu.' },
      { id: 'v39-3', en: 'snowy', tr: 'karlı', pronunciation: 'sno-vi', category: 'Hava', exampleEn: 'It is snowy in winter.', exampleTr: 'Kışın karlıdır.' },
      { id: 'v39-4', en: 'windy', tr: 'rüzgarlı', pronunciation: 'vin-di', category: 'Hava', exampleEn: 'Windy weather for kites!', exampleTr: 'Uçurtma için rüzgarlı hava!' },
      { id: 'v39-5', en: 'cloudy', tr: 'bulutlu', pronunciation: 'klau-di', category: 'Hava', exampleEn: 'It is cloudy.', exampleTr: 'Hava bulutlu.' },
      { id: 'v39-6', en: 'hot', tr: 'sıcak', pronunciation: 'hat', category: 'Sıcaklık', exampleEn: 'Summer is hot.', exampleTr: 'Yaz sıcaktır.' },
      { id: 'v39-7', en: 'cold', tr: 'soğuk', pronunciation: 'kold', category: 'Sıcaklık', exampleEn: 'It is very cold.', exampleTr: 'Çok soğuk.' },
      { id: 'v39-8', en: 'warm', tr: 'ılık', pronunciation: 'vorm', category: 'Sıcaklık', exampleEn: 'Spring is warm.', exampleTr: 'İlkbahar ılıktır.' },
      { id: 'v39-9', en: 'freezing', tr: 'dondurucu', pronunciation: 'frii-zing', category: 'Sıcaklık', exampleEn: 'It is freezing outside!', exampleTr: 'Dışarısı buz gibi!' },
      { id: 'v39-10', en: 'wet', tr: 'ıslak', pronunciation: 'vet', category: 'Durum', exampleEn: 'The road is wet.', exampleTr: 'Yol ıslak.' },
    ],
    matching: [
      { id: 'm39-1', left: 'sunny', right: 'güneşli' },
      { id: 'm39-2', left: 'rainy', right: 'yağmurlu' },
      { id: 'm39-3', left: 'snowy', right: 'karlı' },
      { id: 'm39-4', left: 'windy', right: 'rüzgarlı' },
      { id: 'm39-5', left: 'warm', right: 'ılık' },
      { id: 'm39-6', left: 'freezing', right: 'dondurucu' },
    ],
    fillInBlanks: [
      { id: 'fb39-1', before: 'How is the', after: 'in Bursa?', answer: 'weather', options: ['weather', 'sunny', 'cold'], translationTr: 'Bursa’da hava nasıl?', explanationTr: '"How is the weather?" doğru sorudur.' },
      { id: 'fb39-2', before: 'It is', after: '. Let’s make a snowman!', answer: 'snowy', options: ['snowy', 'hot', 'sunny'], translationTr: 'Hava karlı. Hadi kardan adam yapalım!', explanationTr: 'Kardan adam karlı ("snowy") havada yapılır.' },
      { id: 'fb39-3', before: 'It is', after: '. Take your umbrella.', answer: 'rainy', options: ['rainy', 'warm', 'sunny'], translationTr: 'Hava yağmurlu. Şemsiyeni al.', explanationTr: 'Şemsiye yağmurlu ("rainy") havada alınır.' },
      { id: 'fb39-4', before: 'It is', after: 'in summer.', answer: 'hot', options: ['hot', 'freezing', 'snowy'], translationTr: 'Yazın hava sıcaktır.', explanationTr: 'Yazın hava sıcak ("hot") olur.' },
    ],
    listening: {
      title: 'Türkiye’den Hava Durumu',
      contextTr: 'Üç şehirdeki hava durumunu dinle.',
      script: 'Here is today’s weather! In Antalya, it is sunny and hot. In Rize, it is rainy and wet. In Kars, it is snowy and freezing cold. Have a nice day!',
      scriptTr: 'İşte bugünün hava durumu! Antalya’da hava güneşli ve sıcak. Rize’de yağmurlu ve ıslak. Kars’ta karlı ve dondurucu soğuk. İyi günler!',
      questions: [
        { id: 'lq39-1', question: 'How is the weather in Rize?', options: ['Sunny and hot', 'Rainy and wet', 'Snowy'], correctIndex: 1, explanationTr: 'Rize yağmurlu ve ıslak.' },
        { id: 'lq39-2', question: 'Where is it freezing cold?', options: ['Antalya', 'Rize', 'Kars'], correctIndex: 2, explanationTr: 'Kars karlı ve dondurucu soğuk.' },
      ],
      orderTask: {
        id: 'lo39-1',
        audioText: 'It is sunny and warm today.',
        translationTr: 'Bugün hava güneşli ve ılık.',
        words: ['today.', 'warm', 'and', 'sunny', 'is', 'It'],
      },
    },
    speaking: [
      { id: 'sp39-1', sentence: 'How is the weather today?', translationTr: 'Bugün hava nasıl?', phoneticTip: '"weather" → VE-dır.', focusWord: 'weather' },
      { id: 'sp39-2', sentence: 'It is snowy and freezing.', translationTr: 'Hava karlı ve dondurucu.', phoneticTip: '"freezing" → FRİİ-zing.', focusWord: 'freezing' },
      { id: 'sp39-3', sentence: 'It is windy. Let’s fly a kite!', translationTr: 'Hava rüzgarlı. Hadi uçurtma uçuralım!', phoneticTip: '"windy" → VİN-di.', focusWord: 'windy' },
      { id: 'sp39-4', sentence: 'It is sunny and warm in Antalya.', translationTr: 'Antalya’da hava güneşli ve ılık.', phoneticTip: '"warm" → VORM.', focusWord: 'warm' },
      { id: 'sp39-5', sentence: 'Is it rainy in Trabzon today?', translationTr: 'Bugün Trabzon’da hava yağmurlu mu?', phoneticTip: '"rainy" → REY-ni.', focusWord: 'rainy' },
    ],
    reading: {
      title: 'Four Seasons',
      levelLabel: 'A1-',
      paragraphs: [
        'In spring, the weather is warm and sometimes rainy. Flowers grow everywhere!',
        'In summer, it is hot and sunny, so we swim in the sea. In winter, it is cold and snowy.',
        'My favorite season is autumn because it is cool and windy.',
      ],
      glossary: [
        { word: 'season', tr: 'mevsim' },
        { word: 'grow', tr: 'büyümek' },
        { word: 'autumn', tr: 'sonbahar' },
        { word: 'cool', tr: 'serin' },
      ],
      questions: [
        { id: 'rq39-1', question: 'How is the weather in winter?', options: ['Cold and snowy', 'Hot and sunny', 'Warm'], correctIndex: 0, explanationTr: 'Kışın hava soğuk ve karlıdır.' },
        { id: 'rq39-2', question: 'What is the writer’s favorite season?', options: ['Summer', 'Autumn', 'Spring'], correctIndex: 1, explanationTr: 'En sevdiği mevsim sonbahar.' },
      ],
    },
    writing: {
      scramble: [
        { id: 'ws39-1', promptTr: 'Hava yağmurludur.', correctSentence: 'It is rainy.', words: ['rainy.', 'is', 'It'] },
        { id: 'ws39-2', promptTr: 'Hava nasıl?', correctSentence: 'How is the weather?', words: ['weather?', 'the', 'is', 'How'] },
      ],
      translate: [
        { id: 'wt39-1', promptTr: 'Bugün hava güneşli.', acceptedAnswers: ['It is sunny today', "It's sunny today", 'Today it is sunny'], hintEn: 'It is s... today.', explanationTr: '"sunny" güneşli demektir.' },
        { id: 'wt39-2', promptTr: 'Çok soğuk.', acceptedAnswers: ['It is very cold', "It's very cold"], hintEn: 'It is very c...', explanationTr: '"cold" soğuktur.' },
      ],
    },
    quiz: [
      { id: 'q39-1', question: 'It is _____. Let’s go swimming!', options: ['freezing', 'snowy', 'sunny and hot', 'rainy'], correctIndex: 2, explanationTr: 'Güneşli ve sıcak havada yüzülür.' },
      { id: 'q39-2', question: 'Opposite of "hot":', options: ['warm', 'cold', 'sunny', 'windy'], correctIndex: 1, explanationTr: 'Sıcağın zıttı soğuktur ("cold").' },
      { id: 'q39-3', question: 'Hangisi "bulutlu" demektir?', options: ['windy', 'cloudy', 'rainy', 'snowy'], correctIndex: 1, explanationTr: '"cloudy" bulutludur.' },
      { id: 'q39-4', question: 'Take your umbrella! It is _____.', options: ['sunny', 'warm', 'rainy', 'hot'], correctIndex: 2, explanationTr: 'Yağmurlu ("rainy") havada şemsiye alınır.' },
    ],
  },

  'g3-u10': {
    unitId: 'g3-u10',
    grammar: {
      summary: 'Doğadaki hayvanları, bitkileri ve doğa unsurlarını ("like / dislike", "There is / are") anlatmayı öğreniyoruz.',
      rules: [
        {
          title: 'Doğa Unsurları ve Beğeniler',
          tone: 'emerald',
          explanation: 'Doğa canlılarını sevdiğimizi "I like..." ile söyleriz. Tekil bir canlı varsa "There is a...", birden çoksa "There are..." kullanırız.',
          examples: [
            { en: 'There is a whale in the sea.', tr: 'Denizde bir balina var.' },
            { en: 'I like ladybirds, but I don’t like sharks.', tr: 'Uğur böceklerini severim ama köpek balıklarını sevmem.' },
          ],
        },
      ],
      dialogue: {
        title: 'Doğa Yürüyüşü',
        lines: [
          { speaker: 'Deniz', en: 'Look! There is a frog near the river.', tr: 'Bak! Nehrin yanında bir kurbağa var.' },
          { speaker: 'Mert', en: 'And look at the green forest and high mountains!', tr: 'Ve yeşil ormana, yüksek dağlara bak!' },
          { speaker: 'Deniz', en: 'Do you like bees?', tr: 'Arıları sever misin?' },
          { speaker: 'Mert', en: 'Yes, I do! They make sweet honey.', tr: 'Evet! Tatlı bal yaparlar.' },
        ],
      },
    },
    vocabulary: [
      { id: 'v310-1', en: 'forest', tr: 'orman', pronunciation: 'fo-rıst', category: 'Doğa', exampleEn: 'Bears live in the forest.', exampleTr: 'Ayılar ormanda yaşar.' },
      { id: 'v310-2', en: 'mountain', tr: 'dağ', pronunciation: 'maun-tın', category: 'Doğa', exampleEn: 'A high mountain.', exampleTr: 'Yüksek bir dağ.' },
      { id: 'v310-3', en: 'river', tr: 'nehir', pronunciation: 'ri-vır', category: 'Doğa', exampleEn: 'Fish swim in the river.', exampleTr: 'Balıklar nehirde yüzer.' },
      { id: 'v310-4', en: 'sea', tr: 'deniz', pronunciation: 'sii', category: 'Doğa', exampleEn: 'Blue sea.', exampleTr: 'Mavi deniz.' },
      { id: 'v310-5', en: 'whale', tr: 'balina', pronunciation: 'veyl', category: 'Canlı', exampleEn: 'A huge whale.', exampleTr: 'Dev bir balina.' },
      { id: 'v310-6', en: 'dolphin', tr: 'yunus', pronunciation: 'dal-fin', category: 'Canlı', exampleEn: 'Dolphins are friendly.', exampleTr: 'Yunuslar sevimlidir.' },
      { id: 'v310-7', en: 'shark', tr: 'köpek balığı', pronunciation: 'şark', category: 'Canlı', exampleEn: 'Sharks are fast.', exampleTr: 'Köpek balıkları hızlıdır.' },
      { id: 'v310-8', en: 'frog', tr: 'kurbağa', pronunciation: 'frog', category: 'Canlı', exampleEn: 'A green frog.', exampleTr: 'Yeşil bir kurbağa.' },
      { id: 'v310-9', en: 'bee', tr: 'arı', pronunciation: 'bii', category: 'Canlı', exampleEn: 'Bees make honey.', exampleTr: 'Arılar bal yapar.' },
      { id: 'v310-10', en: 'ladybird', tr: 'uğur böceği', pronunciation: 'ley-di-börd', category: 'Canlı', exampleEn: 'A red ladybird.', exampleTr: 'Kırmızı uğur böceği.' },
    ],
    matching: [
      { id: 'm310-1', left: 'forest', right: 'orman' },
      { id: 'm310-2', left: 'mountain', right: 'dağ' },
      { id: 'm310-3', left: 'whale', right: 'balina' },
      { id: 'm310-4', left: 'dolphin', right: 'yunus' },
      { id: 'm310-5', left: 'bee', right: 'arı' },
      { id: 'm310-6', left: 'ladybird', right: 'uğur böceği' },
    ],
    fillInBlanks: [
      { id: 'fb310-1', before: 'There', after: 'two frogs in the river.', answer: 'are', options: ['is', 'are', 'am'], translationTr: 'Nehirde iki kurbağa var.', explanationTr: 'Çoğul isimle "There are" kullanılır.' },
      { id: 'fb310-2', before: 'Bears live in the', after: '.', answer: 'forest', options: ['forest', 'sea', 'cup'], translationTr: 'Ayılar ormanda yaşar.', explanationTr: 'Ayıların yaşam alanı ormandır ("forest").' },
      { id: 'fb310-3', before: 'I like', after: ', they are very friendly!', answer: 'dolphins', options: ['dolphins', 'sharks', 'mountains'], translationTr: 'Yunusları severim, çok dost canlısıdırlar!', explanationTr: 'Dost canlısı deniz canlısı yunustur ("dolphin").' },
      { id: 'fb310-4', before: 'There is a', after: 'in the deep sea.', answer: 'whale', options: ['whale', 'bee', 'ladybird'], translationTr: 'Derin denizde bir balina var.', explanationTr: 'Denizde yaşayan dev canlı balinadır.' },
    ],
    listening: {
      title: 'Güzel Doğamız',
      contextTr: 'Doğa gezisinde görülen canlıları dinle.',
      script: 'Nature is amazing! In the forest, there are tall trees, cute ladybirds, and busy bees. In the sea, there are big whales, friendly dolphins, and fast sharks. Let’s protect nature!',
      scriptTr: 'Doğa harikadır! Ormanda uzun ağaçlar, sevimli uğur böcekleri ve çalışkan arılar var. Denizde büyük balinalar, dost canlısı yunuslar ve hızlı köpek balıkları var. Doğayı koruyalım!',
      questions: [
        { id: 'lq310-1', question: 'Where are the bees and ladybirds?', options: ['In the sea', 'In the forest', 'In the river'], correctIndex: 1, explanationTr: 'Arılar ve uğur böcekleri ormanda.' },
        { id: 'lq310-2', question: 'Which sea animal is described as friendly?', options: ['Shark', 'Dolphin', 'Bee'], correctIndex: 1, explanationTr: 'Yunuslar dost canlısı ("friendly") olarak anlatılıyor.' },
      ],
      orderTask: {
        id: 'lo310-1',
        audioText: 'There is a whale in the sea.',
        translationTr: 'Denizde bir balina var.',
        words: ['sea.', 'the', 'in', 'whale', 'a', 'is', 'There'],
      },
    },
    speaking: [
      { id: 'sp310-1', sentence: 'I like dolphins and whales.', translationTr: 'Yunusları ve balinaları severim.', phoneticTip: '"dolphins" → DAL-finz.', focusWord: 'dolphins' },
      { id: 'sp310-2', sentence: 'There is a frog in the river.', translationTr: 'Nehirde bir kurbağa var.', phoneticTip: '"river" → Rİ-vır.', focusWord: 'river' },
      { id: 'sp310-3', sentence: 'Let’s protect our green forest.', translationTr: 'Yeşil ormanımızı koruyalım.', phoneticTip: '"forest" → FO-rıst.', focusWord: 'forest' },
      { id: 'sp310-4', sentence: 'I love colorful ladybugs and bees.', translationTr: 'Renkli uğur böceklerini ve arıları severim.', phoneticTip: '"bees" → BİİZ.', focusWord: 'bees' },
      { id: 'sp310-5', sentence: 'There are high mountains in the east.', translationTr: 'Doğuda yüksek dağlar var.', phoneticTip: '"mountains" → MAUN-tınz.', focusWord: 'mountains' },
    ],
    reading: {
      title: 'Colors of Nature',
      levelLabel: 'A1-',
      paragraphs: [
        'I love visiting the countryside with my family. There is a blue river and a green mountain behind our tent.',
        'I see a tiny red ladybird on a leaf and three green frogs jumping into the water.',
        'Nature makes everyone feel peaceful and happy!',
      ],
      glossary: [
        { word: 'countryside', tr: 'kırsal alan' },
        { word: 'tiny', tr: 'küçücük' },
        { word: 'leaf', tr: 'yaprak' },
        { word: 'peaceful', tr: 'huzurlu' },
      ],
      questions: [
        { id: 'rq310-1', question: 'Where is the tiny ladybird?', options: ['On a leaf', 'In the water', 'On the mountain'], correctIndex: 0, explanationTr: 'Bir yaprağın üstünde ("on a leaf").' },
        { id: 'rq310-2', question: 'How many frogs are there?', options: ['Two', 'Three', 'Five'], correctIndex: 1, explanationTr: 'Üç yeşil kurbağa ("three green frogs").' },
      ],
    },
    writing: {
      scramble: [
        { id: 'ws310-1', promptTr: 'Denizde bir yunus var.', correctSentence: 'There is a dolphin in the sea.', words: ['sea.', 'the', 'in', 'dolphin', 'a', 'is', 'There'] },
        { id: 'ws310-2', promptTr: 'Kurbağaları sevmem.', correctSentence: 'I don’t like frogs.', words: ['frogs.', 'like', 'don’t', 'I'] },
      ],
      translate: [
        { id: 'wt310-1', promptTr: 'Ormanda ayılar var.', acceptedAnswers: ['There are bears in the forest'], hintEn: 'There are b... in the forest.', explanationTr: 'Çoğul: There are.' },
        { id: 'wt310-2', promptTr: 'Arıları severim.', acceptedAnswers: ['I like bees'], hintEn: 'I like b...', explanationTr: '"I like bees."' },
      ],
    },
    quiz: [
      { id: 'q310-1', question: 'Which animal lives in the sea?', options: ['bear', 'whale', 'bee', 'ladybird'], correctIndex: 1, explanationTr: 'Balina ("whale") denizde yaşar.' },
      { id: 'q310-2', question: 'Hangisi "dağ" anlamına gelir?', options: ['river', 'forest', 'mountain', 'sea'], correctIndex: 2, explanationTr: '"mountain" dağ demektir.' },
      { id: 'q310-3', question: 'There _____ five bees on the flower.', options: ['is', 'are', 'am', 'be'], correctIndex: 1, explanationTr: 'Çoğul isimle "are" kullanılır.' },
      { id: 'q310-4', question: 'Which insect makes honey?', options: ['ladybird', 'frog', 'bee', 'shark'], correctIndex: 2, explanationTr: 'Bal yapan böcek arıdır ("bee").' },
    ],
  },
};
