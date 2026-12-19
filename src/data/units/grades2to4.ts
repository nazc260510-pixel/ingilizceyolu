import type { UnitContent } from '@/src/types/curriculum';

export const GRADES_2_TO_4_CONTENT: Record<string, UnitContent> = {
  'g2-u1': {
    unitId: 'g2-u1',
    grammar: {
      summary: 'Bu ünitede Türkçeye benzeyen ortak İngilizce kelimeleri ve "It is a / an..." ile nesneleri tanıtmayı öğreniyoruz.',
      rules: [
        {
          title: 'It is a / an ... (Bu bir ...dır)',
          tone: 'emerald',
          explanation: 'Tek bir nesneyi tanıtırken "It is" kullanırız. Kelime sessiz harfle başlıyorsa "a", sesli harfle (a, e, i, o, u) başlıyorsa "an" gelir.',
          formula: [
            { label: 'Özne', example: 'It', role: 'subject' },
            { label: 'Fiil', example: 'is', role: 'verb' },
            { label: 'Belirteç', example: 'a / an', role: 'aux' },
            { label: 'Nesne', example: 'balloon / ambulance', role: 'object' },
          ],
          examples: [
            { en: 'It is a balloon.', tr: 'Bu bir balon.' },
            { en: 'It is an ambulance.', tr: 'Bu bir ambulans.' },
            { en: 'It is a robot.', tr: 'Bu bir robot.' },
          ],
          tip: 'Dikkat: Sesli harf okunuşuna bakarız! "an ambulance", "an email", ama "a doctor", "a train".',
        },
        {
          title: 'What is this? (Bu nedir?)',
          tone: 'sky',
          explanation: 'Bir nesnenin ne olduğunu sormak için "What is this?" sorusunu sorarız ve "It is a/an..." diye cevap veririz.',
          formula: [
            { label: 'Soru', example: 'What', role: 'aux' },
            { label: 'Fiil', example: 'is', role: 'verb' },
            { label: 'İşaret', example: 'this?', role: 'subject' },
          ],
          examples: [
            { en: 'What is this? — It is a pizza.', tr: 'Bu nedir? — Bu bir pizza.' },
            { en: 'What is this? — It is a cake.', tr: 'Bu nedir? — Bu bir pasta.' },
          ],
        },
      ],
      dialogue: {
        title: 'Sınıfta Kelime Oyunu',
        lines: [
          { speaker: 'Ece', en: 'Look, Ali! What is this?', tr: 'Bak Ali! Bu nedir?' },
          { speaker: 'Ali', en: 'It is a kangaroo!', tr: 'Bu bir kanguru!' },
          { speaker: 'Ece', en: 'And what is that? Is it a taxi?', tr: 'Peki şu nedir? Bu bir taksi mi?' },
          { speaker: 'Ali', en: 'Yes! It is a yellow taxi.', tr: 'Evet! Bu sarı bir taksi.' },
        ],
      },
    },
    vocabulary: [
      { id: 'v21-1', en: 'ambulance', tr: 'ambulans', pronunciation: 'em-bü-lıns', category: 'Araçlar', exampleEn: 'It is an ambulance.', exampleTr: 'Bu bir ambulans.' },
      { id: 'v21-2', en: 'balloon', tr: 'balon', pronunciation: 'bı-luun', category: 'Nesneler', exampleEn: 'This is a red balloon.', exampleTr: 'Bu kırmızı bir balon.' },
      { id: 'v21-3', en: 'cake', tr: 'pasta / kek', pronunciation: 'keyk', category: 'Yiyecek', exampleEn: 'It is a birthday cake.', exampleTr: 'Bu bir doğum günü pastası.' },
      { id: 'v21-4', en: 'doctor', tr: 'doktor', pronunciation: 'dak-tır', category: 'Meslek', exampleEn: 'She is a doctor.', exampleTr: 'O bir doktor.' },
      { id: 'v21-5', en: 'gorilla', tr: 'goril', pronunciation: 'gı-ri-lı', category: 'Hayvanlar', exampleEn: 'It is a big gorilla.', exampleTr: 'Bu büyük bir goril.' },
      { id: 'v21-6', en: 'kangaroo', tr: 'kanguru', pronunciation: 'ken-gı-ruu', category: 'Hayvanlar', exampleEn: 'Look at the kangaroo.', exampleTr: 'Kanguruya bak.' },
      { id: 'v21-7', en: 'lemon', tr: 'limon', pronunciation: 'le-mın', category: 'Yiyecek', exampleEn: 'It is a yellow lemon.', exampleTr: 'Bu sarı bir limon.' },
      { id: 'v21-8', en: 'pizza', tr: 'pizza', pronunciation: 'piit-sı', category: 'Yiyecek', exampleEn: 'I like pizza.', exampleTr: 'Pizzayı severim.' },
      { id: 'v21-9', en: 'radio', tr: 'radyo', pronunciation: 'rey-di-o', category: 'Nesneler', exampleEn: 'Turn on the radio.', exampleTr: 'Radyoyu aç.' },
      { id: 'v21-10', en: 'taxi', tr: 'taksi', pronunciation: 'tek-si', category: 'Araçlar', exampleEn: 'It is a yellow taxi.', exampleTr: 'Bu sarı bir taksi.' },
      { id: 'v21-11', en: 'train', tr: 'tren', pronunciation: 'treyn', category: 'Araçlar', exampleEn: 'The train is fast.', exampleTr: 'Tren hızlıdır.' },
      { id: 'v21-12', en: 'zebra', tr: 'zebra', pronunciation: 'zi-brı', category: 'Hayvanlar', exampleEn: 'It is a black and white zebra.', exampleTr: 'Bu siyah beyaz bir zebra.' },
    ],
    matching: [
      { id: 'm21-1', left: 'balloon', right: 'balon' },
      { id: 'm21-2', left: 'doctor', right: 'doktor' },
      { id: 'm21-3', left: 'lemon', right: 'limon' },
      { id: 'm21-4', left: 'train', right: 'tren' },
      { id: 'm21-5', left: 'ambulance', right: 'ambulans' },
      { id: 'm21-6', left: 'kangaroo', right: 'kanguru' },
    ],
    fillInBlanks: [
      { id: 'fb21-1', before: 'It is', after: 'ambulance.', answer: 'an', options: ['a', 'an', 'is'], translationTr: 'Bu bir ambulans.', explanationTr: '"ambulance" sesli harfle başladığı için "an" kullanılır.' },
      { id: 'fb21-2', before: 'It is', after: 'balloon.', answer: 'a', options: ['a', 'an', 'the'], translationTr: 'Bu bir balon.', explanationTr: '"balloon" sessiz harfle (b) başladığı için "a" gelir.' },
      { id: 'fb21-3', before: 'What', after: 'this? — It is a taxi.', answer: 'is', options: ['is', 'are', 'am'], translationTr: 'Bu nedir? — Bu bir taksi.', explanationTr: 'Tekil nesneleri sorarken "is" kullanırız.' },
      { id: 'fb21-4', before: 'It is a', after: '.', answer: 'zebra', options: ['zebra', 'elephant', 'orange'], translationTr: 'Bu bir zebra.', explanationTr: '"a" belirtecinden sonra sessiz harfle başlayan "zebra" uygundur.' },
    ],
    listening: {
      title: 'Sürpriz Resim Kutusu',
      contextTr: 'Öğretmenin kutudan çıkardığı nesneleri dinle ve soruları yanıtla.',
      script: 'Hello children! Look at my box. Number one is a yellow taxi. Number two is a big birthday cake. Number three is an ambulance. And number four is a funny kangaroo!',
      scriptTr: 'Merhaba çocuklar! Kutuma bakın. Bir numara sarı bir taksi. İki numara büyük bir doğum günü pastası. Üç numara bir ambulans. Ve dört numara komik bir kanguru!',
      questions: [
        { id: 'lq21-1', question: 'What is number one?', options: ['A yellow taxi', 'A red train', 'A lemon'], correctIndex: 0, explanationTr: 'Metinde "Number one is a yellow taxi" deniyor.' },
        { id: 'lq21-2', question: 'What is number three?', options: ['A balloon', 'An ambulance', 'A radio'], correctIndex: 1, explanationTr: 'Üçüncü nesne ambulans olarak söyleniyor.' },
      ],
      orderTask: {
        id: 'lo21-1',
        audioText: 'It is a big cake.',
        translationTr: 'Bu büyük bir pasta.',
        words: ['cake.', 'is', 'It', 'big', 'a'],
      },
    },
    speaking: [
      { id: 'sp21-1', sentence: 'It is a yellow taxi.', translationTr: 'Bu sarı bir taksi.', phoneticTip: '"yellow" → YE-lov şeklinde yumuşak okunur.', focusWord: 'taxi' },
      { id: 'sp21-2', sentence: 'It is an ambulance.', translationTr: 'Bu bir ambulans.', phoneticTip: '"an ambulance" kelimelerini birbirine bağlayarak oku.', focusWord: 'ambulance' },
      { id: 'sp21-3', sentence: 'Look at the kangaroo.', translationTr: 'Kanguruya bak.', phoneticTip: '"kangaroo" kelimesinde vurgu son hecededir: ken-gı-RUU.', focusWord: 'kangaroo' },
      { id: 'sp21-4', sentence: 'It is a big red balloon.', translationTr: 'Bu büyük kırmızı bir balon.', phoneticTip: '"balloon" → ba-LUUN.', focusWord: 'balloon' },
      { id: 'sp21-5', sentence: 'I like pizza and cake.', translationTr: 'Pizza ve pastayı severim.', phoneticTip: '"pizza" → PİİT-sa.', focusWord: 'pizza' },
    ],
    reading: {
      title: 'My Word Book',
      levelLabel: 'Başlangıç · A1-',
      paragraphs: [
        'Hello! I am Elif. This is my word book. Look at the pictures!',
        'Here is a yellow taxi and a fast train. I like the train! On the next page, there is an ambulance and a doctor.',
        'At the end of my book, there is a big cake and a lemon. English words are fun!',
      ],
      glossary: [
        { word: 'word book', tr: 'kelime defteri' },
        { word: 'pictures', tr: 'resimler' },
        { word: 'yellow', tr: 'sarı' },
        { word: 'fast', tr: 'hızlı' },
        { word: 'next page', tr: 'sonraki sayfa' },
        { word: 'fun', tr: 'eğlenceli' },
      ],
      questions: [
        { id: 'rq21-1', question: 'What color is the taxi?', options: ['Yellow', 'Blue', 'Green'], correctIndex: 0, explanationTr: 'Parçada "a yellow taxi" yazıyor.' },
        { id: 'rq21-2', question: 'Who is on the next page with the ambulance?', options: ['A gorilla', 'A doctor', 'A zebra'], correctIndex: 1, explanationTr: 'Sonraki sayfada ambulans ve doktor var.' },
      ],
    },
    writing: {
      scramble: [
        { id: 'ws21-1', promptTr: 'Bu bir balon.', correctSentence: 'It is a balloon.', words: ['balloon.', 'is', 'a', 'It'] },
        { id: 'ws21-2', promptTr: 'Bu nedir?', correctSentence: 'What is this?', words: ['this?', 'What', 'is'] },
      ],
      translate: [
        { id: 'wt21-1', promptTr: 'Bu bir doktor.', acceptedAnswers: ['It is a doctor', "It's a doctor"], hintEn: 'It is a d...', explanationTr: 'Tekil nesne ve meslek tanıtırken "It is a doctor." deriz.' },
        { id: 'wt21-2', promptTr: 'Bu bir ambulans.', acceptedAnswers: ['It is an ambulance', "It's an ambulance"], hintEn: 'It is an a...', explanationTr: '"ambulance" sesli harfle başladığı için "an" gelir.' },
      ],
    },
    quiz: [
      { id: 'q21-1', question: 'It is _____ ambulance.', options: ['a', 'an', 'is', 'the'], correctIndex: 1, explanationTr: 'Sesli harfle başlayan "ambulance" kelimesinden önce "an" kullanılır.' },
      { id: 'q21-2', question: 'A: What is this?\nB: It is a _____. (limon)', options: ['lemon', 'pizza', 'radio', 'train'], correctIndex: 0, explanationTr: 'Limon kelimesinin İngilizcesi "lemon"dır.' },
      { id: 'q21-3', question: 'Which word is an animal? (Hangisi bir hayvandır?)', options: ['taxi', 'doctor', 'gorilla', 'cake'], correctIndex: 2, explanationTr: '"gorilla" (goril) bir hayvandır.' },
      { id: 'q21-4', question: 'A: What is this?\nB: _____ a balloon.', options: ['It are', 'It is', 'I am', 'You is'], correctIndex: 1, explanationTr: 'Doğru yanıt "It is a balloon." şeklindedir.' },
    ],
  },

  'g2-u2': {
    unitId: 'g2-u2',
    grammar: {
      summary: 'Yeni arkadaşlarla tanışmayı, adımızı söylemeyi ve "How are you?" sorusuna cevap vermeyi öğreniyoruz.',
      rules: [
        {
          title: 'Tanışma Kalıpları',
          tone: 'emerald',
          explanation: 'Adımızı söylerken "I am ..." ya da "My name is ..." deriz. Birinin adını sormak için "What is your name?" sorusunu kullanırız.',
          formula: [
            { label: 'İyelik', example: 'My name', role: 'subject' },
            { label: 'Fiil', example: 'is', role: 'verb' },
            { label: 'İsim', example: 'Deniz.', role: 'object' },
          ],
          examples: [
            { en: 'Hello! I am Deniz.', tr: 'Merhaba! Ben Deniz.' },
            { en: 'What is your name?', tr: 'Adın ne?' },
            { en: 'Nice to meet you!', tr: 'Tanıştığımıza memnun oldum!' },
          ],
        },
        {
          title: 'Hal Hatır Sorma (How are you?)',
          tone: 'amber',
          explanation: 'Arkadaşımıza nasıl olduğunu sormak için "How are you?" deriz.',
          examples: [
            { en: 'I am fine, thanks.', tr: 'İyiyim, teşekkürler.' },
            { en: 'I am great!', tr: 'Harikayım!' },
            { en: 'I am okay.', tr: 'Fena değilim / İyiyim.' },
          ],
          tip: 'Sabahları "Good morning", öğleden sonra "Good afternoon", akşam "Good evening", ayrılırken "Goodbye" deriz.',
        },
      ],
      dialogue: {
        title: 'Okul Bahçesinde Tanışma',
        lines: [
          { speaker: 'Maya', en: 'Hi! My name is Maya. What is your name?', tr: 'Selam! Benim adım Maya. Senin adın ne?' },
          { speaker: 'Kerem', en: 'Hello Maya! I am Kerem. How are you?', tr: 'Merhaba Maya! Ben Kerem. Nasılsın?' },
          { speaker: 'Maya', en: 'I am great, thanks! And you?', tr: 'Harikayım, teşekkürler! Ya sen?' },
          { speaker: 'Kerem', en: 'I am fine. Nice to meet you!', tr: 'İyiyim. Tanıştığımıza memnun oldum!' },
        ],
      },
    },
    vocabulary: [
      { id: 'v22-1', en: 'hello', tr: 'merhaba', pronunciation: 'he-lo', category: 'Selamlaşma', exampleEn: 'Hello, friends!', exampleTr: 'Merhaba arkadaşlar!' },
      { id: 'v22-2', en: 'hi', tr: 'selam', pronunciation: 'hay', category: 'Selamlaşma', exampleEn: 'Hi, I am Ali.', exampleTr: 'Selam, ben Ali.' },
      { id: 'v22-3', en: 'good morning', tr: 'günaydın', pronunciation: 'gud mor-ning', category: 'Selamlaşma', exampleEn: 'Good morning, teacher!', exampleTr: 'Günaydın öğretmenim!' },
      { id: 'v22-4', en: 'good afternoon', tr: 'tünaydın', pronunciation: 'gud af-tır-nuun', category: 'Selamlaşma', exampleEn: 'Good afternoon, Ece.', exampleTr: 'Tünaydın Ece.' },
      { id: 'v22-5', en: 'good evening', tr: 'iyi akşamlar', pronunciation: 'gud iiv-ning', category: 'Selamlaşma', exampleEn: 'Good evening, mom!', exampleTr: 'İyi akşamlar anne!' },
      { id: 'v22-6', en: 'goodbye', tr: 'hoşça kal', pronunciation: 'gud-bay', category: 'Vedalaşma', exampleEn: 'Goodbye, see you!', exampleTr: 'Hoşça kal, görüşürüz!' },
      { id: 'v22-7', en: 'fine', tr: 'iyi', pronunciation: 'fayn', category: 'Duygu', exampleEn: 'I am fine, thanks.', exampleTr: 'İyiyim, teşekkürler.' },
      { id: 'v22-8', en: 'great', tr: 'harika', pronunciation: 'greyt', category: 'Duygu', exampleEn: 'I am great today!', exampleTr: 'Bugün harikayım!' },
      { id: 'v22-9', en: 'okay', tr: 'idare eder / iyi', pronunciation: 'o-key', category: 'Duygu', exampleEn: 'I am okay.', exampleTr: 'İyiyim.' },
      { id: 'v22-10', en: 'name', tr: 'isim / ad', pronunciation: 'neym', category: 'Tanışma', exampleEn: 'My name is Mert.', exampleTr: 'Benim adım Mert.' },
      { id: 'v22-11', en: 'friend', tr: 'arkadaş', pronunciation: 'frend', category: 'Tanışma', exampleEn: 'You are my friend.', exampleTr: 'Sen benim arkadaşımsın.' },
      { id: 'v22-12', en: 'thank you', tr: 'teşekkür ederim', pronunciation: 'tenk yuu', category: 'Nezaket', exampleEn: 'Thank you very much!', exampleTr: 'Çok teşekkür ederim!' },
    ],
    matching: [
      { id: 'm22-1', left: 'good morning', right: 'günaydın' },
      { id: 'm22-2', left: 'goodbye', right: 'hoşça kal' },
      { id: 'm22-3', left: 'friend', right: 'arkadaş' },
      { id: 'm22-4', left: 'great', right: 'harika' },
      { id: 'm22-5', left: 'thank you', right: 'teşekkür ederim' },
      { id: 'm22-6', left: 'name', right: 'isim' },
    ],
    fillInBlanks: [
      { id: 'fb22-1', before: 'What is your', after: '? — My name is Ada.', answer: 'name', options: ['name', 'fine', 'hi'], translationTr: 'Adın ne? — Benim adım Ada.', explanationTr: 'İsim sorarken "What is your name?" kalıbını kullanırız.' },
      { id: 'fb22-2', before: 'How are', after: '? — I am fine, thanks.', answer: 'you', options: ['you', 'is', 'my'], translationTr: 'Nasılsın? — İyiyim, teşekkürler.', explanationTr: '"How are you?" doğru sorudur.' },
      { id: 'fb22-3', before: 'Good', after: ', teacher! (Sabah)', answer: 'morning', options: ['morning', 'evening', 'goodbye'], translationTr: 'Günaydın öğretmenim!', explanationTr: 'Sabahları "Good morning" deriz.' },
      { id: 'fb22-4', before: 'I am', after: ', thank you!', answer: 'great', options: ['great', 'name', 'hello'], translationTr: 'Harikayım, teşekkür ederim!', explanationTr: '"I am" sonrasında duygu bildiren "great" uygundur.' },
    ],
    listening: {
      title: 'Yeni Arkadaşım Leo',
      contextTr: 'İki arkadaşın sabah konuşmasını dinle.',
      script: 'Good morning! My name is Leo. I am fine today. This is my friend Sara. She is great. Goodbye, see you tomorrow!',
      scriptTr: 'Günaydın! Benim adım Leo. Bugün iyiyim. Bu benim arkadaşım Sara. O harika. Hoşça kal, yarın görüşürüz!',
      questions: [
        { id: 'lq22-1', question: 'What is the boy’s name?', options: ['Leo', 'Ali', 'Tom'], correctIndex: 0, explanationTr: 'Metinde "My name is Leo" diyor.' },
        { id: 'lq22-2', question: 'How is Sara?', options: ['Great', 'Bad', 'Sad'], correctIndex: 0, explanationTr: 'Metinde "She is great" ifadesi geçiyor.' },
      ],
      orderTask: {
        id: 'lo22-1',
        audioText: 'Nice to meet you!',
        translationTr: 'Tanıştığımıza memnun oldum!',
        words: ['you!', 'meet', 'Nice', 'to'],
      },
    },
    speaking: [
      { id: 'sp22-1', sentence: 'Hello, what is your name?', translationTr: 'Merhaba, adın ne?', phoneticTip: '"what is" akıcı söylenince "vat iz" gibi duyulur.', focusWord: 'name' },
      { id: 'sp22-2', sentence: 'I am fine, thank you.', translationTr: 'İyiyim, teşekkür ederim.', phoneticTip: '"thank" başındaki "th" sesini dilini dişine dokundurarak çıkar.', focusWord: 'thank' },
      { id: 'sp22-3', sentence: 'Nice to meet you.', translationTr: 'Tanıştığımıza memnun oldum.', phoneticTip: '"nice" → NAYS, "meet" → MİİT şeklinde uzun okunur.', focusWord: 'meet' },
      { id: 'sp22-4', sentence: 'Good morning, my friend!', translationTr: 'Günaydın arkadaşım!', phoneticTip: '"morning" → MOR-ning.', focusWord: 'morning' },
      { id: 'sp22-5', sentence: 'Goodbye! See you tomorrow.', translationTr: 'Hoşça kal! Yarın görüşürüz.', phoneticTip: '"tomorrow" → tu-MA-rov.', focusWord: 'tomorrow' },
    ],
    reading: {
      title: 'New Friends at School',
      levelLabel: 'Başlangıç · A1-',
      paragraphs: [
        'Good morning! Today is Monday. Ali meets a new friend at school.',
        'Ali says, "Hi! I am Ali. What is your name?" The girl smiles and says, "Hello! My name is Defne."',
        '"How are you, Defne?" asks Ali. "I am great, thanks! Nice to meet you!"',
      ],
      glossary: [
        { word: 'today', tr: 'bugün' },
        { word: 'meets', tr: 'tanışır' },
        { word: 'new friend', tr: 'yeni arkadaş' },
        { word: 'smiles', tr: 'gülümser' },
        { word: 'asks', tr: 'sorar' },
      ],
      questions: [
        { id: 'rq22-1', question: 'What is the girl’s name?', options: ['Defne', 'Ece', 'Maya'], correctIndex: 0, explanationTr: 'Kız "My name is Defne" diyor.' },
        { id: 'rq22-2', question: 'How is Defne?', options: ['Great', 'Tired', 'Angry'], correctIndex: 0, explanationTr: 'Defne "I am great, thanks!" diye cevap veriyor.' },
      ],
    },
    writing: {
      scramble: [
        { id: 'ws22-1', promptTr: 'Benim adım Ali.', correctSentence: 'My name is Ali.', words: ['Ali.', 'name', 'My', 'is'] },
        { id: 'ws22-2', promptTr: 'İyiyim, teşekkürler.', correctSentence: 'I am fine, thanks.', words: ['thanks.', 'am', 'I', 'fine,'] },
      ],
      translate: [
        { id: 'wt22-1', promptTr: 'Adın ne?', acceptedAnswers: ['What is your name', "What's your name"], hintEn: 'What is your n...?', explanationTr: 'Birinin adını sormak için "What is your name?" kullanırız.' },
        { id: 'wt22-2', promptTr: 'Günaydın!', acceptedAnswers: ['Good morning'], hintEn: 'Good m...', explanationTr: 'Sabah selamlaşması "Good morning!" şeklindedir.' },
      ],
    },
    quiz: [
      { id: 'q22-1', question: 'A: How are you?\nB: _____', options: ['My name is Ece.', 'I am fine, thanks.', 'Goodbye.', 'It is a cake.'], correctIndex: 1, explanationTr: '"Nasılsın?" sorusuna "I am fine, thanks." cevabı verilir.' },
      { id: 'q22-2', question: 'A: _____ is your name?\nB: I am Mert.', options: ['How', 'Who', 'What', 'It'], correctIndex: 2, explanationTr: 'İsim sorarken "What" soru kelimesi kullanılır.' },
      { id: 'q22-3', question: 'Okuldan ayrılırken hangisini söyleriz?', options: ['Good morning', 'Goodbye', 'Nice to meet you', 'Hello'], correctIndex: 1, explanationTr: 'Ayrılırken "Goodbye" (hoşça kal) denir.' },
      { id: 'q22-4', question: 'A: Nice to meet you!\nB: _____', options: ['Good night.', 'Me too! Nice to meet you.', 'It is a taxi.', 'I am five.'], correctIndex: 1, explanationTr: 'Tanışma ifadesine "Nice to meet you, too." ile karşılık verilir.' },
    ],
  },

  'g3-u1': {
    unitId: 'g3-u1',
    grammar: {
      summary: 'İngilizce alfabeyi harf harf kodlamayı (spell), 1-20 arası sayıları ve gün içi selamlaşmaları öğreniyoruz.',
      rules: [
        {
          title: 'Spell your name! (Adını kodla)',
          tone: 'sky',
          explanation: 'Bir ismin nasıl yazıldığını sormak için "How do you spell it?" veya "Spell your name, please." kalıbını kullanırız.',
          formula: [
            { label: 'Soru', example: 'How', role: 'aux' },
            { label: 'Yardımcı', example: 'do you', role: 'subject' },
            { label: 'Fiil', example: 'spell', role: 'verb' },
            { label: 'Nesne', example: 'your name?', role: 'object' },
          ],
          examples: [
            { en: 'Spell your name, please. — E-L-İ-F.', tr: 'Lütfen adını harf harf söyle.' },
            { en: 'How do you spell "book"? — B-O-O-K.', tr: '"Book" nasıl yazılır?' },
          ],
        },
        {
          title: 'Yaş Sorma ve 1-20 Sayılar',
          tone: 'emerald',
          explanation: 'Birinin yaşını sormak için "How old are you?" sorusunu sorarız.',
          examples: [
            { en: 'How old are you? — I am nine years old.', tr: 'Kaç yaşındasın? — Dokuz yaşındayım.' },
            { en: 'I am ten.', tr: 'Ben on yaşındayım.' },
          ],
          tip: '13-19 arası sayılar "-teen" ile biter: thirteen, fourteen, fifteen, sixteen, seventeen, eighteen, nineteen.',
        },
      ],
      dialogue: {
        title: 'Kütüphane Kaydı',
        lines: [
          { speaker: 'Officer', en: 'Good afternoon! What is your name?', tr: 'Tünaydın! Adın ne?' },
          { speaker: 'Cem', en: 'My name is Cem.', tr: 'Benim adım Cem.' },
          { speaker: 'Officer', en: 'Spell your name, please.', tr: 'Lütfen adını kodlar mısın?' },
          { speaker: 'Cem', en: 'C - E - M. And I am nine years old.', tr: 'C - E - M. Ve dokuz yaşındayım.' },
        ],
      },
    },
    vocabulary: [
      { id: 'v31-1', en: 'eleven', tr: 'on bir', pronunciation: 'i-le-vın', category: 'Sayılar', exampleEn: 'I have eleven pencils.', exampleTr: 'On bir kalemim var.' },
      { id: 'v31-2', en: 'twelve', tr: 'on iki', pronunciation: 'tvelv', category: 'Sayılar', exampleEn: 'There are twelve stars.', exampleTr: 'On iki yıldız var.' },
      { id: 'v31-3', en: 'fifteen', tr: 'on beş', pronunciation: 'fif-tiin', category: 'Sayılar', exampleEn: 'She is fifteen.', exampleTr: 'O on beş yaşında.' },
      { id: 'v31-4', en: 'twenty', tr: 'yirmi', pronunciation: 'tven-ti', category: 'Sayılar', exampleEn: 'Count to twenty!', exampleTr: 'Yirmiye kadar say!' },
      { id: 'v31-5', en: 'spell', tr: 'harf harf söylemek', pronunciation: 'spel', category: 'Fiil', exampleEn: 'Spell your name, please.', exampleTr: 'Adını kodla lütfen.' },
      { id: 'v31-6', en: 'good night', tr: 'iyi geceler', pronunciation: 'gud nayt', category: 'Selamlaşma', exampleEn: 'Good night, sleep well.', exampleTr: 'İyi geceler, iyi uykular.' },
      { id: 'v31-7', en: 'see you soon', tr: 'yakında görüşürüz', pronunciation: 'sii yuu suun', category: 'Vedalaşma', exampleEn: 'Bye! See you soon.', exampleTr: 'Hoşça kal! Yakında görüşürüz.' },
      { id: 'v31-8', en: 'take care', tr: 'kendine iyi bak', pronunciation: 'teyk ker', category: 'Vedalaşma', exampleEn: 'Take care, my friend!', exampleTr: 'Kendine iyi bak arkadaşım!' },
      { id: 'v31-9', en: 'student', tr: 'öğrenci', pronunciation: 'styu-dınt', category: 'Okul', exampleEn: 'I am a student.', exampleTr: 'Ben bir öğrenciyim.' },
      { id: 'v31-10', en: 'alphabet', tr: 'alfabe', pronunciation: 'el-fı-bet', category: 'Okul', exampleEn: 'Let’s sing the alphabet.', exampleTr: 'Alfabeyi söyleyelim.' },
    ],
    matching: [
      { id: 'm31-1', left: 'eleven', right: 'on bir' },
      { id: 'm31-2', left: 'fifteen', right: 'on beş' },
      { id: 'm31-3', left: 'twenty', right: 'yirmi' },
      { id: 'm31-4', left: 'spell', right: 'harf harf söylemek' },
      { id: 'm31-5', left: 'take care', right: 'kendine iyi bak' },
      { id: 'm31-6', left: 'student', right: 'öğrenci' },
    ],
    fillInBlanks: [
      { id: 'fb31-1', before: 'How', after: 'are you? — I am eight.', answer: 'old', options: ['old', 'name', 'spell'], translationTr: 'Kaç yaşındasın? — Sekiz.', explanationTr: 'Yaş sormak için "How old are you?" kullanılır.' },
      { id: 'fb31-2', before: 'Ten + five =', after: '.', answer: 'fifteen', options: ['fourteen', 'fifteen', 'twelve'], translationTr: 'On + beş = on beş.', explanationTr: '10 + 5 = 15 (fifteen).' },
      { id: 'fb31-3', before: 'Good', after: '! I am going to bed.', answer: 'night', options: ['night', 'morning', 'afternoon'], translationTr: 'İyi geceler! Yatmaya gidiyorum.', explanationTr: 'Uyumadan önce "Good night" denir.' },
      { id: 'fb31-4', before: 'Please', after: 'your name.', answer: 'spell', options: ['spell', 'twenty', 'student'], translationTr: 'Lütfen adını kodla.', explanationTr: '"spell" harf harf söylemek anlamına gelir.' },
    ],
    listening: {
      title: 'Doğum Günü Daveti',
      contextTr: 'Konuşmayı dinle ve yaş ile sayı bilgilerini yakala.',
      script: 'Hi! My name is Bora. B - O - R - A. I am nine years old today! There are fifteen balloons and twenty cupcakes at my party. See you soon!',
      scriptTr: 'Selam! Benim adım Bora. B - O - R - A. Bugün dokuz yaşındayım! Partimde on beş balon ve yirmi kapkek var. Yakında görüşürüz!',
      questions: [
        { id: 'lq31-1', question: 'How old is Bora?', options: ['Eight', 'Nine', 'Twelve'], correctIndex: 1, explanationTr: 'Bora "I am nine years old" diyor.' },
        { id: 'lq31-2', question: 'How many cupcakes are there?', options: ['Fifteen', 'Twenty', 'Eleven'], correctIndex: 1, explanationTr: 'Metinde "twenty cupcakes" deniyor.' },
      ],
      orderTask: {
        id: 'lo31-1',
        audioText: 'Spell your name, please.',
        translationTr: 'Lütfen adını harf harf söyle.',
        words: ['please.', 'name,', 'Spell', 'your'],
      },
    },
    speaking: [
      { id: 'sp31-1', sentence: 'How old are you?', translationTr: 'Kaç yaşındasın?', phoneticTip: '"How old" kelimelerini akıcı bağla.', focusWord: 'old' },
      { id: 'sp31-2', sentence: 'I am nine years old.', translationTr: 'Dokuz yaşındayım.', phoneticTip: '"years" sonundaki s yumuşak z gibi duyulur.', focusWord: 'nine' },
      { id: 'sp31-3', sentence: 'Take care, see you soon!', translationTr: 'Kendine iyi bak, yakında görüşürüz!', phoneticTip: '"soon" → SUUN şeklinde uzun oku.', focusWord: 'soon' },
      { id: 'sp31-4', sentence: 'Spell your name, please.', translationTr: 'Lütfen adını harf harf kodla.', phoneticTip: '"spell" → SPEL.', focusWord: 'spell' },
      { id: 'sp31-5', sentence: 'Have a nice weekend!', translationTr: 'İyi hafta sonları!', phoneticTip: '"weekend" → VİİK-end.', focusWord: 'weekend' },
    ],
    reading: {
      title: 'First Day of School',
      levelLabel: 'A1-',
      paragraphs: [
        'Good morning! Today is the first day of Grade 3. Everyone is happy.',
        'My teacher says, "Hello! I am Ms. Kaya. Spell your name and say your age!"',
        'I stand up and say, "I am Zeynep. Z-E-Y-N-E-P. I am eight years old. Nice to meet you!"',
      ],
      glossary: [
        { word: 'first day', tr: 'ilk gün' },
        { word: 'everyone', tr: 'herkes' },
        { word: 'age', tr: 'yaş' },
        { word: 'stand up', tr: 'ayağa kalkmak' },
      ],
      questions: [
        { id: 'rq31-1', question: 'Who is the teacher?', options: ['Ms. Kaya', 'Mr. Ali', 'Ms. Ece'], correctIndex: 0, explanationTr: 'Öğretmen "I am Ms. Kaya" diyor.' },
        { id: 'rq31-2', question: 'How old is Zeynep?', options: ['Seven', 'Eight', 'Ten'], correctIndex: 1, explanationTr: 'Zeynep "I am eight years old" diyor.' },
      ],
    },
    writing: {
      scramble: [
        { id: 'ws31-1', promptTr: 'Kaç yaşındasın?', correctSentence: 'How old are you?', words: ['you?', 'are', 'old', 'How'] },
        { id: 'ws31-2', promptTr: 'Ben bir öğrenciyim.', correctSentence: 'I am a student.', words: ['student.', 'a', 'I', 'am'] },
      ],
      translate: [
        { id: 'wt31-1', promptTr: 'İyi geceler.', acceptedAnswers: ['Good night'], hintEn: 'Good n...', explanationTr: 'Gece yatarken "Good night." denir.' },
        { id: 'wt31-2', promptTr: 'Ben on yaşındayım.', acceptedAnswers: ['I am ten', 'I am ten years old', "I'm ten", "I'm ten years old"], hintEn: 'I am t... years old.', explanationTr: 'Yaş söylerken "I am ten (years old)." kalıbı kullanılır.' },
      ],
    },
    quiz: [
      { id: 'q31-1', question: 'Twelve + eight = _____', options: ['eighteen', 'nineteen', 'twenty', 'fifteen'], correctIndex: 2, explanationTr: '12 + 8 = 20 (twenty).' },
      { id: 'q31-2', question: 'A: Spell your name, please.\nB: _____', options: ['M-E-R-T', 'I am fine', 'Good morning', 'I am nine'], correctIndex: 0, explanationTr: 'Kodlama (spell) istendiğinde harf harf söylenir.' },
      { id: 'q31-3', question: 'A: How old are you?\nB: _____', options: ['I am great.', 'I am nine years old.', 'My name is Ali.', 'See you soon.'], correctIndex: 1, explanationTr: 'Yaş sorusuna sayı ile cevap verilir.' },
      { id: 'q31-4', question: 'Hangisi bir vedalaşma ifadesidir?', options: ['Good morning', 'Take care', 'Hello', 'Welcome'], correctIndex: 1, explanationTr: '"Take care" (kendine iyi bak) vedalaşırken söylenir.' },
    ],
  },

  'g3-u2': {
    unitId: 'g3-u2',
    grammar: {
      summary: 'Aile bireylerimizi tanıtmayı ve "Who is he / she?" (O kim?) sorusunu cevaplamayı öğreniyoruz.',
      rules: [
        {
          title: 'Who is he / she? (O kim?)',
          tone: 'sky',
          explanation: 'Erkekler için "he", kadınlar/kızlar için "she" kullanırız. "Who" soru kelimesi "kim" demektir.',
          formula: [
            { label: 'Soru', example: 'Who', role: 'aux' },
            { label: 'Fiil', example: 'is', role: 'verb' },
            { label: 'Özne', example: 'she / he?', role: 'subject' },
          ],
          examples: [
            { en: 'Who is she? — She is my mother.', tr: 'O kim? — O benim annem.' },
            { en: 'Who is he? — He is my brother.', tr: 'O kim? — O benim erkek kardeşim.' },
          ],
          tip: '"This is my..." (Bu benim...) ile aile üyelerini arkadaşımıza tanıtabiliriz.',
        },
      ],
      dialogue: {
        title: 'Aile Albümü',
        lines: [
          { speaker: 'Deniz', en: 'Look at this photo! This is my family.', tr: 'Bu fotoğrafa bak! Bu benim ailem.' },
          { speaker: 'Efe', en: 'Who is he?', tr: 'O kim?' },
          { speaker: 'Deniz', en: 'He is my grandfather. He is very kind.', tr: 'O benim dedem. Çok naziktir.' },
          { speaker: 'Efe', en: 'And who is this little girl?', tr: 'Peki bu küçük kız kim?' },
          { speaker: 'Deniz', en: 'She is my sister, Ela.', tr: 'O benim kız kardeşim, Ela.' },
        ],
      },
    },
    vocabulary: [
      { id: 'v32-1', en: 'mother', tr: 'anne', pronunciation: 'ma-dır', category: 'Aile', exampleEn: 'She is my mother.', exampleTr: 'O benim annem.' },
      { id: 'v32-2', en: 'father', tr: 'baba', pronunciation: 'fa-dır', category: 'Aile', exampleEn: 'He is my father.', exampleTr: 'O benim babam.' },
      { id: 'v32-3', en: 'sister', tr: 'kız kardeş', pronunciation: 'sis-tır', category: 'Aile', exampleEn: 'My sister is six.', exampleTr: 'Kız kardeşim altı yaşında.' },
      { id: 'v32-4', en: 'brother', tr: 'erkek kardeş', pronunciation: 'bra-dır', category: 'Aile', exampleEn: 'He is my brother.', exampleTr: 'O benim erkek kardeşim.' },
      { id: 'v32-5', en: 'grandfather', tr: 'dede', pronunciation: 'grend-fa-dır', category: 'Aile', exampleEn: 'I love my grandfather.', exampleTr: 'Dedemi severim.' },
      { id: 'v32-6', en: 'grandmother', tr: 'büyükanne / nine', pronunciation: 'grend-ma-dır', category: 'Aile', exampleEn: 'My grandmother makes cake.', exampleTr: 'Büyükannem pasta yapar.' },
      { id: 'v32-7', en: 'uncle', tr: 'amca / dayı', pronunciation: 'an-kıl', category: 'Akraba', exampleEn: 'He is my uncle.', exampleTr: 'O benim amcam.' },
      { id: 'v32-8', en: 'aunt', tr: 'teyze / hala', pronunciation: 'aant', category: 'Akraba', exampleEn: 'She is my aunt.', exampleTr: 'O benim teyzem.' },
      { id: 'v32-9', en: 'cousin', tr: 'kuzen', pronunciation: 'ka-zın', category: 'Akraba', exampleEn: 'We play with my cousin.', exampleTr: 'Kuzenimle oynarız.' },
      { id: 'v32-10', en: 'baby', tr: 'bebek', pronunciation: 'bey-bi', category: 'Aile', exampleEn: 'This is my baby sister.', exampleTr: 'Bu benim bebek kız kardeşim.' },
    ],
    matching: [
      { id: 'm32-1', left: 'mother', right: 'anne' },
      { id: 'm32-2', left: 'grandfather', right: 'dede' },
      { id: 'm32-3', left: 'uncle', right: 'amca / dayı' },
      { id: 'm32-4', left: 'aunt', right: 'teyze / hala' },
      { id: 'm32-5', left: 'cousin', right: 'kuzen' },
      { id: 'm32-6', left: 'sister', right: 'kız kardeş' },
    ],
    fillInBlanks: [
      { id: 'fb32-1', before: 'Who is', after: '? — She is my aunt.', answer: 'she', options: ['he', 'she', 'it'], translationTr: 'O kim? — O benim teyzem.', explanationTr: '"aunt" kadın olduğu için "she" kullanılır.' },
      { id: 'fb32-2', before: 'He is my', after: '.', answer: 'uncle', options: ['uncle', 'sister', 'mother'], translationTr: 'O benim amcam.', explanationTr: '"He" erkekler için kullanılır, bu yüzden "uncle" doğrudur.' },
      { id: 'fb32-3', before: '', after: 'is he? — He is my brother.', answer: 'Who', options: ['Who', 'What', 'How'], translationTr: 'O kim? — O benim erkek kardeşim.', explanationTr: 'İnsanları sorarken "Who" (kim) kullanılır.' },
      { id: 'fb32-4', before: 'This is my', after: 'family.', answer: 'big', options: ['big', 'she', 'who'], translationTr: 'Bu benim büyük ailem.', explanationTr: '"family" ismini niteleyen sıfat "big" (büyük) olmalıdır.' },
    ],
    listening: {
      title: 'Arda’nın Ailesi',
      contextTr: 'Arda’nın ailesini tanıttığı kısa metni dinle.',
      script: 'Hi! I am Arda. There are five people in my family: my mother, my father, my big sister, my baby brother, and me. My grandfather and grandmother live near our house.',
      scriptTr: 'Selam! Ben Arda. Ailemde beş kişi var: annem, babam, ablam, bebek erkek kardeşim ve ben. Dedem ve büyükannem evimizin yakınında yaşıyor.',
      questions: [
        { id: 'lq32-1', question: 'How many people are in Arda’s family?', options: ['Four', 'Five', 'Six'], correctIndex: 1, explanationTr: 'Metinde "There are five people" deniyor.' },
        { id: 'lq32-2', question: 'Who is the baby?', options: ['His sister', 'His brother', 'His cousin'], correctIndex: 1, explanationTr: 'Metinde "my baby brother" ifadesi var.' },
      ],
      orderTask: {
        id: 'lo32-1',
        audioText: 'She is my grandmother.',
        translationTr: 'O benim büyükannem.',
        words: ['grandmother.', 'my', 'is', 'She'],
      },
    },
    speaking: [
      { id: 'sp32-1', sentence: 'Who is he? He is my father.', translationTr: 'O kim? O benim babam.', phoneticTip: '"father" → FA-dır şeklinde okunur.', focusWord: 'father' },
      { id: 'sp32-2', sentence: 'This is my happy family.', translationTr: 'Bu benim mutlu ailem.', phoneticTip: '"family" → FEM-ı-li gibi üç kısa heceyle söyle.', focusWord: 'family' },
      { id: 'sp32-3', sentence: 'She is my little sister.', translationTr: 'O benim küçük kız kardeşim.', phoneticTip: '"little" → Lİ-tıl.', focusWord: 'sister' },
      { id: 'sp32-4', sentence: 'She is my kind grandmother.', translationTr: 'O benim nazik büyükannem.', phoneticTip: '"grandmother" → GREND-ma-dır.', focusWord: 'grandmother' },
      { id: 'sp32-5', sentence: 'My brother is very tall.', translationTr: 'Erkek kardeşim çok uzundur.', phoneticTip: '"brother" → BRA-dır.', focusWord: 'brother' },
    ],
    reading: {
      title: 'Sunday Picnic',
      levelLabel: 'A1-',
      paragraphs: [
        'On Sunday, my family goes to the park. My father brings sandwiches and my mother brings juice.',
        'My uncle and aunt come too. I play ball with my cousin, Emre. My grandmother sits under a big tree with my grandfather.',
        'I love my family very much!',
      ],
      glossary: [
        { word: 'brings', tr: 'getirir' },
        { word: 'juice', tr: 'meyve suyu' },
        { word: 'too', tr: 'de / da' },
        { word: 'under', tr: 'altında' },
        { word: 'tree', tr: 'ağaç' },
      ],
      questions: [
        { id: 'rq32-1', question: 'Who brings juice?', options: ['Father', 'Mother', 'Uncle'], correctIndex: 1, explanationTr: '"my mother brings juice" yazıyor.' },
        { id: 'rq32-2', question: 'Who does the writer play ball with?', options: ['Cousin Emre', 'Baby brother', 'Grandfather'], correctIndex: 0, explanationTr: 'Yazar kuzeni Emre ile top oynuyor.' },
      ],
    },
    writing: {
      scramble: [
        { id: 'ws32-1', promptTr: 'O benim annem.', correctSentence: 'She is my mother.', words: ['mother.', 'my', 'She', 'is'] },
        { id: 'ws32-2', promptTr: 'Bu benim dedem.', correctSentence: 'This is my grandfather.', words: ['grandfather.', 'is', 'This', 'my'] },
      ],
      translate: [
        { id: 'wt32-1', promptTr: 'O kim? (Erkek)', acceptedAnswers: ['Who is he', "Who's he"], hintEn: 'Who is h...?', explanationTr: 'Erkek biri için "Who is he?" sorarız.' },
        { id: 'wt32-2', promptTr: 'O benim kız kardeşim.', acceptedAnswers: ['She is my sister', "She's my sister"], hintEn: 'She is my s...', explanationTr: 'Doğru çeviri "She is my sister."dır.' },
      ],
    },
    quiz: [
      { id: 'q32-1', question: 'A: Who is _____?\nB: She is my mother.', options: ['he', 'she', 'it', 'you'], correctIndex: 1, explanationTr: 'Cevap "She is..." olduğu için soru da "Who is she?" olmalıdır.' },
      { id: 'q32-2', question: 'My father’s father is my _____. (Babamın babası benim ...)', options: ['uncle', 'brother', 'grandfather', 'cousin'], correctIndex: 2, explanationTr: 'Babanın babası "grandfather" (dede) olur.' },
      { id: 'q32-3', question: 'Which word is different? (Hangisi farklı?)', options: ['mother', 'sister', 'aunt', 'brother'], correctIndex: 3, explanationTr: 'Diğerleri kadın aile üyeleri iken "brother" erkektir.' },
      { id: 'q32-4', question: 'A: This is my cousin.\nB: _____', options: ['Nice to meet you!', 'Good night.', 'Spell it.', 'I am ten.'], correctIndex: 0, explanationTr: 'Biriyle tanıştırıldığımızda "Nice to meet you!" deriz.' },
    ],
  },

  'g4-u1': {
    unitId: 'g4-u1',
    grammar: {
      summary: 'Sınıfta kibar bir şekilde izin istemeyi ("May I...?"), rica etmeyi ve sınıf yönergelerini öğreniyoruz.',
      rules: [
        {
          title: 'May I ...? (İzin İsteme)',
          tone: 'amber',
          explanation: 'Öğretmenden nazikçe izin isterken "May I + fiil...?" kalıbını kullanırız.',
          formula: [
            { label: 'İzin', example: 'May', role: 'aux' },
            { label: 'Özne', example: 'I', role: 'subject' },
            { label: 'Fiil', example: 'come in / open', role: 'verb' },
            { label: 'Nesne', example: 'the window?', role: 'object' },
          ],
          examples: [
            { en: 'May I come in?', tr: 'İçeri girebilir miyim?' },
            { en: 'May I open the window?', tr: 'Pencereyi açabilir miyim?' },
            { en: 'Yes, you may. / Sure, of course.', tr: 'Evet, girebilirsin / Tabii ki.' },
          ],
          tip: 'Kibarca "hayır" demek için "Sorry, not right now." (Üzgünüm, şimdi değil.) ifadesini kullanabilirsin.',
        },
        {
          title: 'Give me ..., please! (Rica Etme)',
          tone: 'emerald',
          explanation: 'Arkadaşımızdan bir sınıf eşyası isterken sonuna mutlaka "please" ekleriz.',
          examples: [
            { en: 'Give me the pencil, please.', tr: 'Lütfen bana kalemi ver.' },
            { en: 'Here you are. — Thank you!', tr: 'Buyur. — Teşekkür ederim!' },
          ],
        },
      ],
      dialogue: {
        title: 'Sınıfta İzin İsteme',
        lines: [
          { speaker: 'Tuna', en: 'May I come in, teacher?', tr: 'İçeri girebilir miyim öğretmenim?' },
          { speaker: 'Teacher', en: 'Yes, you may. Sit down, please.', tr: 'Evet, girebilirsin. Lütfen otur.' },
          { speaker: 'Tuna', en: 'Thank you! Can you give me a sharpener, Ela?', tr: 'Teşekkürler! Bana kalemtıraş verir misin Ela?' },
          { speaker: 'Ela', en: 'Sure, here you are.', tr: 'Tabii, buyur.' },
        ],
      },
    },
    vocabulary: [
      { id: 'v41-1', en: 'sharpener', tr: 'kalemtıraş', pronunciation: 'şarp-nır', category: 'Eşya', exampleEn: 'Give me the sharpener, please.', exampleTr: 'Bana kalemtıraşı ver lütfen.' },
      { id: 'v41-2', en: 'eraser', tr: 'silgi', pronunciation: 'i-rey-zır', category: 'Eşya', exampleEn: 'May I borrow your eraser?', exampleTr: 'Silgini ödünç alabilir miyim?' },
      { id: 'v41-3', en: 'ruler', tr: 'cetvel', pronunciation: 'ruu-lır', category: 'Eşya', exampleEn: 'The ruler is in my bag.', exampleTr: 'Cetvel çantamda.' },
      { id: 'v41-4', en: 'be quiet', tr: 'sessiz ol', pronunciation: 'bi kvay-ıt', category: 'Yönerge', exampleEn: 'Be quiet, please!', exampleTr: 'Lütfen sessiz olun!' },
      { id: 'v41-5', en: 'come in', tr: 'içeri gelmek', pronunciation: 'kam in', category: 'Yönerge', exampleEn: 'May I come in?', exampleTr: 'İçeri girebilir miyim?' },
      { id: 'v41-6', en: 'open the window', tr: 'pencereyi açmak', pronunciation: 'o-pın dı vin-do', category: 'Yönerge', exampleEn: 'Open the window, please.', exampleTr: 'Lütfen pencereyi aç.' },
      { id: 'v41-7', en: 'clean the board', tr: 'tahtayı silmek', pronunciation: 'kliin dı bord', category: 'Yönerge', exampleEn: 'Clean the board, please.', exampleTr: 'Lütfen tahtayı sil.' },
      { id: 'v41-8', en: 'here you are', tr: 'buyur / işte burada', pronunciation: 'hiır yuu ar', category: 'İfade', exampleEn: 'Sure, here you are.', exampleTr: 'Tabii, buyur.' },
      { id: 'v41-9', en: 'say that again', tr: 'tekrar söyler misin', pronunciation: 'sey det ı-gen', category: 'İfade', exampleEn: 'Say that again, please.', exampleTr: 'Lütfen tekrar söyle.' },
      { id: 'v41-10', en: 'fifty', tr: 'elli', pronunciation: 'fif-ti', category: 'Sayı', exampleEn: 'Count up to fifty.', exampleTr: 'Elliye kadar say.' },
    ],
    matching: [
      { id: 'm41-1', left: 'sharpener', right: 'kalemtıraş' },
      { id: 'm41-2', left: 'eraser', right: 'silgi' },
      { id: 'm41-3', left: 'ruler', right: 'cetvel' },
      { id: 'm41-4', left: 'be quiet', right: 'sessiz ol' },
      { id: 'm41-5', left: 'clean the board', right: 'tahtayı silmek' },
      { id: 'm41-6', left: 'here you are', right: 'buyur' },
    ],
    fillInBlanks: [
      { id: 'fb41-1', before: '', after: 'I open the door?', answer: 'May', options: ['May', 'Do', 'Am'], translationTr: 'Kapıyı açabilir miyim?', explanationTr: 'İzin isterken "May I ...?" kalıbını kullanırız.' },
      { id: 'fb41-2', before: 'Give me the pencil,', after: '.', answer: 'please', options: ['please', 'sorry', 'quiet'], translationTr: 'Bana kalemi ver lütfen.', explanationTr: 'Kibar rica cümlelerinin sonuna "please" gelir.' },
      { id: 'fb41-3', before: 'Here you', after: '.', answer: 'are', options: ['are', 'is', 'am'], translationTr: 'Buyur / işte burada.', explanationTr: '"Here you are" sabit bir nezaket kalıbıdır.' },
      { id: 'fb41-4', before: 'Clean the', after: ', please.', answer: 'board', options: ['board', 'fifty', 'quiet'], translationTr: 'Lütfen tahtayı sil.', explanationTr: '"clean the board" tahtayı silmek demektir.' },
    ],
    listening: {
      title: 'İngilizce Dersinde Kurallar',
      contextTr: 'Öğretmenin sınıf kurallarını dinle ve soruları yanıtla.',
      script: 'Good morning, class! Please be quiet and open your books to page thirty-five. Deniz, can you clean the board, please? Yes, thank you! If you need an eraser or a ruler, just ask politely.',
      scriptTr: 'Günaydın sınıf! Lütfen sessiz olun ve kitaplarınızın otuz beşinci sayfasını açın. Deniz, tahtayı silebilir misin lütfen? Evet, teşekkürler! Silgiye veya cetvele ihtiyacınız olursa kibarca isteyin.',
      questions: [
        { id: 'lq41-1', question: 'Which page should students open?', options: ['Page 25', 'Page 35', 'Page 50'], correctIndex: 1, explanationTr: 'Öğretmen "page thirty-five" (35) diyor.' },
        { id: 'lq41-2', question: 'What does Deniz do?', options: ['Opens the window', 'Cleans the board', 'Gives a ruler'], correctIndex: 1, explanationTr: 'Öğretmen Deniz’den tahtayı silmesini istiyor.' },
      ],
      orderTask: {
        id: 'lo41-1',
        audioText: 'May I open the window?',
        translationTr: 'Pencereyi açabilir miyim?',
        words: ['window?', 'I', 'the', 'open', 'May'],
      },
    },
    speaking: [
      { id: 'sp41-1', sentence: 'May I come in, please?', translationTr: 'İçeri girebilir miyim lütfen?', phoneticTip: '"come in" → kam-in şeklinde tek akışta oku.', focusWord: 'come' },
      { id: 'sp41-2', sentence: 'Give me the sharpener, please.', translationTr: 'Bana kalemtıraşı ver lütfen.', phoneticTip: '"sharpener" kelimesinde ilk hece vurgulu: ŞARP-nır.', focusWord: 'sharpener' },
      { id: 'sp41-3', sentence: 'Say that again, please.', translationTr: 'Lütfen bunu tekrar söyle.', phoneticTip: '"again" → ı-GEN.', focusWord: 'again' },
      { id: 'sp41-4', sentence: 'Be quiet and listen to the teacher.', translationTr: 'Sessiz ol ve öğretmeni dinle.', phoneticTip: '"quiet" → KU-a-yıt.', focusWord: 'quiet' },
      { id: 'sp41-5', sentence: 'Turn on the lights, please.', translationTr: 'Lütfen ışıkları aç.', phoneticTip: '"lights" → LAYTS.', focusWord: 'lights' },
    ],
    reading: {
      title: 'Our Classroom Rules',
      levelLabel: 'A1',
      paragraphs: [
        'We have clear rules in class 4-A. First, we raise our hands before speaking and say "May I speak?"',
        'Second, we keep our desks clean and stay quiet when the teacher is talking.',
        'Third, we always say "please", "sorry", and "thank you". Kind words make our classroom happy!',
      ],
      glossary: [
        { word: 'clear rules', tr: 'açık kurallar' },
        { word: 'raise our hands', tr: 'el kaldırmak' },
        { word: 'keep clean', tr: 'temiz tutmak' },
        { word: 'politely', tr: 'kibarca' },
        { word: 'kind words', tr: 'nazik sözler' },
      ],
      questions: [
        { id: 'rq41-1', question: 'What do students do before speaking?', options: ['Open the window', 'Raise their hands', 'Clean the board'], correctIndex: 1, explanationTr: 'Konuşmadan önce ellerini kaldırıyorlar.' },
        { id: 'rq41-2', question: 'Which polite words do they always use?', options: ['Please, sorry, thank you', 'Stand up, sit down', 'One, two, three'], correctIndex: 0, explanationTr: 'Son paragrafta "please, sorry, and thank you" yazıyor.' },
      ],
    },
    writing: {
      scramble: [
        { id: 'ws41-1', promptTr: 'Pencereyi kapatabilir miyim?', correctSentence: 'May I close the window?', words: ['window?', 'close', 'the', 'May', 'I'] },
        { id: 'ws41-2', promptTr: 'Lütfen tahtayı sil.', correctSentence: 'Clean the board, please.', words: ['please.', 'board,', 'Clean', 'the'] },
      ],
      translate: [
        { id: 'wt41-1', promptTr: 'İçeri girebilir miyim?', acceptedAnswers: ['May I come in', 'Can I come in'], hintEn: 'May I c... i...?', explanationTr: 'İzin isterken "May I come in?" kullanırız.' },
        { id: 'wt41-2', promptTr: 'Buyur / işte burada.', acceptedAnswers: ['Here you are'], hintEn: 'Here y... a...', explanationTr: 'Bir şey uzatırken "Here you are." deriz.' },
      ],
    },
    quiz: [
      { id: 'q41-1', question: 'A: May I go out?\nB: _____', options: ['Yes, you may.', 'I am ten.', 'It is a ruler.', 'My name is Ali.'], correctIndex: 0, explanationTr: '"May I...?" sorusuna "Yes, you may." veya "Sorry, not right now." ile yanıt verilir.' },
      { id: 'q41-2', question: 'A: Give me the eraser, please.\nB: _____. (Buyur)', options: ['Be quiet.', 'Here you are.', 'Clean the board.', 'Come in.'], correctIndex: 1, explanationTr: '"Buyur" anlamındaki ifade "Here you are."dır.' },
      { id: 'q41-3', question: 'Öğretmenin söylediğini duymadığında hangisini dersin?', options: ['Say that again, please.', 'Open your book.', 'Go to sleep.', 'Turn on the light.'], correctIndex: 0, explanationTr: 'Tekrar etmesini istemek için "Say that again, please." deriz.' },
      { id: 'q41-4', question: 'Forty + ten = _____', options: ['thirty', 'forty-five', 'fifty', 'twenty'], correctIndex: 2, explanationTr: '40 + 10 = 50 (fifty).' },
    ],
  },

  'g4-u2': {
    unitId: 'g4-u2',
    grammar: {
      summary: 'Ülkeleri, milletleri (nationality) ve birinin nereli olduğunu sormayı ("Where are you from?") öğreniyoruz.',
      rules: [
        {
          title: 'Where are you from? (Nerelisin?)',
          tone: 'amber',
          explanation: 'Ülke söylerken "from" kullanırız. Milliyet söylerken "from" KULLANILMAZ.',
          formula: [
            { label: 'Özne + Fiil', example: 'I am / She is', role: 'subject' },
            { label: 'Ülke', example: 'from Türkiye.', role: 'object' },
            { label: 'Milliyet', example: 'Turkish.', role: 'aux' },
          ],
          examples: [
            { en: 'Where are you from? — I am from Türkiye.', tr: 'Nerelisin? — Türkiyeliyim.' },
            { en: 'What nationality are you? — I am Turkish.', tr: 'Milliyetin nedir? — Türküm.' },
            { en: 'Is he from Japan? — Yes, he is Japanese.', tr: 'O Japonyalı mı? — Evet, o Japon.' },
          ],
          tip: 'Önemli fark: "I am from Italy" (ülke) ✅ ama "I am Italian" (milliyet) ✅. "I am from Italian" ❌!',
        },
      ],
      dialogue: {
        title: 'Uluslararası Kamp',
        lines: [
          { speaker: 'Zeynep', en: 'Hi! Where are you from?', tr: 'Selam! Nerelisin?' },
          { speaker: 'Kenji', en: 'I am from Japan. I am Japanese. And you?', tr: 'Japonyalıyım. Japonum. Ya sen?' },
          { speaker: 'Zeynep', en: 'I am from Türkiye. I am Turkish.', tr: 'Türkiyeliyim. Türküm.' },
          { speaker: 'Kenji', en: 'Great! Look, Sofia is from Germany. She is German!', tr: 'Harika! Bak, Sofia Almanyalı. O Alman!' },
        ],
      },
    },
    vocabulary: [
      { id: 'v42-1', en: 'Türkiye / Turkish', tr: 'Türkiye / Türk', pronunciation: 'tür-ki-ye / tör-kiş', category: 'Ülke', exampleEn: 'I am from Türkiye. I am Turkish.', exampleTr: 'Türkiyeliyim. Türküm.' },
      { id: 'v42-2', en: 'Germany / German', tr: 'Almanya / Alman', pronunciation: 'cör-mı-ni / cör-mın', category: 'Ülke', exampleEn: 'He is from Germany.', exampleTr: 'O Almanyalı.' },
      { id: 'v42-3', en: 'Japan / Japanese', tr: 'Japonya / Japon', pronunciation: 'cı-pen / ce-pı-niiz', category: 'Ülke', exampleEn: 'She is Japanese.', exampleTr: 'O Japon.' },
      { id: 'v42-4', en: 'Italy / Italian', tr: 'İtalya / İtalyan', pronunciation: 'i-tı-li / i-tel-yın', category: 'Ülke', exampleEn: 'Pizza is Italian.', exampleTr: 'Pizza İtalyandır.' },
      { id: 'v42-5', en: 'France / French', tr: 'Fransa / Fransız', pronunciation: 'frens / frenç', category: 'Ülke', exampleEn: 'He is French.', exampleTr: 'O Fransız.' },
      { id: 'v42-6', en: 'Spain / Spanish', tr: 'İspanya / İspanyol', pronunciation: 'speyn / spe-niş', category: 'Ülke', exampleEn: 'They are from Spain.', exampleTr: 'Onlar İspanyalı.' },
      { id: 'v42-7', en: 'Russia / Russian', tr: 'Rusya / Rus', pronunciation: 'ra-şı / ra-şın', category: 'Ülke', exampleEn: 'She is Russian.', exampleTr: 'O Rus.' },
      { id: 'v42-8', en: 'north', tr: 'kuzey', pronunciation: 'nort', category: 'Yön', exampleEn: 'Samsun is in the north.', exampleTr: 'Samsun kuzeydedir.' },
      { id: 'v42-9', en: 'south', tr: 'güney', pronunciation: 'saut', category: 'Yön', exampleEn: 'Antalya is in the south.', exampleTr: 'Antalya güneydedir.' },
      { id: 'v42-10', en: 'east / west', tr: 'doğu / batı', pronunciation: 'iist / vest', category: 'Yön', exampleEn: 'İzmir is in the west.', exampleTr: 'İzmir batıdadır.' },
    ],
    matching: [
      { id: 'm42-1', left: 'Germany', right: 'German' },
      { id: 'm42-2', left: 'France', right: 'French' },
      { id: 'm42-3', left: 'Japan', right: 'Japanese' },
      { id: 'm42-4', left: 'Italy', right: 'Italian' },
      { id: 'm42-5', left: 'Spain', right: 'Spanish' },
      { id: 'm42-6', left: 'north', right: 'kuzey' },
    ],
    fillInBlanks: [
      { id: 'fb42-1', before: 'Where are you', after: '? — I am from Türkiye.', answer: 'from', options: ['from', 'is', 'in'], translationTr: 'Nerelisin? — Türkiyeliyim.', explanationTr: 'Ülke kökeni sorarken "Where are you from?" kullanılır.' },
      { id: 'fb42-2', before: 'He is from Italy. He is', after: '.', answer: 'Italian', options: ['Italian', 'Italy', 'French'], translationTr: 'O İtalyalı. O İtalyan.', explanationTr: 'İtalya’nın milliyet hali "Italian"dır.' },
      { id: 'fb42-3', before: 'Antalya is in the', after: 'of Türkiye.', answer: 'south', options: ['south', 'north', 'west'], translationTr: 'Antalya Türkiye’nin güneyindedir.', explanationTr: 'Antalya güneydedir (south).' },
      { id: 'fb42-4', before: 'I think she is', after: 'Spain.', answer: 'from', options: ['from', 'to', 'at'], translationTr: 'Sanırım o İspanya’dan.', explanationTr: 'Ülke adından önce "from" kullanılır.' },
    ],
    listening: {
      title: 'Dört Arkadaş, Dört Ülke',
      contextTr: 'Çocukların hangi ülkeden geldiklerini dinle.',
      script: 'Hello! We are at the World Children’s Day festival. Lucas is from Germany, he is German. Elena is from Spain, she is Spanish. Aoi is from Japan, and I am Kerem from Türkiye. We love friendship!',
      scriptTr: 'Merhaba! Dünya Çocuk Günü festivalindeyiz. Lucas Almanyalı, o Alman. Elena İspanyalı, o İspanyol. Aoi Japonyalı ve ben Türkiyeli Kerem. Arkadaşlığı seviyoruz!',
      questions: [
        { id: 'lq42-1', question: 'Where is Elena from?', options: ['Germany', 'Spain', 'Italy'], correctIndex: 1, explanationTr: 'Metinde "Elena is from Spain" deniyor.' },
        { id: 'lq42-2', question: 'What nationality is Lucas?', options: ['German', 'Japanese', 'Turkish'], correctIndex: 0, explanationTr: 'Lucas Almanyalı ve Alman (German)dır.' },
      ],
      orderTask: {
        id: 'lo42-1',
        audioText: 'I am from Türkiye.',
        translationTr: 'Ben Türkiyeliyim.',
        words: ['Türkiye.', 'am', 'from', 'I'],
      },
    },
    speaking: [
      { id: 'sp42-1', sentence: 'Where are you from?', translationTr: 'Nerelisin?', phoneticTip: '"from" kelimesini net söyle: fr-om.', focusWord: 'from' },
      { id: 'sp42-2', sentence: 'She is from Japan. She is Japanese.', translationTr: 'O Japonyalı. O Japon.', phoneticTip: '"Japanese" kelimesinde vurgu son hecededir.', focusWord: 'Japanese' },
      { id: 'sp42-3', sentence: 'İzmir is in the west of Türkiye.', translationTr: 'İzmir Türkiye’nin batısındadır.', phoneticTip: '"west" → VEST.', focusWord: 'west' },
      { id: 'sp42-4', sentence: 'He is from Italy. He is Italian.', translationTr: 'O İtalya’dan. O İtalyan.', phoneticTip: '"Italian" → i-TE-lyın.', focusWord: 'Italian' },
      { id: 'sp42-5', sentence: 'Ankara is the capital of Türkiye.', translationTr: 'Ankara Türkiye’nin başkentidir.', phoneticTip: '"capital" → KE-pi-tıl.', focusWord: 'capital' },
    ],
    reading: {
      title: 'Children Around the World',
      levelLabel: 'A1',
      paragraphs: [
        'Every year on April 23rd, children from many countries visit Türkiye for Children’s Day.',
        'My new friend Pierre is from France. He is French. He speaks French and English.',
        'My city, Sinop, is in the north of Türkiye. Pierre loves Turkish food and friendly people!',
      ],
      glossary: [
        { word: 'every year', tr: 'her yıl' },
        { word: 'countries', tr: 'ülkeler' },
        { word: 'visit', tr: 'ziyaret etmek' },
        { word: 'speaks', tr: 'konuşur' },
        { word: 'friendly', tr: 'arkadaş canlısı' },
      ],
      questions: [
        { id: 'rq42-1', question: 'What nationality is Pierre?', options: ['French', 'Spanish', 'German'], correctIndex: 0, explanationTr: 'Pierre Fransa’dan ve Fransızdır.' },
        { id: 'rq42-2', question: 'Where is Sinop?', options: ['In the south', 'In the north', 'In the east'], correctIndex: 1, explanationTr: 'Metinde "Sinop is in the north of Türkiye" yazıyor.' },
      ],
    },
    writing: {
      scramble: [
        { id: 'ws42-1', promptTr: 'O Almanyalı.', correctSentence: 'He is from Germany.', words: ['Germany.', 'is', 'from', 'He'] },
        { id: 'ws42-2', promptTr: 'Milliyetin nedir?', correctSentence: 'What nationality are you?', words: ['you?', 'are', 'nationality', 'What'] },
      ],
      translate: [
        { id: 'wt42-1', promptTr: 'Nerelisin?', acceptedAnswers: ['Where are you from'], hintEn: 'Where are y... f...?', explanationTr: 'Ülke kökeni sorusu "Where are you from?"dır.' },
        { id: 'wt42-2', promptTr: 'O İtalyan.', acceptedAnswers: ['He is Italian', 'She is Italian', "He's Italian", "She's Italian"], hintEn: 'She/He is It...', explanationTr: 'Milliyet söylerken "from" kullanılmaz.' },
      ],
    },
    quiz: [
      { id: 'q42-1', question: 'A: Where are you from?\nB: _____', options: ['I am from Spain.', 'I am Spanish.', 'Yes, I am.', 'I am ten.'], correctIndex: 0, explanationTr: '"Where are you from?" sorusu ülke adıyla ("from Spain") yanıtlanır.' },
      { id: 'q42-2', question: 'Country: France → Nationality: _____', options: ['France', 'French', 'Franch', 'Italy'], correctIndex: 1, explanationTr: 'Fransa’nın milliyeti "French"tir.' },
      { id: 'q42-3', question: 'Is she German?\nB: No, she isn’t. She is _____ (Japon).', options: ['Japan', 'Japanese', 'Germany', 'Spain'], correctIndex: 1, explanationTr: '"from" olmadığı için milliyet adı olan "Japanese" gelmelidir.' },
      { id: 'q42-4', question: 'What is the opposite of "north" (kuzey)?', options: ['east', 'west', 'south', 'left'], correctIndex: 2, explanationTr: 'Kuzeyin zıttı güneydir ("south").' },
    ],
  },
};
