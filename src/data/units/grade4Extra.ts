import type { UnitContent } from '@/src/types/curriculum';

export const GRADE_4_EXTRA_CONTENT: Record<string, UnitContent> = {
  'g4-u3': {
    unitId: 'g4-u3',
    grammar: {
      summary: 'Çizgi film karakterlerinin yapabildiklerini ("can / can’t") ve sahiplik sıfatlarını ("his / her / my") öğreniyoruz.',
      rules: [
        {
          title: 'can / can’t ve Sahiplik Sıfatları',
          tone: 'amber',
          explanation: 'Bir karakterin süper güçlerini "He can fly / She can’t dive" ile söyleriz. "his" erkekler için "onun", "her" kadınlar/kızlar için "onun" demektir.',
          formula: [
            { label: 'Özne', example: 'Superman', role: 'subject' },
            { label: 'Yetenek', example: 'can / can’t', role: 'aux' },
            { label: 'Fiil', example: 'fly / lift a car.', role: 'verb' },
          ],
          examples: [
            { en: 'He can drive a car, but he can’t play the piano.', tr: 'Araba sürebilir ama piyano çalamaz.' },
            { en: 'This is her guitar. That is his kite.', tr: 'Bu onun (kız) gitarı. Şu onun (erkek) uçurtması.' },
          ],
        },
      ],
      dialogue: {
        title: 'Favori Kahraman',
        lines: [
          { speaker: 'Efe', en: 'Who is your favorite cartoon character?', tr: 'En sevdiğin çizgi film karakteri kim?' },
          { speaker: 'Ada', en: 'I love Elsa! She can make ice.', tr: 'Elsa’yı severim! Buz yapabiliyor.' },
          { speaker: 'Efe', en: 'Can she fly?', tr: 'Uçabilir mi?' },
          { speaker: 'Ada', en: 'No, she can’t fly, but she can sing beautifully!', tr: 'Hayır uçamaz ama çok güzel şarkı söyleyebilir!' },
        ],
      },
    },
    vocabulary: [
      { id: 'v43-1', en: 'dive', tr: 'dalmak', pronunciation: 'dayv', category: 'Yetenek', exampleEn: 'He can dive into the sea.', exampleTr: 'Denize dalabilir.' },
      { id: 'v43-2', en: 'catch', tr: 'yakalamak', pronunciation: 'keç', category: 'Yetenek', exampleEn: 'She can catch the ball.', exampleTr: 'Topu yakalayabilir.' },
      { id: 'v43-3', en: 'carry', tr: 'taşımak', pronunciation: 'ke-ri', category: 'Yetenek', exampleEn: 'He can carry heavy boxes.', exampleTr: 'Ağır kutuları taşıyabilir.' },
      { id: 'v43-4', en: 'lift', tr: 'kaldırmak', pronunciation: 'lift', category: 'Yetenek', exampleEn: 'The hero can lift a car.', exampleTr: 'Kahraman bir arabayı kaldırabilir.' },
      { id: 'v43-5', en: 'drive a car', tr: 'araba sürmek', pronunciation: 'drayv ı kar', category: 'Yetenek', exampleEn: 'Can she drive a car?', exampleTr: 'Araba sürebilir mi?' },
      { id: 'v43-6', en: 'play the piano', tr: 'piyano çalmak', pronunciation: 'pley dı pi-e-no', category: 'Yetenek', exampleEn: 'He can play the piano.', exampleTr: 'Piyano çalabilir.' },
      { id: 'v43-7', en: 'take pictures', tr: 'fotoğraf çekmek', pronunciation: 'teyk pik-çırz', category: 'Yetenek', exampleEn: 'I can take pictures.', exampleTr: 'Fotoğraf çekebilirim.' },
      { id: 'v43-8', en: 'his', tr: 'onun (erkek)', pronunciation: 'hiz', category: 'Sahiplik', exampleEn: 'This is his bike.', exampleTr: 'Bu onun bisikleti.' },
      { id: 'v43-9', en: 'her', tr: 'onun (kız)', pronunciation: 'hör', category: 'Sahiplik', exampleEn: 'That is her book.', exampleTr: 'Şu onun kitabı.' },
      { id: 'v43-10', en: 'help people', tr: 'insanlara yardım etmek', pronunciation: 'help pii-pıl', category: 'Yetenek', exampleEn: 'Heroes help people.', exampleTr: 'Kahramanlar insanlara yardım eder.' },
    ],
    matching: [
      { id: 'm43-1', left: 'dive', right: 'dalmak' },
      { id: 'm43-2', left: 'catch', right: 'yakalamak' },
      { id: 'm43-3', left: 'carry', right: 'taşımak' },
      { id: 'm43-4', left: 'lift', right: 'kaldırmak' },
      { id: 'm43-5', left: 'his', right: 'onun (erkek)' },
      { id: 'm43-6', left: 'her', right: 'onun (kız)' },
    ],
    fillInBlanks: [
      { id: 'fb43-1', before: 'That is Ela.', after: 'guitar is red.', answer: 'Her', options: ['His', 'Her', 'My'], translationTr: 'Şu Ela. Onun gitarı kırmızı.', explanationTr: 'Kızlar için "onun" = "Her".' },
      { id: 'fb43-2', before: 'This is Mert.', after: 'bike is blue.', answer: 'His', options: ['His', 'Her', 'Our'], translationTr: 'Bu Mert. Onun bisikleti mavi.', explanationTr: 'Erkekler için "onun" = "His".' },
      { id: 'fb43-3', before: 'Superboy can', after: 'heavy cars.', answer: 'lift', options: ['lift', 'dive', 'take'], translationTr: 'Superboy ağır arabaları kaldırabilir.', explanationTr: '"lift" kaldırmak demektir.' },
      { id: 'fb43-4', before: 'Can you', after: 'pictures?', answer: 'take', options: ['take', 'play', 'drive'], translationTr: 'Fotoğraf çekebilir misin?', explanationTr: '"take pictures" fotoğraf çekmektir.' },
    ],
    listening: {
      title: 'Çizgi Film Kulübü',
      contextTr: 'İki kahramanın yapabildiklerini ve yapamadıklarını dinle.',
      script: 'Today we talk about our favorite cartoon characters! Captain Star can fly, dive, and help people, but he can’t play the guitar. Mina the Explorer can ride a horse, take pictures, and catch balls, but she can’t lift cars.',
      scriptTr: 'Bugün en sevdiğimiz çizgi film karakterlerini konuşuyoruz! Kaptan Yıldız uçabilir, dalabilir ve insanlara yardım edebilir ama gitar çalamaz. Kaşif Mina ata binebilir, fotoğraf çekebilir ve top yakalayabilir ama araba kaldıramaz.',
      questions: [
        { id: 'lq43-1', question: 'What can Captain Star NOT do?', options: ['Fly', 'Play the guitar', 'Dive'], correctIndex: 1, explanationTr: 'Gitar çalamıyor ("can’t play the guitar").' },
        { id: 'lq43-2', question: 'Who can take pictures?', options: ['Captain Star', 'Mina the Explorer', 'Nobody'], correctIndex: 1, explanationTr: 'Kaşif Mina fotoğraf çekebiliyor.' },
      ],
      orderTask: {
        id: 'lo43-1',
        audioText: 'He can play the piano.',
        translationTr: 'O piyano çalabilir.',
        words: ['piano.', 'the', 'play', 'can', 'He'],
      },
    },
    speaking: [
      { id: 'sp43-1', sentence: 'She can dive and catch the ball.', translationTr: 'O dalabilir ve topu yakalayabilir.', phoneticTip: '"catch" → KEÇ.', focusWord: 'catch' },
      { id: 'sp43-2', sentence: 'This is his favorite cartoon.', translationTr: 'Bu onun en sevdiği çizgi film.', phoneticTip: '"cartoon" → kar-TUUN.', focusWord: 'cartoon' },
      { id: 'sp43-3', sentence: 'Can you play the piano?', translationTr: 'Piyano çalabilir misin?', phoneticTip: '"piano" → pi-E-no.', focusWord: 'piano' },
      { id: 'sp43-4', sentence: 'This is my scooter. I can ride it.', translationTr: 'Bu benim scooter’ım. Onu sürebilirim.', phoneticTip: '"scooter" → SKU-tır.', focusWord: 'scooter' },
      { id: 'sp43-5', sentence: 'He can’t lift that heavy box.', translationTr: 'O ağır kutuyu kaldıramaz.', phoneticTip: '"heavy" → HE-vi.', focusWord: 'heavy' },
    ],
    reading: {
      title: 'My Own Superhero',
      levelLabel: 'A1',
      paragraphs: [
        'I created my own cartoon hero! Her name is Solar Girl. She has yellow boots and a bright green cape.',
        'Solar Girl can run as fast as a train, jump over tall buildings, and carry heavy trees to help people.',
        'She cannot swim in deep snow, because she loves warm sunshine!',
      ],
      glossary: [
        { word: 'created', tr: 'yarattım' },
        { word: 'cape', tr: 'pelerin' },
        { word: 'buildings', tr: 'binalar' },
        { word: 'sunshine', tr: 'güneş ışığı' },
      ],
      questions: [
        { id: 'rq43-1', question: 'What color is Solar Girl’s cape?', options: ['Yellow', 'Bright green', 'Red'], correctIndex: 1, explanationTr: 'Parlak yeşil bir pelerini ("bright green cape") var.' },
        { id: 'rq43-2', question: 'Why does she help people?', options: ['She carries heavy trees', 'She plays piano', 'She takes pictures'], correctIndex: 0, explanationTr: 'İnsanlara yardım etmek için ağır ağaçları taşıyabiliyor.' },
      ],
    },
    writing: {
      scramble: [
        { id: 'ws43-1', promptTr: 'Bu onun (erkek) topu.', correctSentence: 'This is his ball.', words: ['ball.', 'his', 'is', 'This'] },
        { id: 'ws43-2', promptTr: 'O araba süremez.', correctSentence: 'She can’t drive a car.', words: ['car.', 'a', 'drive', 'can’t', 'She'] },
      ],
      translate: [
        { id: 'wt43-1', promptTr: 'O fotoğraf çekebilir.', acceptedAnswers: ['He can take pictures', 'She can take pictures'], hintEn: 'He/She can take p...', explanationTr: '"take pictures" fotoğraf çekmektir.' },
        { id: 'wt43-2', promptTr: 'Bu onun (kız) kitabı.', acceptedAnswers: ['This is her book'], hintEn: 'This is h... book.', explanationTr: 'Kızlar için "her" kullanılır.' },
      ],
    },
    quiz: [
      { id: 'q43-1', question: 'Look at Selin! _____ backpack is pink.', options: ['His', 'Her', 'He', 'She'], correctIndex: 1, explanationTr: 'Selin kız olduğu için "Her" kullanılır.' },
      { id: 'q43-2', question: 'My hero can _____ heavy stones.', options: ['lift', 'dive', 'sing', 'speak'], correctIndex: 0, explanationTr: '"lift" kaldırmak demektir.' },
      { id: 'q43-3', question: 'A: Can Tom drive a car?\nB: No, _____.', options: ['he can', "he can't", "she can't", 'I can'], correctIndex: 1, explanationTr: 'Tom erkek olduğundan "No, he can’t." doğrudur.' },
      { id: 'q43-4', question: 'Hangisi "yakalamak" anlamına gelir?', options: ['carry', 'dive', 'catch', 'help'], correctIndex: 2, explanationTr: '"catch" yakalamaktır.' },
    ],
  },

  'g4-u4': {
    unitId: 'g4-u4',
    grammar: {
      summary: 'Boş zaman etkinliklerimizi, sevdiklerimizi/sevmediklerimizi ve kibar tekrar isteme ifadelerini ("Say that again") öğreniyoruz.',
      rules: [
        {
          title: 'like / dislike + V-ing',
          tone: 'emerald',
          explanation: 'Bir etkinliği sevdiğimizi söylerken "like / love"dan sonra fiile "-ing" ekleriz.',
          formula: [
            { label: 'Özne', example: 'I', role: 'subject' },
            { label: 'Beğeni', example: 'like / dislike', role: 'verb' },
            { label: 'Fiil + ing', example: 'reading comics.', role: 'object' },
          ],
          examples: [
            { en: 'I like riding a scooter.', tr: 'Scooter sürmeyi severim.' },
            { en: 'I dislike watching cartoons.', tr: 'Çizgi film izlemeyi sevmem.' },
          ],
        },
      ],
      dialogue: {
        title: 'Hafta Sonu Hobileri',
        lines: [
          { speaker: 'Beren', en: 'What do you like doing in your free time?', tr: 'Boş zamanında ne yapmayı seversin?' },
          { speaker: 'Tuna', en: 'I like playing chess and flying a kite!', tr: 'Satranç oynamayı ve uçurtma uçurmayı severim!' },
          { speaker: 'Beren', en: 'Pardon me? Say that again, please.', tr: 'Pardon? Tekrar söyler misin lütfen.' },
          { speaker: 'Tuna', en: 'Playing chess and flying a kite!', tr: 'Satranç oynamak ve uçurtma uçurmak!' },
        ],
      },
    },
    vocabulary: [
      { id: 'v44-1', en: 'reading comics', tr: 'çizgi roman okumak', pronunciation: 'rii-ding ka-miks', category: 'Hobi', exampleEn: 'I like reading comics.', exampleTr: 'Çizgi roman okumayı severim.' },
      { id: 'v44-2', en: 'planting trees', tr: 'ağaç dikmek', pronunciation: 'plen-ting triiz', category: 'Hobi', exampleEn: 'We love planting trees.', exampleTr: 'Ağaç dikmeyi çok severiz.' },
      { id: 'v44-3', en: 'riding a scooter', tr: 'scooter sürmek', pronunciation: 'ray-ding ı skuu-tır', category: 'Hobi', exampleEn: 'He likes riding a scooter.', exampleTr: 'Scooter sürmeyi sever.' },
      { id: 'v44-4', en: 'skating', tr: 'paten kaymak', pronunciation: 'skey-ting', category: 'Hobi', exampleEn: 'Skating is exciting.', exampleTr: 'Paten kaymak heyecanlı.' },
      { id: 'v44-5', en: 'coloring books', tr: 'kitap boyamak', pronunciation: 'ka-lı-ring buks', category: 'Hobi', exampleEn: 'She likes coloring books.', exampleTr: 'Kitap boyamayı sever.' },
      { id: 'v44-6', en: 'flying a kite', tr: 'uçurtma uçurmak', pronunciation: 'flay-ing ı kayt', category: 'Hobi', exampleEn: 'Flying a kite is fun.', exampleTr: 'Uçurtma uçurmak eğlenceli.' },
      { id: 'v44-7', en: 'playing table tennis', tr: 'masa tenisi oynamak', pronunciation: 'ple-ying tey-bıl te-nis', category: 'Hobi', exampleEn: 'I play table tennis.', exampleTr: 'Masa tenisi oynarım.' },
      { id: 'v44-8', en: 'swimming', tr: 'yüzmek', pronunciation: 'svi-ming', category: 'Hobi', exampleEn: 'I love swimming.', exampleTr: 'Yüzmeyi çok severim.' },
      { id: 'v44-9', en: 'watching cartoons', tr: 'çizgi film izlemek', pronunciation: 'vo-çing kar-tuunz', category: 'Hobi', exampleEn: 'Watching cartoons at home.', exampleTr: 'Evde çizgi film izlemek.' },
      { id: 'v44-10', en: 'slowly', tr: 'yavaşça', pronunciation: 'slo-li', category: 'İfade', exampleEn: 'Speak slowly, please.', exampleTr: 'Lütfen yavaş konuş.' },
    ],
    matching: [
      { id: 'm44-1', left: 'reading comics', right: 'çizgi roman okumak' },
      { id: 'm44-2', left: 'planting trees', right: 'ağaç dikmek' },
      { id: 'm44-3', left: 'skating', right: 'paten kaymak' },
      { id: 'm44-4', left: 'flying a kite', right: 'uçurtma uçurmak' },
      { id: 'm44-5', left: 'swimming', right: 'yüzmek' },
      { id: 'm44-6', left: 'slowly', right: 'yavaşça' },
    ],
    fillInBlanks: [
      { id: 'fb44-1', before: 'I like', after: 'comics.', answer: 'reading', options: ['read', 'reading', 'reads'], translationTr: 'Çizgi roman okumayı severim.', explanationTr: '"like" sonrasında fiil "-ing" alır.' },
      { id: 'fb44-2', before: 'She dislikes', after: 'a kite.', answer: 'flying', options: ['flying', 'playing', 'planting'], translationTr: 'O uçurtma uçurmayı sevmez.', explanationTr: '"fly a kite" → "flying a kite".' },
      { id: 'fb44-3', before: 'Say that', after: ', please.', answer: 'again', options: ['again', 'slowly', 'like'], translationTr: 'Lütfen bunu tekrar söyle.', explanationTr: '"Say that again" tekrar et demek.' },
      { id: 'fb44-4', before: 'We love', after: 'trees in the garden.', answer: 'planting', options: ['planting', 'skating', 'watching'], translationTr: 'Bahçeye ağaç dikmeyi severiz.', explanationTr: '"planting trees" ağaç dikmektir.' },
    ],
    listening: {
      title: 'Boş Zamanlarımız',
      contextTr: 'Çocukların hafta sonu hobilerini dinle.',
      script: 'What a nice weekend! Mert likes playing table tennis and skating in the park. Ela loves reading comics and planting flowers. I dislike watching TV all day, so I prefer riding my scooter!',
      scriptTr: 'Ne güzel bir hafta sonu! Mert parkta masa tenisi oynamayı ve paten kaymayı seviyor. Ela çizgi roman okumayı ve çiçek dikmeyi seviyor. Bütün gün TV izlemeyi sevmiyorum, bu yüzden scooter sürmeyi tercih ediyorum!',
      questions: [
        { id: 'lq44-1', question: 'What does Ela love?', options: ['Skating', 'Reading comics and planting flowers', 'Watching TV'], correctIndex: 1, explanationTr: 'Ela çizgi roman okuyup çiçek dikmeyi seviyor.' },
        { id: 'lq44-2', question: 'What does Mert like doing in the park?', options: ['Table tennis and skating', 'Swimming', 'Coloring books'], correctIndex: 0, explanationTr: 'Masa tenisi ve paten kaymayı seviyor.' },
      ],
      orderTask: {
        id: 'lo44-1',
        audioText: 'I like riding my scooter.',
        translationTr: 'Scooter sürmeyi severim.',
        words: ['scooter.', 'my', 'riding', 'like', 'I'],
      },
    },
    speaking: [
      { id: 'sp44-1', sentence: 'I like reading comics and swimming.', translationTr: 'Çizgi roman okumayı ve yüzmeyi severim.', phoneticTip: '"comics" → KA-miks.', focusWord: 'comics' },
      { id: 'sp44-2', sentence: 'Speak slowly, please.', translationTr: 'Lütfen yavaş konuş.', phoneticTip: '"slowly" → SLO-li.', focusWord: 'slowly' },
      { id: 'sp44-3', sentence: 'Do you like playing table tennis?', translationTr: 'Masa tenisi oynamayı sever misin?', phoneticTip: '"table" → TEY-bıl.', focusWord: 'table' },
      { id: 'sp44-4', sentence: 'I dislike watching scary movies.', translationTr: 'Korku filmi izlemekten hoşlanmam.', phoneticTip: '"scary" → SKE-ri.', focusWord: 'scary' },
      { id: 'sp44-5', sentence: 'Say that again, please.', translationTr: 'Lütfen bunu tekrar söyle.', phoneticTip: '"again" → ı-GEN.', focusWord: 'again' },
    ],
    reading: {
      title: 'My Free Time Club',
      levelLabel: 'A1',
      paragraphs: [
        'At our school, every Friday afternoon is Free Time Club! Students choose their favorite activity.',
        'Some friends love coloring books and drawing, while others go outside for flying kites and riding scooters.',
        'My favorite activity is planting trees because it helps our planet!',
      ],
      glossary: [
        { word: 'choose', tr: 'seçmek' },
        { word: 'while others', tr: 'diğerleri ise' },
        { word: 'outside', tr: 'dışarıda' },
        { word: 'planet', tr: 'gezegen' },
      ],
      questions: [
        { id: 'rq44-1', question: 'When is Free Time Club?', options: ['Monday morning', 'Friday afternoon', 'Sunday'], correctIndex: 1, explanationTr: 'Cuma öğleden sonra.' },
        { id: 'rq44-2', question: 'Why does the writer like planting trees?', options: ['It helps our planet', 'It is indoors', 'It is slow'], correctIndex: 0, explanationTr: 'Gezegenimize yardım ettiği için.' },
      ],
    },
    writing: {
      scramble: [
        { id: 'ws44-1', promptTr: 'Yüzmeyi severim.', correctSentence: 'I like swimming.', words: ['swimming.', 'like', 'I'] },
        { id: 'ws44-2', promptTr: 'Çizgi film izlemeyi sevmem.', correctSentence: 'I dislike watching cartoons.', words: ['cartoons.', 'watching', 'dislike', 'I'] },
      ],
      translate: [
        { id: 'wt44-1', promptTr: 'Paten kaymayı severim.', acceptedAnswers: ['I like skating', 'I love skating'], hintEn: 'I like s...', explanationTr: '"like + V-ing" kuralı.' },
        { id: 'wt44-2', promptTr: 'Tekrar söyler misin lütfen?', acceptedAnswers: ['Say that again, please', 'Say that again please'], hintEn: 'Say that a..., please.', explanationTr: 'Kibar tekrar isteme kalıbıdır.' },
      ],
    },
    quiz: [
      { id: 'q44-1', question: 'I like _____ books in my free time.', options: ['read', 'reading', 'reads', 'to readed'], correctIndex: 1, explanationTr: '"like" sonrası fiil "-ing" alır.' },
      { id: 'q44-2', question: 'Birinin sözünü anlamadığında hangisini söylersin?', options: ['Say that again, please.', 'I like skating.', 'Plant a tree.', 'Let’s swim.'], correctIndex: 0, explanationTr: '"Say that again, please." tekrar et demektir.' },
      { id: 'q44-3', question: 'Which is an outdoor activity?', options: ['watching cartoons', 'coloring books', 'flying a kite', 'reading comics'], correctIndex: 2, explanationTr: 'Uçurtma uçurmak açık hava etkinliğidir.' },
      { id: 'q44-4', question: 'I _____ playing chess. (sevmem)', options: ['like', 'love', 'dislike', 'am'], correctIndex: 2, explanationTr: '"dislike" sevmemek demektir.' },
    ],
  },

  'g4-u5': {
    unitId: 'g4-u5',
    grammar: {
      summary: 'Günlük rutinlerimizi (wake up, brush teeth, go to school), haftanın günlerini ve tam saatleri ("What time is it?") öğreniyoruz.',
      rules: [
        {
          title: 'What time is it? & Günlük Rutinler',
          tone: 'amber',
          explanation: 'Tam saatleri "It is eight o’clock." şeklinde söyleriz. Gün içindeki eylemlerimizde saatlerden önce "at", günlerden önce "on" kullanılır.',
          examples: [
            { en: 'I wake up at seven o’clock.', tr: 'Saat yedide uyanırım.' },
            { en: 'I go to the playground on Saturdays.', tr: 'Cumartesi günleri oyun parkına giderim.' },
            { en: 'What time is it? — It is nine o’clock.', tr: 'Saat kaç? — Saat dokuz.' },
          ],
        },
      ],
      dialogue: {
        title: 'Sabah Rutinim',
        lines: [
          { speaker: 'Kaan', en: 'What time do you wake up?', tr: 'Saat kaçta uyanırsın?' },
          { speaker: 'Zeynep', en: 'I wake up at seven o’clock, then I wash my face and brush my teeth.', tr: 'Saat yedide uyanırım, sonra yüzümü yıkayıp dişlerimi fırçalarım.' },
          { speaker: 'Kaan', en: 'What do you do in the afternoon?', tr: 'Öğleden sonra ne yaparsın?' },
          { speaker: 'Zeynep', en: 'I do my homework and meet my friends!', tr: 'Ödevimi yapar ve arkadaşlarımla buluşurum!' },
        ],
      },
    },
    vocabulary: [
      { id: 'v45-1', en: 'wake up', tr: 'uyanmak', pronunciation: 'veyk ap', category: 'Rutin', exampleEn: 'I wake up early.', exampleTr: 'Erken uyanırım.' },
      { id: 'v45-2', en: 'wash my face', tr: 'yüzümü yıkamak', pronunciation: 'voş may feys', category: 'Rutin', exampleEn: 'Wash your face.', exampleTr: 'Yüzünü yıka.' },
      { id: 'v45-3', en: 'brush my teeth', tr: 'dişlerimi fırçalamak', pronunciation: 'braş may tiit', category: 'Rutin', exampleEn: 'Brush your teeth twice a day.', exampleTr: 'Dişlerini günde iki kez fırçala.' },
      { id: 'v45-4', en: 'have breakfast', tr: 'kahvaltı yapmak', pronunciation: 'hev brek-fıst', category: 'Rutin', exampleEn: 'I have breakfast at 8.', exampleTr: '8’de kahvaltı yaparım.' },
      { id: 'v45-5', en: 'get dressed', tr: 'giyinmek', pronunciation: 'get drest', category: 'Rutin', exampleEn: 'Get dressed quickly.', exampleTr: 'Çabuk giyin.' },
      { id: 'v45-6', en: 'do homework', tr: 'ödev yapmak', pronunciation: 'duu hom-vörk', category: 'Rutin', exampleEn: 'I do homework at 4.', exampleTr: '4’te ödev yaparım.' },
      { id: 'v45-7', en: 'go to bed', tr: 'yatmak / uyumaya gitmek', pronunciation: 'go tu bed', category: 'Rutin', exampleEn: 'I go to bed at 9.', exampleTr: '9’da yatarım.' },
      { id: 'v45-8', en: 'in the morning', tr: 'sabahleyin', pronunciation: 'in dı mor-ning', category: 'Zaman', exampleEn: 'In the morning.', exampleTr: 'Sabahleyin.' },
      { id: 'v45-9', en: 'in the afternoon', tr: 'öğleden sonra', pronunciation: 'in di af-tır-nuun', category: 'Zaman', exampleEn: 'In the afternoon.', exampleTr: 'Öğleden sonra.' },
      { id: 'v45-10', en: 'o’clock', tr: 'saat (tam saat)', pronunciation: 'o-klak', category: 'Zaman', exampleEn: 'It is ten o’clock.', exampleTr: 'Saat on.' },
    ],
    matching: [
      { id: 'm45-1', left: 'wake up', right: 'uyanmak' },
      { id: 'm45-2', left: 'brush my teeth', right: 'dişlerimi fırçalamak' },
      { id: 'm45-3', left: 'have breakfast', right: 'kahvaltı yapmak' },
      { id: 'm45-4', left: 'get dressed', right: 'giyinmek' },
      { id: 'm45-5', left: 'do homework', right: 'ödev yapmak' },
      { id: 'm45-6', left: 'go to bed', right: 'yatmaya gitmek' },
    ],
    fillInBlanks: [
      { id: 'fb45-1', before: 'I go to school', after: 'eight o’clock.', answer: 'at', options: ['at', 'on', 'in'], translationTr: 'Saat sekizde okula giderim.', explanationTr: 'Saatlerden önce "at" kullanılır.' },
      { id: 'fb45-2', before: 'I play football', after: 'Sundays.', answer: 'on', options: ['on', 'at', 'in'], translationTr: 'Pazar günleri futbol oynarım.', explanationTr: 'Günlerden önce "on" kullanılır.' },
      { id: 'fb45-3', before: 'What', after: 'is it? — It is nine o’clock.', answer: 'time', options: ['time', 'day', 'color'], translationTr: 'Saat kaç? — Saat dokuz.', explanationTr: 'Saat sorarken "What time is it?" denir.' },
      { id: 'fb45-4', before: 'I', after: 'my teeth after breakfast.', answer: 'brush', options: ['brush', 'wash', 'wake'], translationTr: 'Kahvaltıdan sonra dişlerimi fırçalarım.', explanationTr: '"brush my teeth" diş fırçalamaktır.' },
    ],
    listening: {
      title: 'Tuna’nın Günü',
      contextTr: 'Tuna’nın günlük saatlerini dinle.',
      script: 'Hi! I am Tuna. I wake up at seven o’clock. I have breakfast at half past seven and get on the bus at eight. In the afternoon, I do my homework at four o’clock. At night, I go to bed at half past nine.',
      scriptTr: 'Selam! Ben Tuna. Saat yedide uyanırım. Yedi buçukta kahvaltı yapar ve sekizde otobüse binerim. Öğleden sonra dörtte ödevimi yaparım. Gece dokuz buçukta yatarım.',
      questions: [
        { id: 'lq45-1', question: 'What time does Tuna do his homework?', options: ['03:00', '04:00', '08:00'], correctIndex: 1, explanationTr: 'Saat dörtte ("at four o’clock") ödev yapıyor.' },
        { id: 'lq45-2', question: 'When does he wake up?', options: ['07:00', '07:30', '09:30'], correctIndex: 0, explanationTr: 'Saat yedide uyanıyor.' },
      ],
      orderTask: {
        id: 'lo45-1',
        audioText: 'I wake up at seven o’clock.',
        translationTr: 'Saat yedide uyanırım.',
        words: ['o’clock.', 'seven', 'at', 'up', 'wake', 'I'],
      },
    },
    speaking: [
      { id: 'sp45-1', sentence: 'What time is it? It is ten o’clock.', translationTr: 'Saat kaç? Saat on.', phoneticTip: '"o’clock" → o-KLAK.', focusWord: "o'clock" },
      { id: 'sp45-2', sentence: 'I brush my teeth every morning.', translationTr: 'Her sabah dişlerimi fırçalarım.', phoneticTip: '"teeth" → TİİT.', focusWord: 'teeth' },
      { id: 'sp45-3', sentence: 'I do my homework in the afternoon.', translationTr: 'Öğleden sonra ödevimi yaparım.', phoneticTip: '"homework" → HOM-vörk.', focusWord: 'homework' },
      { id: 'sp45-4', sentence: 'I have breakfast at half past seven.', translationTr: 'Yedi buçukta kahvaltı yaparım.', phoneticTip: '"breakfast" → BREK-fıst.', focusWord: 'breakfast' },
      { id: 'sp45-5', sentence: 'I go to bed at nine o’clock.', translationTr: 'Saat dokuzda yatarım.', phoneticTip: '"nine" → NAYN.', focusWord: 'nine' },
    ],
    reading: {
      title: 'My Busy Friday',
      levelLabel: 'A1',
      paragraphs: [
        'Friday is my favorite weekday. In the morning, I get dressed and eat eggs for breakfast.',
        'At school, I have English and Music. After school at four o’clock, I go home and finish my homework.',
        'In the evening, I read a book and go to bed at nine o’clock!',
      ],
      glossary: [
        { word: 'weekday', tr: 'hafta içi gün' },
        { word: 'after school', tr: 'okuldan sonra' },
        { word: 'finish', tr: 'bitirmek' },
        { word: 'evening', tr: 'akşam' },
      ],
      questions: [
        { id: 'rq45-1', question: 'What does the writer eat for breakfast?', options: ['Pizza', 'Eggs', 'Fruit'], correctIndex: 1, explanationTr: 'Kahvaltıda yumurta ("eggs") yiyor.' },
        { id: 'rq45-2', question: 'What time does the writer go to bed?', options: ['8 o’clock', '9 o’clock', '10 o’clock'], correctIndex: 1, explanationTr: 'Saat dokuzda yatıyor.' },
      ],
    },
    writing: {
      scramble: [
        { id: 'ws45-1', promptTr: 'Saat kaç?', correctSentence: 'What time is it?', words: ['it?', 'is', 'time', 'What'] },
        { id: 'ws45-2', promptTr: 'Sabahleyin kahvaltı yaparım.', correctSentence: 'I have breakfast in the morning.', words: ['morning.', 'the', 'in', 'breakfast', 'have', 'I'] },
      ],
      translate: [
        { id: 'wt45-1', promptTr: 'Saat dokuz.', acceptedAnswers: ["It is nine o'clock", "It's nine o'clock", 'It is 9'], hintEn: "It is n... o'clock.", explanationTr: 'Tam saat: nine o’clock.' },
        { id: 'wt45-2', promptTr: 'Ödevimi yaparım.', acceptedAnswers: ['I do my homework', 'I do homework'], hintEn: 'I do my h...', explanationTr: '"do homework" ödev yapmaktır.' },
      ],
    },
    quiz: [
      { id: 'q45-1', question: 'I wash my face and _____ my teeth in the morning.', options: ['brush', 'dress', 'wake', 'go'], correctIndex: 0, explanationTr: 'Diş fırçalamak "brush my teeth"tir.' },
      { id: 'q45-2', question: 'School starts _____ nine o’clock.', options: ['in', 'on', 'at', 'to'], correctIndex: 2, explanationTr: 'Saatlerden önce "at" kullanılır.' },
      { id: 'q45-3', question: 'We have Music _____ Mondays.', options: ['at', 'on', 'in', 'under'], correctIndex: 1, explanationTr: 'Günlerden önce "on" kullanılır.' },
      { id: 'q45-4', question: 'A: What time is it?\nB: _____. (08:00)', options: ['It is Monday.', 'It is eight o’clock.', 'I am eight.', 'It is sunny.'], correctIndex: 1, explanationTr: '08:00 = eight o’clock.' },
    ],
  },

  'g4-u6': {
    unitId: 'g4-u6',
    grammar: {
      summary: 'Bilim deneylerinde kullanılan yönergeleri (pour, mix, cut, fold) ve yer edatlarını ("in front of / behind / near") öğreniyoruz.',
      rules: [
        {
          title: 'Deney Yönergeleri ve Konum İfadeleri',
          tone: 'sky',
          explanation: 'Deney adımlarını emir kipiyle sıralarız (Plant the seed, water it). Malzemelerin yerini "in front of" (önünde), "behind" (arkasında), "near" (yakınında) ile söyleriz.',
          examples: [
            { en: 'Mix red and yellow to get orange.', tr: 'Turuncu elde etmek için kırmızı ve sarıyı karıştır.' },
            { en: 'The goggles are in front of the box.', tr: 'Koruyucu gözlük kutunun önünde.' },
          ],
        },
      ],
      dialogue: {
        title: 'Renk Karıştırma Deneyi',
        lines: [
          { speaker: 'Teacher', en: 'Where is the cup, Ali?', tr: 'Bardak nerede Ali?' },
          { speaker: 'Ali', en: 'It is near the bottle, in front of the scissors.', tr: 'Şişenin yanında, makasın önünde.' },
          { speaker: 'Teacher', en: 'Great! Now pour some blue water and mix it with yellow.', tr: 'Harika! Şimdi biraz mavi su dök ve sarıyla karıştır.' },
          { speaker: 'Ali', en: 'Wow! It turns green!', tr: 'Vay! Yeşile döndü!' },
        ],
      },
    },
    vocabulary: [
      { id: 'v46-1', en: 'mix', tr: 'karıştırmak', pronunciation: 'miks', category: 'Deney', exampleEn: 'Mix the colors.', exampleTr: 'Renkleri karıştır.' },
      { id: 'v46-2', en: 'pour', tr: 'dökmek', pronunciation: 'por', category: 'Deney', exampleEn: 'Pour the water.', exampleTr: 'Suyu dök.' },
      { id: 'v46-3', en: 'fold', tr: 'katlamak', pronunciation: 'fold', category: 'Deney', exampleEn: 'Fold the paper.', exampleTr: 'Kağıdı katla.' },
      { id: 'v46-4', en: 'melt', tr: 'erimek', pronunciation: 'melt', category: 'Deney', exampleEn: 'Ice melts in the sun.', exampleTr: 'Buz güneşte erir.' },
      { id: 'v46-5', en: 'plant', tr: 'ekmek / dikmek', pronunciation: 'plent', category: 'Deney', exampleEn: 'Plant the seed.', exampleTr: 'Tohumu ek.' },
      { id: 'v46-6', en: 'water', tr: 'sulamak', pronunciation: 'voo-tır', category: 'Deney', exampleEn: 'Water the flower.', exampleTr: 'Çiçeği sula.' },
      { id: 'v46-7', en: 'goggles', tr: 'koruyucu gözlük', pronunciation: 'ga-gılz', category: 'Araç', exampleEn: 'Wear your goggles.', exampleTr: 'Gözlüğünü tak.' },
      { id: 'v46-8', en: 'tube', tr: 'deney tüpü', pronunciation: 'tyuub', category: 'Araç', exampleEn: 'A glass tube.', exampleTr: 'Cam bir tüp.' },
      { id: 'v46-9', en: 'in front of', tr: 'önünde', pronunciation: 'in frant ov', category: 'Konum', exampleEn: 'In front of the box.', exampleTr: 'Kutunun önünde.' },
      { id: 'v46-10', en: 'behind', tr: 'arkasında', pronunciation: 'bi-haynd', category: 'Konum', exampleEn: 'Behind the bottle.', exampleTr: 'Şişenin arkasında.' },
    ],
    matching: [
      { id: 'm46-1', left: 'mix', right: 'karıştırmak' },
      { id: 'm46-2', left: 'pour', right: 'dökmek' },
      { id: 'm46-3', left: 'melt', right: 'erimek' },
      { id: 'm46-4', left: 'goggles', right: 'koruyucu gözlük' },
      { id: 'm46-5', left: 'in front of', right: 'önünde' },
      { id: 'm46-6', left: 'behind', right: 'arkasında' },
    ],
    fillInBlanks: [
      { id: 'fb46-1', before: '', after: 'blue and yellow to get green.', answer: 'Mix', options: ['Mix', 'Fold', 'Melt'], translationTr: 'Yeşil elde etmek için mavi ve sarıyı karıştır.', explanationTr: '"Mix" karıştırmak demektir.' },
      { id: 'fb46-2', before: 'Ice', after: 'in hot weather.', answer: 'melts', options: ['melts', 'plants', 'folds'], translationTr: 'Buz sıcak havada erir.', explanationTr: '"melt" erimek demektir.' },
      { id: 'fb46-3', before: 'Put on your', after: 'in the lab.', answer: 'goggles', options: ['goggles', 'water', 'seed'], translationTr: 'Laboratuvarda koruyucu gözlüğünü tak.', explanationTr: 'Laboratuvar gözlüğü "goggles"tır.' },
      { id: 'fb46-4', before: 'The tube is', after: 'the glass. (arkasında)', answer: 'behind', options: ['behind', 'mix', 'pour'], translationTr: 'Tüp bardağın arkasındadır.', explanationTr: '"behind" arkasında demektir.' },
    ],
    listening: {
      title: 'Bilim Laboratuvarında',
      contextTr: 'Basit bir bitki deneyinin adımlarını dinle.',
      script: 'Let’s do a science experiment! First, take a small cup and put some soil in it. Second, plant a bean seed. Third, pour a little water every day and leave the cup in front of the sunny window!',
      scriptTr: 'Hadi bir bilim deneyi yapalım! Önce küçük bir bardak al ve içine biraz toprak koy. İkinci olarak bir fasulye tohumu ek. Üçüncü olarak her gün biraz su dök ve bardağı güneşli pencerenin önüne bırak!',
      questions: [
        { id: 'lq46-1', question: 'What seed do they plant?', options: ['A bean seed', 'A lemon seed', 'A tree'], correctIndex: 0, explanationTr: 'Fasulye tohumu ("a bean seed") ekiyorlar.' },
        { id: 'lq46-2', question: 'Where do they leave the cup?', options: ['Under the bed', 'In front of the window', 'Behind the door'], correctIndex: 1, explanationTr: 'Güneşli pencerenin önüne bırakıyorlar.' },
      ],
      orderTask: {
        id: 'lo46-1',
        audioText: 'Mix red and yellow paint.',
        translationTr: 'Kırmızı ve sarı boyayı karıştır.',
        words: ['paint.', 'yellow', 'and', 'red', 'Mix'],
      },
    },
    speaking: [
      { id: 'sp46-1', sentence: 'Pour the water into the tube.', translationTr: 'Suyu tüpün içine dök.', phoneticTip: '"pour" → POR.', focusWord: 'pour' },
      { id: 'sp46-2', sentence: 'The goggles are behind the box.', translationTr: 'Gözlük kutunun arkasında.', phoneticTip: '"behind" → bi-HAYND.', focusWord: 'behind' },
      { id: 'sp46-3', sentence: 'Ice melts under the sun.', translationTr: 'Buz güneşin altında erir.', phoneticTip: '"melts" → MELTS.', focusWord: 'melts' },
      { id: 'sp46-4', sentence: 'Let’s do a science experiment!', translationTr: 'Hadi bir fen deneyi yapalım!', phoneticTip: '"science" → SA-yıns.', focusWord: 'science' },
      { id: 'sp46-5', sentence: 'Where is the microscope?', translationTr: 'Mikroskop nerede?', phoneticTip: '"microscope" → MAY-kro-skop.', focusWord: 'microscope' },
    ],
    reading: {
      title: 'Fun Color Experiment',
      levelLabel: 'A1',
      paragraphs: [
        'Science is like magic! Today we do a color experiment in class with our goggles on.',
        'First, we pour warm water into three glass tubes. Next, we mix red and blue paint—it turns purple!',
        'When we mix yellow and red, we get orange. I love doing experiments!',
      ],
      glossary: [
        { word: 'magic', tr: 'sihir' },
        { word: 'glass', tr: 'cam' },
        { word: 'paint', tr: 'boya' },
        { word: 'turns', tr: 'dönüşür' },
      ],
      questions: [
        { id: 'rq46-1', question: 'What color do you get from red and blue?', options: ['Orange', 'Purple', 'Green'], correctIndex: 1, explanationTr: 'Kırmızı ve mavi karışınca mor olur.' },
        { id: 'rq46-2', question: 'What do they wear during the experiment?', options: ['Goggles', 'Hats', 'Boots'], correctIndex: 0, explanationTr: 'Koruyucu gözlük ("goggles") takıyorlar.' },
      ],
    },
    writing: {
      scramble: [
        { id: 'ws46-1', promptTr: 'Tohumu ek ve sula.', correctSentence: 'Plant the seed and water it.', words: ['it.', 'water', 'and', 'seed', 'the', 'Plant'] },
        { id: 'ws46-2', promptTr: 'Kağıdı ikiye katla.', correctSentence: 'Fold the paper.', words: ['paper.', 'the', 'Fold'] },
      ],
      translate: [
        { id: 'wt46-1', promptTr: 'Renkleri karıştır.', acceptedAnswers: ['Mix the colors', 'Mix the colours', 'Mix colors'], hintEn: 'Mix the c...', explanationTr: '"Mix" karıştırmaktır.' },
        { id: 'wt46-2', promptTr: 'Suyu dök.', acceptedAnswers: ['Pour the water', 'Pour water'], hintEn: 'Pour the w...', explanationTr: '"Pour" dökmektir.' },
      ],
    },
    quiz: [
      { id: 'q46-1', question: 'What happens to ice in warm water?', options: ['It folds.', 'It melts.', 'It cuts.', 'It plants.'], correctIndex: 1, explanationTr: 'Buz sıcak suda erir ("melts").' },
      { id: 'q46-2', question: '_____ the milk into the cup.', options: ['Pour', 'Behind', 'Tube', 'Fold'], correctIndex: 0, explanationTr: 'Süt bardağa dökülür ("Pour").' },
      { id: 'q46-3', question: 'Opposite of "in front of" (önünde):', options: ['near', 'behind', 'under', 'on'], correctIndex: 1, explanationTr: 'Önündenin zıttı arkasındadır ("behind").' },
      { id: 'q46-4', question: 'You protect your eyes with _____ in a lab.', options: ['scissors', 'goggles', 'paint', 'water'], correctIndex: 1, explanationTr: 'Gözler "goggles" ile korunur.' },
    ],
  },

  'g4-u7': {
    unitId: 'g4-u7',
    grammar: {
      summary: 'Meslekleri, çalışma yerlerini ve birinin ne iş yaptığını sormayı ("What is your job? / Where does she work?") öğreniyoruz.',
      rules: [
        {
          title: 'Meslek ve Çalışma Yeri',
          tone: 'amber',
          explanation: 'Meslek sorarken "What is your/her/his job?" deriz. Çalışma yerini "She works at a hospital." (He/She → works!) şeklinde ifade ederiz.',
          examples: [
            { en: 'He is a fireman. He works at a fire station.', tr: 'O bir itfaiyeci. İtfaiyede çalışır.' },
            { en: 'She is a vet. She helps animals.', tr: 'O bir veteriner. Hayvanlara yardım eder.' },
          ],
        },
      ],
      dialogue: {
        title: 'Büyüyünce Ne Olacaksın?',
        lines: [
          { speaker: 'Maya', en: 'What is your father’s job?', tr: 'Babanın mesleği ne?' },
          { speaker: 'Ege', en: 'He is a pilot. He flies planes!', tr: 'O bir pilot. Uçak uçurur!' },
          { speaker: 'Maya', en: 'Cool! I want to be a vet.', tr: 'Harika! Ben veteriner olmak istiyorum.' },
          { speaker: 'Ege', en: 'That is great! You love helping animals.', tr: 'Bu harika! Hayvanlara yardım etmeyi seviyorsun.' },
        ],
      },
    },
    vocabulary: [
      { id: 'v47-1', en: 'vet', tr: 'veteriner', pronunciation: 'vet', category: 'Meslek', exampleEn: 'A vet helps sick pets.', exampleTr: 'Veteriner hasta evcil hayvanlara yardım eder.' },
      { id: 'v47-2', en: 'pilot', tr: 'pilot', pronunciation: 'pay-lıt', category: 'Meslek', exampleEn: 'Pilots fly planes.', exampleTr: 'Pilotlar uçak uçurur.' },
      { id: 'v47-3', en: 'fireman', tr: 'itfaiyeci', pronunciation: 'fayır-men', category: 'Meslek', exampleEn: 'Firemen fight fires.', exampleTr: 'İtfaiyeciler yangınla savaşır.' },
      { id: 'v47-4', en: 'chef', tr: 'aşçı / şef', pronunciation: 'şef', category: 'Meslek', exampleEn: 'A chef cooks delicious food.', exampleTr: 'Şef lezzetli yemekler pişirir.' },
      { id: 'v47-5', en: 'farmer', tr: 'çiftçi', pronunciation: 'far-mır', category: 'Meslek', exampleEn: 'He works on a farm.', exampleTr: 'Çiftlikte çalışır.' },
      { id: 'v47-6', en: 'nurse', tr: 'hemşire', pronunciation: 'nörs', category: 'Meslek', exampleEn: 'Nurses work at hospitals.', exampleTr: 'Hemşireler hastanede çalışır.' },
      { id: 'v47-7', en: 'policeman', tr: 'polis', pronunciation: 'pı-liis-men', category: 'Meslek', exampleEn: 'At the police station.', exampleTr: 'Karakolda.' },
      { id: 'v47-8', en: 'dancer', tr: 'dansçı', pronunciation: 'den-sır', category: 'Meslek', exampleEn: 'She is a great dancer.', exampleTr: 'O harika bir dansçı.' },
      { id: 'v47-9', en: 'farm', tr: 'çiftlik', pronunciation: 'farm', category: 'Yer', exampleEn: 'On a green farm.', exampleTr: 'Yeşil bir çiftlikte.' },
      { id: 'v47-10', en: 'clinic', tr: 'klinik', pronunciation: 'kli-nik', category: 'Yer', exampleEn: 'At a vet clinic.', exampleTr: 'Veteriner kliniğinde.' },
    ],
    matching: [
      { id: 'm47-1', left: 'vet', right: 'veteriner' },
      { id: 'm47-2', left: 'chef', right: 'aşçı / şef' },
      { id: 'm47-3', left: 'farmer', right: 'çiftçi' },
      { id: 'm47-4', left: 'nurse', right: 'hemşire' },
      { id: 'm47-5', left: 'fireman', right: 'itfaiyeci' },
      { id: 'm47-6', left: 'pilot', right: 'pilot' },
    ],
    fillInBlanks: [
      { id: 'fb47-1', before: 'A', after: 'cooks food at a restaurant.', answer: 'chef', options: ['chef', 'pilot', 'vet'], translationTr: 'Şef restoranda yemek pişirir.', explanationTr: 'Yemek pişiren kişi "chef"tir.' },
      { id: 'fb47-2', before: 'A vet works at a', after: '.', answer: 'clinic', options: ['clinic', 'farm', 'airport'], translationTr: 'Veteriner klinikte çalışır.', explanationTr: 'Veterinerin çalışma yeri kliniktir.' },
      { id: 'fb47-3', before: 'My uncle is a', after: '. He grows vegetables.', answer: 'farmer', options: ['farmer', 'nurse', 'pilot'], translationTr: 'Amcam çiftçidir. Sebze yetiştirir.', explanationTr: 'Sebze yetiştiren kişi çiftçidir.' },
      { id: 'fb47-4', before: 'Where', after: 'a nurse work? — At a hospital.', answer: 'does', options: ['does', 'do', 'is'], translationTr: 'Hemşire nerede çalışır? — Hastanede.', explanationTr: 'Tekil özneyle soru yardımcı fiili "does"dur.' },
    ],
    listening: {
      title: 'Meslekler Günü',
      contextTr: 'Aile üyelerinin mesleklerini ve çalışma yerlerini dinle.',
      script: 'Today is Career Day at school! My mother is a nurse and works at a big hospital. My father is a chef and cooks at a nice restaurant. My aunt is a pilot, so she travels around the world!',
      scriptTr: 'Bugün okulda Meslekler Günü! Annem bir hemşire ve büyük bir hastanede çalışıyor. Babam bir şef ve güzel bir restoranda yemek pişiriyor. Teyzem ise bir pilot, bu yüzden dünyayı geziyor!',
      questions: [
        { id: 'lq47-1', question: 'Where does the father work?', options: ['At a hospital', 'At a restaurant', 'On a farm'], correctIndex: 1, explanationTr: 'Baba restoranda çalışan bir şef.' },
        { id: 'lq47-2', question: 'Who is a pilot?', options: ['Mother', 'Father', 'Aunt'], correctIndex: 2, explanationTr: 'Teyze ("aunt") pilottur.' },
      ],
      orderTask: {
        id: 'lo47-1',
        audioText: 'A vet helps sick animals.',
        translationTr: 'Veteriner hasta hayvanlara yardım eder.',
        words: ['animals.', 'sick', 'helps', 'vet', 'A'],
      },
    },
    speaking: [
      { id: 'sp47-1', sentence: 'What is your dream job?', translationTr: 'Hayalindeki meslek nedir?', phoneticTip: '"dream" → DRİİM.', focusWord: 'dream' },
      { id: 'sp47-2', sentence: 'She is a vet and loves animals.', translationTr: 'O bir veteriner ve hayvanları sever.', phoneticTip: '"vet" → VET.', focusWord: 'vet' },
      { id: 'sp47-3', sentence: 'He works on a farm.', translationTr: 'O bir çiftlikte çalışır.', phoneticTip: '"farm" → FARM.', focusWord: 'farm' },
      { id: 'sp47-4', sentence: 'A chef cooks tasty food at a restaurant.', translationTr: 'Aşçı restoranda lezzetli yemek pişirir.', phoneticTip: '"chef" → ŞEF.', focusWord: 'chef' },
      { id: 'sp47-5', sentence: 'I want to be a pilot and fly planes.', translationTr: 'Pilot olmak ve uçak uçurmak istiyorum.', phoneticTip: '"pilot" → PAY-lıt.', focusWord: 'pilot' },
    ],
    reading: {
      title: 'Helping Our Town',
      levelLabel: 'A1',
      paragraphs: [
        'Every job in our town is important! Teachers help students learn new things at school.',
        'Doctors and nurses take care of sick people at the hospital. Firemen keep us safe from fires.',
        'Farmers grow fresh apples, tomatoes, and wheat for everyone!',
      ],
      glossary: [
        { word: 'important', tr: 'önemli' },
        { word: 'take care of', tr: 'ilgilenmek / bakmak' },
        { word: 'safe', tr: 'güvende' },
        { word: 'wheat', tr: 'buğday' },
      ],
      questions: [
        { id: 'rq47-1', question: 'Who keeps us safe from fires?', options: ['Doctors', 'Firemen', 'Farmers'], correctIndex: 1, explanationTr: 'İtfaiyeciler ("firemen") yangından korur.' },
        { id: 'rq47-2', question: 'What do farmers grow?', options: ['Fresh food and wheat', 'Airplanes', 'Books'], correctIndex: 0, explanationTr: 'Elma, domates ve buğday yetiştiriyorlar.' },
      ],
    },
    writing: {
      scramble: [
        { id: 'ws47-1', promptTr: 'O bir pilottur.', correctSentence: 'He is a pilot.', words: ['pilot.', 'a', 'is', 'He'] },
        { id: 'ws47-2', promptTr: 'O hastanede çalışır.', correctSentence: 'She works at a hospital.', words: ['hospital.', 'a', 'at', 'works', 'She'] },
      ],
      translate: [
        { id: 'wt47-1', promptTr: 'Mesleğin nedir?', acceptedAnswers: ['What is your job', "What's your job"], hintEn: 'What is your j...?', explanationTr: '"What is your job?"' },
        { id: 'wt47-2', promptTr: 'O bir hemşire.', acceptedAnswers: ['She is a nurse', 'He is a nurse'], hintEn: 'She is a n...', explanationTr: '"nurse" hemşiredir.' },
      ],
    },
    quiz: [
      { id: 'q47-1', question: 'I like cooking. I want to be a _____.', options: ['pilot', 'chef', 'vet', 'farmer'], correctIndex: 1, explanationTr: 'Yemek yapmayı seven şef ("chef") olur.' },
      { id: 'q47-2', question: 'A farmer works on a _____.', options: ['farm', 'clinic', 'restaurant', 'school'], correctIndex: 0, explanationTr: 'Çiftçi çiftlikte ("farm") çalışır.' },
      { id: 'q47-3', question: 'Who helps sick dogs and cats?', options: ['A vet', 'A chef', 'A pilot', 'A dancer'], correctIndex: 0, explanationTr: 'Hayvanlara veteriner ("vet") bakar.' },
      { id: 'q47-4', question: 'A: Where does a pilot work?\nB: At the _____.', options: ['airport', 'farm', 'clinic', 'library'], correctIndex: 0, explanationTr: 'Pilot havaalanında çalışır.' },
    ],
  },

  'g4-u8': {
    unitId: 'g4-u8',
    grammar: {
      summary: 'Mevsimleri, hava durumuna göre kıyafetleri ve ödünç isteme ("Can I borrow your...?") kalıplarını öğreniyoruz.',
      rules: [
        {
          title: 'Mevsimlere Göre Kıyafet Önerileri (Put on / Wear)',
          tone: 'sky',
          explanation: 'Hava soğuksa "Put on your coat!", güneşliyse "Wear your sunglasses!" deriz. Ödünç isterken "Can I borrow your umbrella?" kalıbını kullanırız.',
          examples: [
            { en: 'It is rainy. Take your umbrella and raincoat.', tr: 'Yağmurlu. Şemsiyeni ve yağmurluğunu al.' },
            { en: 'Can I borrow your hat? — Yes, here you are.', tr: 'Şapkanı ödünç alabilir miyim? — Evet, buyur.' },
          ],
        },
      ],
      dialogue: {
        title: 'Dışarı Çıkarken',
        lines: [
          { speaker: 'Deniz', en: 'Mom, it is snowy today. What should I wear?', tr: 'Anne bugün karlı. Ne giymeliyim?' },
          { speaker: 'Mom', en: 'Put on your coat, scarf, gloves, and boots!', tr: 'Montunu, atkını, eldivenlerini ve botlarını giy!' },
          { speaker: 'Deniz', en: 'Can I borrow your sunglasses for the snow?', tr: 'Kar için güneş gözlüğünü ödünç alabilir miyim?' },
          { speaker: 'Mom', en: 'Of course, here you are!', tr: 'Tabii ki, buyur!' },
        ],
      },
    },
    vocabulary: [
      { id: 'v48-1', en: 'coat', tr: 'palto / mont', pronunciation: 'kot', category: 'Kıyafet', exampleEn: 'Wear your warm coat.', exampleTr: 'Sıcak montunu giy.' },
      { id: 'v48-2', en: 'scarf', tr: 'atkı / eşarp', pronunciation: 'skarf', category: 'Kıyafet', exampleEn: 'A red scarf.', exampleTr: 'Kırmızı bir atkı.' },
      { id: 'v48-3', en: 'gloves', tr: 'eldiven', pronunciation: 'glavz', category: 'Kıyafet', exampleEn: 'Put on your gloves.', exampleTr: 'Eldivenlerini tak.' },
      { id: 'v48-4', en: 'sunglasses', tr: 'güneş gözlüğü', pronunciation: 'san-gle-sız', category: 'Aksesuar', exampleEn: 'Sunny day sunglasses.', exampleTr: 'Güneşli gün gözlüğü.' },
      { id: 'v48-5', en: 'shorts', tr: 'şort', pronunciation: 'şorts', category: 'Kıyafet', exampleEn: 'Wear shorts in summer.', exampleTr: 'Yazın şort giy.' },
      { id: 'v48-6', en: 'umbrella', tr: 'şemsiye', pronunciation: 'am-bre-lı', category: 'Aksesuar', exampleEn: 'Take your umbrella.', exampleTr: 'Şemsiyeni al.' },
      { id: 'v48-7', en: 'boots', tr: 'bot', pronunciation: 'buuts', category: 'Kıyafet', exampleEn: 'Snow boots.', exampleTr: 'Kar botları.' },
      { id: 'v48-8', en: 'borrow', tr: 'ödünç almak', pronunciation: 'ba-rov', category: 'Fiil', exampleEn: 'Can I borrow your hat?', exampleTr: 'Şapkanı ödünç alabilir miyim?' },
      { id: 'v48-9', en: 'spring / summer', tr: 'ilkbahar / yaz', pronunciation: 'spring / sa-mır', category: 'Mevsim', exampleEn: 'Summer is hot.', exampleTr: 'Yaz sıcaktır.' },
      { id: 'v48-10', en: 'autumn / winter', tr: 'sonbahar / kış', pronunciation: 'oo-tım / vin-tır', category: 'Mevsim', exampleEn: 'Winter is cold.', exampleTr: 'Kış soğuktur.' },
    ],
    matching: [
      { id: 'm48-1', left: 'scarf', right: 'atkı' },
      { id: 'm48-2', left: 'gloves', right: 'eldiven' },
      { id: 'm48-3', left: 'sunglasses', right: 'güneş gözlüğü' },
      { id: 'm48-4', left: 'umbrella', right: 'şemsiye' },
      { id: 'm48-5', left: 'borrow', right: 'ödünç almak' },
      { id: 'm48-6', left: 'winter', right: 'kış' },
    ],
    fillInBlanks: [
      { id: 'fb48-1', before: 'It is cold. Put on your', after: '.', answer: 'coat', options: ['coat', 'shorts', 'sunglasses'], translationTr: 'Hava soğuk. Montunu giy.', explanationTr: 'Soğuk havada mont ("coat") giyilir.' },
      { id: 'fb48-2', before: 'It is sunny. Wear your', after: '.', answer: 'sunglasses', options: ['sunglasses', 'scarf', 'gloves'], translationTr: 'Hava güneşli. Güneş gözlüğünü tak.', explanationTr: 'Güneşli havada güneş gözlüğü takılır.' },
      { id: 'fb48-3', before: 'Can I', after: 'your umbrella?', answer: 'borrow', options: ['borrow', 'winter', 'boots'], translationTr: 'Şemsiyeni ödünç alabilir miyim?', explanationTr: '"borrow" ödünç almaktır.' },
      { id: 'fb48-4', before: 'We wear shorts and T-shirts in', after: '.', answer: 'summer', options: ['summer', 'winter', 'autumn'], translationTr: 'Yazın şort ve tişört giyeriz.', explanationTr: 'Şort ve tişört yazın ("summer") giyilir.' },
    ],
    listening: {
      title: 'Tatil Bavulum',
      contextTr: 'Konuşmacının hangi mevsime hangi kıyafetleri aldığını dinle.',
      script: 'I am packing for my holiday! First, it is summer in Antalya, so I put T-shirts, shorts, a hat, and my sunglasses in my bag. Wait—what if it rains? I will take a light umbrella too!',
      scriptTr: 'Tatilim için bavul hazırlıyorum! Önce, Antalya’da yaz olduğu için çantama tişörtler, şortlar, şapka ve güneş gözlüğümü koyuyorum. Dur—ya yağmur yağarsa? Hafif bir şemsiye de alacağım!',
      questions: [
        { id: 'lq48-1', question: 'Which season is it in Antalya?', options: ['Winter', 'Summer', 'Autumn'], correctIndex: 1, explanationTr: 'Antalya’da yaz mevsimi.' },
        { id: 'lq48-2', question: 'What does the speaker take in case it rains?', options: ['Gloves', 'Boots', 'An umbrella'], correctIndex: 2, explanationTr: 'Yağmur ihtimaline karşı şemsiye alıyor.' },
      ],
      orderTask: {
        id: 'lo48-1',
        audioText: 'Can I borrow your scarf?',
        translationTr: 'Atkını ödünç alabilir miyim?',
        words: ['scarf?', 'your', 'borrow', 'I', 'Can'],
      },
    },
    speaking: [
      { id: 'sp48-1', sentence: 'Put on your coat and gloves.', translationTr: 'Montunu ve eldivenlerini giy.', phoneticTip: '"gloves" → GLAVZ.', focusWord: 'gloves' },
      { id: 'sp48-2', sentence: 'Can I borrow your sunglasses?', translationTr: 'Güneş gözlüğünü ödünç alabilir miyim?', phoneticTip: '"borrow" → BA-rov.', focusWord: 'borrow' },
      { id: 'sp48-3', sentence: 'It is rainy, take your umbrella.', translationTr: 'Yağmurlu, şemsiyeni al.', phoneticTip: '"umbrella" → am-BRE-lı.', focusWord: 'umbrella' },
      { id: 'sp48-4', sentence: 'Wear your scarf; it is snowy today.', translationTr: 'Atkını tak; bugün hava karlı.', phoneticTip: '"scarf" → SKARF.', focusWord: 'scarf' },
      { id: 'sp48-5', sentence: 'These green sneakers are cool.', translationTr: 'Bu yeşil spor ayakkabılar harika.', phoneticTip: '"sneakers" → SNİİ-kırz.', focusWord: 'sneakers' },
    ],
    reading: {
      title: 'Dressing for the Weather',
      levelLabel: 'A1',
      paragraphs: [
        'Choosing the right clothes keeps us comfortable in every season! In winter, we wear thick coats, scarves, and warm boots.',
        'In summer, light cotton T-shirts, dresses, and shorts are best. Don’t forget sunglasses on sunny days!',
        'In autumn, the wind blows cool air, so a jacket and an umbrella are always smart to carry.',
      ],
      glossary: [
        { word: 'comfortable', tr: 'rahat' },
        { word: 'thick', tr: 'kalın' },
        { word: 'light cotton', tr: 'hafif pamuklu' },
        { word: 'jacket', tr: 'ceket' },
      ],
      questions: [
        { id: 'rq48-1', question: 'What should you carry in autumn?', options: ['A jacket and an umbrella', 'Shorts', 'Snow boots'], correctIndex: 0, explanationTr: 'Sonbaharda ceket ve şemsiye taşınmalı.' },
        { id: 'rq48-2', question: 'Which clothes are best for summer?', options: ['Thick coats', 'Light T-shirts and shorts', 'Scarves'], correctIndex: 1, explanationTr: 'Hafif tişört ve şortlar yaz için en iyisi.' },
      ],
    },
    writing: {
      scramble: [
        { id: 'ws48-1', promptTr: 'Şapkanı giy.', correctSentence: 'Put on your hat.', words: ['hat.', 'your', 'on', 'Put'] },
        { id: 'ws48-2', promptTr: 'Botlarını ödünç alabilir miyim?', correctSentence: 'Can I borrow your boots?', words: ['boots?', 'your', 'borrow', 'I', 'Can'] },
      ],
      translate: [
        { id: 'wt48-1', promptTr: 'Şemsiyeni al.', acceptedAnswers: ['Take your umbrella', 'Take an umbrella'], hintEn: 'Take your u...', explanationTr: '"umbrella" şemsiyedir.' },
        { id: 'wt48-2', promptTr: 'Kışın atkı takarım.', acceptedAnswers: ['I wear a scarf in winter', 'In winter I wear a scarf'], hintEn: 'I wear a s... in winter.', explanationTr: 'Mevsimlerden önce "in" gelir.' },
      ],
    },
    quiz: [
      { id: 'q48-1', question: 'It is freezing! Wear your _____.', options: ['shorts', 'coat and gloves', 'sunglasses', 'T-shirt'], correctIndex: 1, explanationTr: 'Dondurucu havada mont ve eldiven giyilir.' },
      { id: 'q48-2', question: 'A: Can I _____ your jacket?\nB: Sorry, it’s broken.', options: ['borrow', 'snow', 'melt', 'mix'], correctIndex: 0, explanationTr: '"borrow" ödünç almaktır.' },
      { id: 'q48-3', question: 'Which is a winter item?', options: ['shorts', 'sunglasses', 'scarf', 'sandals'], correctIndex: 2, explanationTr: 'Atkı ("scarf") kışlık kıyafettir.' },
      { id: 'q48-4', question: 'Season between summer and winter:', options: ['spring', 'autumn', 'rainy', 'coat'], correctIndex: 1, explanationTr: 'Yaz ile kış arasındaki mevsim sonbahardır ("autumn").' },
    ],
  },

  'g4-u9': {
    unitId: 'g4-u9',
    grammar: {
      summary: 'Arkadaşlarımızın fiziksel görünüşlerini ("curly/straight hair", "has got / have got", "wears glasses") tarif etmeyi öğreniyoruz.',
      rules: [
        {
          title: 'Dış Görünüş Tarif Etme',
          tone: 'amber',
          explanation: 'Boy/yapı için "be" (is tall, is slim), saç/göz özellikleri için "have got / has got" (has got curly hair) kullanırız.',
          examples: [
            { en: 'What does he look like? — He is tall and he has got short dark hair.', tr: 'Nasıl görünüyor? — Uzun ve kısa koyu saçlıdır.' },
            { en: 'She has got blue eyes and wears glasses.', tr: 'Mavi gözleri var ve gözlük takıyor.' },
          ],
        },
      ],
      dialogue: {
        title: 'Sınıf Fotoğrafı',
        lines: [
          { speaker: 'Ada', en: 'Who is that boy next to the teacher?', tr: 'Öğretmenin yanındaki o çocuk kim?' },
          { speaker: 'Cem', en: 'Which one? The tall boy with curly hair?', tr: 'Hangisi? Kıvırcık saçlı uzun çocuk mu?' },
          { speaker: 'Ada', en: 'No, the one with glasses and blonde hair.', tr: 'Hayır, gözlüklü ve sarı saçlı olan.' },
          { speaker: 'Cem', en: 'Oh! That is my best friend, Kerem.', tr: 'Aa! O benim en iyi arkadaşım Kerem.' },
        ],
      },
    },
    vocabulary: [
      { id: 'v49-1', en: 'curly hair', tr: 'kıvırcık saç', pronunciation: 'kör-li her', category: 'Saç', exampleEn: 'She has curly hair.', exampleTr: 'Kıvırcık saçları var.' },
      { id: 'v49-2', en: 'straight hair', tr: 'düz saç', pronunciation: 'streyt her', category: 'Saç', exampleEn: 'Long straight hair.', exampleTr: 'Uzun düz saç.' },
      { id: 'v49-3', en: 'wavy hair', tr: 'dalgalı saç', pronunciation: 'vey-vi her', category: 'Saç', exampleEn: 'He has wavy hair.', exampleTr: 'Dalgalı saçları var.' },
      { id: 'v49-4', en: 'blonde', tr: 'sarışın', pronunciation: 'bland', category: 'Saç', exampleEn: 'Blonde hair.', exampleTr: 'Sarı saç.' },
      { id: 'v49-5', en: 'dark', tr: 'koyu / esmer', pronunciation: 'dark', category: 'Saç', exampleEn: 'Dark brown eyes.', exampleTr: 'Koyu kahverengi gözler.' },
      { id: 'v49-6', en: 'bald', tr: 'kel', pronunciation: 'bold', category: 'Saç', exampleEn: 'Grandpa is bald.', exampleTr: 'Dedem keldir.' },
      { id: 'v49-7', en: 'mustache', tr: 'bıyık', pronunciation: 'mas-teş', category: 'Yüz', exampleEn: 'He has a mustache.', exampleTr: 'Bıyığı var.' },
      { id: 'v49-8', en: 'beard', tr: 'sakal', pronunciation: 'biırd', category: 'Yüz', exampleEn: 'He has a long beard.', exampleTr: 'Uzun sakalı var.' },
      { id: 'v49-9', en: 'headscarf', tr: 'başörtüsü', pronunciation: 'hed-skarf', category: 'Görünüş', exampleEn: 'A colorful headscarf.', exampleTr: 'Renkli bir başörtüsü.' },
      { id: 'v49-10', en: 'handsome / beautiful', tr: 'yakışıklı / güzel', pronunciation: 'hen-sım / byuu-ti-fıl', category: 'Sıfat', exampleEn: 'She is beautiful.', exampleTr: 'O güzeldir.' },
    ],
    matching: [
      { id: 'm49-1', left: 'curly hair', right: 'kıvırcık saç' },
      { id: 'm49-2', left: 'straight hair', right: 'düz saç' },
      { id: 'm49-3', left: 'blonde', right: 'sarışın' },
      { id: 'm49-4', left: 'beard', right: 'sakal' },
      { id: 'm49-5', left: 'mustache', right: 'bıyık' },
      { id: 'm49-6', left: 'bald', right: 'kel' },
    ],
    fillInBlanks: [
      { id: 'fb49-1', before: 'What does she', after: 'like? — She is tall.', answer: 'look', options: ['look', 'have', 'is'], translationTr: 'O nasıl görünüyor? — Uzun boylu.', explanationTr: 'Görünüş sorusu "What does she look like?"dır.' },
      { id: 'fb49-2', before: 'My dad has got a', after: 'and a beard.', answer: 'mustache', options: ['mustache', 'curly', 'tall'], translationTr: 'Babamın bıyığı ve sakalı var.', explanationTr: '"mustache" bıyık demektir.' },
      { id: 'fb49-3', before: 'She has got long', after: 'hair.', answer: 'straight', options: ['straight', 'beard', 'bald'], translationTr: 'Uzun düz saçları var.', explanationTr: '"straight hair" düz saçtır.' },
      { id: 'fb49-4', before: 'He has', after: 'green eyes.', answer: 'got', options: ['got', 'is', 'do'], translationTr: 'Yeşil gözleri var.', explanationTr: '"has got" sahiplik bildirir.' },
    ],
    listening: {
      title: 'En İyi Arkadaşım',
      contextTr: 'Konuşmacının arkadaşını nasıl tarif ettiğini dinle.',
      script: 'Let me tell you about my best friend, Deniz! She is medium height and slim. She has got wavy brown hair and big green eyes. She wears round glasses and always has a warm smile!',
      scriptTr: 'Sana en iyi arkadaşım Deniz’i anlatayım! Orta boylu ve zayıf. Dalgalı kahverengi saçları ve büyük yeşil gözleri var. Yuvarlak gözlük takıyor ve yüzünde hep sıcak bir gülümseme var!',
      questions: [
        { id: 'lq49-1', question: 'What kind of hair does Deniz have?', options: ['Straight blonde', 'Wavy brown', 'Short curly'], correctIndex: 1, explanationTr: 'Dalgalı kahverengi saçları ("wavy brown hair") var.' },
        { id: 'lq49-2', question: 'What does Deniz wear?', options: ['Round glasses', 'A beard', 'A hat'], correctIndex: 0, explanationTr: 'Yuvarlak gözlük ("round glasses") takıyor.' },
      ],
      orderTask: {
        id: 'lo49-1',
        audioText: 'He has got short curly hair.',
        translationTr: 'Kısa kıvırcık saçları var.',
        words: ['hair.', 'curly', 'short', 'got', 'has', 'He'],
      },
    },
    speaking: [
      { id: 'sp49-1', sentence: 'What does your friend look like?', translationTr: 'Arkadaşın nasıl görünüyor?', phoneticTip: '"friend" → FREND.', focusWord: 'friend' },
      { id: 'sp49-2', sentence: 'She has got straight blonde hair.', translationTr: 'Düz sarı saçları var.', phoneticTip: '"straight" → STREYT.', focusWord: 'straight' },
      { id: 'sp49-3', sentence: 'He has got a beard and a mustache.', translationTr: 'Sakalı ve bıyığı var.', phoneticTip: '"beard" → BİIRD.', focusWord: 'beard' },
      { id: 'sp49-4', sentence: 'He is slim with short dark hair.', translationTr: 'Kısa koyu saçlı ve zayıftır.', phoneticTip: '"slim" → SLİM.', focusWord: 'slim' },
      { id: 'sp49-5', sentence: 'My sister has got wavy brown hair.', translationTr: 'Kız kardeşimin dalgalı kahverengi saçları var.', phoneticTip: '"wavy" → VEY-vi.', focusWord: 'wavy' },
    ],
    reading: {
      title: 'Find My Brother!',
      levelLabel: 'A1',
      paragraphs: [
        'We are at a big park with many children. Can you help me find my brother, Arda?',
        'He is tall and slim with short dark curly hair. He has hazel eyes and wears a blue jacket.',
        'Oh, there he is! He is smiling next to the tall tree!',
      ],
      glossary: [
        { word: 'find', tr: 'bulmak' },
        { word: 'hazel', tr: 'ela' },
        { word: 'smiling', tr: 'gülümsüyor' },
      ],
      questions: [
        { id: 'rq49-1', question: 'What color is Arda’s jacket?', options: ['Green', 'Blue', 'Red'], correctIndex: 1, explanationTr: 'Mavi bir ceket giyiyor.' },
        { id: 'rq49-2', question: 'What kind of hair does Arda have?', options: ['Short dark curly', 'Long blonde', 'Bald'], correctIndex: 0, explanationTr: 'Kısa koyu kıvırcık saçlı.' },
      ],
    },
    writing: {
      scramble: [
        { id: 'ws49-1', promptTr: 'O uzun ve zayıftır.', correctSentence: 'She is tall and slim.', words: ['slim.', 'and', 'tall', 'is', 'She'] },
        { id: 'ws49-2', promptTr: 'Onun mavi gözleri var.', correctSentence: 'He has got blue eyes.', words: ['eyes.', 'blue', 'got', 'has', 'He'] },
      ],
      translate: [
        { id: 'wt49-1', promptTr: 'Onun kıvırcık saçları var.', acceptedAnswers: ['She has got curly hair', 'He has got curly hair', 'She has curly hair', 'He has curly hair'], hintEn: 'She has got c... hair.', explanationTr: '"curly hair" kıvırcık saçtır.' },
        { id: 'wt49-2', promptTr: 'O güzeldir.', acceptedAnswers: ['She is beautiful', "She's beautiful"], hintEn: 'She is b...', explanationTr: '"beautiful" güzel demektir.' },
      ],
    },
    quiz: [
      { id: 'q49-1', question: 'A person with NO hair is _____.', options: ['blonde', 'bald', 'curly', 'slim'], correctIndex: 1, explanationTr: 'Saçı olmayan kişi keldir ("bald").' },
      { id: 'q49-2', question: 'My uncle _____ got a dark mustache.', options: ['have', 'has', 'is', 'are'], correctIndex: 1, explanationTr: 'Tekil "he" için "has got" kullanılır.' },
      { id: 'q49-3', question: 'A: What does Maya _____ like?\nB: She has long wavy hair.', options: ['look', 'is', 'has', 'do'], correctIndex: 0, explanationTr: 'Dış görünüş sorusu "look like" ile kurulur.' },
      { id: 'q49-4', question: 'Opposite of "curly hair":', options: ['blonde hair', 'straight hair', 'beard', 'dark'], correctIndex: 1, explanationTr: 'Kıvırcık saçın zıttı düz saçtır ("straight hair").' },
    ],
  },

  'g4-u10': {
    unitId: 'g4-u10',
    grammar: {
      summary: 'Yiyecek ve içecek ikram etmeyi ("Would you like...?") ve kibar kabul/red yanıtlarını ("Yes, please / No, thanks") öğreniyoruz.',
      rules: [
        {
          title: 'Would you like ...? / Do you want ...?',
          tone: 'emerald',
          explanation: 'Birine bir şey ikram ederken "Would you like some...?" veya "Want a/an...?" kalıplarını kullanırız.',
          examples: [
            { en: 'Would you like some lemonade? — Yes, please!', tr: 'Biraz limonata ister misin? — Evet, lütfen!' },
            { en: 'Do you want a cupcake? — No, thanks. Maybe later.', tr: 'Kapkek ister misin? — Hayır, sağ ol. Belki sonra.' },
          ],
        },
      ],
      dialogue: {
        title: 'Kafede Sipariş',
        lines: [
          { speaker: 'Waiter', en: 'Welcome! Would you like some soup or salad?', tr: 'Hoş geldiniz! Çorba veya salata ister misiniz?' },
          { speaker: 'Ece', en: 'Yes, please! I want lentil soup.', tr: 'Evet lütfen! Mercimek çorbası istiyorum.' },
          { speaker: 'Waiter', en: 'How about some lemonade?', tr: 'Limonataya ne dersiniz?' },
          { speaker: 'Ece', en: 'No, thanks. Just water, please!', tr: 'Hayır, teşekkürler. Sadece su lütfen!' },
        ],
      },
    },
    vocabulary: [
      { id: 'v410-1', en: 'lemonade', tr: 'limonata', pronunciation: 'le-mı-neyd', category: 'İçecek', exampleEn: 'Cold lemonade.', exampleTr: 'Soğuk limonata.' },
      { id: 'v410-2', en: 'cupcake', tr: 'kapkek', pronunciation: 'kap-keyk', category: 'Tatlı', exampleEn: 'A sweet cupcake.', exampleTr: 'Tatlı bir kapkek.' },
      { id: 'v410-3', en: 'soup', tr: 'çorba', pronunciation: 'suup', category: 'Yiyecek', exampleEn: 'Hot tomato soup.', exampleTr: 'Sıcak domates çorbası.' },
      { id: 'v410-4', en: 'salad', tr: 'salata', pronunciation: 'se-lıd', category: 'Yiyecek', exampleEn: 'Fresh green salad.', exampleTr: 'Taze yeşil salata.' },
      { id: 'v410-5', en: 'cheese', tr: 'peynir', pronunciation: 'çiiz', category: 'Yiyecek', exampleEn: 'White cheese.', exampleTr: 'Beyaz peynir.' },
      { id: 'v410-6', en: 'bread', tr: 'ekmek', pronunciation: 'bred', category: 'Yiyecek', exampleEn: 'Warm bread.', exampleTr: 'Sıcak ekmek.' },
      { id: 'v410-7', en: 'pasta', tr: 'makarna', pronunciation: 'pas-tı', category: 'Yiyecek', exampleEn: 'I like pasta.', exampleTr: 'Makarnayı severim.' },
      { id: 'v410-8', en: 'yoghurt', tr: 'yoğurt', pronunciation: 'yo-gurt', category: 'Yiyecek', exampleEn: 'Healthy yoghurt.', exampleTr: 'Sağlıklı yoğurt.' },
      { id: 'v410-9', en: 'maybe later', tr: 'belki sonra', pronunciation: 'mey-bi ley-tır', category: 'İfade', exampleEn: 'No, thanks. Maybe later.', exampleTr: 'Hayır sağ ol. Belki sonra.' },
      { id: 'v410-10', en: 'marmalade', tr: 'marmelat / reçel', pronunciation: 'mar-mı-leyd', category: 'Yiyecek', exampleEn: 'Bread and marmalade.', exampleTr: 'Ekmek ve reçel.' },
    ],
    matching: [
      { id: 'm410-1', left: 'lemonade', right: 'limonata' },
      { id: 'm410-2', left: 'soup', right: 'çorba' },
      { id: 'm410-3', left: 'salad', right: 'salata' },
      { id: 'm410-4', left: 'cheese', right: 'peynir' },
      { id: 'm410-5', left: 'pasta', right: 'makarna' },
      { id: 'm410-6', left: 'maybe later', right: 'belki sonra' },
    ],
    fillInBlanks: [
      { id: 'fb410-1', before: 'Would you', after: 'some soup?', answer: 'like', options: ['like', 'eat', 'drink'], translationTr: 'Biraz çorba ister misin?', explanationTr: 'İkram sorusu "Would you like...?" şeklindedir.' },
      { id: 'fb410-2', before: 'No, thanks. I am', after: '.', answer: 'full', options: ['full', 'hungry', 'thirsty'], translationTr: 'Hayır sağ ol. Tokum.', explanationTr: 'Yemeği reddederken "I am full" (tokum) denir.' },
      { id: 'fb410-3', before: 'Can I have some cold', after: '?', answer: 'lemonade', options: ['lemonade', 'bread', 'cheese'], translationTr: 'Biraz soğuk limonata alabilir miyim?', explanationTr: 'Soğuk içecek olan "lemonade" uygundur.' },
      { id: 'fb410-4', before: 'Yes,', after: '! That looks yummy.', answer: 'please', options: ['please', 'sorry', 'later'], translationTr: 'Evet lütfen! Çok lezzetli görünüyor.', explanationTr: 'Kibar kabul ifadesi "Yes, please!"dir.' },
    ],
    listening: {
      title: 'Aile Yemeği',
      contextTr: 'Masadaki ikramları ve yanıtları dinle.',
      script: 'Dinner is ready! Would you like some warm soup and fresh salad? Ali says, "Yes, please! I love soup." Mom asks, "How about some lemonade?" Ali smiles and says, "No, thanks, maybe later. I want water now!"',
      scriptTr: 'Akşam yemeği hazır! Biraz sıcak çorba ve taze salata ister misin? Ali "Evet lütfen! Çorbayı severim." diyor. Anne "Biraz limonataya ne dersin?" diye soruyor. Ali gülümsüyor ve "Hayır sağ ol, belki sonra. Şimdi su istiyorum!" diyor.',
      questions: [
        { id: 'lq410-1', question: 'What does Ali want to drink?', options: ['Lemonade', 'Water', 'Milk'], correctIndex: 1, explanationTr: 'Ali şimdi su ("water") istiyor.' },
        { id: 'lq410-2', question: 'Does Ali accept the soup?', options: ['Yes, he does.', 'No, he refuses.', 'Maybe later.'], correctIndex: 0, explanationTr: 'Evet, çorbayı "Yes, please!" diyerek kabul ediyor.' },
      ],
      orderTask: {
        id: 'lo410-1',
        audioText: 'Would you like some lemonade?',
        translationTr: 'Biraz limonata ister misin?',
        words: ['lemonade?', 'some', 'like', 'you', 'Would'],
      },
    },
    speaking: [
      { id: 'sp410-1', sentence: 'Would you like a cupcake?', translationTr: 'Bir kapkek ister misin?', phoneticTip: '"cupcake" → KAP-keyk.', focusWord: 'cupcake' },
      { id: 'sp410-2', sentence: 'No, thanks. Maybe later.', translationTr: 'Hayır, teşekkürler. Belki sonra.', phoneticTip: '"maybe" → MEY-bi.', focusWord: 'maybe' },
      { id: 'sp410-3', sentence: 'I love pasta and green salad.', translationTr: 'Makarna ve yeşil salatayı çok severim.', phoneticTip: '"salad" → SE-lıd.', focusWord: 'salad' },
      { id: 'sp410-4', sentence: 'Do you want some hot soup?', translationTr: 'Biraz sıcak çorba ister misin?', phoneticTip: '"soup" → SUUP.', focusWord: 'soup' },
      { id: 'sp410-5', sentence: 'I am full, thank you very much.', translationTr: 'Doydum, çok teşekkür ederim.', phoneticTip: '"full" → FUL.', focusWord: 'full' },
    ],
    reading: {
      title: 'Picnic Menu',
      levelLabel: 'A1',
      paragraphs: [
        'We prepared a wonderful picnic basket today! Inside, there is warm bread, white cheese, yoghurt, and fresh salad.',
        'For dessert, we have chocolate cupcakes and sweet apples. For drinks, we brought cold lemonade and water.',
        'Remember: share food politely and say "Yes, please!" or "No, thanks!"',
      ],
      glossary: [
        { word: 'prepared', tr: 'hazırladık' },
        { word: 'basket', tr: 'sepet' },
        { word: 'dessert', tr: 'tatlı' },
        { word: 'brought', tr: 'getirdik' },
      ],
      questions: [
        { id: 'rq410-1', question: 'What is for dessert?', options: ['Cupcakes and apples', 'Soup and bread', 'Cheese'], correctIndex: 0, explanationTr: 'Tatlı olarak kapkek ve elma var.' },
        { id: 'rq410-2', question: 'What drinks did they bring?', options: ['Tea and coffee', 'Lemonade and water', 'Cola'], correctIndex: 1, explanationTr: 'Soğuk limonata ve su getirdiler.' },
      ],
    },
    writing: {
      scramble: [
        { id: 'ws410-1', promptTr: 'Biraz çorba ister misin?', correctSentence: 'Would you like some soup?', words: ['soup?', 'some', 'like', 'you', 'Would'] },
        { id: 'ws410-2', promptTr: 'Hayır, teşekkürler.', correctSentence: 'No, thanks.', words: ['thanks.', 'No,'] },
      ],
      translate: [
        { id: 'wt410-1', promptTr: 'Belki sonra.', acceptedAnswers: ['Maybe later'], hintEn: 'Maybe l...', explanationTr: '"Maybe later."' },
        { id: 'wt410-2', promptTr: 'Evet, lütfen!', acceptedAnswers: ['Yes, please', 'Yes please'], hintEn: 'Yes, p...', explanationTr: '"Yes, please!"' },
      ],
    },
    quiz: [
      { id: 'q410-1', question: 'A: Would you like some pasta?\nB: _____. I love pasta!', options: ['No, thanks.', 'Yes, please!', 'Maybe later.', 'Sorry.'], correctIndex: 1, explanationTr: 'Makarnayı sevdiği için "Yes, please!" ile kabul eder.' },
      { id: 'q410-2', question: 'Which one is a drink?', options: ['lemonade', 'cheese', 'salad', 'bread'], correctIndex: 0, explanationTr: 'Limonata ("lemonade") bir içecektir.' },
      { id: 'q410-3', question: 'A: Do you want a cupcake?\nB: No, thanks. _____.', options: ['I am full.', 'Here you are.', 'Yummy!', 'Yes, please!'], correctIndex: 0, explanationTr: 'Tok olduğumuzda "I am full." deriz.' },
      { id: 'q410-4', question: 'Hangisi "çorba" demektir?', options: ['salad', 'soup', 'cheese', 'bread'], correctIndex: 1, explanationTr: '"soup" çorbadır.' },
    ],
  },
};
