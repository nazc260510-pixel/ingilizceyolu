import type { UnitContent } from '@/src/types/curriculum';

export const GRADE_2_EXTRA_CONTENT: Record<string, UnitContent> = {
  'g2-u3': {
    unitId: 'g2-u3',
    grammar: {
      summary: 'Sınıfta kullanılan temel yönergeleri (emir cümlelerini) ve kibar rica/özür ifadelerini öğreniyoruz.',
      rules: [
        {
          title: 'Sınıf Yönergeleri (Open / Close / Sit / Stand)',
          tone: 'emerald',
          explanation: 'İngilizcede birinden bir şey yapmasını isterken cümleye doğrudan fiil ile başlarız. Kibarca söylemek için sonuna "please" ekleriz.',
          formula: [
            { label: 'Fiil', example: 'Open / Close', role: 'verb' },
            { label: 'Nesne', example: 'the door / your book', role: 'object' },
            { label: 'Nezaket', example: 'please.', role: 'aux' },
          ],
          examples: [
            { en: 'Open the window, please.', tr: 'Lütfen pencereyi aç.' },
            { en: 'Sit down, please.', tr: 'Lütfen otur.' },
            { en: 'Stand up!', tr: 'Ayağa kalk!' },
          ],
          tip: 'Hata yaptığımızda veya birine çarptığımızda "I am sorry!", teşekkür edildiğinde "You are welcome." deriz.',
        },
      ],
      dialogue: {
        title: 'Sınıfta Sabah',
        lines: [
          { speaker: 'Teacher', en: 'Good morning! Sit down, please.', tr: 'Günaydın! Lütfen oturun.' },
          { speaker: 'Ece', en: 'Teacher, close the door, please.', tr: 'Öğretmenim, kapıyı kapatın lütfen.' },
          { speaker: 'Teacher', en: 'Sure! Now, open your notebooks.', tr: 'Tabii! Şimdi defterlerinizi açın.' },
          { speaker: 'Ali', en: 'Thank you, teacher!', tr: 'Teşekkür ederim öğretmenim!' },
        ],
      },
    },
    vocabulary: [
      { id: 'v23-1', en: 'sit down', tr: 'oturmak', pronunciation: 'sit daun', category: 'Yönerge', exampleEn: 'Sit down, please.', exampleTr: 'Lütfen otur.' },
      { id: 'v23-2', en: 'stand up', tr: 'ayağa kalkmak', pronunciation: 'stend ap', category: 'Yönerge', exampleEn: 'Stand up, children!', exampleTr: 'Ayağa kalkın çocuklar!' },
      { id: 'v23-3', en: 'open', tr: 'açmak', pronunciation: 'o-pın', category: 'Fiil', exampleEn: 'Open your book.', exampleTr: 'Kitabını aç.' },
      { id: 'v23-4', en: 'close', tr: 'kapatmak', pronunciation: 'kloz', category: 'Fiil', exampleEn: 'Close the window.', exampleTr: 'Pencereyi kapat.' },
      { id: 'v23-5', en: 'turn left', tr: 'sola dönmek', pronunciation: 'törn left', category: 'Yön', exampleEn: 'Turn left!', exampleTr: 'Sola dön!' },
      { id: 'v23-6', en: 'turn right', tr: 'sağa dönmek', pronunciation: 'törn rayt', category: 'Yön', exampleEn: 'Turn right!', exampleTr: 'Sağa dön!' },
      { id: 'v23-7', en: 'color', tr: 'boyamak', pronunciation: 'ka-lır', category: 'Fiil', exampleEn: 'Color the star.', exampleTr: 'Yıldızı boya.' },
      { id: 'v23-8', en: 'cut', tr: 'kesmek', pronunciation: 'kat', category: 'Fiil', exampleEn: 'Cut the paper.', exampleTr: 'Kağıdı kes.' },
      { id: 'v23-9', en: 'draw', tr: 'çizmek', pronunciation: 'droo', category: 'Fiil', exampleEn: 'Draw a flower.', exampleTr: 'Bir çiçek çiz.' },
      { id: 'v23-10', en: 'sorry', tr: 'üzgünüm / pardon', pronunciation: 'so-ri', category: 'Nezaket', exampleEn: 'I am sorry!', exampleTr: 'Özür dilerim!' },
    ],
    matching: [
      { id: 'm23-1', left: 'sit down', right: 'oturmak' },
      { id: 'm23-2', left: 'stand up', right: 'ayağa kalkmak' },
      { id: 'm23-3', left: 'open', right: 'açmak' },
      { id: 'm23-4', left: 'close', right: 'kapatmak' },
      { id: 'm23-5', left: 'draw', right: 'çizmek' },
      { id: 'm23-6', left: 'cut', right: 'kesmek' },
    ],
    fillInBlanks: [
      { id: 'fb23-1', before: '', after: 'your book, please.', answer: 'Open', options: ['Open', 'Sit', 'Stand'], translationTr: 'Lütfen kitabını aç.', explanationTr: 'Kitap için "Open your book" (Kitabını aç) denir.' },
      { id: 'fb23-2', before: 'Stand', after: '!', answer: 'up', options: ['up', 'down', 'left'], translationTr: 'Ayağa kalk!', explanationTr: '"stand up" ayağa kalkmak demektir.' },
      { id: 'fb23-3', before: 'Close the', after: ', please.', answer: 'door', options: ['door', 'draw', 'cut'], translationTr: 'Lütfen kapıyı kapat.', explanationTr: '"Close" (kapat) fiilinden sonra "door" (kapı) uygundur.' },
      { id: 'fb23-4', before: 'I am', after: '!', answer: 'sorry', options: ['sorry', 'open', 'turn'], translationTr: 'Özür dilerim!', explanationTr: 'Özür dilerken "I am sorry!" kalıbı kullanılır.' },
    ],
    listening: {
      title: 'Resim ve El İşi Saati',
      contextTr: 'Öğretmenin sınıf yönergelerini dinle.',
      script: 'Hello class! Sit down, please. Take your paper. Draw a big balloon and color it red. Then cut the paper carefully. Well done!',
      scriptTr: 'Merhaba sınıf! Lütfen oturun. Kağıdınızı alın. Büyük bir balon çizin ve kırmızıya boyayın. Sonra kağıdı dikkatlice kesin. Aferin!',
      questions: [
        { id: 'lq23-1', question: 'What should students draw?', options: ['A big balloon', 'A car', 'A house'], correctIndex: 0, explanationTr: 'Öğretmen "Draw a big balloon" diyor.' },
        { id: 'lq23-2', question: 'What do they do after coloring?', options: ['Stand up', 'Cut the paper', 'Close the door'], correctIndex: 1, explanationTr: 'Boyadıktan sonra kağıdı kesiyorlar.' },
      ],
      orderTask: {
        id: 'lo23-1',
        audioText: 'Open the window, please.',
        translationTr: 'Lütfen pencereyi aç.',
        words: ['please.', 'window,', 'Open', 'the'],
      },
    },
    speaking: [
      { id: 'sp23-1', sentence: 'Sit down, please.', translationTr: 'Lütfen otur.', phoneticTip: '"please" → PLİİZ.', focusWord: 'please' },
      { id: 'sp23-2', sentence: 'Open your book.', translationTr: 'Kitabını aç.', phoneticTip: '"open" → O-pın.', focusWord: 'open' },
      { id: 'sp23-3', sentence: 'I am sorry, teacher.', translationTr: 'Özür dilerim öğretmenim.', phoneticTip: '"sorry" → SO-ri.', focusWord: 'sorry' },
      { id: 'sp23-4', sentence: 'Stand up and turn right.', translationTr: 'Ayağa kalk ve sağa dön.', phoneticTip: '"right" → RAYT.', focusWord: 'right' },
      { id: 'sp23-5', sentence: 'Close the window, please.', translationTr: 'Lütfen pencereyi kapat.', phoneticTip: '"window" → VİN-dov.', focusWord: 'window' },
    ],
    reading: {
      title: 'Art Time in Class',
      levelLabel: 'A1-',
      paragraphs: [
        'Today is art time! Our teacher says, "Open your bags and take your paper."',
        'I draw a happy sun and color it yellow. My friend Mert cuts a blue star.',
        'At the end, we clean our desks and say, "Thank you, teacher!"',
      ],
      glossary: [
        { word: 'art time', tr: 'resim saati' },
        { word: 'paper', tr: 'kağıt' },
        { word: 'sun', tr: 'güneş' },
        { word: 'clean', tr: 'temizlemek' },
      ],
      questions: [
        { id: 'rq23-1', question: 'What does Mert cut?', options: ['A red apple', 'A blue star', 'A yellow sun'], correctIndex: 1, explanationTr: 'Mert mavi bir yıldız kesiyor.' },
        { id: 'rq23-2', question: 'What color is the sun?', options: ['Yellow', 'Blue', 'Green'], correctIndex: 0, explanationTr: 'Güneş sarıya boyanmış.' },
      ],
    },
    writing: {
      scramble: [
        { id: 'ws23-1', promptTr: 'Lütfen ayağa kalk.', correctSentence: 'Stand up, please.', words: ['please.', 'up,', 'Stand'] },
        { id: 'ws23-2', promptTr: 'Kapıyı kapat.', correctSentence: 'Close the door.', words: ['door.', 'the', 'Close'] },
      ],
      translate: [
        { id: 'wt23-1', promptTr: 'Kitabını aç.', acceptedAnswers: ['Open your book', 'Open the book'], hintEn: 'Open your b...', explanationTr: 'Emir cümlesi doğrudan fiille başlar.' },
        { id: 'wt23-2', promptTr: 'Lütfen otur.', acceptedAnswers: ['Sit down, please', 'Sit down please', 'Please sit down'], hintEn: 'Sit d..., please.', explanationTr: '"Sit down, please." kibar yönergedir.' },
      ],
    },
    quiz: [
      { id: 'q23-1', question: 'Öğretmen tahtaya çıkmanı istediğinde ne der?', options: ['Sit down!', 'Stand up!', 'Close the door!', 'Color it!'], correctIndex: 1, explanationTr: '"Stand up!" ayağa kalk demektir.' },
      { id: 'q23-2', question: '_____ the window, please.', options: ['Sit', 'Stand', 'Open', 'Sorry'], correctIndex: 2, explanationTr: 'Pencere açılır ("Open").' },
      { id: 'q23-3', question: 'Hangisi "çizmek" anlamına gelir?', options: ['cut', 'draw', 'close', 'turn'], correctIndex: 1, explanationTr: '"draw" çizmek demektir.' },
      { id: 'q23-4', question: 'A: Thank you!\nB: _____', options: ['I am sorry.', 'You are welcome.', 'Sit down.', 'Stand up.'], correctIndex: 1, explanationTr: 'Teşekküre "You are welcome." (Rica ederim) denir.' },
    ],
  },

  'g2-u4': {
    unitId: 'g2-u4',
    grammar: {
      summary: '1’den 10’a kadar sayıları, nesneleri saymayı ("How many...?") ve yaşımızı söylemeyi öğreniyoruz.',
      rules: [
        {
          title: 'How many ...? (Kaç tane?)',
          tone: 'emerald',
          explanation: 'Nesnelerin sayısını sormak için "How many + çoğul isim?" kullanırız. Birden fazla nesne varsa kelimenin sonuna "-s" eklenir.',
          formula: [
            { label: 'Soru', example: 'How many', role: 'aux' },
            { label: 'Nesne + s', example: 'pencils', role: 'object' },
            { label: 'Devam', example: 'are there?', role: 'verb' },
          ],
          examples: [
            { en: 'How many books? — Four books.', tr: 'Kaç kitap? — Dört kitap.' },
            { en: 'How old are you? — I am seven.', tr: 'Kaç yaşındasın? — Yedi yaşındayım.' },
          ],
          tip: '1 nesne: one pencil. 2+ nesne: two pencils, five stars (sonuna -s gelir).',
        },
      ],
      dialogue: {
        title: 'Kalem Kutumda',
        lines: [
          { speaker: 'Ela', en: 'How many pencils are there?', tr: 'Kaç tane kalem var?' },
          { speaker: 'Can', en: 'One, two, three, four, five! Five pencils.', tr: 'Bir, iki, üç, dört, beş! Beş kalem.' },
          { speaker: 'Ela', en: 'How old are you, Can?', tr: 'Kaç yaşındasın Can?' },
          { speaker: 'Can', en: 'I am eight years old.', tr: 'Sekiz yaşındayım.' },
        ],
      },
    },
    vocabulary: [
      { id: 'v24-1', en: 'one', tr: 'bir (1)', pronunciation: 'van', category: 'Sayı', exampleEn: 'One apple.', exampleTr: 'Bir elma.' },
      { id: 'v24-2', en: 'two', tr: 'iki (2)', pronunciation: 'tuu', category: 'Sayı', exampleEn: 'Two cats.', exampleTr: 'İki kedi.' },
      { id: 'v24-3', en: 'three', tr: 'üç (3)', pronunciation: 'trii', category: 'Sayı', exampleEn: 'Three books.', exampleTr: 'Üç kitap.' },
      { id: 'v24-4', en: 'four', tr: 'dört (4)', pronunciation: 'for', category: 'Sayı', exampleEn: 'Four pencils.', exampleTr: 'Dört kalem.' },
      { id: 'v24-5', en: 'five', tr: 'beş (5)', pronunciation: 'fayv', category: 'Sayı', exampleEn: 'Five fingers.', exampleTr: 'Beş parmak.' },
      { id: 'v24-6', en: 'six', tr: 'altı (6)', pronunciation: 'siks', category: 'Sayı', exampleEn: 'Six stars.', exampleTr: 'Altı yıldız.' },
      { id: 'v24-7', en: 'seven', tr: 'yedi (7)', pronunciation: 'se-vın', category: 'Sayı', exampleEn: 'I am seven.', exampleTr: 'Yedi yaşındayım.' },
      { id: 'v24-8', en: 'eight', tr: 'sekiz (8)', pronunciation: 'eyt', category: 'Sayı', exampleEn: 'Eight balloons.', exampleTr: 'Sekiz balon.' },
      { id: 'v24-9', en: 'nine', tr: 'dokuz (9)', pronunciation: 'nayn', category: 'Sayı', exampleEn: 'Nine cars.', exampleTr: 'Dokuz araba.' },
      { id: 'v24-10', en: 'ten', tr: 'on (10)', pronunciation: 'ten', category: 'Sayı', exampleEn: 'Count to ten!', exampleTr: 'Ona kadar say!' },
    ],
    matching: [
      { id: 'm24-1', left: 'three', right: 'üç (3)' },
      { id: 'm24-2', left: 'five', right: 'beş (5)' },
      { id: 'm24-3', left: 'seven', right: 'yedi (7)' },
      { id: 'm24-4', left: 'eight', right: 'sekiz (8)' },
      { id: 'm24-5', left: 'nine', right: 'dokuz (9)' },
      { id: 'm24-6', left: 'ten', right: 'on (10)' },
    ],
    fillInBlanks: [
      { id: 'fb24-1', before: 'Two + three =', after: '.', answer: 'five', options: ['four', 'five', 'six'], translationTr: 'İki + üç = beş.', explanationTr: '2 + 3 = 5 (five).' },
      { id: 'fb24-2', before: 'How', after: 'books are there?', answer: 'many', options: ['many', 'old', 'is'], translationTr: 'Kaç tane kitap var?', explanationTr: 'Sayı sorarken "How many" kullanılır.' },
      { id: 'fb24-3', before: 'Four + five =', after: '.', answer: 'nine', options: ['eight', 'nine', 'ten'], translationTr: 'Dört + beş = dokuz.', explanationTr: '4 + 5 = 9 (nine).' },
      { id: 'fb24-4', before: 'I am', after: 'years old. (7)', answer: 'seven', options: ['six', 'seven', 'ten'], translationTr: 'Yedi yaşındayım.', explanationTr: '7 sayısının İngilizcesi "seven"dır.' },
    ],
    listening: {
      title: 'Masa Üstündeki Eşyalar',
      contextTr: 'Kaç tane nesne olduğunu dinle.',
      script: 'Let’s count together! On my desk, there are four notebooks, six pencils, two erasers, and ten colorful stickers!',
      scriptTr: 'Birlikte sayalım! Masamda dört defter, altı kalem, iki silgi ve on renkli çıkartma var!',
      questions: [
        { id: 'lq24-1', question: 'How many pencils are there?', options: ['Four', 'Six', 'Ten'], correctIndex: 1, explanationTr: 'Metinde "six pencils" deniyor.' },
        { id: 'lq24-2', question: 'How many erasers are there?', options: ['Two', 'Five', 'Seven'], correctIndex: 0, explanationTr: 'İki silgi ("two erasers") var.' },
      ],
      orderTask: {
        id: 'lo24-1',
        audioText: 'There are seven balloons.',
        translationTr: 'Yedi tane balon var.',
        words: ['balloons.', 'seven', 'are', 'There'],
      },
    },
    speaking: [
      { id: 'sp24-1', sentence: 'One, two, three, four, five.', translationTr: 'Bir, iki, üç, dört, beş.', phoneticTip: '"three" kelimesindeki "th" sesini yumuşak söyle.', focusWord: 'three' },
      { id: 'sp24-2', sentence: 'How many pencils are there?', translationTr: 'Kaç tane kalem var?', phoneticTip: '"many" → ME-ni.', focusWord: 'many' },
      { id: 'sp24-3', sentence: 'I am eight years old.', translationTr: 'Sekiz yaşındayım.', phoneticTip: '"eight" → EYT (gh okunmaz).', focusWord: 'eight' },
      { id: 'sp24-4', sentence: 'There are six books on the desk.', translationTr: 'Sırada altı kitap var.', phoneticTip: '"desk" → DESK.', focusWord: 'desk' },
      { id: 'sp24-5', sentence: 'Seven, eight, nine, ten!', translationTr: 'Yedi, sekiz, dokuz, on!', phoneticTip: '"eight" → EYT.', focusWord: 'eight' },
    ],
    reading: {
      title: 'Ten Little Stars',
      levelLabel: 'A1-',
      paragraphs: [
        'Look at the night sky! I can count stars. One, two, three, four, five!',
        'My sister counts six, seven, eight, nine, ten! There are ten bright stars tonight.',
        'We love counting numbers in English!',
      ],
      glossary: [
        { word: 'sky', tr: 'gökyüzü' },
        { word: 'count', tr: 'saymak' },
        { word: 'bright', tr: 'parlak' },
        { word: 'tonight', tr: 'bu gece' },
      ],
      questions: [
        { id: 'rq24-1', question: 'How many stars are in the sky?', options: ['Five', 'Eight', 'Ten'], correctIndex: 2, explanationTr: 'Toplam on yıldız ("ten bright stars") var.' },
        { id: 'rq24-2', question: 'Who counts from six to ten?', options: ['The sister', 'The teacher', 'The dog'], correctIndex: 0, explanationTr: 'Kız kardeş 6’dan 10’a kadar sayıyor.' },
      ],
    },
    writing: {
      scramble: [
        { id: 'ws24-1', promptTr: 'Kaç tane kitap?', correctSentence: 'How many books?', words: ['books?', 'many', 'How'] },
        { id: 'ws24-2', promptTr: 'Ben altı yaşındayım.', correctSentence: 'I am six.', words: ['six.', 'am', 'I'] },
      ],
      translate: [
        { id: 'wt24-1', promptTr: 'Beş kalem.', acceptedAnswers: ['Five pencils', '5 pencils'], hintEn: 'Five p...', explanationTr: 'Birden fazla olunca "-s" eklenir: five pencils.' },
        { id: 'wt24-2', promptTr: 'Ona kadar say.', acceptedAnswers: ['Count to ten', 'Count up to ten'], hintEn: 'Count to t...', explanationTr: '"Count to ten!"' },
      ],
    },
    quiz: [
      { id: 'q24-1', question: 'Six + four = _____', options: ['eight', 'nine', 'ten', 'seven'], correctIndex: 2, explanationTr: '6 + 4 = 10 (ten).' },
      { id: 'q24-2', question: 'Ten - three = _____', options: ['five', 'six', 'seven', 'eight'], correctIndex: 2, explanationTr: '10 - 3 = 7 (seven).' },
      { id: 'q24-3', question: 'A: _____ old are you?\nB: I am eight.', options: ['What', 'Who', 'How', 'Many'], correctIndex: 2, explanationTr: 'Yaş sorma kalıbı "How old are you?"dır.' },
      { id: 'q24-4', question: 'Hangisi "8" sayısıdır?', options: ['six', 'eight', 'nine', 'four'], correctIndex: 1, explanationTr: '"eight" sekiz demektir.' },
    ],
  },

  'g2-u5': {
    unitId: 'g2-u5',
    grammar: {
      summary: 'Temel renkleri, "What color is it?" sorusunu ve sevdiğimiz renkleri söylemeyi öğreniyoruz.',
      rules: [
        {
          title: 'What color is it? (Bu ne renk?)',
          tone: 'amber',
          explanation: 'Bir nesnenin rengini sormak için "What color is it?" deriz. Cevap verirken "It is + renk" yapısını kullanırız.',
          formula: [
            { label: 'Özne', example: 'It', role: 'subject' },
            { label: 'Fiil', example: 'is', role: 'verb' },
            { label: 'Renk', example: 'blue / yellow.', role: 'object' },
          ],
          examples: [
            { en: 'What color is the lemon? — It is yellow.', tr: 'Limon ne renk? — Sarıdır.' },
            { en: 'I like green and pink.', tr: 'Yeşil ve pembeyi severim.' },
          ],
        },
      ],
      dialogue: {
        title: 'Gökkuşağı Çiziyoruz',
        lines: [
          { speaker: 'Maya', en: 'What color is this balloon?', tr: 'Bu balon ne renk?' },
          { speaker: 'Efe', en: 'It is purple!', tr: 'Mor!' },
          { speaker: 'Maya', en: 'What color do you like?', tr: 'Hangi rengi seversin?' },
          { speaker: 'Efe', en: 'I like blue and orange.', tr: 'Mavi ve turuncuyu severim.' },
        ],
      },
    },
    vocabulary: [
      { id: 'v25-1', en: 'red', tr: 'kırmızı', pronunciation: 'red', category: 'Renk', exampleEn: 'A red apple.', exampleTr: 'Kırmızı bir elma.' },
      { id: 'v25-2', en: 'blue', tr: 'mavi', pronunciation: 'bluu', category: 'Renk', exampleEn: 'The sky is blue.', exampleTr: 'Gökyüzü mavidir.' },
      { id: 'v25-3', en: 'yellow', tr: 'sarı', pronunciation: 'ye-lov', category: 'Renk', exampleEn: 'It is yellow.', exampleTr: 'O sarıdır.' },
      { id: 'v25-4', en: 'green', tr: 'yeşil', pronunciation: 'griin', category: 'Renk', exampleEn: 'Green trees.', exampleTr: 'Yeşil ağaçlar.' },
      { id: 'v25-5', en: 'orange', tr: 'turuncu', pronunciation: 'o-rınc', category: 'Renk', exampleEn: 'An orange bag.', exampleTr: 'Turuncu bir çanta.' },
      { id: 'v25-6', en: 'purple', tr: 'mor', pronunciation: 'pör-pıl', category: 'Renk', exampleEn: 'Purple flowers.', exampleTr: 'Mor çiçekler.' },
      { id: 'v25-7', en: 'pink', tr: 'pembe', pronunciation: 'pink', category: 'Renk', exampleEn: 'A pink dress.', exampleTr: 'Pembe bir elbise.' },
      { id: 'v25-8', en: 'black', tr: 'siyah', pronunciation: 'blek', category: 'Renk', exampleEn: 'A black cat.', exampleTr: 'Siyah bir kedi.' },
      { id: 'v25-9', en: 'white', tr: 'beyaz', pronunciation: 'vayt', category: 'Renk', exampleEn: 'White snow.', exampleTr: 'Beyaz kar.' },
      { id: 'v25-10', en: 'brown', tr: 'kahverengi', pronunciation: 'braun', category: 'Renk', exampleEn: 'A brown bear.', exampleTr: 'Kahverengi bir ayı.' },
    ],
    matching: [
      { id: 'm25-1', left: 'red', right: 'kırmızı' },
      { id: 'm25-2', left: 'green', right: 'yeşil' },
      { id: 'm25-3', left: 'purple', right: 'mor' },
      { id: 'm25-4', left: 'pink', right: 'pembe' },
      { id: 'm25-5', left: 'white', right: 'beyaz' },
      { id: 'm25-6', left: 'brown', right: 'kahverengi' },
    ],
    fillInBlanks: [
      { id: 'fb25-1', before: 'What', after: 'is it? — It is blue.', answer: 'color', options: ['color', 'name', 'many'], translationTr: 'O ne renk? — Mavidir.', explanationTr: 'Renk sorusu "What color is it?"dir.' },
      { id: 'fb25-2', before: 'The grass is', after: '.', answer: 'green', options: ['green', 'pink', 'purple'], translationTr: 'Çimen yeşildir.', explanationTr: 'Çimen yeşil ("green") renklidir.' },
      { id: 'fb25-3', before: 'I', after: 'yellow.', answer: 'like', options: ['like', 'am', 'are'], translationTr: 'Sarıyı severim.', explanationTr: 'Sevdiğimiz rengi "I like ..." ile söyleriz.' },
      { id: 'fb25-4', before: 'Snow is', after: '.', answer: 'white', options: ['black', 'white', 'brown'], translationTr: 'Kar beyazdır.', explanationTr: 'Kar beyaz ("white")dır.' },
    ],
    listening: {
      title: 'Renkli Çantam',
      contextTr: 'Çantadaki eşyaların renklerini dinle.',
      script: 'Hi! Look at my school bag. My bag is blue. I have a red book, a yellow pencil, a green ruler, and a pink eraser. I love colors!',
      scriptTr: 'Selam! Okul çantama bak. Çantam mavi. Kırmızı bir kitabım, sarı bir kalemim, yeşil bir cetvelim ve pembe bir silgim var. Renkleri seviyorum!',
      questions: [
        { id: 'lq25-1', question: 'What color is the school bag?', options: ['Red', 'Blue', 'Green'], correctIndex: 1, explanationTr: 'Çanta mavidir ("My bag is blue").' },
        { id: 'lq25-2', question: 'What color is the eraser?', options: ['Pink', 'Yellow', 'Black'], correctIndex: 0, explanationTr: 'Silgi pembedir ("a pink eraser").' },
      ],
      orderTask: {
        id: 'lo25-1',
        audioText: 'It is a green balloon.',
        translationTr: 'Bu yeşil bir balon.',
        words: ['balloon.', 'green', 'It', 'a', 'is'],
      },
    },
    speaking: [
      { id: 'sp25-1', sentence: 'What color is it?', translationTr: 'Bu ne renk?', phoneticTip: '"color" → KA-lır.', focusWord: 'color' },
      { id: 'sp25-2', sentence: 'It is purple and pink.', translationTr: 'O mor ve pembe.', phoneticTip: '"purple" → PÖR-pıl.', focusWord: 'purple' },
      { id: 'sp25-3', sentence: 'I like yellow and green.', translationTr: 'Sarı ve yeşili severim.', phoneticTip: '"green" → GRİİN uzun okunur.', focusWord: 'green' },
      { id: 'sp25-4', sentence: 'My school bag is blue.', translationTr: 'Okul çantam mavi.', phoneticTip: '"blue" → BLUU.', focusWord: 'blue' },
      { id: 'sp25-5', sentence: 'The sun is bright orange.', translationTr: 'Güneş parlak turuncu.', phoneticTip: '"orange" → O-rınc.', focusWord: 'orange' },
    ],
    reading: {
      title: 'The Rainbow',
      levelLabel: 'A1-',
      paragraphs: [
        'After the rain, there is a big rainbow in the sky! It has many beautiful colors.',
        'I see red, orange, yellow, green, blue, and purple! The rainbow makes me happy.',
        'My favorite color is blue.',
      ],
      glossary: [
        { word: 'rain', tr: 'yağmur' },
        { word: 'rainbow', tr: 'gökkuşağı' },
        { word: 'beautiful', tr: 'güzel' },
        { word: 'happy', tr: 'mutlu' },
      ],
      questions: [
        { id: 'rq25-1', question: 'When do we see a rainbow?', options: ['After the rain', 'At night', 'In the bag'], correctIndex: 0, explanationTr: 'Yağmurdan sonra ("After the rain") gökkuşağı çıkar.' },
        { id: 'rq25-2', question: 'What is the writer’s favorite color?', options: ['Purple', 'Blue', 'Red'], correctIndex: 1, explanationTr: '"My favorite color is blue." yazıyor.' },
      ],
    },
    writing: {
      scramble: [
        { id: 'ws25-1', promptTr: 'O kırmızıdır.', correctSentence: 'It is red.', words: ['red.', 'is', 'It'] },
        { id: 'ws25-2', promptTr: 'Maviyi severim.', correctSentence: 'I like blue.', words: ['blue.', 'I', 'like'] },
      ],
      translate: [
        { id: 'wt25-1', promptTr: 'O ne renk?', acceptedAnswers: ['What color is it', 'What colour is it'], hintEn: 'What c... is it?', explanationTr: '"What color is it?"' },
        { id: 'wt25-2', promptTr: 'Yeşil bir balon.', acceptedAnswers: ['A green balloon', 'It is a green balloon'], hintEn: 'A green b...', explanationTr: 'Renk sıfatı isimden önce gelir: a green balloon.' },
      ],
    },
    quiz: [
      { id: 'q25-1', question: 'What color is a banana (muz)?', options: ['Purple', 'Yellow', 'Black', 'Blue'], correctIndex: 1, explanationTr: 'Muz sarıdır ("yellow").' },
      { id: 'q25-2', question: 'A: What color is the cat?\nB: _____ black and white.', options: ['It is', 'I am', 'You are', 'They is'], correctIndex: 0, explanationTr: 'Tekil hayvan/nesne için "It is" kullanılır.' },
      { id: 'q25-3', question: 'Red + Yellow = _____', options: ['Blue', 'Orange', 'Pink', 'Black'], correctIndex: 1, explanationTr: 'Kırmızı ve sarı karışınca turuncu ("orange") olur.' },
      { id: 'q25-4', question: 'Hangisi "mor" demektir?', options: ['brown', 'purple', 'pink', 'green'], correctIndex: 1, explanationTr: '"purple" mor demektir.' },
    ],
  },

  'g2-u6': {
    unitId: 'g2-u6',
    grammar: {
      summary: 'Oyun parkında oyun önermeyi ("Let’s...!") ve temel hareket fiillerini (run, jump, swing, slide) öğreniyoruz.',
      rules: [
        {
          title: 'Let’s ...! (Hadi ... yapalım!)',
          tone: 'emerald',
          explanation: 'Arkadaşlarımıza oyun teklif etmek için "Let’s + fiil!" deriz.',
          formula: [
            { label: 'Öneri', example: 'Let’s', role: 'aux' },
            { label: 'Fiil', example: 'play / jump / run', role: 'verb' },
            { label: 'Yer', example: 'in the park!', role: 'object' },
          ],
          examples: [
            { en: 'Let’s play hide and seek!', tr: 'Hadi saklambaç oynayalım!' },
            { en: 'Let’s swing!', tr: 'Hadi salıncakta sallanalım!' },
            { en: 'Do you dance? — Yes, I do!', tr: 'Dans eder misin? — Evet, ederim!' },
          ],
        },
      ],
      dialogue: {
        title: 'Parkta Eğlence',
        lines: [
          { speaker: 'Arda', en: 'Let’s go to the playground!', tr: 'Hadi oyun parkına gidelim!' },
          { speaker: 'Defne', en: 'Great! Let’s slide and swing.', tr: 'Harika! Hadi kayalım ve sallanalım.' },
          { speaker: 'Arda', en: 'Do you run fast?', tr: 'Hızlı koşar mısın?' },
          { speaker: 'Defne', en: 'Yes, I do! Catch me!', tr: 'Evet! Yakala beni!' },
        ],
      },
    },
    vocabulary: [
      { id: 'v26-1', en: 'run', tr: 'koşmak', pronunciation: 'ran', category: 'Hareket', exampleEn: 'Let’s run!', exampleTr: 'Hadi koşalım!' },
      { id: 'v26-2', en: 'jump', tr: 'zıplamak', pronunciation: 'camp', category: 'Hareket', exampleEn: 'Jump up high!', exampleTr: 'Yukarı zıpla!' },
      { id: 'v26-3', en: 'walk', tr: 'yürümek', pronunciation: 'vook', category: 'Hareket', exampleEn: 'Walk in the park.', exampleTr: 'Parkta yürü.' },
      { id: 'v26-4', en: 'dance', tr: 'dans etmek', pronunciation: 'dens', category: 'Hareket', exampleEn: 'Let’s dance!', exampleTr: 'Hadi dans edelim!' },
      { id: 'v26-5', en: 'swing', tr: 'sallanmak', pronunciation: 'sving', category: 'Park', exampleEn: 'I like to swing.', exampleTr: 'Sallanmayı severim.' },
      { id: 'v26-6', en: 'slide', tr: 'kaymak', pronunciation: 'slayd', category: 'Park', exampleEn: 'Let’s slide down!', exampleTr: 'Hadi kayalım!' },
      { id: 'v26-7', en: 'skip rope', tr: 'ip atlamak', pronunciation: 'skip rop', category: 'Oyun', exampleEn: 'Let’s skip rope.', exampleTr: 'Hadi ip atlayalım.' },
      { id: 'v26-8', en: 'hide and seek', tr: 'saklambaç', pronunciation: 'hayd end siik', category: 'Oyun', exampleEn: 'We play hide and seek.', exampleTr: 'Saklambaç oynarız.' },
      { id: 'v26-9', en: 'play football', tr: 'futbol oynamak', pronunciation: 'pley fut-bol', category: 'Oyun', exampleEn: 'Let’s play football!', exampleTr: 'Hadi futbol oynayalım!' },
      { id: 'v26-10', en: 'sing', tr: 'şarkı söylemek', pronunciation: 'sing', category: 'Hareket', exampleEn: 'Let’s sing a song.', exampleTr: 'Hadi şarkı söyleyelim.' },
    ],
    matching: [
      { id: 'm26-1', left: 'jump', right: 'zıplamak' },
      { id: 'm26-2', left: 'swing', right: 'sallanmak' },
      { id: 'm26-3', left: 'slide', right: 'kaymak' },
      { id: 'm26-4', left: 'skip rope', right: 'ip atlamak' },
      { id: 'm26-5', left: 'hide and seek', right: 'saklambaç' },
      { id: 'm26-6', left: 'run', right: 'koşmak' },
    ],
    fillInBlanks: [
      { id: 'fb26-1', before: '', after: 'play hide and seek!', answer: "Let's", options: ["Let's", 'Are', 'Is'], translationTr: 'Hadi saklambaç oynayalım!', explanationTr: 'Öneri cümlesi "Let’s + fiil" ile kurulur.' },
      { id: 'fb26-2', before: 'Let’s', after: 'rope!', answer: 'skip', options: ['skip', 'slide', 'sing'], translationTr: 'Hadi ip atlayalım!', explanationTr: 'İp atlamak "skip rope"tur.' },
      { id: 'fb26-3', before: 'Do you', after: 'football? — Yes, I do!', answer: 'play', options: ['play', 'walk', 'open'], translationTr: 'Futbol oynar mısın? — Evet!', explanationTr: '"play football" futbol oynamaktır.' },
      { id: 'fb26-4', before: 'Let’s', after: 'a song!', answer: 'sing', options: ['sing', 'cut', 'close'], translationTr: 'Hadi bir şarkı söyleyelim!', explanationTr: 'Şarkı söylemek "sing a song"dur.' },
    ],
    listening: {
      title: 'Park Günü',
      contextTr: 'Arkadaşların parkta hangi oyunları oynadığını dinle.',
      script: 'It is sunny today! Let’s go to the playground. First, we swing and slide. Then we play hide and seek and skip rope. Playing outside is awesome!',
      scriptTr: 'Bugün hava güneşli! Hadi oyun parkına gidelim. Önce sallanıp kayıyoruz. Sonra saklambaç oynuyor ve ip atlıyoruz. Dışarıda oynamak harika!',
      questions: [
        { id: 'lq26-1', question: 'What do they do first?', options: ['Swing and slide', 'Play football', 'Sing a song'], correctIndex: 0, explanationTr: 'Önce sallanıp kayıyorlar.' },
        { id: 'lq26-2', question: 'Which game do they play after sliding?', options: ['Chess', 'Hide and seek', 'Tennis'], correctIndex: 1, explanationTr: 'Saklambaç oynuyorlar.' },
      ],
      orderTask: {
        id: 'lo26-1',
        audioText: 'Let’s play in the park!',
        translationTr: 'Hadi parkta oynayalım!',
        words: ['park!', 'the', 'in', 'play', 'Let’s'],
      },
    },
    speaking: [
      { id: 'sp26-1', sentence: 'Let’s play hide and seek.', translationTr: 'Hadi saklambaç oynayalım.', phoneticTip: '"hide" → HAYD.', focusWord: 'hide' },
      { id: 'sp26-2', sentence: 'Do you dance? Yes, I do!', translationTr: 'Dans eder misin? Evet, ederim!', phoneticTip: '"dance" → DENS.', focusWord: 'dance' },
      { id: 'sp26-3', sentence: 'Let’s swing and slide.', translationTr: 'Hadi sallanalım ve kayalım.', phoneticTip: '"slide" → SLAYD.', focusWord: 'slide' },
      { id: 'sp26-4', sentence: 'Let’s jump rope together!', translationTr: 'Hadi birlikte ip atlayalım!', phoneticTip: '"rope" → ROP.', focusWord: 'rope' },
      { id: 'sp26-5', sentence: 'Can you run fast?', translationTr: 'Hızlı koşabilir misin?', phoneticTip: '"fast" → FEST.', focusWord: 'fast' },
    ],
    reading: {
      title: 'At the Playground',
      levelLabel: 'A1-',
      paragraphs: [
        'On Saturday, I go to the playground with my friend Ali. I love the swings and Ali loves the slide.',
        'We run, jump, and play football with other kids. Then we sing a funny song and walk home.',
        'I am tired but very happy!',
      ],
      glossary: [
        { word: 'playground', tr: 'oyun parkı' },
        { word: 'kids', tr: 'çocuklar' },
        { word: 'funny', tr: 'komik / eğlenceli' },
        { word: 'tired', tr: 'yorgun' },
      ],
      questions: [
        { id: 'rq26-1', question: 'What does Ali love?', options: ['The swings', 'The slide', 'Drawing'], correctIndex: 1, explanationTr: 'Ali kaydırağı ("the slide") seviyor.' },
        { id: 'rq26-2', question: 'How does the writer feel at the end?', options: ['Sad', 'Tired but happy', 'Angry'], correctIndex: 1, explanationTr: 'Yorgun ama çok mutlu.' },
      ],
    },
    writing: {
      scramble: [
        { id: 'ws26-1', promptTr: 'Hadi koşalım!', correctSentence: 'Let’s run!', words: ['run!', 'Let’s'] },
        { id: 'ws26-2', promptTr: 'Hadi ip atlayalım.', correctSentence: 'Let’s skip rope.', words: ['rope.', 'skip', 'Let’s'] },
      ],
      translate: [
        { id: 'wt26-1', promptTr: 'Hadi zıplayalım.', acceptedAnswers: ["Let's jump", 'Let us jump'], hintEn: "Let's j...", explanationTr: '"Let’s jump!"' },
        { id: 'wt26-2', promptTr: 'Hadi dans edelim.', acceptedAnswers: ["Let's dance", 'Let us dance'], hintEn: "Let's d...", explanationTr: '"Let’s dance!"' },
      ],
    },
    quiz: [
      { id: 'q26-1', question: '_____ play football!', options: ['Do', 'Let’s', 'It is', 'I am'], correctIndex: 1, explanationTr: 'Oyun teklif ederken "Let’s" kullanılır.' },
      { id: 'q26-2', question: 'Hangisi "ip atlamak" anlamına gelir?', options: ['swing', 'slide', 'skip rope', 'run'], correctIndex: 2, explanationTr: '"skip rope" ip atlamaktır.' },
      { id: 'q26-3', question: 'A: Do you jump?\nB: _____', options: ['Yes, I do.', 'It is red.', 'Five.', 'Goodbye.'], correctIndex: 0, explanationTr: '"Do you...?" sorusuna "Yes, I do." / "No, I don’t." denir.' },
      { id: 'q26-4', question: 'Hangisi bir park oyunu değildir?', options: ['hide and seek', 'swing', 'slide', 'eraser'], correctIndex: 3, explanationTr: '"eraser" silgidir.' },
    ],
  },

  'g2-u7': {
    unitId: 'g2-u7',
    grammar: {
      summary: 'Vücudumuzun bölümlerini tanıtmayı ("This is my... / Show your...") öğreniyoruz.',
      rules: [
        {
          title: 'This is my ... / These are my ...',
          tone: 'sky',
          explanation: 'Tekil organlar için "This is my...", çift/çoğul organlar (eyes, ears, hands) için "These are my..." veya "Show your..." kullanırız.',
          examples: [
            { en: 'This is my nose.', tr: 'Bu benim burnum.' },
            { en: 'These are my eyes.', tr: 'Bunlar benim gözlerim.' },
            { en: 'Touch your ears!', tr: 'Kulaklarına dokun!' },
          ],
        },
      ],
      dialogue: {
        title: 'Vücut Oyunu',
        lines: [
          { speaker: 'Teacher', en: 'Touch your nose, everyone!', tr: 'Herkes burnuna dokunsun!' },
          { speaker: 'Kids', en: 'Here is my nose!', tr: 'İşte burnum!' },
          { speaker: 'Teacher', en: 'Now raise your hands!', tr: 'Şimdi ellerinizi kaldırın!' },
          { speaker: 'Kids', en: 'These are my two hands!', tr: 'Bunlar benim iki elim!' },
        ],
      },
    },
    vocabulary: [
      { id: 'v27-1', en: 'head', tr: 'baş / kafa', pronunciation: 'hed', category: 'Vücut', exampleEn: 'Touch your head.', exampleTr: 'Başına dokun.' },
      { id: 'v27-2', en: 'eye', tr: 'göz', pronunciation: 'ay', category: 'Vücut', exampleEn: 'I have two eyes.', exampleTr: 'İki gözüm var.' },
      { id: 'v27-3', en: 'ear', tr: 'kulak', pronunciation: 'iır', category: 'Vücut', exampleEn: 'Show your ears.', exampleTr: 'Kulaklarını göster.' },
      { id: 'v27-4', en: 'nose', tr: 'burun', pronunciation: 'noz', category: 'Vücut', exampleEn: 'This is my nose.', exampleTr: 'Bu benim burnum.' },
      { id: 'v27-5', en: 'mouth', tr: 'ağız', pronunciation: 'maut', category: 'Vücut', exampleEn: 'Open your mouth.', exampleTr: 'Ağzını aç.' },
      { id: 'v27-6', en: 'hand', tr: 'el', pronunciation: 'hend', category: 'Vücut', exampleEn: 'Clap your hands!', exampleTr: 'Ellerini çırp!' },
      { id: 'v27-7', en: 'arm', tr: 'kol', pronunciation: 'arm', category: 'Vücut', exampleEn: 'Raise your arm.', exampleTr: 'Kolunu kaldır.' },
      { id: 'v27-8', en: 'leg', tr: 'bacak', pronunciation: 'leg', category: 'Vücut', exampleEn: 'Strong legs.', exampleTr: 'Güçlü bacaklar.' },
      { id: 'v27-9', en: 'foot', tr: 'ayak', pronunciation: 'fut', category: 'Vücut', exampleEn: 'Stamp your foot.', exampleTr: 'Ayağını yere vur.' },
      { id: 'v27-10', en: 'finger', tr: 'parmak', pronunciation: 'fin-gır', category: 'Vücut', exampleEn: 'Ten fingers!', exampleTr: 'On parmak!' },
    ],
    matching: [
      { id: 'm27-1', left: 'eye', right: 'göz' },
      { id: 'm27-2', left: 'ear', right: 'kulak' },
      { id: 'm27-3', left: 'nose', right: 'burun' },
      { id: 'm27-4', left: 'mouth', right: 'ağız' },
      { id: 'm27-5', left: 'hand', right: 'el' },
      { id: 'm27-6', left: 'finger', right: 'parmak' },
    ],
    fillInBlanks: [
      { id: 'fb27-1', before: 'This is my', after: '.', answer: 'nose', options: ['nose', 'eyes', 'ears'], translationTr: 'Bu benim burnum.', explanationTr: '"This is" tekil olduğu için "nose" gelir.' },
      { id: 'fb27-2', before: 'Clap your', after: '!', answer: 'hands', options: ['hands', 'nose', 'mouth'], translationTr: 'Ellerini çırp!', explanationTr: '"Clap your hands!" elleri çırpmaktır.' },
      { id: 'fb27-3', before: 'I have two', after: '.', answer: 'ears', options: ['ears', 'head', 'nose'], translationTr: 'İki kulağım var.', explanationTr: 'İki tane olan "ears" (kulaklar)dır.' },
      { id: 'fb27-4', before: 'Touch your', after: '.', answer: 'head', options: ['head', 'blue', 'jump'], translationTr: 'Başına dokun.', explanationTr: '"head" baş demektir.' },
    ],
    listening: {
      title: 'Kukla Arkadaşım',
      contextTr: 'Çocuğun kuklasını nasıl anlattığını dinle.',
      script: 'Look at my funny puppet! It has a big head, two blue eyes, two small ears, and a red nose. It can clap its hands and dance!',
      scriptTr: 'Komik kuklama bak! Büyük bir kafası, iki mavi gözü, iki küçük kulağı ve kırmızı bir burnu var. Ellerini çırpabiliyor ve dans edebiliyor!',
      questions: [
        { id: 'lq27-1', question: 'What color are the puppet’s eyes?', options: ['Blue', 'Green', 'Brown'], correctIndex: 0, explanationTr: '"two blue eyes" deniyor.' },
        { id: 'lq27-2', question: 'What color is the nose?', options: ['Red', 'Yellow', 'Black'], correctIndex: 0, explanationTr: '"a red nose" (kırmızı burun) deniyor.' },
      ],
      orderTask: {
        id: 'lo27-1',
        audioText: 'Show me your hands.',
        translationTr: 'Bana ellerini göster.',
        words: ['hands.', 'your', 'me', 'Show'],
      },
    },
    speaking: [
      { id: 'sp27-1', sentence: 'This is my head.', translationTr: 'Bu benim başım.', phoneticTip: '"head" → HED.', focusWord: 'head' },
      { id: 'sp27-2', sentence: 'Touch your nose and ears.', translationTr: 'Burnuna ve kulaklarına dokun.', phoneticTip: '"touch" → TAÇ.', focusWord: 'touch' },
      { id: 'sp27-3', sentence: 'I have ten fingers.', translationTr: 'On parmağım var.', phoneticTip: '"fingers" → FİN-gırz.', focusWord: 'fingers' },
      { id: 'sp27-4', sentence: 'Close your eyes, please.', translationTr: 'Lütfen gözlerini kapat.', phoneticTip: '"eyes" → AYZ.', focusWord: 'eyes' },
      { id: 'sp27-5', sentence: 'Show me your hands.', translationTr: 'Bana ellerini göster.', phoneticTip: '"hands" → HENDZ.', focusWord: 'hands' },
    ],
    reading: {
      title: 'My Robot Toy',
      levelLabel: 'A1-',
      paragraphs: [
        'I have a silver robot toy. His head is square and his eyes are green lights.',
        'He has two long arms, two strong legs, and big hands. He has no hair!',
        'I love playing with my robot.',
      ],
      glossary: [
        { word: 'silver', tr: 'gümüş renkli' },
        { word: 'square', tr: 'kare' },
        { word: 'strong', tr: 'güçlü' },
        { word: 'hair', tr: 'saç' },
      ],
      questions: [
        { id: 'rq27-1', question: 'What color are the robot’s eyes?', options: ['Green', 'Red', 'Blue'], correctIndex: 0, explanationTr: '"his eyes are green lights" yazıyor.' },
        { id: 'rq27-2', question: 'What shape is his head?', options: ['Round', 'Square', 'Star'], correctIndex: 1, explanationTr: 'Kafası karedir ("square").' },
      ],
    },
    writing: {
      scramble: [
        { id: 'ws27-1', promptTr: 'Bu benim burnum.', correctSentence: 'This is my nose.', words: ['nose.', 'my', 'is', 'This'] },
        { id: 'ws27-2', promptTr: 'İki gözüm var.', correctSentence: 'I have two eyes.', words: ['eyes.', 'two', 'have', 'I'] },
      ],
      translate: [
        { id: 'wt27-1', promptTr: 'Ellerini kaldır.', acceptedAnswers: ['Raise your hands', 'Hands up'], hintEn: 'Raise your h...', explanationTr: '"Raise your hands!"' },
        { id: 'wt27-2', promptTr: 'Bu benim ağzım.', acceptedAnswers: ['This is my mouth'], hintEn: 'This is my m...', explanationTr: '"mouth" ağız demektir.' },
      ],
    },
    quiz: [
      { id: 'q27-1', question: 'We see with our _____.', options: ['ears', 'eyes', 'hands', 'legs'], correctIndex: 1, explanationTr: 'Gözlerimizle ("eyes") görürüz.' },
      { id: 'q27-2', question: 'We hear with our _____.', options: ['ears', 'nose', 'mouth', 'arms'], correctIndex: 0, explanationTr: 'Kulaklarımızla ("ears") duyarız.' },
      { id: 'q27-3', question: 'Hangisi "el" anlamına gelir?', options: ['head', 'leg', 'hand', 'eye'], correctIndex: 2, explanationTr: '"hand" el demektir.' },
      { id: 'q27-4', question: 'Show your _____! (burun)', options: ['nose', 'ears', 'arms', 'fingers'], correctIndex: 0, explanationTr: '"nose" burun demektir.' },
    ],
  },

  'g2-u8': {
    unitId: 'g2-u8',
    grammar: {
      summary: 'Evcil hayvanları ve nesnelerin nerede olduğunu söylemeyi ("in / on / under") öğreniyoruz.',
      rules: [
        {
          title: 'Where is the ...? (in / on / under)',
          tone: 'emerald',
          explanation: 'Bir hayvanın yerini sormak için "Where is the cat?" deriz. Cevapta "in" (içinde), "on" (üstünde), "under" (altında) kullanırız.',
          examples: [
            { en: 'Where is the cat? — It is under the table.', tr: 'Kedi nerede? — Masanın altında.' },
            { en: 'The bird is in the tree.', tr: 'Kuş ağacın içinde.' },
            { en: 'The dog is on the bed.', tr: 'Köpek yatağın üstünde.' },
          ],
        },
      ],
      dialogue: {
        title: 'Kedimiz Nerede?',
        lines: [
          { speaker: 'Deniz', en: 'Where is the cat, Mom?', tr: 'Anne, kedi nerede?' },
          { speaker: 'Mom', en: 'Look under the chair!', tr: 'Sandalyenin altına bak!' },
          { speaker: 'Deniz', en: 'No, it is not there.', tr: 'Hayır, orada değil.' },
          { speaker: 'Mom', en: 'Oh! It is on the sofa!', tr: 'Ah! Kanepenin üstündeymiş!' },
        ],
      },
    },
    vocabulary: [
      { id: 'v28-1', en: 'cat', tr: 'kedi', pronunciation: 'ket', category: 'Hayvan', exampleEn: 'The cat is cute.', exampleTr: 'Kedi sevimli.' },
      { id: 'v28-2', en: 'dog', tr: 'köpek', pronunciation: 'dog', category: 'Hayvan', exampleEn: 'My dog is brown.', exampleTr: 'Köpeğim kahverengi.' },
      { id: 'v28-3', en: 'bird', tr: 'kuş', pronunciation: 'börd', category: 'Hayvan', exampleEn: 'The bird is blue.', exampleTr: 'Kuş mavi.' },
      { id: 'v28-4', en: 'fish', tr: 'balık', pronunciation: 'fiş', category: 'Hayvan', exampleEn: 'Three orange fish.', exampleTr: 'Üç turuncu balık.' },
      { id: 'v28-5', en: 'rabbit', tr: 'tavşan', pronunciation: 're-bıt', category: 'Hayvan', exampleEn: 'A white rabbit.', exampleTr: 'Beyaz bir tavşan.' },
      { id: 'v28-6', en: 'turtle', tr: 'kaplumbağa', pronunciation: 'tör-tıl', category: 'Hayvan', exampleEn: 'The turtle is slow.', exampleTr: 'Kaplumbağa yavaş.' },
      { id: 'v28-7', en: 'parrot', tr: 'papağan', pronunciation: 'pe-rıt', category: 'Hayvan', exampleEn: 'A green parrot.', exampleTr: 'Yeşil bir papağan.' },
      { id: 'v28-8', en: 'in', tr: 'içinde', pronunciation: 'in', category: 'Konum', exampleEn: 'In the box.', exampleTr: 'Kutunun içinde.' },
      { id: 'v28-9', en: 'on', tr: 'üstünde', pronunciation: 'an', category: 'Konum', exampleEn: 'On the table.', exampleTr: 'Masanın üstünde.' },
      { id: 'v28-10', en: 'under', tr: 'altında', pronunciation: 'an-dır', category: 'Konum', exampleEn: 'Under the bed.', exampleTr: 'Yatağın altında.' },
    ],
    matching: [
      { id: 'm28-1', left: 'rabbit', right: 'tavşan' },
      { id: 'm28-2', left: 'turtle', right: 'kaplumbağa' },
      { id: 'm28-3', left: 'parrot', right: 'papağan' },
      { id: 'm28-4', left: 'in', right: 'içinde' },
      { id: 'm28-5', left: 'on', right: 'üstünde' },
      { id: 'm28-6', left: 'under', right: 'altında' },
    ],
    fillInBlanks: [
      { id: 'fb28-1', before: '', after: 'is the dog? — Under the table.', answer: 'Where', options: ['Where', 'Who', 'What'], translationTr: 'Köpek nerede? — Masanın altında.', explanationTr: 'Yer sorarken "Where" (nerede) kullanılır.' },
      { id: 'fb28-2', before: 'The fish is', after: 'the water.', answer: 'in', options: ['in', 'on', 'under'], translationTr: 'Balık suyun içinde.', explanationTr: 'Su içinde olmak "in" ile söylenir.' },
      { id: 'fb28-3', before: 'The rabbit is', after: 'the chair. (altında)', answer: 'under', options: ['in', 'on', 'under'], translationTr: 'Tavşan sandalyenin altında.', explanationTr: '"under" altında demektir.' },
      { id: 'fb28-4', before: 'The cat is', after: 'the sofa. (üstünde)', answer: 'on', options: ['in', 'on', 'under'], translationTr: 'Kedi kanepenin üstünde.', explanationTr: '"on" üstünde demektir.' },
    ],
    listening: {
      title: 'Evcil Hayvan Köşesi',
      contextTr: 'Hayvanların nerede olduğunu dinle.',
      script: 'Welcome to my home! I have three pets. My dog is under the desk. My white rabbit is in the box. And my green parrot is on the tree!',
      scriptTr: 'Evime hoş geldin! Üç evcil hayvanım var. Köpeğim masanın altında. Beyaz tavşanım kutunun içinde. Ve yeşil papağanım ağacın üstünde!',
      questions: [
        { id: 'lq28-1', question: 'Where is the rabbit?', options: ['In the box', 'Under the desk', 'On the tree'], correctIndex: 0, explanationTr: 'Tavşan kutunun içinde ("in the box").' },
        { id: 'lq28-2', question: 'What color is the parrot?', options: ['Red', 'Green', 'Blue'], correctIndex: 1, explanationTr: 'Papağan yeşil ("green parrot").' },
      ],
      orderTask: {
        id: 'lo28-1',
        audioText: 'The cat is under the bed.',
        translationTr: 'Kedi yatağın altında.',
        words: ['bed.', 'the', 'under', 'is', 'cat', 'The'],
      },
    },
    speaking: [
      { id: 'sp28-1', sentence: 'Where is the cat?', translationTr: 'Kedi nerede?', phoneticTip: '"where" → VER.', focusWord: 'where' },
      { id: 'sp28-2', sentence: 'The bird is in the tree.', translationTr: 'Kuş ağacın içinde.', phoneticTip: '"bird" → BÖRD.', focusWord: 'bird' },
      { id: 'sp28-3', sentence: 'My turtle is under the table.', translationTr: 'Kaplumbağam masanın altında.', phoneticTip: '"turtle" → TÖR-tıl.', focusWord: 'turtle' },
      { id: 'sp28-4', sentence: 'The dog is on the chair.', translationTr: 'Köpek sandalyenin üstünde.', phoneticTip: '"chair" → ÇEIR.', focusWord: 'chair' },
      { id: 'sp28-5', sentence: 'I have a cute rabbit.', translationTr: 'Sevimli bir tavşanım var.', phoneticTip: '"rabbit" → RE-bit.', focusWord: 'rabbit' },
    ],
    reading: {
      title: 'Where Is Buddy?',
      levelLabel: 'A1-',
      paragraphs: [
        'I have a little brown dog. His name is Buddy. Today, I cannot find him!',
        'I look in the garden, under the table, and on my bed. No Buddy!',
        'Then I open the big box. Surprise! Buddy is in the box!',
      ],
      glossary: [
        { word: 'find', tr: 'bulmak' },
        { word: 'garden', tr: 'bahçe' },
        { word: 'box', tr: 'kutu' },
        { word: 'surprise', tr: 'sürpriz' },
      ],
      questions: [
        { id: 'rq28-1', question: 'What kind of pet is Buddy?', options: ['A cat', 'A dog', 'A rabbit'], correctIndex: 1, explanationTr: 'Buddy küçük kahverengi bir köpek.' },
        { id: 'rq28-2', question: 'Where was Buddy?', options: ['In the box', 'On the bed', 'In the garden'], correctIndex: 0, explanationTr: 'Buddy kutunun içindeydi.' },
      ],
    },
    writing: {
      scramble: [
        { id: 'ws28-1', promptTr: 'Köpek nerede?', correctSentence: 'Where is the dog?', words: ['dog?', 'the', 'is', 'Where'] },
        { id: 'ws28-2', promptTr: 'Kuş kutunun üstünde.', correctSentence: 'The bird is on the box.', words: ['box.', 'the', 'on', 'is', 'bird', 'The'] },
      ],
      translate: [
        { id: 'wt28-1', promptTr: 'Kedi masanın altında.', acceptedAnswers: ['The cat is under the table', 'Cat is under the table'], hintEn: 'The cat is u... the table.', explanationTr: '"under" altında demektir.' },
        { id: 'wt28-2', promptTr: 'Beyaz bir tavşan.', acceptedAnswers: ['A white rabbit', 'It is a white rabbit'], hintEn: 'A white r...', explanationTr: '"rabbit" tavşandır.' },
      ],
    },
    quiz: [
      { id: 'q28-1', question: 'The fish is _____ the aquarium.', options: ['in', 'on', 'under', 'at'], correctIndex: 0, explanationTr: 'Balık akvaryumun içindedir ("in").' },
      { id: 'q28-2', question: 'Hangisi "kaplumbağa" demektir?', options: ['parrot', 'rabbit', 'turtle', 'bird'], correctIndex: 2, explanationTr: '"turtle" kaplumbağa demektir.' },
      { id: 'q28-3', question: 'A: _____ is the rabbit?\nB: It is under the chair.', options: ['What', 'Who', 'Where', 'How'], correctIndex: 2, explanationTr: 'Yer sorusu "Where" ile sorulur.' },
      { id: 'q28-4', question: 'Masanın üstünde = _____ the table.', options: ['in', 'on', 'under', 'to'], correctIndex: 1, explanationTr: '"on" üstünde demektir.' },
    ],
  },

  'g2-u9': {
    unitId: 'g2-u9',
    grammar: {
      summary: 'Meyvelerin adlarını ve sevdiğimiz/sevmediğimiz meyveleri ("I like / I don’t like") söylemeyi öğreniyoruz.',
      rules: [
        {
          title: 'I like / I don’t like (Severim / Sevmem)',
          tone: 'amber',
          explanation: 'Bir meyveyi sevdiğimizi "I like + çoğul meyve", sevmediğimizi "I don’t like + çoğul meyve" ile söyleriz.',
          examples: [
            { en: 'I like apples and bananas.', tr: 'Elma ve muzu severim.' },
            { en: 'I don’t like lemons.', tr: 'Limon sevmem.' },
            { en: 'Do you like grapes? — Yes, I do!', tr: 'Üzüm sever misin? — Evet, severim!' },
          ],
        },
      ],
      dialogue: {
        title: 'Meyve Sepeti',
        lines: [
          { speaker: 'Ece', en: 'Do you like strawberries?', tr: 'Çilek sever misin?' },
          { speaker: 'Kaan', en: 'Yes, I do! Yummy!', tr: 'Evet, severim! Nefis!' },
          { speaker: 'Ece', en: 'Cut the banana, please.', tr: 'Lütfen muzu kes.' },
          { speaker: 'Kaan', en: 'Here you are!', tr: 'Buyur!' },
        ],
      },
    },
    vocabulary: [
      { id: 'v29-1', en: 'apple', tr: 'elma', pronunciation: 'e-pıl', category: 'Meyve', exampleEn: 'I like red apples.', exampleTr: 'Kırmızı elmaları severim.' },
      { id: 'v29-2', en: 'banana', tr: 'muz', pronunciation: 'bı-naa-nı', category: 'Meyve', exampleEn: 'Peel the banana.', exampleTr: 'Muzu soy.' },
      { id: 'v29-3', en: 'orange', tr: 'portakal', pronunciation: 'o-rınc', category: 'Meyve', exampleEn: 'Sweet oranges.', exampleTr: 'Tatlı portakallar.' },
      { id: 'v29-4', en: 'melon', tr: 'kavun', pronunciation: 'me-lın', category: 'Meyve', exampleEn: 'I like melon.', exampleTr: 'Kavunu severim.' },
      { id: 'v29-5', en: 'watermelon', tr: 'karpuz', pronunciation: 'voo-tır-me-lın', category: 'Meyve', exampleEn: 'Big watermelon!', exampleTr: 'Büyük karpuz!' },
      { id: 'v29-6', en: 'grape', tr: 'üzüm', pronunciation: 'greyp', category: 'Meyve', exampleEn: 'Green grapes.', exampleTr: 'Yeşil üzümler.' },
      { id: 'v29-7', en: 'peach', tr: 'şeftali', pronunciation: 'piiç', category: 'Meyve', exampleEn: 'A soft peach.', exampleTr: 'Yumuşak bir şeftali.' },
      { id: 'v29-8', en: 'strawberry', tr: 'çilek', pronunciation: 'stroo-be-ri', category: 'Meyve', exampleEn: 'I love strawberries.', exampleTr: 'Çileklere bayılırım.' },
      { id: 'v29-9', en: 'eat', tr: 'yemek', pronunciation: 'iit', category: 'Fiil', exampleEn: 'Eat your fruit.', exampleTr: 'Meyveni ye.' },
      { id: 'v29-10', en: 'give', tr: 'vermek', pronunciation: 'giv', category: 'Fiil', exampleEn: 'Give me a peach.', exampleTr: 'Bana bir şeftali ver.' },
    ],
    matching: [
      { id: 'm29-1', left: 'apple', right: 'elma' },
      { id: 'm29-2', left: 'banana', right: 'muz' },
      { id: 'm29-3', left: 'watermelon', right: 'karpuz' },
      { id: 'm29-4', left: 'grape', right: 'üzüm' },
      { id: 'm29-5', left: 'peach', right: 'şeftali' },
      { id: 'm29-6', left: 'strawberry', right: 'çilek' },
    ],
    fillInBlanks: [
      { id: 'fb29-1', before: 'I', after: 'apples! (severim)', answer: 'like', options: ['like', 'cut', 'eat'], translationTr: 'Elmaları severim.', explanationTr: 'Sevdiğimiz meyve için "I like" denir.' },
      { id: 'fb29-2', before: 'I', after: 'like lemons. (sevmem)', answer: "don't", options: ["don't", 'am', 'is'], translationTr: 'Limon sevmem.', explanationTr: 'Olumsuz ifade "I don’t like" şeklindedir.' },
      { id: 'fb29-3', before: 'Give me a', after: ', please.', answer: 'peach', options: ['peach', 'eat', 'like'], translationTr: 'Lütfen bana bir şeftali ver.', explanationTr: '"peach" şeftali demektir.' },
      { id: 'fb29-4', before: 'Do you', after: 'grapes?', answer: 'like', options: ['like', 'are', 'is'], translationTr: 'Üzüm sever misin?', explanationTr: 'Beğeni sorusu "Do you like...?"dır.' },
    ],
    listening: {
      title: 'Meyve Salatası',
      contextTr: 'Meyve salatasında hangi meyveler olduğunu dinle.',
      script: 'Let’s make a fruit salad! I like apples, bananas, and strawberries. My brother likes melon and grapes. We don’t like lemons in our salad!',
      scriptTr: 'Hadi meyve salatası yapalım! Ben elma, muz ve çilek severim. Kardeşim kavun ve üzüm sever. Salatamızda limon sevmeyiz!',
      questions: [
        { id: 'lq29-1', question: 'What does the brother like?', options: ['Melon and grapes', 'Lemons', 'Only apples'], correctIndex: 0, explanationTr: 'Kardeşi kavun ve üzüm seviyor.' },
        { id: 'lq29-2', question: 'What do they NOT like?', options: ['Strawberries', 'Lemons', 'Bananas'], correctIndex: 1, explanationTr: 'Limon sevmiyorlar.' },
      ],
      orderTask: {
        id: 'lo29-1',
        audioText: 'I like red strawberries.',
        translationTr: 'Kırmızı çilekleri severim.',
        words: ['strawberries.', 'red', 'like', 'I'],
      },
    },
    speaking: [
      { id: 'sp29-1', sentence: 'I like bananas and apples.', translationTr: 'Muz ve elmayı severim.', phoneticTip: '"bananas" → bı-NAA-nız.', focusWord: 'bananas' },
      { id: 'sp29-2', sentence: 'I don’t like lemons.', translationTr: 'Limon sevmem.', phoneticTip: '"don’t" → DONT.', focusWord: "don't" },
      { id: 'sp29-3', sentence: 'Eat the sweet watermelon.', translationTr: 'Tatlı karpuzu ye.', phoneticTip: '"watermelon" → VOO-tır-me-lın.', focusWord: 'watermelon' },
      { id: 'sp29-4', sentence: 'Give me two peaches, please.', translationTr: 'Lütfen bana iki şeftali ver.', phoneticTip: '"peaches" → Pİİ-çız.', focusWord: 'peaches' },
      { id: 'sp29-5', sentence: 'Cut the sweet orange.', translationTr: 'Tatlı portakalı kes.', phoneticTip: '"sweet" → SVİİT.', focusWord: 'sweet' },
    ],
    reading: {
      title: 'At the Fruit Market',
      levelLabel: 'A1-',
      paragraphs: [
        'On Sunday, Mom and I go to the fruit market. There are colorful fruits everywhere!',
        'We buy red apples, yellow bananas, and a big green watermelon. I ask for peaches too.',
        'At home, we wash the fruit and eat it together!',
      ],
      glossary: [
        { word: 'market', tr: 'pazar' },
        { word: 'colorful', tr: 'renkli' },
        { word: 'buy', tr: 'satın almak' },
        { word: 'wash', tr: 'yıkamak' },
      ],
      questions: [
        { id: 'rq29-1', question: 'What color is the watermelon?', options: ['Green', 'Yellow', 'Blue'], correctIndex: 0, explanationTr: 'Büyük yeşil bir karpuz alıyorlar.' },
        { id: 'rq29-2', question: 'What do they do before eating?', options: ['Wash the fruit', 'Sleep', 'Run'], correctIndex: 0, explanationTr: 'Yemeden önce meyveleri yıkıyorlar.' },
      ],
    },
    writing: {
      scramble: [
        { id: 'ws29-1', promptTr: 'Üzümleri severim.', correctSentence: 'I like grapes.', words: ['grapes.', 'like', 'I'] },
        { id: 'ws29-2', promptTr: 'Portakal sevmem.', correctSentence: 'I don’t like oranges.', words: ['oranges.', 'like', 'don’t', 'I'] },
      ],
      translate: [
        { id: 'wt29-1', promptTr: 'Elmaları severim.', acceptedAnswers: ['I like apples'], hintEn: 'I like a...', explanationTr: '"I like apples."' },
        { id: 'wt29-2', promptTr: 'Çilek sever misin?', acceptedAnswers: ['Do you like strawberries', 'Do you like strawberry'], hintEn: 'Do you like s...?', explanationTr: '"Do you like strawberries?"' },
      ],
    },
    quiz: [
      { id: 'q29-1', question: 'Hangisi "karpuz" demektir?', options: ['melon', 'watermelon', 'peach', 'grape'], correctIndex: 1, explanationTr: '"watermelon" karpuzdur.' },
      { id: 'q29-2', question: 'A: Do you like apples?\nB: No, _____.', options: ['I do', "I don't", 'it is', 'I am'], correctIndex: 1, explanationTr: 'Olumsuz kısa cevap "No, I don’t." şeklindedir.' },
      { id: 'q29-3', question: 'Which one is a fruit?', options: ['rabbit', 'pencil', 'peach', 'chair'], correctIndex: 2, explanationTr: '"peach" (şeftali) bir meyvedir.' },
      { id: 'q29-4', question: 'I _____ bananas! (severim)', options: ['like', 'cut', 'touch', 'show'], correctIndex: 0, explanationTr: '"like" sevmek demektir.' },
    ],
  },

  'g2-u10': {
    unitId: 'g2-u10',
    grammar: {
      summary: 'Hayvanların adlarını ve yapabildikleri/yapamadıkları eylemleri ("can / can’t") öğreniyoruz.',
      rules: [
        {
          title: 'can / can’t (Yapabilmek / Yapamamak)',
          tone: 'emerald',
          explanation: 'Bir hayvanın yeteneğini söylerken "can", yapamadığını söylerken "can’t" kullanırız.',
          formula: [
            { label: 'Hayvan', example: 'A bird', role: 'subject' },
            { label: 'Yetenek', example: 'can / can’t', role: 'aux' },
            { label: 'Fiil', example: 'fly / swim.', role: 'verb' },
          ],
          examples: [
            { en: 'Birds can fly.', tr: 'Kuşlar uçabilir.' },
            { en: 'Elephants can’t jump.', tr: 'Filler zıplayamaz.' },
            { en: 'Can ducks swim? — Yes, they can!', tr: 'Ördekler yüzebilir mi? — Evet!' },
          ],
        },
      ],
      dialogue: {
        title: 'Hayvanat Bahçesi',
        lines: [
          { speaker: 'Ali', en: 'Look at the monkey! It can climb trees.', tr: 'Maymuna bak! Ağaçlara tırmanabiliyor.' },
          { speaker: 'Maya', en: 'Can the elephant fly?', tr: 'Fil uçabilir mi?' },
          { speaker: 'Ali', en: 'No, it can’t! But it can walk and run.', tr: 'Hayır, uçamaz! Ama yürüyüp koşabilir.' },
        ],
      },
    },
    vocabulary: [
      { id: 'v210-1', en: 'elephant', tr: 'fil', pronunciation: 'e-lı-fınt', category: 'Hayvan', exampleEn: 'The elephant is big.', exampleTr: 'Fil büyüktür.' },
      { id: 'v210-2', en: 'lion', tr: 'aslan', pronunciation: 'la-yın', category: 'Hayvan', exampleEn: 'Lions can run fast.', exampleTr: 'Aslanlar hızlı koşabilir.' },
      { id: 'v210-3', en: 'monkey', tr: 'maymun', pronunciation: 'man-ki', category: 'Hayvan', exampleEn: 'Monkeys can climb.', exampleTr: 'Maymunlar tırmanabilir.' },
      { id: 'v210-4', en: 'duck', tr: 'ördek', pronunciation: 'dak', category: 'Hayvan', exampleEn: 'Ducks can swim.', exampleTr: 'Ördekler yüzebilir.' },
      { id: 'v210-5', en: 'horse', tr: 'at', pronunciation: 'hors', category: 'Hayvan', exampleEn: 'Horses can run.', exampleTr: 'Atlar koşabilir.' },
      { id: 'v210-6', en: 'cow', tr: 'inek', pronunciation: 'kav', category: 'Hayvan', exampleEn: 'Cows give milk.', exampleTr: 'İnekler süt verir.' },
      { id: 'v210-7', en: 'fly', tr: 'uçmak', pronunciation: 'flay', category: 'Fiil', exampleEn: 'Birds can fly.', exampleTr: 'Kuşlar uçabilir.' },
      { id: 'v210-8', en: 'swim', tr: 'yüzmek', pronunciation: 'svim', category: 'Fiil', exampleEn: 'Fish can swim.', exampleTr: 'Balıklar yüzebilir.' },
      { id: 'v210-9', en: 'climb', tr: 'tırmanmak', pronunciation: 'klaym', category: 'Fiil', exampleEn: 'Cats can climb.', exampleTr: 'Kediler tırmanabilir.' },
      { id: 'v210-10', en: 'goat', tr: 'keçi', pronunciation: 'got', category: 'Hayvan', exampleEn: 'Goats can jump.', exampleTr: 'Keçiler zıplayabilir.' },
    ],
    matching: [
      { id: 'm210-1', left: 'elephant', right: 'fil' },
      { id: 'm210-2', left: 'lion', right: 'aslan' },
      { id: 'm210-3', left: 'monkey', right: 'maymun' },
      { id: 'm210-4', left: 'duck', right: 'ördek' },
      { id: 'm210-5', left: 'fly', right: 'uçmak' },
      { id: 'm210-6', left: 'swim', right: 'yüzmek' },
    ],
    fillInBlanks: [
      { id: 'fb210-1', before: 'Birds', after: 'fly.', answer: 'can', options: ['can', "can't", 'is'], translationTr: 'Kuşlar uçabilir.', explanationTr: 'Kuşlar uçabildiği için "can" kullanılır.' },
      { id: 'fb210-2', before: 'Elephants', after: 'fly.', answer: "can't", options: ['can', "can't", 'are'], translationTr: 'Filler uçamaz.', explanationTr: 'Filler uçamadığı için "can’t" kullanılır.' },
      { id: 'fb210-3', before: 'Fish can', after: '.', answer: 'swim', options: ['swim', 'fly', 'climb'], translationTr: 'Balıklar yüzebilir.', explanationTr: 'Balıklar yüzer ("swim").' },
      { id: 'fb210-4', before: 'Monkeys can', after: 'trees.', answer: 'climb', options: ['climb', 'swim', 'fly'], translationTr: 'Maymunlar ağaçlara tırmanabilir.', explanationTr: '"climb" tırmanmak demektir.' },
    ],
    listening: {
      title: 'Çiftlikte ve Ormanda',
      contextTr: 'Hayvanların neler yapabildiğini dinle.',
      script: 'Welcome to animal world! Ducks can swim in the lake. Horses can run very fast. Monkeys can climb trees, and birds can fly high in the sky. I love animals!',
      scriptTr: 'Hayvanlar dünyasına hoş geldin! Ördekler gölde yüzebilir. Atlar çok hızlı koşabilir. Maymunlar ağaçlara tırmanabilir ve kuşlar gökyüzünde yüksekte uçabilir. Hayvanları seviyorum!',
      questions: [
        { id: 'lq210-1', question: 'What can ducks do?', options: ['Fly high', 'Swim in the lake', 'Climb trees'], correctIndex: 1, explanationTr: 'Ördekler gölde yüzebilir.' },
        { id: 'lq210-2', question: 'Which animal can run very fast?', options: ['Horses', 'Fish', 'Turtles'], correctIndex: 0, explanationTr: 'Atlar çok hızlı koşabiliyor.' },
      ],
      orderTask: {
        id: 'lo210-1',
        audioText: 'Monkeys can climb trees.',
        translationTr: 'Maymunlar ağaçlara tırmanabilir.',
        words: ['trees.', 'climb', 'can', 'Monkeys'],
      },
    },
    speaking: [
      { id: 'sp210-1', sentence: 'Birds can fly, but fish can’t.', translationTr: 'Kuşlar uçabilir ama balıklar uçamaz.', phoneticTip: '"fly" → FLAY.', focusWord: 'fly' },
      { id: 'sp210-2', sentence: 'Can an elephant jump?', translationTr: 'Fil zıplayabilir mi?', phoneticTip: '"elephant" → E-lı-fınt.', focusWord: 'elephant' },
      { id: 'sp210-3', sentence: 'Ducks can swim.', translationTr: 'Ördekler yüzebilir.', phoneticTip: '"swim" → SVİM.', focusWord: 'swim' },
      { id: 'sp210-4', sentence: 'Monkeys can climb trees.', translationTr: 'Maymunlar ağaçlara tırmanabilir.', phoneticTip: '"climb" kelimesinde "b" okunmaz: KLAYM.', focusWord: 'climb' },
      { id: 'sp210-5', sentence: 'Lions are big and strong.', translationTr: 'Aslanlar büyük ve güçlüdür.', phoneticTip: '"strong" → STRONG.', focusWord: 'strong' },
    ],
    reading: {
      title: 'Amazing Animals',
      levelLabel: 'A1-',
      paragraphs: [
        'Animals have amazing skills! A fish can swim in the sea, but it cannot walk.',
        'A lion is strong and can run very fast. A monkey is funny and can climb big trees.',
        'Every animal is special!',
      ],
      glossary: [
        { word: 'amazing', tr: 'harika / şaşırtıcı' },
        { word: 'skills', tr: 'yetenekler' },
        { word: 'sea', tr: 'deniz' },
        { word: 'special', tr: 'özel' },
      ],
      questions: [
        { id: 'rq210-1', question: 'What can a fish NOT do?', options: ['Swim', 'Walk', 'Eat'], correctIndex: 1, explanationTr: 'Balık yürüyemez ("cannot walk").' },
        { id: 'rq210-2', question: 'Which animal is strong?', options: ['A lion', 'A duck', 'A rabbit'], correctIndex: 0, explanationTr: 'Aslan güçlüdür ("strong").' },
      ],
    },
    writing: {
      scramble: [
        { id: 'ws210-1', promptTr: 'Ördekler yüzebilir.', correctSentence: 'Ducks can swim.', words: ['swim.', 'can', 'Ducks'] },
        { id: 'ws210-2', promptTr: 'Aslanlar uçamaz.', correctSentence: 'Lions can’t fly.', words: ['fly.', 'can’t', 'Lions'] },
      ],
      translate: [
        { id: 'wt210-1', promptTr: 'Kuşlar uçabilir.', acceptedAnswers: ['Birds can fly'], hintEn: 'Birds can f...', explanationTr: '"Birds can fly."' },
        { id: 'wt210-2', promptTr: 'Atlar koşabilir.', acceptedAnswers: ['Horses can run'], hintEn: 'Horses can r...', explanationTr: '"Horses can run."' },
      ],
    },
    quiz: [
      { id: 'q210-1', question: 'A fish can _____.', options: ['fly', 'swim', 'climb', 'sing'], correctIndex: 1, explanationTr: 'Balık yüzebilir ("swim").' },
      { id: 'q210-2', question: 'An elephant _____ fly.', options: ['can', "can't", 'is', 'like'], correctIndex: 1, explanationTr: 'Fil uçamaz ("can’t").' },
      { id: 'q210-3', question: 'Hangisi "maymun" demektir?', options: ['lion', 'goat', 'monkey', 'cow'], correctIndex: 2, explanationTr: '"monkey" maymundur.' },
      { id: 'q210-4', question: 'A: Can a bird fly?\nB: _____', options: ['Yes, it can.', 'No, it isn’t.', 'I like apples.', 'It is red.'], correctIndex: 0, explanationTr: 'Olumlu kısa cevap "Yes, it can." şeklindedir.' },
    ],
  },
};
