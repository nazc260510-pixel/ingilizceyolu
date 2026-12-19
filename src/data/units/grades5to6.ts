import type { UnitContent } from '@/src/types/curriculum';

export const GRADES_5_TO_6_CONTENT: Record<string, UnitContent> = {
  'g5-u1': {
    unitId: 'g5-u1',
    grammar: {
      summary: '5. sınıfın ilk ünitesinde kendimizi tanıtmayı, okul derslerini, sevdiğimiz/sevmediğimiz dersleri ve konuştuğumuz dilleri ifade etmeyi öğreniyoruz.',
      rules: [
        {
          title: 'Sevdiğimiz ve Sevmediğimiz Dersler (like / dislike)',
          tone: 'rose',
          explanation: 'Bir dersi sevdiğimizi "I like / I love", sevmediğimizi "I dislike / I don’t like" ile ifade ederiz. He/She öznelerinde fiil "-s" takısı alır.',
          formula: [
            { label: 'Özne', example: 'I / She', role: 'subject' },
            { label: 'Fiil', example: 'like / loves', role: 'verb' },
            { label: 'Ders', example: 'Science and Art.', role: 'object' },
          ],
          examples: [
            { en: 'What is your favorite class? — My favorite class is English.', tr: 'En sevdiğin ders nedir? — En sevdiğim ders İngilizcedir.' },
            { en: 'He likes Maths, but he dislikes History.', tr: 'O matematiği sever ama tarihi sevmez.' },
          ],
          tip: 'Yetenek bildirirken "be good at + isim/V-ing" kullanırız: "I am good at solving problems."',
        },
        {
          title: 'How many languages do you speak?',
          tone: 'indigo',
          explanation: 'Kaç dil konuştuğumuzu sorarken "How many languages...?" kalıbını kullanırız.',
          examples: [
            { en: 'I speak two languages: Turkish and English.', tr: 'İki dil konuşurum: Türkçe ve İngilizce.' },
            { en: 'She is good at Music and P.E.', tr: 'O müzik ve beden eğitiminde iyidir.' },
          ],
        },
      ],
      dialogue: {
        title: 'Yeni Okulda İlk Gün',
        lines: [
          { speaker: 'Beren', en: 'Hi! I am Beren. I am from İzmir. Nice to meet you!', tr: 'Selam! Ben Beren. İzmirliyim. Tanıştığımıza memnun oldum!' },
          { speaker: 'Alex', en: 'Hello Beren! I am Alex. I am from England. I speak English and a little Turkish.', tr: 'Merhaba Beren! Ben Alex. İngiltereliyim. İngilizce ve biraz Türkçe konuşurum.' },
          { speaker: 'Beren', en: 'Cool! What are your favorite classes?', tr: 'Harika! En sevdiğin dersler neler?' },
          { speaker: 'Alex', en: 'I love Science and P.E., because I like doing experiments and sports!', tr: 'Fen ve Beden Eğitimini çok seviyorum çünkü deney ve spor yapmayı seviyorum!' },
        ],
      },
    },
    vocabulary: [
      { id: 'v51-1', en: 'Maths', tr: 'Matematik', pronunciation: 'mets', category: 'Dersler', exampleEn: 'I am good at Maths.', exampleTr: 'Matematikte iyiyim.' },
      { id: 'v51-2', en: 'Science', tr: 'Fen Bilimleri', pronunciation: 'say-ıns', category: 'Dersler', exampleEn: 'We do experiments in Science.', exampleTr: 'Fen dersinde deney yaparız.' },
      { id: 'v51-3', en: 'Social Studies', tr: 'Sosyal Bilgiler', pronunciation: 'so-şıl sta-diiz', category: 'Dersler', exampleEn: 'Social Studies is on Monday.', exampleTr: 'Sosyal Bilgiler pazartesi günüdür.' },
      { id: 'v51-4', en: 'P.E. (Physical Education)', tr: 'Beden Eğitimi', pronunciation: 'pi-ii', category: 'Dersler', exampleEn: 'My favorite lesson is P.E.', exampleTr: 'En sevdiğim ders beden eğitimidir.' },
      { id: 'v51-5', en: 'Art', tr: 'Görsel Sanatlar / Resim', pronunciation: 'art', category: 'Dersler', exampleEn: 'I love drawing in Art.', exampleTr: 'Resim dersinde çizmeyi severim.' },
      { id: 'v51-6', en: 'Music', tr: 'Müzik', pronunciation: 'myuu-zik', category: 'Dersler', exampleEn: 'She plays the guitar in Music.', exampleTr: 'O müzik dersinde gitar çalar.' },
      { id: 'v51-7', en: 'Information Technology', tr: 'Bilişim Teknolojileri', pronunciation: 'in-fır-mey-şın tek-na-lı-ci', category: 'Dersler', exampleEn: 'We use computers in I.T.', exampleTr: 'Bilişim dersinde bilgisayar kullanırız.' },
      { id: 'v51-8', en: 'timetable', tr: 'ders programı', pronunciation: 'taym-tey-bıl', category: 'Okul', exampleEn: 'Check your weekly timetable.', exampleTr: 'Haftalık ders programını kontrol et.' },
      { id: 'v51-9', en: 'language', tr: 'dil', pronunciation: 'leng-vic', category: 'Tanışma', exampleEn: 'English is a global language.', exampleTr: 'İngilizce evrensel bir dildir.' },
      { id: 'v51-10', en: 'experiment', tr: 'deney', pronunciation: 'iks-pe-rı-mınt', category: 'Okul', exampleEn: 'Doing experiments is exciting.', exampleTr: 'Deney yapmak heyecan vericidir.' },
      { id: 'v51-11', en: 'solve problems', tr: 'problem çözmek', pronunciation: 'solv prab-lımz', category: 'Fiil', exampleEn: 'I can solve maths problems.', exampleTr: 'Matematik problemlerini çözebilirim.' },
      { id: 'v51-12', en: 'dislike', tr: 'sevmemek', pronunciation: 'dis-layk', category: 'Duygu', exampleEn: 'He dislikes waking up early.', exampleTr: 'O erken uyanmayı sevmez.' },
    ],
    matching: [
      { id: 'm51-1', left: 'Science', right: 'Fen Bilimleri' },
      { id: 'm51-2', left: 'Social Studies', right: 'Sosyal Bilgiler' },
      { id: 'm51-3', left: 'timetable', right: 'ders programı' },
      { id: 'm51-4', left: 'language', right: 'dil' },
      { id: 'm51-5', left: 'experiment', right: 'deney' },
      { id: 'm51-6', left: 'solve problems', right: 'problem çözmek' },
    ],
    fillInBlanks: [
      { id: 'fb51-1', before: 'My favorite', after: 'is Science.', answer: 'class', options: ['class', 'country', 'language'], translationTr: 'En sevdiğim ders Fen Bilimleridir.', explanationTr: 'Ders adı verildiği için "class" kelimesi uygundur.' },
      { id: 'fb51-2', before: 'She is good', after: 'drawing pictures.', answer: 'at', options: ['at', 'in', 'on'], translationTr: 'O resim çizmekte iyidir.', explanationTr: '"be good at" sabit kalıptır (...-da iyi olmak).' },
      { id: 'fb51-3', before: 'How many', after: 'do you speak?', answer: 'languages', options: ['languages', 'timetables', 'experiments'], translationTr: 'Kaç dil konuşursun?', explanationTr: '"speak" (konuşmak) fiiliyle "languages" (diller) kullanılır.' },
      { id: 'fb51-4', before: 'He', after: 'Maths, so he hates solving problems.', answer: 'dislikes', options: ['dislikes', 'loves', 'speaks'], translationTr: 'O matematiği sevmez, bu yüzden problem çözmekten nefret eder.', explanationTr: '"hates" (nefret eder) dendiği için anlamca "dislikes" doğrudur.' },
    ],
    listening: {
      title: 'Elif’in Okul Tanıtımı',
      contextTr: 'Elif’in kendini, konuştuğu dilleri ve ders programını anlattığı kaydı dinle.',
      script: 'Hello! I am Elif and I am ten years old. I study at Atatürk Secondary School. I speak Turkish and English. On Tuesday, I have double Maths and Science. I love Science because doing experiments is fun! I dislike Art because I am not good at drawing.',
      scriptTr: 'Merhaba! Ben Elif ve on yaşındayım. Atatürk Ortaokulu’nda okuyorum. Türkçe ve İngilizce konuşurum. Salı günü iki saat Matematik ve Fen dersim var. Deney yapmak eğlenceli olduğu için Feni seviyorum! Çizimde iyi olmadığım için Resim dersini sevmiyorum.',
      questions: [
        { id: 'lq51-1', question: 'Why does Elif love Science?', options: ['She likes drawing', 'Doing experiments is fun', 'She likes running'], correctIndex: 1, explanationTr: 'Metinde "because doing experiments is fun" diyor.' },
        { id: 'lq51-2', question: 'Which classes does Elif have on Tuesday?', options: ['Maths and Science', 'Art and Music', 'P.E. and History'], correctIndex: 0, explanationTr: 'Salı günü çift saat Matematik ve Fen dersi var.' },
      ],
      orderTask: {
        id: 'lo51-1',
        audioText: 'I am good at playing the guitar.',
        translationTr: 'Gitar çalmakta iyiyim.',
        words: ['guitar.', 'at', 'I', 'playing', 'am', 'the', 'good'],
      },
    },
    speaking: [
      { id: 'sp51-1', sentence: 'My favorite class is English.', translationTr: 'En sevdiğim ders İngilizcedir.', phoneticTip: '"favorite" → FEYV-rıt (iki hece gibi akıcı).', focusWord: 'favorite' },
      { id: 'sp51-2', sentence: 'I speak two languages: Turkish and English.', translationTr: 'İki dil konuşurum: Türkçe ve İngilizce.', phoneticTip: '"languages" → LENG-vi-cız.', focusWord: 'languages' },
      { id: 'sp51-3', sentence: 'I am good at doing experiments.', translationTr: 'Deney yapmakta iyiyim.', phoneticTip: '"experiments" kelimesinde ikinci hece vurgulu: iks-PE-rı-mınts.', focusWord: 'experiments' },
      { id: 'sp51-4', sentence: 'I love art and music lessons.', translationTr: 'Resim ve müzik derslerini çok severim.', phoneticTip: '"lessons" → LE-sınz.', focusWord: 'lessons' },
      { id: 'sp51-5', sentence: 'We have double math on Mondays.', translationTr: 'Pazartesi günleri çift saat matematiğimiz var.', phoneticTip: '"double" → DA-bıl.', focusWord: 'double' },
    ],
    reading: {
      title: 'Meet Our Exchange Student',
      levelLabel: 'A1',
      paragraphs: [
        'This term, we have a new classmate from Italy. Her name is Giulia and she is eleven years old. She speaks Italian, English, and a little German.',
        'Giulia’s favorite lessons are Art and Music. She paints wonderful pictures and plays the violin. She says Maths is difficult, so I help her solve problems on Fridays.',
        'Everyone in class 5-B enjoys spending time with her!',
      ],
      glossary: [
        { word: 'this term', tr: 'bu dönem' },
        { word: 'classmate', tr: 'sınıf arkadaşı' },
        { word: 'violin', tr: 'keman' },
        { word: 'difficult', tr: 'zor' },
        { word: 'enjoys', tr: 'hoşlanır / keyif alır' },
      ],
      questions: [
        { id: 'rq51-1', question: 'How many languages does Giulia speak?', options: ['Two', 'Three', 'Four'], correctIndex: 1, explanationTr: 'İtalyanca, İngilizce ve biraz Almanca olmak üzere 3 dil.' },
        { id: 'rq51-2', question: 'Which subject is difficult for Giulia?', options: ['Music', 'Art', 'Maths'], correctIndex: 2, explanationTr: '"She says Maths is difficult" yazıyor.' },
      ],
    },
    writing: {
      scramble: [
        { id: 'ws51-1', promptTr: 'En sevdiğin ders nedir?', correctSentence: 'What is your favorite class?', words: ['class?', 'is', 'favorite', 'What', 'your'] },
        { id: 'ws51-2', promptTr: 'İngilizce ve Türkçe konuşurum.', correctSentence: 'I speak English and Turkish.', words: ['Turkish.', 'and', 'speak', 'I', 'English'] },
      ],
      translate: [
        { id: 'wt51-1', promptTr: 'Matematikte iyiyim.', acceptedAnswers: ['I am good at Maths', "I'm good at Maths", 'I am good at math', "I'm good at math"], hintEn: 'I am good at M...', explanationTr: '"be good at" kalıbı ile ifade edilir.' },
        { id: 'wt51-2', promptTr: 'Kaç dil konuşursun?', acceptedAnswers: ['How many languages do you speak'], hintEn: 'How many l... do you speak?', explanationTr: 'Sayı soran kalıp "How many"dir.' },
      ],
    },
    quiz: [
      { id: 'q51-1', question: 'A: _____ do you have Science?\nB: On Wednesday and Friday.', options: ['Where', 'When', 'Who', 'How many'], correctIndex: 1, explanationTr: 'Cevap gün adı olduğu için "When" (Ne zaman) sorusu doğrudur.' },
      { id: 'q51-2', question: 'Arda loves running and playing basketball. His favorite lesson is _____.', options: ['Art', 'Maths', 'P.E.', 'History'], correctIndex: 2, explanationTr: 'Koşma ve basketbol Beden Eğitimi (P.E.) dersiyle ilgilidir.' },
      { id: 'q51-3', question: 'I am good _____ solving puzzles.', options: ['at', 'on', 'with', 'under'], correctIndex: 0, explanationTr: '"good at" kalıbı kullanılır.' },
      { id: 'q51-4', question: 'A: How many languages does Emre speak?\nB: _____.', options: ['He is Turkish.', 'He is from Ankara.', 'Two: Turkish and French.', 'On Monday.'], correctIndex: 2, explanationTr: '"How many" sayısı sorar, doğru yanıt "Two: Turkish and French."tir.' },
    ],
  },

  'g5-u2': {
    unitId: 'g5-u2',
    grammar: {
      summary: 'Şehirdeki binaların konumunu tarif etmeyi (prepositions of place) ve kibarca yol tarifi vermeyi öğreniyoruz.',
      rules: [
        {
          title: 'Yer Edatları (Prepositions of Place)',
          tone: 'rose',
          explanation: 'Bir yerin nerede olduğunu anlatmak için "opposite" (karşısında), "next to" (bitişiğinde), "between" (arasında), "behind" (arkasında) kullanırız.',
          examples: [
            { en: 'The bakery is next to the pharmacy.', tr: 'Fırın eczanenin bitişiğindedir.' },
            { en: 'The library is opposite the park.', tr: 'Kütüphane parkın karşısındadır.' },
            { en: 'The bank is between the café and the museum.', tr: 'Banka kafe ile müzenin arasındadır.' },
          ],
          tip: '"between" iki yerin arasında demek için mutlaka "and" ile kullanılır!',
        },
        {
          title: 'Yol Tarifi (Giving Directions)',
          tone: 'sky',
          explanation: 'Yol sorarken "Excuse me, how can I get to the...?" deriz; tarif ederken emir kipiyle net fiiller kullanırız.',
          examples: [
            { en: 'Go straight ahead and turn left.', tr: 'Düz git ve sola dön.' },
            { en: 'Take the second right. It is on your left.', tr: 'İkinci sağa dön. Solunda kalacak.' },
          ],
        },
      ],
      dialogue: {
        title: 'Kasabada Yol Tarifi',
        lines: [
          { speaker: 'Tourist', en: 'Excuse me, where is the museum?', tr: 'Affedersiniz, müze nerede?' },
          { speaker: 'Mert', en: 'Go straight ahead along King Street. Then turn right.', tr: 'King Caddesi boyunca düz gidin. Sonra sağa dönün.' },
          { speaker: 'Tourist', en: 'Is it far from here?', tr: 'Buradan uzak mı?' },
          { speaker: 'Mert', en: 'No, it is opposite the library and next to the post office.', tr: 'Hayır, kütüphanenin karşısında ve postanenin bitişiğinde.' },
        ],
      },
    },
    vocabulary: [
      { id: 'v52-1', en: 'bakery', tr: 'fırın', pronunciation: 'bey-kı-ri', category: 'Yerler', exampleEn: 'I buy bread at the bakery.', exampleTr: 'Fırından ekmek alırım.' },
      { id: 'v52-2', en: 'pharmacy', tr: 'eczane', pronunciation: 'far-mı-si', category: 'Yerler', exampleEn: 'The pharmacy is open today.', exampleTr: 'Eczane bugün açık.' },
      { id: 'v52-3', en: 'library', tr: 'kütüphane', pronunciation: 'lay-brı-ri', category: 'Yerler', exampleEn: 'Be quiet in the library.', exampleTr: 'Kütüphanede sessiz ol.' },
      { id: 'v52-4', en: 'post office', tr: 'postane', pronunciation: 'post o-fis', category: 'Yerler', exampleEn: 'Send letters at the post office.', exampleTr: 'Mektupları postaneden gönder.' },
      { id: 'v52-5', en: 'mosque', tr: 'cami', pronunciation: 'mosk', category: 'Yerler', exampleEn: 'The mosque is near the square.', exampleTr: 'Cami meydanın yakınındadır.' },
      { id: 'v52-6', en: 'bus stop', tr: 'otobüs durağı', pronunciation: 'bas stap', category: 'Ulaşım', exampleEn: 'Wait at the bus stop.', exampleTr: 'Otobüs durağında bekle.' },
      { id: 'v52-7', en: 'opposite', tr: 'karşısında', pronunciation: 'a-pı-zıt', category: 'Edat', exampleEn: 'The café is opposite the bank.', exampleTr: 'Kafe bankanın karşısındadır.' },
      { id: 'v52-8', en: 'between', tr: 'arasında', pronunciation: 'bit-viin', category: 'Edat', exampleEn: 'It is between the park and school.', exampleTr: 'Park ile okulun arasındadır.' },
      { id: 'v52-9', en: 'next to', tr: 'bitişiğinde', pronunciation: 'nekst tu', category: 'Edat', exampleEn: 'Sit next to me.', exampleTr: 'Yanıma otur.' },
      { id: 'v52-10', en: 'go straight ahead', tr: 'düz git', pronunciation: 'go streyt ı-hed', category: 'Tarif', exampleEn: 'Go straight ahead for two blocks.', exampleTr: 'İki blok düz git.' },
      { id: 'v52-11', en: 'turn left / right', tr: 'sola / sağa dön', pronunciation: 'törn left / rayt', category: 'Tarif', exampleEn: 'Turn left at the traffic lights.', exampleTr: 'Trafik ışıklarından sola dön.' },
      { id: 'v52-12', en: 'excuse me', tr: 'affedersiniz', pronunciation: 'iks-kyuuz mi', category: 'İfade', exampleEn: 'Excuse me, how can I go to the zoo?', exampleTr: 'Affedersiniz, hayvanat bahçesine nasıl giderim?' },
    ],
    matching: [
      { id: 'm52-1', left: 'bakery', right: 'fırın' },
      { id: 'm52-2', left: 'pharmacy', right: 'eczane' },
      { id: 'm52-3', left: 'opposite', right: 'karşısında' },
      { id: 'm52-4', left: 'between', right: 'arasında' },
      { id: 'm52-5', left: 'post office', right: 'postane' },
      { id: 'm52-6', left: 'go straight ahead', right: 'düz git' },
    ],
    fillInBlanks: [
      { id: 'fb52-1', before: 'The bank is', after: 'the bakery and the library.', answer: 'between', options: ['between', 'opposite', 'under'], translationTr: 'Banka fırın ile kütüphanenin arasındadır.', explanationTr: 'İki yer ismi ve "and" bağlacı olduğu için "between" gelir.' },
      { id: 'fb52-2', before: 'Go straight ahead and turn', after: 'into Park Street.', answer: 'left', options: ['left', 'between', 'bakery'], translationTr: 'Düz git ve Park Caddesi’ne sola dön.', explanationTr: '"turn left" sola dönmek demektir.' },
      { id: 'fb52-3', before: 'You can buy medicine at the', after: '.', answer: 'pharmacy', options: ['pharmacy', 'mosque', 'bus stop'], translationTr: 'İlacı eczaneden alabilirsin.', explanationTr: 'İlaç (medicine) eczaneden alınır.' },
      { id: 'fb52-4', before: '', after: 'me, where is the toy shop?', answer: 'Excuse', options: ['Excuse', 'Turn', 'Behind'], translationTr: 'Affedersiniz, oyuncakçı nerede?', explanationTr: 'Kibar yol sorma başlangıcı "Excuse me"dir.' },
    ],
    listening: {
      title: 'Kütüphane Nerede?',
      contextTr: 'Konuşmayı dinle ve kütüphanenin yerini bul.',
      script: 'Excuse me, how can I get to the city library? Well, go straight ahead on Green Street. Take the first right. Walk past the bakery. The library is between the post office and the pharmacy. You can’t miss it!',
      scriptTr: 'Affedersiniz, şehir kütüphanesine nasıl gidebilirim? Green Caddesi’nde düz gidin. İlk sağa dönün. Fırının önünden geçin. Kütüphane postane ile eczanenin arasındadır. Kaçırmanız imkânsız!',
      questions: [
        { id: 'lq52-1', question: 'Where should the visitor turn?', options: ['First left', 'First right', 'Second right'], correctIndex: 1, explanationTr: 'Metinde "Take the first right" deniyor.' },
        { id: 'lq52-2', question: 'Where is the library?', options: ['Opposite the school', 'Between the post office and pharmacy', 'Behind the mosque'], correctIndex: 1, explanationTr: 'Postane ile eczanenin arasında olduğu söyleniyor.' },
      ],
      orderTask: {
        id: 'lo52-1',
        audioText: 'Go straight ahead and turn left.',
        translationTr: 'Düz git ve sola dön.',
        words: ['left.', 'and', 'ahead', 'Go', 'turn', 'straight'],
      },
    },
    speaking: [
      { id: 'sp52-1', sentence: 'Excuse me, where is the library?', translationTr: 'Affedersiniz, kütüphane nerede?', phoneticTip: '"library" → LAY-brı-ri.', focusWord: 'library' },
      { id: 'sp52-2', sentence: 'Go straight ahead and turn right.', translationTr: 'Düz gidin ve sağa dönün.', phoneticTip: '"straight" kelimesindeki "gh" harfleri okunmaz: STREYT.', focusWord: 'straight' },
      { id: 'sp52-3', sentence: 'The pharmacy is next to the bakery.', translationTr: 'Eczane fırının bitişiğindedir.', phoneticTip: '"pharmacy" → FAR-mı-si.', focusWord: 'pharmacy' },
      { id: 'sp52-4', sentence: 'The bus stop is opposite the park.', translationTr: 'Otobüs durağı parkın karşısındadır.', phoneticTip: '"opposite" → A-pı-zit.', focusWord: 'opposite' },
      { id: 'sp52-5', sentence: 'Turn left at the second corner.', translationTr: 'İkinci köşeden sola dön.', phoneticTip: '"corner" → KOR-nır.', focusWord: 'corner' },
    ],
    reading: {
      title: 'My Lovely Neighborhood',
      levelLabel: 'A1',
      paragraphs: [
        'I live in a quiet town. There is a big park in front of my house. Every Saturday, my friends and I play football there.',
        'On Main Street, there is a bakery next to the butcher’s. Opposite the bakery, there is a cozy bookshop and a library.',
        'My school is behind the hospital, so I walk to school in just ten minutes!',
      ],
      glossary: [
        { word: 'neighborhood', tr: 'mahalle' },
        { word: 'quiet', tr: 'sakin' },
        { word: 'butcher’s', tr: 'kasap' },
        { word: 'cozy', tr: 'sıcak / rahat' },
        { word: 'just ten minutes', tr: 'sadece on dakikada' },
      ],
      questions: [
        { id: 'rq52-1', question: 'What is in front of the writer’s house?', options: ['A hospital', 'A big park', 'A bakery'], correctIndex: 1, explanationTr: '"There is a big park in front of my house" yazıyor.' },
        { id: 'rq52-2', question: 'Where is the writer’s school?', options: ['Behind the hospital', 'Opposite the park', 'Next to the butcher’s'], correctIndex: 0, explanationTr: 'Okul hastanenin arkasında ("behind the hospital").' },
      ],
    },
    writing: {
      scramble: [
        { id: 'ws52-1', promptTr: 'Eczane fırının karşısındadır.', correctSentence: 'The pharmacy is opposite the bakery.', words: ['bakery.', 'opposite', 'The', 'is', 'pharmacy', 'the'] },
        { id: 'ws52-2', promptTr: 'Kütüphaneye nasıl giderim?', correctSentence: 'How can I get to the library?', words: ['library?', 'to', 'get', 'I', 'can', 'How', 'the'] },
      ],
      translate: [
        { id: 'wt52-1', promptTr: 'Düz git ve sağa dön.', acceptedAnswers: ['Go straight ahead and turn right', 'Go straight and turn right'], hintEn: 'Go straight ... and turn r...', explanationTr: '"düz git" = go straight ahead, "sağa dön" = turn right.' },
        { id: 'wt52-2', promptTr: 'Müze nerede?', acceptedAnswers: ['Where is the museum', "Where's the museum"], hintEn: 'Where is the m...?', explanationTr: 'Konum sorma kalıbı "Where is the museum?"dır.' },
      ],
    },
    quiz: [
      { id: 'q52-1', question: 'You borrow books from the _____.', options: ['bakery', 'library', 'pharmacy', 'butcher’s'], correctIndex: 1, explanationTr: 'Kitap ödünç alınan yer kütüphanedir ("library").' },
      { id: 'q52-2', question: 'The park is _____ the school and the cinema.', options: ['between', 'opposite', 'next', 'front'], correctIndex: 0, explanationTr: 'İki yer ismi "and" ile bağlandığında "between" kullanılır.' },
      { id: 'q52-3', question: 'A: Excuse me, how can I get to the post office?\nB: _____.', options: ['I am from Bursa.', 'It is on Monday.', 'Go straight ahead and take the second left.', 'Yes, I like it.'], correctIndex: 2, explanationTr: 'Yol tarifi sorusuna yön ifadeleriyle cevap verilir.' },
      { id: 'q52-4', question: 'Which one is NOT a direction? (Hangisi yön tarifi değildir?)', options: ['Turn right', 'Go straight', 'Take the first left', 'Bake bread'], correctIndex: 3, explanationTr: '"Bake bread" (ekmek pişirmek) bir yol tarifi değildir.' },
    ],
  },

  'g6-u1': {
    unitId: 'g6-u1',
    grammar: {
      summary: 'Günlük rutinlerimizi (Simple Present Tense), saatleri ve tarihleri doğru şekilde söylemeyi öğreniyoruz.',
      rules: [
        {
          title: 'Simple Present Tense (Geniş Zaman)',
          tone: 'indigo',
          explanation: 'Her gün yaptığımız alışkanlıkları anlatırken geniş zaman kullanırız. He / She / It öznelerinde olumlu cümlede fiil "-s / -es / -ies" alır.',
          formula: [
            { label: 'Özne', example: 'He / She', role: 'subject' },
            { label: 'Fiil + s', example: 'attends / does', role: 'verb' },
            { label: 'Zaman', example: 'at 4:30 p.m.', role: 'time' },
          ],
          examples: [
            { en: 'I wake up at half past seven every morning.', tr: 'Her sabah yedi buçukta uyanırım.' },
            { en: 'She takes folk dance courses on Sundays.', tr: 'O pazar günleri halk dansları kursuna gider.' },
            { en: 'Do you take a nap after school? — No, I don’t.', tr: 'Okuldan sonra şekerleme yapar mısın? — Hayır, yapmam.' },
          ],
          tip: 'Günlerden önce "on", saatlerden önce "at", aylardan/yıllardan önce "in" kullanılır: on Monday, at 8 o’clock, in June.',
        },
      ],
      dialogue: {
        title: 'Okul Sonrası Rutin',
        lines: [
          { speaker: 'Kaan', en: 'What do you do after school, Selin?', tr: 'Okuldan sonra ne yaparsın Selin?' },
          { speaker: 'Selin', en: 'I arrive home at quarter to four. First, I have a rest and eat a snack.', tr: 'Saat üçe çeyrek kala eve varırım. Önce dinlenip atıştırmalık yerim.' },
          { speaker: 'Kaan', en: 'Do you attend any clubs?', tr: 'Herhangi bir kulübe katılıyor musun?' },
          { speaker: 'Selin', en: 'Yes! I attend the chess club on Wednesdays at half past four.', tr: 'Evet! Çarşamba günleri dört buçukta satranç kulübüne katılıyorum.' },
        ],
      },
    },
    vocabulary: [
      { id: 'v61-1', en: 'attend', tr: 'katılmak', pronunciation: 'ı-tend', category: 'Fiil', exampleEn: 'I attend a guitar course.', exampleTr: 'Gitar kursuna katılırım.' },
      { id: 'v61-2', en: 'take a nap', tr: 'şekerleme yapmak', pronunciation: 'teyk ı nep', category: 'Rutin', exampleEn: 'He takes a nap after lunch.', exampleTr: 'Öğle yemeğinden sonra şekerleme yapar.' },
      { id: 'v61-3', en: 'run errands', tr: 'ev dışı ayak işlerini halletmek', pronunciation: 'ran e-rınds', category: 'Rutin', exampleEn: 'I help my dad run errands.', exampleTr: 'Babama işleri halletmede yardım ederim.' },
      { id: 'v61-4', en: 'take care of', tr: 'ilgilenmek / bakmak', pronunciation: 'teyk ker ov', category: 'Rutin', exampleEn: 'She takes care of her cat.', exampleTr: 'Kedisine bakar / ilgilenir.' },
      { id: 'v61-5', en: 'folk dance', tr: 'halk dansı', pronunciation: 'fok dens', category: 'Etkinlik', exampleEn: 'We learn folk dance on Friday.', exampleTr: 'Cuma günü halk dansı öğreniriz.' },
      { id: 'v61-6', en: 'traditional', tr: 'geleneksel', pronunciation: 'trı-di-şı-nıl', category: 'Sıfat', exampleEn: 'It is a traditional dance.', exampleTr: 'Bu geleneksel bir danstır.' },
      { id: 'v61-7', en: 'keep a diary', tr: 'günlük tutmak', pronunciation: 'kiip ı day-ı-ri', category: 'Rutin', exampleEn: 'I keep a diary every night.', exampleTr: 'Her gece günlük tutarım.' },
      { id: 'v61-8', en: 'hang around', tr: 'vakit geçirmek / takılmak', pronunciation: 'heng ı-raund', category: 'Rutin', exampleEn: 'They hang around at the park.', exampleTr: 'Parkta vakit geçirirler.' },
      { id: 'v61-9', en: 'quarter past', tr: 'çeyrek geçe', pronunciation: 'kvor-tır pest', category: 'Zaman', exampleEn: 'School starts at quarter past eight.', exampleTr: 'Okul sekizi çeyrek geçe başlar.' },
      { id: 'v61-10', en: 'half past', tr: 'buçuk', pronunciation: 'haaf pest', category: 'Zaman', exampleEn: 'I go to bed at half past nine.', exampleTr: 'Dokuz buçukta yatarım.' },
    ],
    matching: [
      { id: 'm61-1', left: 'attend', right: 'katılmak' },
      { id: 'm61-2', left: 'take a nap', right: 'şekerleme yapmak' },
      { id: 'm61-3', left: 'run errands', right: 'ayak işleri yapmak' },
      { id: 'm61-4', left: 'keep a diary', right: 'günlük tutmak' },
      { id: 'm61-5', left: 'quarter past', right: 'çeyrek geçe' },
      { id: 'm61-6', left: 'traditional', right: 'geleneksel' },
    ],
    fillInBlanks: [
      { id: 'fb61-1', before: 'My brother', after: 'the chess club every Thursday.', answer: 'attends', options: ['attend', 'attends', 'attending'], translationTr: 'Kardeşim her perşembe satranç kulübüne katılır.', explanationTr: 'Özne "My brother" (he) olduğu için fiil "-s" takısı alır.' },
      { id: 'fb61-2', before: 'I visit my grandparents', after: 'Sundays.', answer: 'on', options: ['in', 'at', 'on'], translationTr: 'Pazar günleri büyükanne ve dedemi ziyaret ederim.', explanationTr: 'Haftanın günlerinden önce "on" kullanılır.' },
      { id: 'fb61-3', before: 'Classes start', after: 'half past eight.', answer: 'at', options: ['in', 'at', 'on'], translationTr: 'Dersler sekiz buçukta başlar.', explanationTr: 'Saatlerden önce "at" edatı kullanılır.' },
      { id: 'fb61-4', before: 'After school, I usually', after: 'care of our dog.', answer: 'take', options: ['take', 'run', 'keep'], translationTr: 'Okuldan sonra genellikle köpeğimizle ilgilenirim.', explanationTr: '"take care of" (ilgilenmek/bakmak) sabit fiil grubudur.' },
    ],
    listening: {
      title: 'Cem’in Cumartesi Programı',
      contextTr: 'Cem’in hafta sonu rutinini dinle ve saatleri yakala.',
      script: 'Hello! Saturday is my favorite day. I wake up at nine o’clock and have a big breakfast. At half past ten, I attend my swimming course. In the afternoon, I run errands with my dad and hang around with my cousins. Before sleeping, I keep a diary at ten p.m.',
      scriptTr: 'Merhaba! Cumartesi en sevdiğim gün. Saat dokuzda uyanır ve büyük bir kahvaltı yaparım. On buçukta yüzme kursuma katılırım. Öğleden sonra babamla işleri halleder ve kuzenlerimle vakit geçiririm. Uyumadan önce saat 22.00’de günlük tutarım.',
      questions: [
        { id: 'lq61-1', question: 'What time does Cem attend his swimming course?', options: ['09:00', '10:30', '16:30'], correctIndex: 1, explanationTr: 'Metinde "At half past ten" (10:30) diyor.' },
        { id: 'lq61-2', question: 'What does he do before sleeping?', options: ['Watches TV', 'Keeps a diary', 'Takes a nap'], correctIndex: 1, explanationTr: 'Uyumadan önce günlük tuttuğunu söylüyor.' },
      ],
      orderTask: {
        id: 'lo61-1',
        audioText: 'She visits her aunt on Saturdays.',
        translationTr: 'O cumartesi günleri teyzesini ziyaret eder.',
        words: ['Saturdays.', 'aunt', 'on', 'visits', 'her', 'She'],
      },
    },
    speaking: [
      { id: 'sp61-1', sentence: 'I wake up at quarter past seven.', translationTr: 'Yediyi çeyrek geçe uyanırım.', phoneticTip: '"quarter" → KVOR-tır.', focusWord: 'quarter' },
      { id: 'sp61-2', sentence: 'He attends a traditional folk dance course.', translationTr: 'O geleneksel bir halk dansları kursuna katılır.', phoneticTip: '"traditional" → trı-Dİ-şı-nıl.', focusWord: 'traditional' },
      { id: 'sp61-3', sentence: 'Do you keep a diary every night?', translationTr: 'Her gece günlük tutar mısın?', phoneticTip: '"diary" → DAY-ı-ri.', focusWord: 'diary' },
      { id: 'sp61-4', sentence: 'She runs errands for her parents on Saturdays.', translationTr: 'Cumartesileri ailesi için ayak işlerine koşar.', phoneticTip: '"errands" → E-rındz.', focusWord: 'errands' },
      { id: 'sp61-5', sentence: 'I take a nap after coming home from school.', translationTr: 'Okuldan eve geldikten sonra şekerleme yaparım.', phoneticTip: '"nap" → NEP.', focusWord: 'nap' },
    ],
    reading: {
      title: 'A Busy Weekday',
      levelLabel: 'A1+',
      paragraphs: [
        'Asya is a sixth-grade student. On weekdays, she gets up at 7:15 a.m. After breakfast, she catches the school bus at quarter to eight.',
        'Her lessons finish at 3:30 p.m. She arrives home tired, so she takes a short nap first. Then she finishes her homework and helps her mother set the table.',
        'Before going to bed at 10 p.m., Asya always writes about her day in her diary.',
      ],
      glossary: [
        { word: 'weekdays', tr: 'hafta içi günler' },
        { word: 'catches', tr: 'yakalar / biner' },
        { word: 'arrives', tr: 'varır' },
        { word: 'set the table', tr: 'sofrayı kurmak' },
      ],
      questions: [
        { id: 'rq61-1', question: 'What time does Asya catch the school bus?', options: ['7:15', '7:45', '8:15'], correctIndex: 1, explanationTr: '"quarter to eight" = 7:45 (sekize çeyrek kala).' },
        { id: 'rq61-2', question: 'What does Asya do right after arriving home?', options: ['Does homework', 'Takes a short nap', 'Sets the table'], correctIndex: 1, explanationTr: 'Eve yorgun döndüğünde önce kısa bir şekerleme yapıyor.' },
      ],
    },
    writing: {
      scramble: [
        { id: 'ws61-1', promptTr: 'Her gün saat dokuzda uyurum.', correctSentence: 'I sleep at nine o’clock every day.', words: ['day.', 'at', 'I', 'every', 'o’clock', 'sleep', 'nine'] },
        { id: 'ws61-2', promptTr: 'O cumartesi günleri tenis oynar.', correctSentence: 'She plays tennis on Saturdays.', words: ['Saturdays.', 'tennis', 'plays', 'on', 'She'] },
      ],
      translate: [
        { id: 'wt61-1', promptTr: 'Okuldan sonra şekerleme yaparım.', acceptedAnswers: ['I take a nap after school'], hintEn: 'I take a n... after school.', explanationTr: '"şekerleme yapmak" = take a nap.' },
        { id: 'wt61-2', promptTr: 'Saat sekiz buçukta kahvaltı yaparım.', acceptedAnswers: ['I have breakfast at half past eight', 'I have breakfast at 8:30'], hintEn: 'I have breakfast at half ...', explanationTr: 'Saatlerden önce "at" kullanılır.' },
      ],
    },
    quiz: [
      { id: 'q61-1', question: 'My sister usually _____ her homework at 5 p.m.', options: ['do', 'does', 'doing', 'is'], correctIndex: 1, explanationTr: 'Özne "My sister" (she) olduğu için "does" kullanılır.' },
      { id: 'q61-2', question: 'What time is "quarter to nine"?', options: ['08:15', '08:45', '09:15', '09:45'], correctIndex: 1, explanationTr: '"quarter to nine" dokuza çeyrek kala, yani 08:45 demektir.' },
      { id: 'q61-3', question: 'We have a science project _____ October 14th.', options: ['at', 'in', 'on', 'of'], correctIndex: 2, explanationTr: 'Gün belirten tam tarihlerden önce "on" kullanılır.' },
      { id: 'q61-4', question: 'A: _____ does your dad go to work?\nB: At quarter past seven.', options: ['Where', 'What time', 'Who', 'Why'], correctIndex: 1, explanationTr: 'Saat sorulduğu için "What time" doğrudur.' },
    ],
  },

  'g6-u2': {
    unitId: 'g6-u2',
    grammar: {
      summary: 'Kahvaltılık yiyecekleri, "like / don’t like" ile tercihlerimizi ve sayılabilen/sayılamayan yiyecekler için "some / any" kullanımını öğreniyoruz.',
      rules: [
        {
          title: 'some / any (biraz / hiç)',
          tone: 'indigo',
          explanation: 'Olumlu cümlelerde (hem çoğul hem sayılamayan isimlerle) "some", olumsuz ve soru cümlelerinde "any" kullanılır.',
          examples: [
            { en: 'There is some honey and butter on the table.', tr: 'Masada biraz bal ve tereyağı var.' },
            { en: 'There aren’t any olives left.', tr: 'Hiç zeytin kalmadı.' },
            { en: 'Is there any orange juice?', tr: 'Hiç portakal suyu var mı?' },
          ],
          tip: 'İkram ve ricalarda soru cümlesi olsa bile "some" kullanılır: "Would you like some tea?"',
        },
        {
          title: 'Tercih ve İkram İfadeleri',
          tone: 'emerald',
          explanation: 'Bir yiyeceği severken "I love / Yummy!", sevmezken "No, thanks / It’s all gone" gibi ifadeler kullanırız.',
          examples: [
            { en: 'Want some bagels? — Yes, please! They are nutritious.', tr: 'Biraz simit ister misin? — Evet lütfen! Çok besleyicidir.' },
            { en: 'Do you like junk food? — No, I think it is unhealthy.', tr: 'Abur cuburu sever misin? — Hayır, bence sağlıksız.' },
          ],
        },
      ],
      dialogue: {
        title: 'Pazar Kahvaltısı',
        lines: [
          { speaker: 'Mom', en: 'Good morning! Would you like some pancakes with honey?', tr: 'Günaydın! Ballı pankek ister misin?' },
          { speaker: 'Ege', en: 'Yummy! Yes, please. Can I also have some orange juice?', tr: 'Nefis! Evet lütfen. Biraz portakal suyu da alabilir miyim?' },
          { speaker: 'Mom', en: 'Sorry, it is all gone! How about some milk?', tr: 'Üzgünüm, hepsi bitti! Biraz süte ne dersin?' },
          { speaker: 'Ege', en: 'Okay, milk is healthy and nutritious!', tr: 'Tamam, süt sağlıklı ve besleyicidir!' },
        ],
      },
    },
    vocabulary: [
      { id: 'v62-1', en: 'bagel', tr: 'simit', pronunciation: 'bey-gıl', category: 'Yiyecek', exampleEn: 'I eat a warm bagel for breakfast.', exampleTr: 'Kahvaltıda sıcak simit yerim.' },
      { id: 'v62-2', en: 'croissant', tr: 'kruvasan', pronunciation: 'krua-san', category: 'Yiyecek', exampleEn: 'Croissants are popular in France.', exampleTr: 'Kruvasan Fransa’da popülerdir.' },
      { id: 'v62-3', en: 'olive', tr: 'zeytin', pronunciation: 'a-lıv', category: 'Yiyecek', exampleEn: 'There are black and green olives.', exampleTr: 'Siyah ve yeşil zeytinler var.' },
      { id: 'v62-4', en: 'honey', tr: 'bal', pronunciation: 'ha-ni', category: 'Yiyecek', exampleEn: 'Honey and butter taste great.', exampleTr: 'Bal ve tereyağı harika tat verir.' },
      { id: 'v62-5', en: 'butter', tr: 'tereyağı', pronunciation: 'ba-tır', category: 'Yiyecek', exampleEn: 'Pass me the butter, please.', exampleTr: 'Tereyağını uzatır mısın lütfen.' },
      { id: 'v62-6', en: 'cereal', tr: 'kahvaltılık gevrek', pronunciation: 'si-ri-ıl', category: 'Yiyecek', exampleEn: 'I have cereal with milk.', exampleTr: 'Sütlü gevrek yerim.' },
      { id: 'v62-7', en: 'nutritious', tr: 'besleyici', pronunciation: 'nyu-tri-şıs', category: 'Sıfat', exampleEn: 'Eggs are very nutritious.', exampleTr: 'Yumurta çok besleyicidir.' },
      { id: 'v62-8', en: 'junk food', tr: 'abur cubur', pronunciation: 'cank fuud', category: 'İfade', exampleEn: 'Avoid eating junk food.', exampleTr: 'Abur cubur yemekten kaçın.' },
      { id: 'v62-9', en: 'it’s all gone', tr: 'hepsi bitti', pronunciation: 'its ool gan', category: 'İfade', exampleEn: 'Sorry, the jam is all gone.', exampleTr: 'Üzgünüm, reçelin hepsi bitti.' },
      { id: 'v62-10', en: 'yummy', tr: 'nefis / çok lezzetli', pronunciation: 'ya-mi', category: 'Sıfat', exampleEn: 'This omelette is yummy!', exampleTr: 'Bu omlet nefis!' },
    ],
    matching: [
      { id: 'm62-1', left: 'bagel', right: 'simit' },
      { id: 'm62-2', left: 'honey', right: 'bal' },
      { id: 'm62-3', left: 'olive', right: 'zeytin' },
      { id: 'm62-4', left: 'nutritious', right: 'besleyici' },
      { id: 'm62-5', left: 'junk food', right: 'abur cubur' },
      { id: 'm62-6', left: 'it’s all gone', right: 'hepsi bitti' },
    ],
    fillInBlanks: [
      { id: 'fb62-1', before: 'Would you like', after: 'orange juice?', answer: 'some', options: ['some', 'any', 'a'], translationTr: 'Biraz portakal suyu ister misin?', explanationTr: 'İkram/teklif sorularında "some" kullanılır.' },
      { id: 'fb62-2', before: 'There aren’t', after: 'olives on the plate.', answer: 'any', options: ['some', 'any', 'an'], translationTr: 'Tabakta hiç zeytin yok.', explanationTr: 'Olumsuz cümlelerde "any" kullanılır.' },
      { id: 'fb62-3', before: 'Sorry, we don’t have jam. It’s all', after: '.', answer: 'gone', options: ['gone', 'yummy', 'healthy'], translationTr: 'Üzgünüm, reçelimiz yok. Hepsi bitti.', explanationTr: '"It’s all gone" hepsi bitti anlamına gelir.' },
      { id: 'fb62-4', before: 'Eggs and cheese are healthy and', after: '.', answer: 'nutritious', options: ['nutritious', 'junk', 'bad'], translationTr: 'Yumurta ve peynir sağlıklı ve besleyicidir.', explanationTr: 'Sağlıklı yiyecekleri "nutritious" (besleyici) ile niteleriz.' },
    ],
    listening: {
      title: 'Türk ve İngiliz Kahvaltısı',
      contextTr: 'Konuşmayı dinle ve iki kahvaltı arasındaki farkı yakala.',
      script: 'Hi! My name is Leyla. In Türkiye, we love big family breakfasts with cheese, olives, tomatoes, cucumbers, honey, and warm bagels. We drink black tea. My friend Oliver from England usually has cereal with milk, toast with jam, or beans on toast. Both breakfasts give energy for the day!',
      scriptTr: 'Selam! Ben Leyla. Türkiye’de peynir, zeytin, domates, salatalık, bal ve sıcak simitli büyük aile kahvaltılarını severiz. Siyah çay içeriz. İngiltereli arkadaşım Oliver genellikle sütlü gevrek, reçelli tost veya fasulyeli tost yer. İki kahvaltı da güne enerji verir!',
      questions: [
        { id: 'lq62-1', question: 'What does Oliver usually drink or eat?', options: ['Bagel and black tea', 'Cereal with milk', 'Olives and honey'], correctIndex: 1, explanationTr: 'Oliver sütlü gevrek (cereal with milk) yer.' },
        { id: 'lq62-2', question: 'What do Leyla’s family love for breakfast?', options: ['Junk food', 'Big family breakfasts with tea', 'Only fruit'], correctIndex: 1, explanationTr: 'Çay eşliğinde büyük aile kahvaltılarını seviyorlar.' },
      ],
      orderTask: {
        id: 'lo62-1',
        audioText: 'Would you like some honey?',
        translationTr: 'Biraz bal ister misin?',
        words: ['honey?', 'like', 'some', 'Would', 'you'],
      },
    },
    speaking: [
      { id: 'sp62-1', sentence: 'Would you like some warm bagels?', translationTr: 'Biraz sıcak simit ister misin?', phoneticTip: '"bagels" → BEY-gılz.', focusWord: 'bagels' },
      { id: 'sp62-2', sentence: 'Milk and eggs are very nutritious.', translationTr: 'Süt ve yumurta çok besleyicidir.', phoneticTip: '"nutritious" → nyu-TRİ-şıs.', focusWord: 'nutritious' },
      { id: 'sp62-3', sentence: 'Sorry, the orange juice is all gone.', translationTr: 'Üzgünüm, portakal suyunun hepsi bitti.', phoneticTip: '"juice" → CUUS.', focusWord: 'juice' },
      { id: 'sp62-4', sentence: 'Can I have some honey and butter, please?', translationTr: 'Biraz bal ve tereyağı alabilir miyim lütfen?', phoneticTip: '"honey" → HA-ni.', focusWord: 'honey' },
      { id: 'sp62-5', sentence: 'Enjoy your meal! It looks delicious.', translationTr: 'Afiyet olsun! Çok lezzetli görünüyor.', phoneticTip: '"delicious" → di-Lİ-şıs.', focusWord: 'delicious' },
    ],
    reading: {
      title: 'Healthy Start to the Day',
      levelLabel: 'A1+',
      paragraphs: [
        'Nutritionists say breakfast is the most important meal of the day. Children who eat a nutritious breakfast concentrate better at school.',
        'Instead of junk food like chips and sugary drinks, try having boiled eggs, white cheese, walnuts, and a glass of milk or fresh orange juice.',
        'Remember: good food builds a strong body and a happy mind!',
      ],
      glossary: [
        { word: 'nutritionists', tr: 'beslenme uzmanları' },
        { word: 'meal', tr: 'öğün' },
        { word: 'concentrate', tr: 'odaklanmak' },
        { word: 'instead of', tr: 'yerine' },
        { word: 'walnuts', tr: 'ceviz' },
      ],
      questions: [
        { id: 'rq62-1', question: 'Why is breakfast important?', options: ['It helps children concentrate', 'It makes you sleepy', 'It is junk food'], correctIndex: 0, explanationTr: 'Besleyici kahvaltı yapan çocuklar okulda daha iyi odaklanır.' },
        { id: 'rq62-2', question: 'Which is recommended instead of chips?', options: ['Sugary drinks', 'Boiled eggs and walnuts', 'Candy'], correctIndex: 1, explanationTr: 'Haşlanmış yumurta, beyaz peynir ve ceviz öneriliyor.' },
      ],
    },
    writing: {
      scramble: [
        { id: 'ws62-1', promptTr: 'Biraz çay ister misin?', correctSentence: 'Would you like some tea?', words: ['tea?', 'some', 'like', 'you', 'Would'] },
        { id: 'ws62-2', promptTr: 'Buzdolabında hiç süt yok.', correctSentence: 'There is not any milk in the fridge.', words: ['fridge.', 'the', 'in', 'milk', 'any', 'not', 'is', 'There'] },
      ],
      translate: [
        { id: 'wt62-1', promptTr: 'Hepsi bitti!', acceptedAnswers: ["It's all gone", 'It is all gone'], hintEn: "It's all g...", explanationTr: '"Hepsi bitti" kalıbı "It’s all gone." şeklindedir.' },
        { id: 'wt62-2', promptTr: 'Yumurta çok besleyicidir.', acceptedAnswers: ['Eggs are very nutritious', 'An egg is very nutritious'], hintEn: 'Eggs are very n...', explanationTr: '"besleyici" = nutritious.' },
      ],
    },
    quiz: [
      { id: 'q62-1', question: 'A: Can I have some jam, please?\nB: Sorry, _____.', options: ['yummy!', 'it’s all gone.', 'you are welcome.', 'here is some junk food.'], correctIndex: 1, explanationTr: '"Üzgünüm" dedikten sonra hepsinin bittiği ("it’s all gone") söylenir.' },
      { id: 'q62-2', question: 'There isn’t _____ butter in the kitchen.', options: ['some', 'any', 'a', 'many'], correctIndex: 1, explanationTr: 'Olumsuz cümlede sayılamayan isimle "any" kullanılır.' },
      { id: 'q62-3', question: 'Which one is UNHEALTHY? (Hangisi sağlıksızdır?)', options: ['boiled egg', 'walnuts', 'junk food', 'honey'], correctIndex: 2, explanationTr: 'Abur cubur ("junk food") sağlıksızdır.' },
      { id: 'q62-4', question: 'A: Would you like _____ croissants?\nB: Yes, please!', options: ['any', 'some', 'a', 'no'], correctIndex: 1, explanationTr: 'İkram sorularında çoğul isimle "some" kullanılır.' },
    ],
  },
};
