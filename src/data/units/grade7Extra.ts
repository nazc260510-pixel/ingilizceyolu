import type { UnitContent } from '@/src/types/curriculum';

export const GRADE_7_EXTRA_CONTENT: Record<string, UnitContent> = {
  'g7-u3': {
    unitId: 'g7-u3',
    grammar: {
      summary: 'Ünlü bilim insanlarının, sanatçıların ve liderlerin hayat hikâyelerini anlatırken Simple Past Tense (Geçmiş Zaman) ve yıl/tarih okunuşlarını öğreniyoruz.',
      rules: [
        {
          title: 'Simple Past Tense (Geçmiş Zaman — Olumlu, Olumsuz, Soru)',
          tone: 'teal',
          explanation: 'Geçmişte başlayıp biten olayları anlatırız. Düzenli fiillere "-ed" eklenir, düzensiz fiiller 2. halleriyle (V2) kullanılır. Olumsuz ve soruda "didn’t / Did" gelince fiil yalın (V1) döner.',
          formula: [
            { label: 'Özne', example: 'Aziz Sancar', role: 'subject' },
            { label: 'Fiil (V2)', example: 'won', role: 'verb' },
            { label: 'Nesne', example: 'the Nobel Prize', role: 'object' },
            { label: 'Zaman', example: 'in 2015.', role: 'time' },
          ],
          examples: [
            { en: 'Nikola Tesla invented many electrical devices.', tr: 'Nikola Tesla birçok elektrikli cihaz icat etti.' },
            { en: 'She didn’t move to Ankara in 2010; she moved in 2012.', tr: '2010’da Ankara’ya taşınmadı; 2012’de taşındı.' },
          ],
          tip: 'Yılların okunuşu: 1923 → nineteen twenty-three | 1900 → nineteen hundred | 2015 → two thousand fifteen / twenty fifteen.',
        },
        {
          title: 'was / were (Olma Fiilinin Geçmiş Hali)',
          tone: 'sky',
          explanation: 'İsim ve sıfat cümlelerinde geçmiş zamandan bahsederken I/He/She/It için "was", You/We/They için "were" kullanırız.',
          examples: [
            { en: 'Mustafa Kemal Atatürk was born in 1881.', tr: 'Mustafa Kemal Atatürk 1881 yılında doğdu.' },
            { en: 'They were brilliant scientists of their era.', tr: 'Onlar dönemlerinin parlak bilim insanlarıydı.' },
          ],
        },
      ],
      dialogue: {
        title: 'Ünlü Bir Bilim İnsanı Hakkında Sohbet',
        lines: [
          { speaker: 'Zeynep', en: 'Who is your role model, Emre?', tr: 'Rol modelin kim Emre?' },
          { speaker: 'Emre', en: 'Aziz Sancar. He was born in Mardin in 1946.', tr: 'Aziz Sancar. 1946’da Mardin’de doğdu.' },
          { speaker: 'Zeynep', en: 'When did he win the Nobel Prize in Chemistry?', tr: 'Kimya Nobel Ödülü’nü ne zaman kazandı?' },
          { speaker: 'Emre', en: 'He won it in 2015 for his studies on DNA repair.', tr: 'DNA onarımı üzerine çalışmaları sayesinde 2015’te kazandı.' },
        ],
      },
    },
    vocabulary: [
      { id: 'v73-1', en: 'be born', tr: 'doğmak', pronunciation: 'bi born', category: 'Yaşam', exampleEn: 'Marie Curie was born in 1867.', exampleTr: 'Marie Curie 1867’de doğdu.' },
      { id: 'v73-2', en: 'grow up', tr: 'büyümek / yetişmek', pronunciation: 'gro ap', category: 'Yaşam', exampleEn: 'He grew up in a small town.', exampleTr: 'Küçük bir kasabada büyüdü.' },
      { id: 'v73-3', en: 'graduate from', tr: 'mezun olmak', pronunciation: 'gre-cu-eyt from', category: 'Eğitim', exampleEn: 'She graduated from university in 2005.', exampleTr: '2005’te üniversiteden mezun oldu.' },
      { id: 'v73-4', en: 'invent', tr: 'icat etmek', pronunciation: 'in-vent', category: 'Bilim', exampleEn: 'Alexander Graham Bell invented the telephone.', exampleTr: 'Alexander Graham Bell telefonu icat etti.' },
      { id: 'v73-5', en: 'discover', tr: 'keşfetmek', pronunciation: 'dis-ka-vır', category: 'Bilim', exampleEn: 'Scientists discovered a new planet.', exampleTr: 'Bilim insanları yeni bir gezegen keşfetti.' },
      { id: 'v73-6', en: 'award / prize', tr: 'ödül', pronunciation: 'ı-vord / prayz', category: 'Başarı', exampleEn: 'She received an international award.', exampleTr: 'Uluslararası bir ödül aldı.' },
      { id: 'v73-7', en: 'move to', tr: 'taşınmak', pronunciation: 'muuv tu', category: 'Yaşam', exampleEn: 'His family moved to Istanbul in 1998.', exampleTr: 'Ailesi 1998’de İstanbul’a taşındı.' },
      { id: 'v73-8', en: 'get married', tr: 'evlenmek', pronunciation: 'get me-riid', category: 'Yaşam', exampleEn: 'They got married five years ago.', exampleTr: 'Beş yıl önce evlendiler.' },
      { id: 'v73-9', en: 'brilliant', tr: 'parlak / çok zeki', pronunciation: 'bri-lınt', category: 'Sıfat', exampleEn: 'He was a brilliant mathematician.', exampleTr: 'O parlak bir matematikçiydi.' },
      { id: 'v73-10', en: 'raise children', tr: 'çocuk yetiştirmek', pronunciation: 'reyz çil-drın', category: 'Yaşam', exampleEn: 'She worked hard and raised two children.', exampleTr: 'Çok çalıştı ve iki çocuk yetiştirdi.' },
    ],
    matching: [
      { id: 'm73-1', left: 'be born', right: 'doğmak' },
      { id: 'm73-2', left: 'graduate from', right: 'mezun olmak' },
      { id: 'm73-3', left: 'discover', right: 'keşfetmek' },
      { id: 'm73-4', left: 'invent', right: 'icat etmek' },
      { id: 'm73-5', left: 'award', right: 'ödül' },
      { id: 'm73-6', left: 'brilliant', right: 'parlak / çok zeki' },
    ],
    fillInBlanks: [
      { id: 'fb73-1', before: 'Sabiha Gökçen', after: 'born in Bursa in 1913.', answer: 'was', options: ['was', 'were', 'did'], translationTr: 'Sabiha Gökçen 1913’te Bursa’da doğdu.', explanationTr: 'Tekil öznelerde "be born" kalıbıyla "was" kullanılır.' },
      { id: 'fb73-2', before: 'He', after: 'the Nobel Prize in 2015.', answer: 'won', options: ['win', 'won', 'winning'], translationTr: '2015’te Nobel Ödülü’nü kazandı.', explanationTr: 'Geçmiş zamandan bahsedildiği için "win" fiilinin 2. hali "won" gelir.' },
      { id: 'fb73-3', before: 'Did Edison', after: 'the light bulb?', answer: 'invent', options: ['invent', 'invented', 'invents'], translationTr: 'Ampulü Edison mu icat etti?', explanationTr: '"Did" yardımcı fiili kullanıldığında ana fiil yalın (V1) kalır.' },
      { id: 'fb73-4', before: 'She', after: 'from medical school in 1995.', answer: 'graduated', options: ['graduate', 'graduated', 'graduates'], translationTr: '1995’te tıp fakültesinden mezun oldu.', explanationTr: 'Geçmişteki bir yıl (1995) verildiği için fiil "-ed" alır.' },
    ],
    listening: {
      title: 'İlk Kadın Savaş Pilotumuz',
      contextTr: 'Sabiha Gökçen’in hayatını anlatan kısa biyografiyi dinle.',
      script: 'Sabiha Gökçen was born in Bursa in 1913. When she was twelve, she met Mustafa Kemal Atatürk and he encouraged her to study aviation. She became the first female combat pilot in the world. She flew thousands of hours during her career and received many awards before she passed away in 2001.',
      scriptTr: 'Sabiha Gökçen 1913’te Bursa’da doğdu. On iki yaşındayken Mustafa Kemal Atatürk ile tanıştı ve Atatürk onu havacılık eğitimi almaya teşvik etti. Dünyanın ilk kadın savaş pilotu oldu. Kariyeri boyunca binlerce saat uçtu ve 2001’de vefat etmeden önce birçok ödül aldı.',
      questions: [
        { id: 'lq73-1', question: 'Where was Sabiha Gökçen born?', options: ['Istanbul', 'Ankara', 'Bursa'], correctIndex: 2, explanationTr: 'Metinde "born in Bursa in 1913" deniyor.' },
        { id: 'lq73-2', question: 'What made her famous around the world?', options: ['She invented a plane', 'She became the first female combat pilot', 'She won a Nobel Prize'], correctIndex: 1, explanationTr: 'Dünyanın ilk kadın savaş pilotu olmasıyla tanınıyor.' },
      ],
      orderTask: {
        id: 'lo73-1',
        audioText: 'He moved to London in 1990.',
        translationTr: '1990’da Londra’ya taşındı.',
        words: ['1990.', 'London', 'moved', 'in', 'to', 'He'],
      },
    },
    speaking: [
      { id: 'sp73-1', sentence: 'Aziz Sancar won the Nobel Prize in 2015.', translationTr: 'Aziz Sancar 2015’te Nobel Ödülü’nü kazandı.', phoneticTip: '"Nobel" → no-BEL, "prize" → PRAYZ.', focusWord: 'prize' },
      { id: 'sp73-2', sentence: 'She graduated from university two years ago.', translationTr: 'İki yıl önce üniversiteden mezun oldu.', phoneticTip: '"graduated" → GRE-cu-ey-tıd.', focusWord: 'graduated' },
      { id: 'sp73-3', sentence: 'He invented a useful machine in his lab.', translationTr: 'Laboratuvarında faydalı bir makine icat etti.', phoneticTip: '"invented" → in-VEN-tıd.', focusWord: 'invented' },
      { id: 'sp73-4', sentence: 'Nikola Tesla was a brilliant scientist.', translationTr: 'Nikola Tesla parlak bir bilim insanıydı.', phoneticTip: '"brilliant" → BRİ-lınt.', focusWord: 'brilliant' },
      { id: 'sp73-5', sentence: 'When did she move to Ankara?', translationTr: 'Ankara’ya ne zaman taşındı?', phoneticTip: '"move" → MUUV.', focusWord: 'move' },
    ],
    reading: {
      title: 'A Brilliant Mind: Nikola Tesla',
      levelLabel: 'A2',
      paragraphs: [
        'Nikola Tesla was born in 1856 in a small village. From childhood, he had an extraordinary memory and loved reading engineering books.',
        'In 1884, he moved to the United States to work on electricity. He developed alternating current (AC), which still brings light to our homes today.',
        'Although he didn’t become very rich, Tesla held around 300 patents and changed modern technology forever.',
      ],
      glossary: [
        { word: 'extraordinary', tr: 'olağanüstü' },
        { word: 'memory', tr: 'hafıza' },
        { word: 'developed', tr: 'geliştirdi' },
        { word: 'although', tr: '-e rağmen' },
        { word: 'patents', tr: 'patentler' },
      ],
      questions: [
        { id: 'rq73-1', question: 'When did Tesla move to the United States?', options: ['1856', '1884', '1943'], correctIndex: 1, explanationTr: 'Parçada "In 1884, he moved to the United States" geçiyor.' },
        { id: 'rq73-2', question: 'What did Tesla develop?', options: ['The telephone', 'Alternating current (AC)', 'Radio waves only'], correctIndex: 1, explanationTr: 'Evlerimize hâlâ elektrik taşıyan alternatif akımı (AC) geliştirdi.' },
      ],
    },
    writing: {
      scramble: [
        { id: 'ws73-1', promptTr: 'O 1881 yılında doğdu.', correctSentence: 'He was born in 1881.', words: ['1881.', 'born', 'He', 'in', 'was'] },
        { id: 'ws73-2', promptTr: 'Yeni bir yıldız keşfettiler.', correctSentence: 'They discovered a new star.', words: ['star.', 'new', 'They', 'a', 'discovered'] },
      ],
      translate: [
        { id: 'wt73-1', promptTr: 'Telefonu kim icat etti?', acceptedAnswers: ['Who invented the telephone'], hintEn: 'Who invented the t...?', explanationTr: 'Özne sorusu "Who" doğrudan V2 fiille kullanılır: Who invented...?' },
        { id: 'wt73-2', promptTr: 'O geçen yıl mezun oldu.', acceptedAnswers: ['She graduated last year', 'He graduated last year'], hintEn: 'She/He graduated l... y...', explanationTr: '"geçen yıl" = last year.' },
      ],
    },
    quiz: [
      { id: 'q73-1', question: 'A: _____ was Marie Curie born?\nB: On November 7, 1867.', options: ['Where', 'When', 'Who', 'Why'], correctIndex: 1, explanationTr: 'Cevapta tarih verildiği için "When" (ne zaman) sorulmalıdır.' },
      { id: 'q73-2', question: 'Graham Bell _____ the telephone, and Columbus _____ America.', options: ['discovered / invented', 'invented / discovered', 'graduated / moved', 'won / raised'], correctIndex: 1, explanationTr: 'Olmayan bir şeyi yapmak "invent" (icat etmek), var olanı bulmak "discover" (keşfetmek)tır.' },
      { id: 'q73-3', question: 'Did he _____ to university in Istanbul?', options: ['went', 'goes', 'go', 'going'], correctIndex: 2, explanationTr: '"Did" ile kurulan sorularda fiil yalın (V1) kullanılır.' },
      { id: 'q73-4', question: 'How do you read the year "1923"?', options: ['nineteen thirty-two', 'nineteen twenty-three', 'two thousand twenty-three', 'ninety twenty-three'], correctIndex: 1, explanationTr: '1923 yılı "nineteen twenty-three" şeklinde okunur.' },
    ],
  },

  'g7-u4': {
    unitId: 'g7-u4',
    grammar: {
      summary: 'Vahşi hayvanların yaşam alanlarını (habitats), beslenme şekillerini ve nesli tükenen türleri korumak için "should / shouldn’t" önerilerini öğreniyoruz.',
      rules: [
        {
          title: 'should / shouldn’t (Öneri ve Koruma Tavsiyeleri)',
          tone: 'emerald',
          explanation: 'Doğayı ve hayvanları korumak için yapılması gerekenlerde "should", yapılmaması gerekenlerde "shouldn’t" + fiilin yalın hali (V1) kullanılır.',
          formula: [
            { label: 'Özne', example: 'We', role: 'subject' },
            { label: 'Yardımcı', example: 'should / shouldn’t', role: 'aux' },
            { label: 'Fiil (V1)', example: 'protect / hunt', role: 'verb' },
            { label: 'Nesne', example: 'wild animals.', role: 'object' },
          ],
          examples: [
            { en: 'We should protect natural habitats and plant trees.', tr: 'Doğal yaşam alanlarını korumalı ve ağaç dikmeliyiz.' },
            { en: 'People shouldn’t hunt endangered species for their fur.', tr: 'İnsanlar nesli tükenen türleri kürkleri için avlamamalı.' },
          ],
          tip: 'Hayvan sınıfları: Mammals (memeliler), Reptiles (sürüngenler), Carnivores (etçiller), Herbivores (otçullar).',
        },
        {
          title: 'Simple Past Tense ile Soyu Tükenen Hayvanlar',
          tone: 'amber',
          explanation: 'Geçmişte yaşayan ama artık soyu tükenen (extinct) hayvanları anlatırken geçmiş zaman kullanırız.',
          examples: [
            { en: 'Dinosaurs became extinct millions of years ago.', tr: 'Dinozorların soyu milyonlarca yıl önce tükendi.' },
            { en: 'Mammoths lived during the Ice Age.', tr: 'Mamutlar Buzul Çağı’nda yaşadı.' },
          ],
        },
      ],
      dialogue: {
        title: 'Doğa Belgeseli Sohbeti',
        lines: [
          { speaker: 'Kaan', en: 'Are pandas endangered or extinct?', tr: 'Pandaların nesli tehlikede mi yoksa tükendi mi?' },
          { speaker: 'Ela', en: 'They are endangered because people cut down bamboo forests.', tr: 'Nesilleri tehlikede çünkü insanlar bambu ormanlarını kesiyor.' },
          { speaker: 'Kaan', en: 'What should we do to save them?', tr: 'Onları kurtarmak için ne yapmalıyız?' },
          { speaker: 'Ela', en: 'We should preserve their habitats and stop deforestation.', tr: 'Yaşam alanlarını korumalı ve ormansızlaşmayı durdurmalıyız.' },
        ],
      },
    },
    vocabulary: [
      { id: 'v74-1', en: 'endangered', tr: 'nesli tehlikede', pronunciation: 'in-deyn-cırd', category: 'Durum', exampleEn: 'Tigers are endangered animals.', exampleTr: 'Kaplanlar nesli tehlikede hayvanlardır.' },
      { id: 'v74-2', en: 'extinct', tr: 'soyu tükenmiş', pronunciation: 'ik-stinkt', category: 'Durum', exampleEn: 'Dodo birds are extinct.', exampleTr: 'Dodo kuşlarının soyu tükendi.' },
      { id: 'v74-3', en: 'habitat', tr: 'doğal yaşam alanı', pronunciation: 'he-bi-tet', category: 'Doğa', exampleEn: 'Deserts are the habitat of camels.', exampleTr: 'Çöller develerin yaşam alanıdır.' },
      { id: 'v74-4', en: 'carnivore', tr: 'etçil', pronunciation: 'kar-ni-vor', category: 'Beslenme', exampleEn: 'Lions are strong carnivores.', exampleTr: 'Aslanlar güçlü etçillerdir.' },
      { id: 'v74-5', en: 'herbivore', tr: 'otçul', pronunciation: 'hör-bi-vor', category: 'Beslenme', exampleEn: 'Giraffes are tall herbivores.', exampleTr: 'Zürafalar uzun otçullardır.' },
      { id: 'v74-6', en: 'hunt', tr: 'avlamak', pronunciation: 'hant', category: 'Fiil', exampleEn: 'We shouldn’t hunt wild animals.', exampleTr: 'Vahşi hayvanları avlamamalıyız.' },
      { id: 'v74-7', en: 'fur', tr: 'kürk', pronunciation: 'för', category: 'Vücut', exampleEn: 'Hunters kill animals for their fur.', exampleTr: 'Avcılar hayvanları kürkleri için öldürür.' },
      { id: 'v74-8', en: 'tusk', tr: 'fil dişi', pronunciation: 'task', category: 'Vücut', exampleEn: 'Elephants have two long tusks.', exampleTr: 'Fillerin iki uzun dişi vardır.' },
      { id: 'v74-9', en: 'reptile', tr: 'sürüngen', pronunciation: 'rep-tayl', category: 'Tür', exampleEn: 'Crocodiles and snakes are reptiles.', exampleTr: 'Timsahlar ve yılanlar sürüngendir.' },
      { id: 'v74-10', en: 'protect', tr: 'korumak', pronunciation: 'prı-tekt', category: 'Fiil', exampleEn: 'We must protect wildlife.', exampleTr: 'Yaban hayatını korumalıyız.' },
    ],
    matching: [
      { id: 'm74-1', left: 'endangered', right: 'nesli tehlikede' },
      { id: 'm74-2', left: 'extinct', right: 'soyu tükenmiş' },
      { id: 'm74-3', left: 'carnivore', right: 'etçil' },
      { id: 'm74-4', left: 'herbivore', right: 'otçul' },
      { id: 'm74-5', left: 'habitat', right: 'yaşam alanı' },
      { id: 'm74-6', left: 'reptile', right: 'sürüngen' },
    ],
    fillInBlanks: [
      { id: 'fb74-1', before: 'People', after: 'hunt animals for their fur or tusks.', answer: 'shouldn’t', options: ['should', 'shouldn’t', 'were'], translationTr: 'İnsanlar hayvanları kürkleri veya dişleri için avlamamalı.', explanationTr: 'Olumsuz bir tavsiye olduğu için "shouldn’t" kullanılır.' },
      { id: 'fb74-2', before: 'Giraffes eat only plants, so they are', after: '.', answer: 'herbivores', options: ['carnivores', 'herbivores', 'reptiles'], translationTr: 'Zürafalar sadece bitki yer, bu yüzden otçuldurlar.', explanationTr: 'Bitki yiyen hayvanlara "herbivore" denir.' },
      { id: 'fb74-3', before: 'Dinosaurs became', after: 'millions of years ago.', answer: 'extinct', options: ['extinct', 'habitat', 'fur'], translationTr: 'Dinozorların soyu milyonlarca yıl önce tükendi.', explanationTr: 'Artık dünyada yaşamayan türler için "extinct" kullanılır.' },
      { id: 'fb74-4', before: 'Snakes and lizards are', after: '.', answer: 'reptiles', options: ['mammals', 'reptiles', 'birds'], translationTr: 'Yılanlar ve kertenkeleler sürüngendir.', explanationTr: 'Sürüngenler = reptiles.' },
    ],
    listening: {
      title: 'Kar Leoparlarını Korumak',
      contextTr: 'Bir belgesel sunucusunun kar leoparları hakkındaki sözlerini dinle.',
      script: 'Snow leopards live in the cold mountains of Asia. They are carnivores with thick spotted fur that keeps them warm. Unfortunately, they are endangered today because of illegal hunting and climate change. We should educate people and create safe national parks for them.',
      scriptTr: 'Kar leoparları Asya’nın soğuk dağlarında yaşar. Onları sıcak tutan kalın benekli kürkleri olan etçillerdir. Ne yazık ki yasa dışı avlanma ve iklim değişikliği nedeniyle bugün nesilleri tehlike altında. İnsanları eğitmeli ve onlar için güvenli milli parklar oluşturmalıyız.',
      questions: [
        { id: 'lq74-1', question: 'Where do snow leopards live?', options: ['In hot deserts', 'In cold mountains of Asia', 'In deep oceans'], correctIndex: 1, explanationTr: 'Asya’nın soğuk dağlarında yaşadıkları belirtiliyor.' },
        { id: 'lq74-2', question: 'Why are they endangered?', options: ['Illegal hunting and climate change', 'Too many national parks', 'Eating plants'], correctIndex: 0, explanationTr: 'Yasa dışı avlanma ve iklim değişikliği nedeniyle nesilleri tehlikede.' },
      ],
      orderTask: {
        id: 'lo74-1',
        audioText: 'We should protect wild animals.',
        translationTr: 'Vahşi hayvanları korumalıyız.',
        words: ['animals.', 'protect', 'We', 'wild', 'should'],
      },
    },
    speaking: [
      { id: 'sp74-1', sentence: 'We should protect endangered habitats.', translationTr: 'Tehlikedeki yaşam alanlarını korumalıyız.', phoneticTip: '"endangered" → in-DEYN-cırd.', focusWord: 'endangered' },
      { id: 'sp74-2', sentence: 'Lions are powerful carnivores.', translationTr: 'Aslanlar güçlü etçillerdir.', phoneticTip: '"carnivores" → KAR-ni-vorz.', focusWord: 'carnivores' },
      { id: 'sp74-3', sentence: 'People shouldn’t destroy rainforests.', translationTr: 'İnsanlar yağmur ormanlarını yok etmemeli.', phoneticTip: '"destroy" → dis-TROY.', focusWord: 'destroy' },
      { id: 'sp74-4', sentence: 'Dinosaurs became extinct millions of years ago.', translationTr: 'Dinozorların soyu milyonlarca yıl önce tükendi.', phoneticTip: '"extinct" → ik-STİNKT.', focusWord: 'extinct' },
      { id: 'sp74-5', sentence: 'Giraffes are tall herbivores.', translationTr: 'Zürafalar uzun otçullardır.', phoneticTip: '"herbivores" → HÖR-bi-vorz.', focusWord: 'herbivores' },
    ],
    reading: {
      title: 'Why Do Animals Become Extinct?',
      levelLabel: 'A2',
      paragraphs: [
        'In the past, some animals like mammoths and dinosaurs became extinct because of huge natural changes on Earth.',
        'Today, however, human activities are the biggest threat. Deforestation destroys the homes of monkeys and pandas, while pollution harms sea turtles and fish.',
        'If we recycle, plant more trees, and stop buying products made from animal fur or ivory, we can protect wildlife for the future.',
      ],
      glossary: [
        { word: 'threat', tr: 'tehdit' },
        { word: 'deforestation', tr: 'ormansızlaşma' },
        { word: 'harms', tr: 'zarar verir' },
        { word: 'ivory', tr: 'fil dişi (madde)' },
        { word: 'wildlife', tr: 'yaban hayatı' },
      ],
      questions: [
        { id: 'rq74-1', question: 'What is the biggest threat to animals today?', options: ['Human activities', 'Dinosaurs', 'Too many trees'], correctIndex: 0, explanationTr: 'Metne göre bugün en büyük tehdit insan faaliyetleridir.' },
        { id: 'rq74-2', question: 'Which animals are harmed by pollution?', options: ['Sea turtles and fish', 'Mammoths', 'Dinosaurs'], correctIndex: 0, explanationTr: 'Kirlilik deniz kaplumbağalarına ve balıklara zarar verir.' },
      ],
    },
    writing: {
      scramble: [
        { id: 'ws74-1', promptTr: 'Ormanları yok etmemeliyiz.', correctSentence: 'We shouldn’t destroy forests.', words: ['forests.', 'destroy', 'We', 'shouldn’t'] },
        { id: 'ws74-2', promptTr: 'Timsahlar tehlikeli sürüngenlerdir.', correctSentence: 'Crocodiles are dangerous reptiles.', words: ['reptiles.', 'dangerous', 'Crocodiles', 'are'] },
      ],
      translate: [
        { id: 'wt74-1', promptTr: 'Vahşi hayvanları korumalıyız.', acceptedAnswers: ['We should protect wild animals'], hintEn: 'We should p... w... animals.', explanationTr: '"korumak" = protect, "vahşi" = wild.' },
        { id: 'wt74-2', promptTr: 'Dinozorların soyu tükendi.', acceptedAnswers: ['Dinosaurs became extinct', 'Dinosaurs are extinct'], hintEn: 'Dinosaurs became e...', explanationTr: '"soyu tükenmek" = become extinct.' },
      ],
    },
    quiz: [
      { id: 'q74-1', question: 'Which animal is a herbivore?', options: ['Lion', 'Shark', 'Elephant', 'Eagle'], correctIndex: 2, explanationTr: 'Fil (elephant) otçul (herbivore) bir hayvandır.' },
      { id: 'q74-2', question: 'People _____ pollute the oceans and seas.', options: ['should', 'shouldn’t', 'can', 'did'], correctIndex: 1, explanationTr: 'Okyanusları kirletmemek gerekir → "shouldn’t".' },
      { id: 'q74-3', question: 'Dodo birds do not live on Earth anymore. They are _____.', options: ['endangered', 'carnivores', 'extinct', 'safe'], correctIndex: 2, explanationTr: 'Artık dünyada yaşamayan türlere "extinct" (soyu tükenmiş) denir.' },
      { id: 'q74-4', question: 'Hunters kill elephants for their valuable _____.', options: ['wings', 'tusks', 'fins', 'tails'], correctIndex: 1, explanationTr: 'Filler uzun dişleri ("tusks") için avlanır.' },
    ],
  },

  'g7-u5': {
    unitId: 'g7-u5',
    grammar: {
      summary: 'TV program türlerini, izleyici tercihlerini ("prefer") ve programlar hakkındaki görüşlerimizi ifade etmeyi öğreniyoruz.',
      rules: [
        {
          title: 'prefer A to B (TV Tercihleri)',
          tone: 'indigo',
          explanation: 'Bir programı diğerine tercih ederken isimle "prefer noun to noun", fiille "prefer V-ing to V-ing" yapısını kullanırız.',
          formula: [
            { label: 'Özne', example: 'I', role: 'subject' },
            { label: 'Fiil', example: 'prefer', role: 'verb' },
            { label: '1. Tercih', example: 'watching documentaries', role: 'object' },
            { label: '2. Tercih', example: 'to watching soap operas.', role: 'aux' },
          ],
          examples: [
            { en: 'My father prefers the news to reality shows.', tr: 'Babam haberleri gerçek yaşam programlarına tercih eder.' },
            { en: 'Ela prefers quiz shows to sitcoms because they are educational.', tr: 'Ela eğitici oldukları için bilgi yarışmalarını komedi dizilerine tercih eder.' },
          ],
          tip: 'Asla "than" kullanma! Doğru kalıp: prefer ... to ...',
        },
        {
          title: 'Görüş Sıfatları (Olumlu / Olumsuz)',
          tone: 'orange',
          explanation: 'Programları değerlendirirken "educational, informative, amusing, exciting" veya "boring, silly, frightening, violent" sıfatlarını kullanırız.',
          examples: [
            { en: 'I find documentaries very informative.', tr: 'Belgeselleri çok bilgilendirici buluyorum.' },
            { en: 'Don’t watch violent films; they aren’t suitable for kids.', tr: 'Şiddet içerikli filmler izleme; çocuklar için uygun değil.' },
          ],
        },
      ],
      dialogue: {
        title: 'Kumanda Kimde?',
        lines: [
          { speaker: 'Arda', en: 'What’s on TV tonight, Melis?', tr: 'Bu akşam TV’de ne var Melis?' },
          { speaker: 'Melis', en: 'There is a wildlife documentary on Channel 4 and a sitcom on Channel 2.', tr: '4. kanalda yaban hayatı belgeseli, 2. kanalda komedi dizisi var.' },
          { speaker: 'Arda', en: 'I prefer documentaries to sitcoms. They are more informative.', tr: 'Belgeselleri komedi dizilerine tercih ederim. Daha bilgilendiriciler.' },
          { speaker: 'Melis', en: 'Okay, let’s watch the documentary then!', tr: 'Tamam, o zaman belgeseli izleyelim!' },
        ],
      },
    },
    vocabulary: [
      { id: 'v75-1', en: 'documentary', tr: 'belgesel', pronunciation: 'dok-yu-men-tı-ri', category: 'Program', exampleEn: 'We watched a documentary about space.', exampleTr: 'Uzay hakkında bir belgesel izledik.' },
      { id: 'v75-2', en: 'sitcom', tr: 'komedi dizisi', pronunciation: 'sit-kam', category: 'Program', exampleEn: 'Sitcoms make me laugh.', exampleTr: 'Komedi dizileri beni güldürür.' },
      { id: 'v75-3', en: 'soap opera', tr: 'pembe dizi', pronunciation: 'sop a-pı-ra', category: 'Program', exampleEn: 'My grandma watches a soap opera daily.', exampleTr: 'Anneannem her gün pembe dizi izler.' },
      { id: 'v75-4', en: 'quiz show', tr: 'bilgi yarışması', pronunciation: 'ku-iz şov', category: 'Program', exampleEn: 'I learn new facts from quiz shows.', exampleTr: 'Bilgi yarışmalarından yeni bilgiler öğrenirim.' },
      { id: 'v75-5', en: 'talk show', tr: 'sohbet programı', pronunciation: 'tok şov', category: 'Program', exampleEn: 'Famous actors appeared on the talk show.', exampleTr: 'Ünlü oyuncular sohbet programına katıldı.' },
      { id: 'v75-6', en: 'commercial', tr: 'reklam', pronunciation: 'kı-mör-şıl', category: 'Yayın', exampleEn: 'There are too many commercials.', exampleTr: 'Çok fazla reklam var.' },
      { id: 'v75-7', en: 'remote control', tr: 'uzaktan kumanda', pronunciation: 'ri-mot kın-trol', category: 'Eşya', exampleEn: 'Pass me the remote control, please.', exampleTr: 'Uzaktan kumandayı uzatır mısın lütfen?' },
      { id: 'v75-8', en: 'couch potato', tr: 'TV bağımlısı (tembel)', pronunciation: 'kauç pı-tey-to', category: 'Deyim', exampleEn: 'Don’t be a couch potato; go outside!', exampleTr: 'TV bağımlısı olma; dışarı çık!' },
      { id: 'v75-9', en: 'informative', tr: 'bilgilendirici', pronunciation: 'in-for-mı-tiv', category: 'Sıfat', exampleEn: 'The news is informative.', exampleTr: 'Haberler bilgilendiricidir.' },
      { id: 'v75-10', en: 'amusing', tr: 'eğlenceli / komik', pronunciation: 'ı-myu-zing', category: 'Sıfat', exampleEn: 'That cartoon is really amusing.', exampleTr: 'O çizgi film gerçekten eğlenceli.' },
    ],
    matching: [
      { id: 'm75-1', left: 'documentary', right: 'belgesel' },
      { id: 'm75-2', left: 'commercial', right: 'reklam' },
      { id: 'm75-3', left: 'couch potato', right: 'TV bağımlısı' },
      { id: 'm75-4', left: 'remote control', right: 'uzaktan kumanda' },
      { id: 'm75-5', left: 'quiz show', right: 'bilgi yarışması' },
      { id: 'm75-6', left: 'informative', right: 'bilgilendirici' },
    ],
    fillInBlanks: [
      { id: 'fb75-1', before: 'I prefer documentaries', after: 'reality shows.', answer: 'to', options: ['to', 'than', 'for'], translationTr: 'Belgeselleri gerçek yaşam programlarına tercih ederim.', explanationTr: '"prefer" kalıbı her zaman "to" ile kullanılır.' },
      { id: 'fb75-2', before: 'You watch TV for six hours every day! You are a', after: '.', answer: 'couch potato', options: ['couch potato', 'remote control', 'commercial'], translationTr: 'Her gün 6 saat TV izliyorsun! Tam bir TV bağımlısısın.', explanationTr: 'Sürekli TV izleyen kişiye "couch potato" denir.' },
      { id: 'fb75-3', before: 'Where is the', after: '? I want to change the channel.', answer: 'remote control', options: ['remote control', 'sitcom', 'news'], translationTr: 'Kumanda nerede? Kanal değiştirmek istiyorum.', explanationTr: 'Kanal değiştiren araç "remote control"dur.' },
      { id: 'fb75-4', before: 'I love', after: 'because they teach me about nature and science.', answer: 'documentaries', options: ['documentaries', 'commercials', 'soap operas'], translationTr: 'Belgeselleri seviyorum çünkü bana doğa ve bilim öğretiyorlar.', explanationTr: 'Doğa ve bilim öğreten program türü belgeseldir.' },
    ],
    listening: {
      title: 'Ailemizin TV Akşamı',
      contextTr: 'Konuşmacının ailesindeki herkesin hangi TV programını sevdiğini dinle.',
      script: 'In our house, everyone loves different TV programs. My mom prefers talk shows because she enjoys celebrity interviews. My dad always watches the evening news and sports programs. I am crazy about quiz shows because I like testing my knowledge. Thankfully, we never fight over the remote control.',
      scriptTr: 'Evimizde herkes farklı TV programlarını sever. Annem ünlü röportajlarından hoşlandığı için sohbet programlarını tercih eder. Babam hep akşam haberlerini ve spor programlarını izler. Ben bilgimi test etmeyi sevdiğim için bilgi yarışmalarına bayılırım. Neyse ki kumanda için hiç kavga etmeyiz.',
      questions: [
        { id: 'lq75-1', question: 'What does the speaker’s mom prefer?', options: ['Sports programs', 'Talk shows', 'Quiz shows'], correctIndex: 1, explanationTr: 'Annesi sohbet programlarını ("talk shows") tercih ediyor.' },
        { id: 'lq75-2', question: 'Why does the speaker love quiz shows?', options: ['To see celebrities', 'To test knowledge', 'To watch commercials'], correctIndex: 1, explanationTr: 'Bilgisini test etmeyi sevdiği için ("testing my knowledge").' },
      ],
      orderTask: {
        id: 'lo75-1',
        audioText: 'She prefers quiz shows to sitcoms.',
        translationTr: 'O bilgi yarışmalarını komedi dizilerine tercih eder.',
        words: ['sitcoms.', 'shows', 'to', 'prefers', 'quiz', 'She'],
      },
    },
    speaking: [
      { id: 'sp75-1', sentence: 'I prefer documentaries to soap operas.', translationTr: 'Belgeselleri pembe dizilere tercih ederim.', phoneticTip: '"documentaries" → dok-yu-MEN-tı-riz.', focusWord: 'documentaries' },
      { id: 'sp75-2', sentence: 'Please pass me the remote control.', translationTr: 'Lütfen uzaktan kumandayı bana uzat.', phoneticTip: '"remote" → ri-MOT.', focusWord: 'remote' },
      { id: 'sp75-3', sentence: 'Don’t become a couch potato on weekends.', translationTr: 'Hafta sonları TV bağımlısı olma.', phoneticTip: '"couch" → KAUÇ.', focusWord: 'couch' },
      { id: 'sp75-4', sentence: 'Quiz shows are both fun and informative.', translationTr: 'Bilgi yarışmaları hem eğlenceli hem bilgilendiricidir.', phoneticTip: '"informative" → in-FOR-mı-tiv.', focusWord: 'informative' },
      { id: 'sp75-5', sentence: 'There are too many commercials between scenes.', translationTr: 'Sahneler arasında çok fazla reklam var.', phoneticTip: '"commercials" → kı-MÖR-şılz.', focusWord: 'commercials' },
    ],
    reading: {
      title: 'Smart TV Habits for Students',
      levelLabel: 'A2',
      paragraphs: [
        'Television can be both educational and entertaining if you choose the right programs. Documentaries and quiz shows help you learn new words and general knowledge.',
        'However, spending hours in front of the screen makes you a couch potato and harms your eyes. Also, you should check the age-rating symbols before watching any film.',
        'Pick one good program a day, avoid excessive commercials, and spend the rest of your free time playing sports or reading.',
      ],
      glossary: [
        { word: 'entertaining', tr: 'eğlenceli' },
        { word: 'general knowledge', tr: 'genel kültür' },
        { word: 'age-rating symbols', tr: 'yaş sınırı işaretleri' },
        { word: 'excessive', tr: 'aşırı' },
        { word: 'rest of', tr: 'geri kalanı' },
      ],
      questions: [
        { id: 'rq75-1', question: 'Which programs are recommended as educational?', options: ['Soap operas', 'Documentaries and quiz shows', 'Long commercials'], correctIndex: 1, explanationTr: 'Belgesel ve bilgi yarışmaları eğitici olarak öneriliyor.' },
        { id: 'rq75-2', question: 'What should you check before watching a film?', options: ['The remote batteries', 'The age-rating symbols', 'The news channel'], correctIndex: 1, explanationTr: 'Film izlemeden önce yaş sınırı işaretlerine bakılması öneriliyor.' },
      ],
    },
    writing: {
      scramble: [
        { id: 'ws75-1', promptTr: 'Reklamlardan hiç hoşlanmıyorum.', correctSentence: 'I don’t like commercials at all.', words: ['all.', 'commercials', 'at', 'like', 'don’t', 'I'] },
        { id: 'ws75-2', promptTr: 'Bu akşam televizyonda ne var?', correctSentence: 'What is on TV tonight?', words: ['tonight?', 'TV', 'is', 'on', 'What'] },
      ],
      translate: [
        { id: 'wt75-1', promptTr: 'Haberleri dizilere tercih ederim.', acceptedAnswers: ['I prefer the news to series', 'I prefer news to soap operas', 'I prefer the news to soap operas'], hintEn: 'I prefer the news to ...', explanationTr: '"prefer ... to ..." kalıbını kullan.' },
        { id: 'wt75-2', promptTr: 'TV bağımlısı olma.', acceptedAnswers: ["Don't be a couch potato", 'Do not be a couch potato'], hintEn: "Don't be a c... p...", explanationTr: '"TV bağımlısı" = couch potato.' },
      ],
    },
    quiz: [
      { id: 'q75-1', question: 'My brother watches TV all day and never exercises. He is a _____.', options: ['scientist', 'couch potato', 'presenter', 'director'], correctIndex: 1, explanationTr: 'Sürekli TV izleyen hareketsiz kişiye "couch potato" denir.' },
      { id: 'q75-2', question: 'A: What kind of program is "Who Wants to Be a Millionaire"?\nB: It is a _____.', options: ['soap opera', 'quiz show', 'commercial', 'weather forecast'], correctIndex: 1, explanationTr: 'Soru cevap yarışması "quiz show"dur.' },
      { id: 'q75-3', question: 'Elif prefers _____ comedy films _____ horror films.', options: ['watch / than', 'watching / to', 'watching / than', 'to watch / for'], correctIndex: 1, explanationTr: '"prefer V-ing to V-ing" (veya isim) yapısı kullanılır.' },
      { id: 'q75-4', question: 'Short ads shown between TV programs are called _____.', options: ['documentaries', 'episodes', 'commercials', 'directors'], correctIndex: 2, explanationTr: 'Program aralarındaki reklamlara "commercials" denir.' },
    ],
  },

  'g7-u6': {
    unitId: 'g7-u6',
    grammar: {
      summary: 'Kutlama ve parti hazırlıklarında miktar ifadelerini (some, any, a lot of, a few, a little) ve nazik davet/öneri kalıplarını öğreniyoruz.',
      rules: [
        {
          title: 'Miktar İfadeleri (Quantifiers)',
          tone: 'rose',
          explanation: 'Sayılabilen çoğul isimlerle "a few / many", sayılamayanlarla "a little / much", her ikisiyle de "some / any / a lot of" kullanılır.',
          examples: [
            { en: 'We have a few balloons, so we need a lot of confetti.', tr: 'Birkaç balonumuz var, bu yüzden çok konfetimiz olması lazım.' },
            { en: 'There is a little orange juice left in the bottle.', tr: 'Şişede biraz portakal suyu kaldı.' },
          ],
          tip: 'Öneri ve ikram sorularında (Would you like...?) "some" kullanılır: Would you like some cake?',
        },
        {
          title: 'Davet ve Öneri (Making Suggestions)',
          tone: 'teal',
          explanation: 'Parti planlarken "Why don’t we...?", "Let’s...", "Shall we...?" (+ V1) veya "How about...?" (+ V-ing) kalıplarını kullanırız.',
          examples: [
            { en: 'Shall we order a big chocolate cake?', tr: 'Büyük bir çikolatalı pasta sipariş edelim mi?' },
            { en: 'How about decorating the living room with lights?', tr: 'Oturma odasını ışıklarla süslemeye ne dersin?' },
          ],
        },
      ],
      dialogue: {
        title: 'Sürpriz Doğum Günü Hazırlığı',
        lines: [
          { speaker: 'Sena', en: 'How many candles do we need for the cake?', tr: 'Pasta için kaç muma ihtiyacımız var?' },
          { speaker: 'Deniz', en: 'Thirteen! And let’s buy a lot of balloons and beverages.', tr: 'On üç! Bir de bolca balon ve içecek alalım.' },
          { speaker: 'Sena', en: 'Did you prepare the guest list and invitation cards?', tr: 'Misafir listesini ve davetiyeleri hazırladın mı?' },
          { speaker: 'Deniz', en: 'Yes, I sent them all yesterday!', tr: 'Evet, hepsini dün gönderdim!' },
        ],
      },
    },
    vocabulary: [
      { id: 'v76-1', en: 'invitation card', tr: 'davetiye kartı', pronunciation: 'in-vi-tey-şın kard', category: 'Parti', exampleEn: 'I designed cute invitation cards.', exampleTr: 'Şirin davetiye kartları tasarladım.' },
      { id: 'v76-2', en: 'guest list', tr: 'misafir listesi', pronunciation: 'gest list', category: 'Parti', exampleEn: 'Write all friends on the guest list.', exampleTr: 'Tüm arkadaşları misafir listesine yaz.' },
      { id: 'v76-3', en: 'decorate', tr: 'süslemek', pronunciation: 'de-kı-reyt', category: 'Fiil', exampleEn: 'We decorated the room with streamers.', exampleTr: 'Odayı şeritlerle süsledik.' },
      { id: 'v76-4', en: 'beverage', tr: 'içecek', pronunciation: 'be-vı-ric', category: 'İkram', exampleEn: 'Lemonade is my favorite beverage.', exampleTr: 'Limonata en sevdiğim içecektir.' },
      { id: 'v76-5', en: 'candle', tr: 'mum', pronunciation: 'ken-dıl', category: 'Parti', exampleEn: 'Blow out the candles and make a wish!', exampleTr: 'Mumları üfle ve dilek tut!' },
      { id: 'v76-6', en: 'fancy dress party', tr: 'kostüm partisi', pronunciation: 'fen-si dres par-ti', category: 'Etkinlik', exampleEn: 'I wore a pirate costume to the fancy dress party.', exampleTr: 'Kostüm partisinde korsan kostümü giydim.' },
      { id: 'v76-7', en: 'order', tr: 'sipariş vermek', pronunciation: 'or-dır', category: 'Fiil', exampleEn: 'Let’s order pizza for the guests.', exampleTr: 'Misafirler için pizza sipariş edelim.' },
      { id: 'v76-8', en: 'wrap a gift', tr: 'hediye paketlemek', pronunciation: 'rep ı gift', category: 'Fiil', exampleEn: 'I wrapped her gift in blue paper.', exampleTr: 'Hediyesini mavi kâğıda sardım.' },
      { id: 'v76-9', en: 'host', tr: 'ev sahibi', pronunciation: 'host', category: 'Kişi', exampleEn: 'Thank the host before leaving.', exampleTr: 'Ayrılmadan önce ev sahibine teşekkür et.' },
      { id: 'v76-10', en: 'a few / a little', tr: 'birkaç / biraz', pronunciation: 'ı fyu / ı li-tıl', category: 'Miktar', exampleEn: 'We have a few cookies and a little milk.', exampleTr: 'Birkaç kurabiyemiz ve biraz sütümüz var.' },
    ],
    matching: [
      { id: 'm76-1', left: 'invitation card', right: 'davetiye kartı' },
      { id: 'm76-2', left: 'beverage', right: 'içecek' },
      { id: 'm76-3', left: 'decorate', right: 'süslemek' },
      { id: 'm76-4', left: 'fancy dress party', right: 'kostüm partisi' },
      { id: 'm76-5', left: 'wrap a gift', right: 'hediye paketlemek' },
      { id: 'm76-6', left: 'host', right: 'ev sahibi' },
    ],
    fillInBlanks: [
      { id: 'fb76-1', before: 'There are only', after: 'apples in the basket; let’s buy more.', answer: 'a few', options: ['a few', 'a little', 'much'], translationTr: 'Sepette sadece birkaç elma var; daha fazla alalım.', explanationTr: '"apples" sayılabilen çoğul isim olduğu için "a few" kullanılır.' },
      { id: 'fb76-2', before: 'We have', after: 'lemonade left, just half a glass.', answer: 'a little', options: ['a few', 'a little', 'many'], translationTr: 'Biraz limonatamız kaldı, sadece yarım bardak.', explanationTr: '"lemonade" sayılamayan bir isim olduğu için "a little" gelir.' },
      { id: 'fb76-3', before: 'Would you like', after: 'birthday cake?', answer: 'some', options: ['some', 'any', 'a few'], translationTr: 'Biraz doğum günü pastası ister misin?', explanationTr: 'İkram sorularında "some" kullanılır.' },
      { id: 'fb76-4', before: 'How about', after: 'a surprise party for Ela?', answer: 'throwing', options: ['throw', 'throwing', 'to throw'], translationTr: 'Ela için sürpriz bir parti vermeye ne dersin?', explanationTr: '"How about" kalıbından sonra fiil "-ing" alır.' },
    ],
    listening: {
      title: 'Kostüm Partisi Planı',
      contextTr: 'Berk’in arkadaşına parti hazırlıklarını anlatışını dinle.',
      script: 'Hey Maya! I am throwing a fancy dress party this Saturday at 5 p.m. First, I prepared the guest list and sent 15 invitation cards. My sister is going to wrap the gifts and decorate the garden with colorful lights. We also ordered some sandwiches and a lot of beverages. Don’t forget your superhero costume!',
      scriptTr: 'Selam Maya! Bu cumartesi saat 17.00’de bir kostüm partisi veriyorum. Önce misafir listesini hazırladım ve 15 davetiye kartı gönderdim. Kız kardeşim hediyeleri paketleyecek ve bahçeyi renkli ışıklarla süsleyecek. Ayrıca biraz sandviç ve bolca içecek sipariş ettik. Süper kahraman kostümünü unutma!',
      questions: [
        { id: 'lq76-1', question: 'What kind of party is Berk throwing?', options: ['A slumber party', 'A fancy dress party', 'A graduation party'], correctIndex: 1, explanationTr: 'Metinde "a fancy dress party" deniyor.' },
        { id: 'lq76-2', question: 'What will Berk’s sister do?', options: ['Order sandwiches', 'Send invitations', 'Wrap gifts and decorate the garden'], correctIndex: 2, explanationTr: 'Kız kardeşi hediyeleri saracak ve bahçeyi süsleyecek.' },
      ],
      orderTask: {
        id: 'lo76-1',
        audioText: 'We need a lot of balloons.',
        translationTr: 'Çok fazla balona ihtiyacımız var.',
        words: ['balloons.', 'of', 'need', 'lot', 'We', 'a'],
      },
    },
    speaking: [
      { id: 'sp76-1', sentence: 'Would you like some beverages?', translationTr: 'Biraz içecek ister misiniz?', phoneticTip: '"beverages" → BE-vı-ri-cız.', focusWord: 'beverages' },
      { id: 'sp76-2', sentence: 'Let’s decorate the room with balloons.', translationTr: 'Odayı balonlarla süsleyelim.', phoneticTip: '"decorate" → DE-kı-reyt.', focusWord: 'decorate' },
      { id: 'sp76-3', sentence: 'Don’t forget to wrap the present.', translationTr: 'Hediyeyi paketlemeyi unutma.', phoneticTip: '"wrap" kelimesinde "w" okunmaz: REP.', focusWord: 'wrap' },
      { id: 'sp76-4', sentence: 'We have a few cookies and a little juice.', translationTr: 'Birkaç kurabiyemiz ve biraz meyve suyumuz var.', phoneticTip: '"few" → FYU.', focusWord: 'few' },
      { id: 'sp76-5', sentence: 'Shall we prepare the guest list together?', translationTr: 'Misafir listesini birlikte hazırlayalım mı?', phoneticTip: '"guest" → GEST.', focusWord: 'guest' },
    ],
    reading: {
      title: 'How to Plan a Great Surprise Party',
      levelLabel: 'A2',
      paragraphs: [
        'Throwing a surprise party is exciting, yet it needs careful planning. Start by making a guest list and picking a date when the birthday person is free.',
        'Next, send secret invitation cards and ask everyone to arrive thirty minutes early. Decorate the room with a few streamers, balloons, and fairy lights.',
        'Finally, order a delicious cake, prepare some snacks and beverages, and keep everything a complete secret until the host shouts "Surprise!"',
      ],
      glossary: [
        { word: 'careful', tr: 'dikkatli' },
        { word: 'secret', tr: 'gizli / sır' },
        { word: 'streamers', tr: 'kağıt şeritler' },
        { word: 'fairy lights', tr: 'süs ışıkları' },
        { word: 'shouts', tr: 'bağırır' },
      ],
      questions: [
        { id: 'rq76-1', question: 'When should guests arrive?', options: ['One hour late', 'Thirty minutes early', 'At midnight'], correctIndex: 1, explanationTr: 'Herkesin 30 dakika erken gelmesi isteniyor.' },
        { id: 'rq76-2', question: 'What is the very first step of planning?', options: ['Eating the cake', 'Shouting surprise', 'Making a guest list'], correctIndex: 2, explanationTr: 'İlk adım misafir listesi hazırlamak ("making a guest list").' },
      ],
    },
    writing: {
      scramble: [
        { id: 'ws76-1', promptTr: 'Birkaç mum ve biraz süte ihtiyacımız var.', correctSentence: 'We need a few candles and a little milk.', words: ['milk.', 'little', 'a', 'and', 'candles', 'few', 'a', 'need', 'We'] },
        { id: 'ws76-2', promptTr: 'Birlikte pizza sipariş edelim mi?', correctSentence: 'Shall we order pizza together?', words: ['together?', 'pizza', 'order', 'we', 'Shall'] },
      ],
      translate: [
        { id: 'wt76-1', promptTr: 'Biraz pasta ister misin?', acceptedAnswers: ['Would you like some cake', 'Do you want some cake'], hintEn: 'Would you like s... c...?', explanationTr: 'İkram sorusunda "some" kullanılır.' },
        { id: 'wt76-2', promptTr: 'Odayı süsleyelim.', acceptedAnswers: ["Let's decorate the room", 'Let us decorate the room'], hintEn: "Let's d... the room.", explanationTr: '"süslemek" = decorate.' },
      ],
    },
    quiz: [
      { id: 'q76-1', question: 'There isn’t _____ orange juice in the fridge. Let’s buy some.', options: ['some', 'any', 'a few', 'many'], correctIndex: 1, explanationTr: 'Olumsuz cümlelerde "any" kullanılır.' },
      { id: 'q76-2', question: 'How _____ invitation cards did you send?', options: ['much', 'many', 'a little', 'any'], correctIndex: 1, explanationTr: 'Sayılabilen çoğul isimlerin sayısını sorarken "How many" kullanılır.' },
      { id: 'q76-3', question: 'A: _____ organize a slumber party?\nB: That sounds awesome!', options: ['How about', 'Why don’t we', 'Let’s', 'Would you'], correctIndex: 1, explanationTr: 'Soru işareti olan ve ardından yalın fiil (organize) gelen kalıp "Why don’t we"dir.' },
      { id: 'q76-4', question: 'We need to buy colorful paper to _____ the birthday gift.', options: ['blow', 'wrap', 'bake', 'join'], correctIndex: 1, explanationTr: 'Hediye paketlemek = "wrap a gift".' },
    ],
  },

  'g7-u7': {
    unitId: 'g7-u7',
    grammar: {
      summary: 'Gelecekteki hayallerimizi, kariyer hedeflerimizi ve dünya tahminlerimizi Simple Future Tense ("will / won’t") ile ifade etmeyi öğreniyoruz.',
      rules: [
        {
          title: 'will / won’t (Gelecek Zaman Tahminleri)',
          tone: 'sky',
          explanation: 'Kanıt olmadan yapılan gelecek tahminleri, umutlar ve hayaller için "will" (olumsuz: "won’t") + fiilin yalın hali (V1) kullanılır.',
          formula: [
            { label: 'Özne', example: 'I / People', role: 'subject' },
            { label: 'Yardımcı', example: 'will / won’t', role: 'aux' },
            { label: 'Fiil (V1)', example: 'travel / live', role: 'verb' },
            { label: 'Zaman', example: 'in the future.', role: 'time' },
          ],
          examples: [
            { en: 'I believe I will become a successful architect.', tr: 'Başarılı bir mimar olacağıma inanıyorum.' },
            { en: 'People won’t drive petrol cars in 2050.', tr: 'İnsanlar 2050’de benzinli araba kullanmayacak.' },
          ],
          tip: 'Tahmin ifadeleri: I hope (umarım), I think (bence), I believe (inanıyorum), probably (muhtemelen), definitely (kesinlikle).',
        },
      ],
      dialogue: {
        title: 'Gelecek Hayalleri',
        lines: [
          { speaker: 'Bora', en: 'What are your dreams for the future, Selin?', tr: 'Gelecek için hayallerin neler Selin?' },
          { speaker: 'Selin', en: 'I hope I will study astronomy and travel around the world.', tr: 'Umarım astronomi okurum ve dünyayı gezerim.' },
          { speaker: 'Bora', en: 'Do you think we will have flying cars soon?', tr: 'Yakında uçan arabalarımız olacağını düşünüyor musun?' },
          { speaker: 'Selin', en: 'Definitely! Technology will make our lives easier.', tr: 'Kesinlikle! Teknoloji hayatımızı daha kolay hale getirecek.' },
        ],
      },
    },
    vocabulary: [
      { id: 'v77-1', en: 'prediction', tr: 'tahmin', pronunciation: 'pri-dik-şın', category: 'Kavram', exampleEn: 'What is your prediction for 2050?', exampleTr: '2050 için tahminin nedir?' },
      { id: 'v77-2', en: 'definitely', tr: 'kesinlikle', pronunciation: 'de-fi-nıt-li', category: 'Zarf', exampleEn: 'I will definitely visit Japan.', exampleTr: 'Kesinlikle Japonya’yı ziyaret edeceğim.' },
      { id: 'v77-3', en: 'probably', tr: 'muhtemelen', pronunciation: 'pra-bıb-li', category: 'Zarf', exampleEn: 'It will probably rain tomorrow.', exampleTr: 'Yarın muhtemelen yağmur yağacak.' },
      { id: 'v77-4', en: 'peaceful', tr: 'huzurlu / barışçıl', pronunciation: 'piis-fıl', category: 'Sıfat', exampleEn: 'I hope we live in a peaceful world.', exampleTr: 'Umarım huzurlu bir dünyada yaşarız.' },
      { id: 'v77-5', en: 'career', tr: 'kariyer', pronunciation: 'kı-riır', category: 'İş', exampleEn: 'She wants an excellent career in medicine.', exampleTr: 'Tıpta mükemmel bir kariyer istiyor.' },
      { id: 'v77-6', en: 'robot maid', tr: 'robot yardımcı', pronunciation: 'ro-bot meyd', category: 'Teknoloji', exampleEn: 'Robot maids will do the housework.', exampleTr: 'Ev işlerini robot yardımcılar yapacak.' },
      { id: 'v77-7', en: 'imagine', tr: 'hayal etmek', pronunciation: 'i-me-cın', category: 'Fiil', exampleEn: 'Imagine living in an underwater city!', exampleTr: 'Su altı şehrinde yaşadığını hayal et!' },
      { id: 'v77-8', en: 'believe', tr: 'inanmak', pronunciation: 'bi-liiv', category: 'Fiil', exampleEn: 'I believe you will succeed.', exampleTr: 'Başaracağına inanıyorum.' },
      { id: 'v77-9', en: 'drought', tr: 'kuraklık', pronunciation: 'draut', category: 'Doğa', exampleEn: 'Scientists warn us about future droughts.', exampleTr: 'Bilim insanları bizi gelecekteki kuraklıklara karşı uyarıyor.' },
      { id: 'v77-10', en: 'travel abroad', tr: 'yurt dışına çıkmak', pronunciation: 'tre-vıl ı-brood', category: 'Aktivite', exampleEn: 'I will travel abroad next summer.', exampleTr: 'Gelecek yaz yurt dışına çıkacağım.' },
    ],
    matching: [
      { id: 'm77-1', left: 'prediction', right: 'tahmin' },
      { id: 'm77-2', left: 'definitely', right: 'kesinlikle' },
      { id: 'm77-3', left: 'probably', right: 'muhtemelen' },
      { id: 'm77-4', left: 'peaceful', right: 'huzurlu' },
      { id: 'm77-5', left: 'imagine', right: 'hayal etmek' },
      { id: 'm77-6', left: 'travel abroad', right: 'yurt dışına çıkmak' },
    ],
    fillInBlanks: [
      { id: 'fb77-1', before: 'I hope the world', after: 'be more peaceful in the future.', answer: 'will', options: ['will', 'was', 'did'], translationTr: 'Umarım dünya gelecekte daha huzurlu olur.', explanationTr: '"I hope" ile geleceğe yönelik dilek bildirilir → "will".' },
      { id: 'fb77-2', before: 'People', after: 'use paper books; everything will be digital.', answer: 'won’t', options: ['will', 'won’t', 'didn’t'], translationTr: 'İnsanlar kâğıt kitap kullanmayacak; her şey dijital olacak.', explanationTr: 'Gelecek zaman olumsuz tahmini için "won’t" kullanılır.' },
      { id: 'fb77-3', before: 'She will', after: 'become a doctor because she loves science.', answer: 'probably', options: ['probably', 'yesterday', 'ago'], translationTr: 'Bilimi sevdiği için muhtemelen doktor olacak.', explanationTr: 'Olasılık bildiren gelecek zaman zarfı "probably"dir.' },
      { id: 'fb77-4', before: 'My biggest dream is to', after: 'abroad and learn new cultures.', answer: 'travel', options: ['travel', 'traveled', 'travels'], translationTr: 'En büyük hayalim yurt dışına çıkmak ve yeni kültürler öğrenmek.', explanationTr: '"to" sonrasında fiilin yalın hali kullanılır.' },
    ],
    listening: {
      title: '2050 Yılında Hayat',
      contextTr: 'Bir öğrencinin 2050 yılı tahminlerini dinle.',
      script: 'What will life be like in 2050? I think technology will change everything. People will probably travel in self-driving electric cars, and robot maids will help us with daily chores. There won’t be any traffic jams in big cities. I definitely believe our future will be cleaner if we use solar energy today.',
      scriptTr: '2050’de hayat nasıl olacak? Bence teknoloji her şeyi değiştirecek. İnsanlar muhtemelen sürücüsüz elektrikli arabalarla seyahat edecek ve robot yardımcılar günlük işlerde bize yardım edecek. Büyük şehirlerde hiç trafik sıkışıklığı olmayacak. Bugün güneş enerjisi kullanırsak geleceğimizin daha temiz olacağına kesinlikle inanıyorum.',
      questions: [
        { id: 'lq77-1', question: 'What will help with daily chores in 2050?', options: ['Traffic jams', 'Robot maids', 'Old computers'], correctIndex: 1, explanationTr: 'Metinde "robot maids will help us with daily chores" deniyor.' },
        { id: 'lq77-2', question: 'How can we make the future cleaner?', options: ['By using solar energy', 'By driving petrol cars', 'By wasting water'], correctIndex: 0, explanationTr: 'Güneş enerjisi ("solar energy") kullanarak.' },
      ],
      orderTask: {
        id: 'lo77-1',
        audioText: 'I will definitely travel the world.',
        translationTr: 'Kesinlikle dünyayı gezeceğim.',
        words: ['world.', 'travel', 'will', 'the', 'definitely', 'I'],
      },
    },
    speaking: [
      { id: 'sp77-1', sentence: 'I hope I will have a brilliant career.', translationTr: 'Umarım parlak bir kariyerim olur.', phoneticTip: '"career" → kı-RİIR.', focusWord: 'career' },
      { id: 'sp77-2', sentence: 'It will probably be sunny tomorrow.', translationTr: 'Yarın muhtemelen güneşli olacak.', phoneticTip: '"probably" → PRA-bıb-li.', focusWord: 'probably' },
      { id: 'sp77-3', sentence: 'I definitely believe in a peaceful world.', translationTr: 'Huzurlu bir dünyaya kesinlikle inanıyorum.', phoneticTip: '"definitely" → DE-fi-nıt-li.', focusWord: 'definitely' },
      { id: 'sp77-4', sentence: 'People will drive electric cars in 2050.', translationTr: 'İnsanlar 2050’de elektrikli araba kullanacak.', phoneticTip: '"electric" → i-LEK-trik.', focusWord: 'electric' },
      { id: 'sp77-5', sentence: 'I want to travel abroad after university.', translationTr: 'Üniversiteden sonra yurt dışına çıkmak istiyorum.', phoneticTip: '"abroad" → ı-BROOD.', focusWord: 'abroad' },
    ],
    reading: {
      title: 'Cities of the Future',
      levelLabel: 'A2',
      paragraphs: [
        'Many architects imagine green cities powered completely by wind and solar energy. Buildings will have rooftop gardens to produce fresh food and clean air.',
        'Transportation will be much faster and cleaner. Instead of noisy buses, citizens will use silent electric trains and safe bike lanes.',
        'However, experts say we must act carefully now, or climate problems like droughts will become more serious.',
      ],
      glossary: [
        { word: 'architects', tr: 'mimarlar' },
        { word: 'rooftop gardens', tr: 'çatı bahçeleri' },
        { word: 'instead of', tr: 'yerine' },
        { word: 'citizens', tr: 'vatandaşlar' },
        { word: 'serious', tr: 'ciddi' },
      ],
      questions: [
        { id: 'rq77-1', question: 'Why will buildings have rooftop gardens?', options: ['To park flying cars', 'To produce fresh food and clean air', 'To watch TV'], correctIndex: 1, explanationTr: 'Taze yiyecek ve temiz hava üretmek için çatı bahçeleri olacak.' },
        { id: 'rq77-2', question: 'What problem do experts warn about?', options: ['Too many bike lanes', 'Climate problems like droughts', 'Too much solar energy'], correctIndex: 1, explanationTr: 'Kuraklık gibi iklim sorunlarının ciddileşebileceği konusunda uyarıyorlar.' },
      ],
    },
    writing: {
      scramble: [
        { id: 'ws77-1', promptTr: 'Gelecekte robotlar ev işi yapacak.', correctSentence: 'Robots will do housework in the future.', words: ['future.', 'the', 'in', 'housework', 'do', 'will', 'Robots'] },
        { id: 'ws77-2', promptTr: 'Umarım hayallerin gerçekleşir.', correctSentence: 'I hope your dreams will come true.', words: ['true.', 'come', 'will', 'dreams', 'your', 'hope', 'I'] },
      ],
      translate: [
        { id: 'wt77-1', promptTr: 'Bence sen başaracaksın.', acceptedAnswers: ['I think you will succeed', 'I believe you will succeed'], hintEn: 'I think you will s...', explanationTr: '"başarmak" = succeed.' },
        { id: 'wt77-2', promptTr: 'İnsanlar uzaya seyahat edecek.', acceptedAnswers: ['People will travel to space', 'People will travel into space'], hintEn: 'People will t... to s...', explanationTr: '"uzaya" = to space.' },
      ],
    },
    quiz: [
      { id: 'q77-1', question: 'I hope I _____ a good job after university.', options: ['find', 'will find', 'found', 'finding'], correctIndex: 1, explanationTr: '"I hope" ile geleceğe yönelik beklenti "will + V1" ile kurulur.' },
      { id: 'q77-2', question: 'There _____ be any petrol cars in 2070 because electric cars will replace them.', options: ['will', 'won’t', 'was', 'did'], correctIndex: 1, explanationTr: 'Anlam gereği gelecekte benzinli araba "olmayacak" → "won’t".' },
      { id: 'q77-3', question: 'She is very sure about winning. She will _____ win the race.', options: ['never', 'definitely', 'rarely', 'ago'], correctIndex: 1, explanationTr: 'Emin olma anlamı veren zarf "definitely" (kesinlikle)tir.' },
      { id: 'q77-4', question: 'A long period without rain is called a _____.', options: ['career', 'dream', 'drought', 'prediction'], correctIndex: 2, explanationTr: 'Uzun süren yağmursuzluk dönemi "drought" (kuraklık)tır.' },
    ],
  },

  'g7-u8': {
    unitId: 'g7-u8',
    grammar: {
      summary: 'Şehirdeki kamu binalarını (public buildings) ve bir yere neden gittiğimizi amaç bildiren "to + V1" (infinitive of purpose) yapısıyla anlatmayı öğreniyoruz.',
      rules: [
        {
          title: 'Amaç Bildirme (to + V1)',
          tone: 'indigo',
          explanation: 'Bir yere gitme amacımızı açıklarken "to" + fiilin yalın halini (V1) kullanırız. Türkçeye "-mek/-mak için" diye çevrilir.',
          formula: [
            { label: 'Özne + Fiil', example: 'I went', role: 'subject' },
            { label: 'Yer', example: 'to the bakery', role: 'object' },
            { label: 'Amaç (to + V1)', example: 'to buy', role: 'aux' },
            { label: 'Nesne', example: 'fresh bread.', role: 'time' },
          ],
          examples: [
            { en: 'We went to the art gallery to see modern paintings.', tr: 'Modern tabloları görmek için sanat galerisine gittik.' },
            { en: 'She called the police station to report the theft.', tr: 'Hırsızlığı bildirmek için karakolu aradı.' },
          ],
          tip: 'Soru kalıbı: Why did you go to the chemist’s? — To buy medicine.',
        },
      ],
      dialogue: {
        title: 'Şehirde Meşgul Bir Gün',
        lines: [
          { speaker: 'Ece', en: 'Where were you yesterday afternoon, Mert?', tr: 'Dün öğleden sonra neredeydin Mert?' },
          { speaker: 'Mert', en: 'First, I went to the municipality to pay the water bill.', tr: 'Önce su faturasını ödemek için belediyeye gittim.' },
          { speaker: 'Ece', en: 'And after that?', tr: 'Ondan sonra?' },
          { speaker: 'Mert', en: 'I stopped by the florist’s to buy roses for my mom.', tr: 'Anneme gül almak için çiçekçiye uğradım.' },
        ],
      },
    },
    vocabulary: [
      { id: 'v78-1', en: 'municipality', tr: 'belediye', pronunciation: 'myu-ni-si-pe-li-ti', category: 'Bina', exampleEn: 'Pay the bill at the municipality.', exampleTr: 'Faturayı belediyede öde.' },
      { id: 'v78-2', en: 'chemist’s', tr: 'eczane', pronunciation: 'ke-mists', category: 'Bina', exampleEn: 'I went to the chemist’s for medicine.', exampleTr: 'İlaç için eczaneye gittim.' },
      { id: 'v78-3', en: 'florist’s', tr: 'çiçekçi', pronunciation: 'flo-rists', category: 'Bina', exampleEn: 'We bought tulips at the florist’s.', exampleTr: 'Çiçekçiden lale aldık.' },
      { id: 'v78-4', en: 'greengrocer’s', tr: 'manav', pronunciation: 'griin-gro-sırz', category: 'Bina', exampleEn: 'Fresh apples are at the greengrocer’s.', exampleTr: 'Taze elmalar manavda.' },
      { id: 'v78-5', en: 'fire station', tr: 'itfaiye', pronunciation: 'fayır stey-şın', category: 'Bina', exampleEn: 'Call the fire station in an emergency.', exampleTr: 'Acil durumda itfaiyeyi ara.' },
      { id: 'v78-6', en: 'art gallery', tr: 'sanat galerisi', pronunciation: 'art ge-lı-ri', category: 'Bina', exampleEn: 'The art gallery displays sculptures.', exampleTr: 'Sanat galerisinde heykeller sergileniyor.' },
      { id: 'v78-7', en: 'amusement park', tr: 'lunapark', pronunciation: 'ı-myuz-mınt park', category: 'Bina', exampleEn: 'Kids love the amusement park.', exampleTr: 'Çocuklar lunaparkı çok sever.' },
      { id: 'v78-8', en: 'report a crime', tr: 'suç bildirmek', pronunciation: 'ri-port ı kraym', category: 'Fiil', exampleEn: 'Go to the police station to report a crime.', exampleTr: 'Suç bildirmek için karakola git.' },
      { id: 'v78-9', en: 'pay a bill', tr: 'fatura ödemek', pronunciation: 'pey ı bil', category: 'Fiil', exampleEn: 'I need to pay the electricity bill.', exampleTr: 'Elektrik faturasını ödemem gerekiyor.' },
      { id: 'v78-10', en: 'witness', tr: 'tanık / şahit', pronunciation: 'vit-nıs', category: 'Kişi', exampleEn: 'The witness spoke to the police.', exampleTr: 'Tanık polisle konuştu.' },
    ],
    matching: [
      { id: 'm78-1', left: 'municipality', right: 'belediye' },
      { id: 'm78-2', left: 'chemist’s', right: 'eczane' },
      { id: 'm78-3', left: 'florist’s', right: 'çiçekçi' },
      { id: 'm78-4', left: 'greengrocer’s', right: 'manav' },
      { id: 'm78-5', left: 'art gallery', right: 'sanat galerisi' },
      { id: 'm78-6', left: 'pay a bill', right: 'fatura ödemek' },
    ],
    fillInBlanks: [
      { id: 'fb78-1', before: 'I went to the bakery', after: 'fresh bagels.', answer: 'to buy', options: ['to buy', 'buying', 'bought'], translationTr: 'Taze simit almak için fırına gittim.', explanationTr: 'Amaç bildirmek için "to + V1" kullanılır.' },
      { id: 'fb78-2', before: 'You should go to the', after: 'to get your medicine.', answer: 'chemist’s', options: ['chemist’s', 'florist’s', 'art gallery'], translationTr: 'İlacını almak için eczaneye gitmelisin.', explanationTr: 'İlaç alınan yer "chemist’s" (eczane)dir.' },
      { id: 'fb78-3', before: 'She visited the', after: 'to buy fresh tomatoes and lettuce.', answer: 'greengrocer’s', options: ['greengrocer’s', 'library', 'fire station'], translationTr: 'Taze domates ve marul almak için manava gitti.', explanationTr: 'Sebze-meyve alınan yer manav ("greengrocer’s")dır.' },
      { id: 'fb78-4', before: 'Call the', after: 'if you see smoke coming from a building.', answer: 'fire station', options: ['fire station', 'bakery', 'museum'], translationTr: 'Bir binadan duman çıktığını görürsen itfaiyeyi ara.', explanationTr: 'Yangında itfaiye ("fire station") aranır.' },
    ],
    listening: {
      title: 'Hafta Sonu Alışveriş Rotam',
      contextTr: 'Konuşmacının hangi binalara neden gittiğini dinle.',
      script: 'Yesterday was super busy. In the morning, I visited the bank to draw some money. Then, I went to the greengrocer’s to buy oranges and spinach. In the afternoon, I met my cousin at the art gallery to look at new paintings. Finally, we went to the coffee shop to relax.',
      scriptTr: 'Dün çok yoğundu. Sabah biraz para çekmek için bankaya gittim. Sonra portakal ve ıspanak almak için manava uğradım. Öğleden sonra yeni tabloları görmek için kuzenimle sanat galerisinde buluştum. Son olarak dinlenmek için kafeye gittik.',
      questions: [
        { id: 'lq78-1', question: 'Why did the speaker go to the bank?', options: ['To pay a bill', 'To draw some money', 'To meet a cousin'], correctIndex: 1, explanationTr: 'Biraz para çekmek ("draw some money") için bankaya gitti.' },
        { id: 'lq78-2', question: 'Where did they meet the cousin?', options: ['At the greengrocer’s', 'At the art gallery', 'At the florist’s'], correctIndex: 1, explanationTr: 'Sanat galerisinde ("art gallery") buluştular.' },
      ],
      orderTask: {
        id: 'lo78-1',
        audioText: 'We went to the library to borrow books.',
        translationTr: 'Kitap ödünç almak için kütüphaneye gittik.',
        words: ['books.', 'borrow', 'to', 'library', 'the', 'to', 'went', 'We'],
      },
    },
    speaking: [
      { id: 'sp78-1', sentence: 'I went to the florist’s to buy roses.', translationTr: 'Gül almak için çiçekçiye gittim.', phoneticTip: '"florist’s" → FLO-rists.', focusWord: 'florist’s' },
      { id: 'sp78-2', sentence: 'We visited the municipality yesterday.', translationTr: 'Dün belediyeyi ziyaret ettik.', phoneticTip: '"municipality" → myu-ni-si-PE-li-ti.', focusWord: 'municipality' },
      { id: 'sp78-3', sentence: 'Call the fire station right away!', translationTr: 'Hemen itfaiyeyi ara!', phoneticTip: '"station" → STEY-şın.', focusWord: 'station' },
      { id: 'sp78-4', sentence: 'I went to the bakery to buy fresh bread.', translationTr: 'Taze ekmek almak için fırına gittim.', phoneticTip: '"bakery" → BEY-kı-ri.', focusWord: 'bakery' },
      { id: 'sp78-5', sentence: 'You can see modern paintings at the art gallery.', translationTr: 'Sanat galerisinde modern tablolar görebilirsin.', phoneticTip: '"gallery" → GE-lı-ri.', focusWord: 'gallery' },
    ],
    reading: {
      title: 'A Day Out in Our Neighborhood',
      levelLabel: 'A2',
      paragraphs: [
        'Our neighborhood has every public building we need. Right on the corner is the bakery, which smells wonderful every morning.',
        'Across from the park, there is a modern library where students go to study quietly and borrow books. Next to it stands the town museum.',
        'Whenever someone feels sick, the chemist’s and the clinic are only five minutes away on foot.',
      ],
      glossary: [
        { word: 'neighborhood', tr: 'mahalle' },
        { word: 'on the corner', tr: 'köşede' },
        { word: 'across from', tr: 'karşısında' },
        { word: 'borrow', tr: 'ödünç almak' },
        { word: 'on foot', tr: 'yürüyerek' },
      ],
      questions: [
        { id: 'rq78-1', question: 'Where is the bakery?', options: ['Next to the clinic', 'Right on the corner', 'Inside the museum'], correctIndex: 1, explanationTr: 'Fırın tam köşede ("right on the corner").' },
        { id: 'rq78-2', question: 'Why do students go to the library?', options: ['To study and borrow books', 'To buy bread', 'To report a crime'], correctIndex: 0, explanationTr: 'Sessizce ders çalışmak ve kitap ödünç almak için gidiyorlar.' },
      ],
    },
    writing: {
      scramble: [
        { id: 'ws78-1', promptTr: 'İlaç almak için eczaneye gittim.', correctSentence: 'I went to the chemist’s to buy medicine.', words: ['medicine.', 'buy', 'to', 'chemist’s', 'the', 'to', 'went', 'I'] },
        { id: 'ws78-2', promptTr: 'Belediye binası parkın karşısında.', correctSentence: 'The municipality is across from the park.', words: ['park.', 'the', 'from', 'across', 'is', 'municipality', 'The'] },
      ],
      translate: [
        { id: 'wt78-1', promptTr: 'Ekmek almak için fırına git.', acceptedAnswers: ['Go to the bakery to buy bread'], hintEn: 'Go to the b... to b... b...', explanationTr: 'Amaç bildirmek için "to buy" kullanılır.' },
        { id: 'wt78-2', promptTr: 'Hırsızlığı bildirmek için polisi aradım.', acceptedAnswers: ['I called the police to report the theft', 'I called the police station to report the theft'], hintEn: 'I called the police to r... the theft.', explanationTr: '"bildirmek" = report.' },
      ],
    },
    quiz: [
      { id: 'q78-1', question: 'You should go to the _____ if you want to see historic objects and statues.', options: ['bakery', 'museum', 'chemist’s', 'greengrocer’s'], correctIndex: 1, explanationTr: 'Tarihi eserler ve heykeller müzede ("museum") görülür.' },
      { id: 'q78-2', question: 'I stopped by the florist’s _____ a bouquet of tulips.', options: ['buying', 'bought', 'to buy', 'buy'], correctIndex: 2, explanationTr: 'Amaç bildiren ifade "to + V1" (to buy) şeklindedir.' },
      { id: 'q78-3', question: 'Where do you go to pay taxes or get official city services?', options: ['Municipality', 'Amusement park', 'Coffee shop', 'Bookshop'], correctIndex: 0, explanationTr: 'Resmi şehir işlemleri belediyede ("municipality") yapılır.' },
      { id: 'q78-4', question: 'A: Why did Can go to the police station?\nB: _____.', options: ['To ride a roller coaster', 'To buy fresh fruit', 'To report a stolen bike', 'To borrow a novel'], correctIndex: 2, explanationTr: 'Çalınan bisikleti bildirmek için karakola gidilir.' },
    ],
  },

  'g7-u9': {
    unitId: 'g7-u9',
    grammar: {
      summary: 'Çevre sorunlarını (hava kirliliği, küresel ısınma, ormansızlaşma) ve zorunluluk bildiren "must / mustn’t" ve "have to" yapılarını öğreniyoruz.',
      rules: [
        {
          title: 'must / mustn’t ve have to (Zorunluluk ve Yasaklar)',
          tone: 'emerald',
          explanation: 'Çevreyi korumak için güçlü zorunluluklarda "must / have to", kesinlikle yasak/zararlı eylemlerde "mustn’t" (+ V1) kullanırız.',
          formula: [
            { label: 'Özne', example: 'Everyone', role: 'subject' },
            { label: 'Zorunluluk', example: 'must / mustn’t', role: 'aux' },
            { label: 'Fiil (V1)', example: 'recycle / pollute', role: 'verb' },
            { label: 'Nesne', example: 'waste materials.', role: 'object' },
          ],
          examples: [
            { en: 'We must use renewable energy like wind and solar power.', tr: 'Rüzgâr ve güneş gibi yenilenebilir enerji kullanmalıyız.' },
            { en: 'Factories mustn’t pour toxic waste into rivers.', tr: 'Fabrikalar zehirli atıkları nehirlere dökmemeli.' },
          ],
          tip: '3R Kuralı: Reduce (Azalt), Reuse (Yeniden Kullan), Recycle (Geri Dönüştür)!',
        },
      ],
      dialogue: {
        title: 'Yeşil Okul Projesi',
        lines: [
          { speaker: 'Defne', en: 'What is our class project about this week?', tr: 'Bu haftaki sınıf projemiz ne hakkında?' },
          { speaker: 'Efe', en: 'Global warming and reducing air pollution.', tr: 'Küresel ısınma ve hava kirliliğini azaltma.' },
          { speaker: 'Defne', en: 'Great! We must encourage everyone to use public transportation.', tr: 'Harika! Herkesi toplu taşıma kullanmaya teşvik etmeliyiz.' },
          { speaker: 'Efe', en: 'And we mustn’t waste electricity at school!', tr: 'Ve okulda elektriği israf etmemeliyiz!' },
        ],
      },
    },
    vocabulary: [
      { id: 'v79-1', en: 'global warming', tr: 'küresel ısınma', pronunciation: 'glo-bıl vor-ming', category: 'Sorun', exampleEn: 'Global warming melts the glaciers.', exampleTr: 'Küresel ısınma buzulları eritiyor.' },
      { id: 'v79-2', en: 'renewable energy', tr: 'yenilenebilir enerji', pronunciation: 'ri-nyu-ı-bıl e-nır-ci', category: 'Çözüm', exampleEn: 'Solar power is renewable energy.', exampleTr: 'Güneş gücü yenilenebilir enerjidir.' },
      { id: 'v79-3', en: 'pesticide', tr: 'tarım ilacı', pronunciation: 'pes-ti-sayd', category: 'Sorun', exampleEn: 'Harmful pesticides pollute the soil.', exampleTr: 'Zararlı tarım ilaçları toprağı kirletir.' },
      { id: 'v79-4', en: 'eco-friendly', tr: 'çevre dostu', pronunciation: 'i-ko frend-li', category: 'Sıfat', exampleEn: 'Buy eco-friendly cloth bags.', exampleTr: 'Çevre dostu bez çantalar al.' },
      { id: 'v79-5', en: 'exhaust fumes', tr: 'egzoz gazları', pronunciation: 'ig-zost fyumz', category: 'Sorun', exampleEn: 'Exhaust fumes cause air pollution.', exampleTr: 'Egzoz gazları hava kirliliğine yol açar.' },
      { id: 'v79-6', en: 'greenhouse effect', tr: 'sera etkisi', pronunciation: 'griin-haus i-fekt', category: 'Sorun', exampleEn: 'The greenhouse effect warms Earth.', exampleTr: 'Sera etkisi Dünya’yı ısıtır.' },
      { id: 'v79-7', en: 'take action', tr: 'harekete geçmek', pronunciation: 'teyk ek-şın', category: 'Fiil', exampleEn: 'We must take action immediately.', exampleTr: 'Hemen harekete geçmeliyiz.' },
      { id: 'v79-8', en: 'public transportation', tr: 'toplu taşıma', pronunciation: 'pab-lik trans-por-tey-şın', category: 'Çözüm', exampleEn: 'Use public transportation more often.', exampleTr: 'Toplu taşımayı daha sık kullan.' },
      { id: 'v79-9', en: 'deforestation', tr: 'ormansızlaşma', pronunciation: 'di-fo-ris-tey-şın', category: 'Sorun', exampleEn: 'Deforestation harms oxygen levels.', exampleTr: 'Ormansızlaşma oksijen seviyesine zarar verir.' },
      { id: 'v79-10', en: 'sort out', tr: 'ayrıştırmak (çöp)', pronunciation: 'sort aut', category: 'Fiil', exampleEn: 'Sort out plastic, paper, and glass.', exampleTr: 'Plastik, kâğıt ve camı ayrıştır.' },
    ],
    matching: [
      { id: 'm79-1', left: 'global warming', right: 'küresel ısınma' },
      { id: 'm79-2', left: 'renewable energy', right: 'yenilenebilir enerji' },
      { id: 'm79-3', left: 'pesticide', right: 'tarım ilacı' },
      { id: 'm79-4', left: 'exhaust fumes', right: 'egzoz gazları' },
      { id: 'm79-5', left: 'eco-friendly', right: 'çevre dostu' },
      { id: 'm79-6', left: 'sort out', right: 'ayrıştırmak' },
    ],
    fillInBlanks: [
      { id: 'fb79-1', before: 'We', after: 'throw rubbish into the sea; it kills fish.', answer: 'mustn’t', options: ['must', 'mustn’t', 'have to'], translationTr: 'Denize çöp atmamalıyız; balıkları öldürür.', explanationTr: 'Kesin yasak/zararlı eylem için "mustn’t" kullanılır.' },
      { id: 'fb79-2', before: 'Farmers should avoid using chemical', after: '.', answer: 'pesticides', options: ['pesticides', 'solar panels', 'buses'], translationTr: 'Çiftçiler kimyasal tarım ilaçları kullanmaktan kaçınmalı.', explanationTr: 'Toprağı kirleten kimyasal madde "pesticides"dir.' },
      { id: 'fb79-3', before: 'Cars produce', after: 'that pollute our air.', answer: 'exhaust fumes', options: ['exhaust fumes', 'oxygen', 'recycling bins'], translationTr: 'Arabalar havamızı kirleten egzoz gazları üretir.', explanationTr: 'Hava kirliliğine yol açan araba gazı "exhaust fumes"dur.' },
      { id: 'fb79-4', before: 'Everyone', after: 'use eco-friendly bags instead of plastic ones.', answer: 'must', options: ['must', 'mustn’t', 'didn’t'], translationTr: 'Herkes plastik yerine çevre dostu çanta kullanmalı.', explanationTr: 'Olumlu zorunluluk için "must" kullanılır.' },
    ],
    listening: {
      title: 'Daha Temiz Bir Mahalle',
      contextTr: 'Bir çevre gönüllüsünün konuşmasını dinle.',
      script: 'Our planet is heating up because of the greenhouse effect. If we want to stop global warming, we must take action now. First, we have to use public transportation or ride bikes instead of driving alone. Second, we must sort out our rubbish and recycle paper, glass, and plastic every week.',
      scriptTr: 'Sera etkisi yüzünden gezegenimiz ısınıyor. Küresel ısınmayı durdurmak istiyorsak şimdi harekete geçmeliyiz. Önce tek başımıza araba sürmek yerine toplu taşıma kullanmalı veya bisiklete binmeliyiz. İkinci olarak çöplerimizi ayrıştırmalı ve her hafta kâğıt, cam ve plastiği geri dönüştürmeliyiz.',
      questions: [
        { id: 'lq79-1', question: 'What causes the planet to heat up?', options: ['Public transportation', 'The greenhouse effect', 'Sorting rubbish'], correctIndex: 1, explanationTr: 'Metinde sera etkisi ("greenhouse effect") nedeniyle ısındığı belirtiliyor.' },
        { id: 'lq79-2', question: 'What must we recycle every week?', options: ['Pesticides', 'Exhaust fumes', 'Paper, glass, and plastic'], correctIndex: 2, explanationTr: 'Kâğıt, cam ve plastiği geri dönüştürmemiz gerektiği söyleniyor.' },
      ],
      orderTask: {
        id: 'lo79-1',
        audioText: 'We must use renewable energy sources.',
        translationTr: 'Yenilenebilir enerji kaynakları kullanmalıyız.',
        words: ['sources.', 'energy', 'renewable', 'use', 'must', 'We'],
      },
    },
    speaking: [
      { id: 'sp79-1', sentence: 'We must use renewable energy sources.', translationTr: 'Yenilenebilir enerji kaynakları kullanmalıyız.', phoneticTip: '"renewable" → ri-NYU-ı-bıl.', focusWord: 'renewable' },
      { id: 'sp79-2', sentence: 'Factories mustn’t pollute rivers.', translationTr: 'Fabrikalar nehirleri kirletmemeli.', phoneticTip: '"pollute" → pı-LUUT.', focusWord: 'pollute' },
      { id: 'sp79-3', sentence: 'Let’s take action against global warming.', translationTr: 'Küresel ısınmaya karşı harekete geçelim.', phoneticTip: '"global" → GLO-bıl.', focusWord: 'global' },
      { id: 'sp79-4', sentence: 'Sort out plastic, paper, and glass waste.', translationTr: 'Plastik, kâğıt ve cam atıkları ayrıştır.', phoneticTip: '"waste" → VEYST.', focusWord: 'waste' },
      { id: 'sp79-5', sentence: 'Use eco-friendly cloth bags when shopping.', translationTr: 'Alışveriş yaparken çevre dostu bez çanta kullan.', phoneticTip: '"eco-friendly" → İ-ko FREND-li.', focusWord: 'eco-friendly' },
    ],
    reading: {
      title: 'Small Actions, Big Difference',
      levelLabel: 'A2',
      paragraphs: [
        'Environmental problems like deforestation and air pollution threaten all living things. Still, students can make a huge difference every single day.',
        'At home, remember to turn off the tap while brushing your teeth and unplug devices when they are full. Always prefer eco-friendly products.',
        'At school, place recycling bins in every classroom and encourage your friends to plant trees every spring.',
      ],
      glossary: [
        { word: 'living things', tr: 'canlılar' },
        { word: 'turn off the tap', tr: 'musluğu kapatmak' },
        { word: 'unplug', tr: 'fişten çekmek' },
        { word: 'devices', tr: 'cihazlar' },
        { word: 'encourage', tr: 'teşvik etmek' },
      ],
      questions: [
        { id: 'rq79-1', question: 'What should you do while brushing your teeth?', options: ['Leave the water running', 'Turn off the tap', 'Unplug the fridge'], correctIndex: 1, explanationTr: 'Diş fırçalarken musluğu kapatmak ("turn off the tap") öneriliyor.' },
        { id: 'rq79-2', question: 'When should students plant trees?', options: ['Every spring', 'Every midnight', 'Never'], correctIndex: 0, explanationTr: 'Her ilkbaharda ("every spring") ağaç dikilmesi öneriliyor.' },
      ],
    },
    writing: {
      scramble: [
        { id: 'ws79-1', promptTr: 'Güneş enerjisi kullanmalıyız.', correctSentence: 'We must use solar energy.', words: ['energy.', 'solar', 'use', 'must', 'We'] },
        { id: 'ws79-2', promptTr: 'Çevre dostu ürünler seç.', correctSentence: 'Choose eco-friendly products.', words: ['products.', 'eco-friendly', 'Choose'] },
      ],
      translate: [
        { id: 'wt79-1', promptTr: 'Su israf etmemeliyiz.', acceptedAnswers: ["We mustn't waste water", 'We must not waste water'], hintEn: "We mustn't w... w...", explanationTr: '"israf etmek" = waste.' },
        { id: 'wt79-2', promptTr: 'Toplu taşıma kullanmalıyız.', acceptedAnswers: ['We must use public transportation', 'We have to use public transportation'], hintEn: 'We must use p... t...', explanationTr: '"toplu taşıma" = public transportation.' },
      ],
    },
    quiz: [
      { id: 'q79-1', question: 'Wind and solar power are examples of _____ energy.', options: ['toxic', 'renewable', 'harmful', 'fossil'], correctIndex: 1, explanationTr: 'Rüzgâr ve güneş enerjisi yenilenebilir ("renewable") enerjidir.' },
      { id: 'q79-2', question: 'Exhaust fumes from cars are the main cause of _____.', options: ['air pollution', 'recycling', 'afforestation', 'solar power'], correctIndex: 0, explanationTr: 'Egzoz gazları hava kirliliğine ("air pollution") yol açar.' },
      { id: 'q79-3', question: 'Students _____ cut down trees in the school garden.', options: ['must', 'mustn’t', 'have to', 'can'], correctIndex: 1, explanationTr: 'Ağaç kesmek yasak/zararlıdır → "mustn’t".' },
      { id: 'q79-4', question: 'To reduce plastic waste, we should use _____ cloth bags.', options: ['eco-friendly', 'poisonous', 'polluted', 'frozen'], correctIndex: 0, explanationTr: 'Çevre dostu bez çantalar = "eco-friendly cloth bags".' },
    ],
  },

  'g7-u10': {
    unitId: 'g7-u10',
    grammar: {
      summary: 'Güneş sistemindeki gezegenleri tanıtırken karşılaştırma (Comparatives) ve üstünlük derecesi (Superlatives) yapılarını öğreniyoruz.',
      rules: [
        {
          title: 'Superlatives (Üstünlük Derecesi — En ...)',
          tone: 'indigo',
          explanation: 'Üç veya daha fazla şeyi kıyaslarken kısa sıfatlara "the ...-est", uzun sıfatların önüne "the most ..." getiririz.',
          formula: [
            { label: 'Özne', example: 'Jupiter', role: 'subject' },
            { label: 'Fiil', example: 'is', role: 'verb' },
            { label: 'Üstünlük', example: 'the largest / the most distant', role: 'aux' },
            { label: 'Grup', example: 'planet in the solar system.', role: 'object' },
          ],
          examples: [
            { en: 'Mercury is the closest planet to the Sun.', tr: 'Merkür Güneş’e en yakın gezegendir.' },
            { en: 'Neptune is the farthest planet from the Sun.', tr: 'Neptün Güneş’e en uzak gezegendir.' },
          ],
          tip: 'Düzensiz üstünlükler: good → the best, bad → the worst, far → the farthest / furthest.',
        },
      ],
      dialogue: {
        title: 'Gezegen Bilgi Yarışması',
        lines: [
          { speaker: 'Kaan', en: 'Which planet is the largest in our solar system?', tr: 'Güneş sistemimizdeki en büyük gezegen hangisidir?' },
          { speaker: 'Sena', en: 'Jupiter! And Saturn is famous for its icy rings.', tr: 'Jüpiter! Satürn de buzlu halkalarıyla ünlüdür.' },
          { speaker: 'Kaan', en: 'Is Mercury the hottest planet?', tr: 'Merkür en sıcak gezegen midir?' },
          { speaker: 'Sena', en: 'No, Venus is hotter than Mercury because of its thick atmosphere.', tr: 'Hayır, kalın atmosferi yüzünden Venüs Merkür’den daha sıcaktır.' },
        ],
      },
    },
    vocabulary: [
      { id: 'v710-1', en: 'solar system', tr: 'güneş sistemi', pronunciation: 'so-lır sis-tım', category: 'Uzay', exampleEn: 'Our solar system has eight planets.', exampleTr: 'Güneş sistemimizde sekiz gezegen var.' },
      { id: 'v710-2', en: 'orbit', tr: 'yörünge / yörüngede dönmek', pronunciation: 'or-bit', category: 'Uzay', exampleEn: 'Earth orbits the Sun in 365 days.', exampleTr: 'Dünya Güneş’in yörüngesinde 365 günde döner.' },
      { id: 'v710-3', en: 'gravity', tr: 'yer çekimi', pronunciation: 'gre-vi-ti', category: 'Bilim', exampleEn: 'There is zero gravity in space.', exampleTr: 'Uzayda sıfır yer çekimi vardır.' },
      { id: 'v710-4', en: 'surface', tr: 'yüzey', pronunciation: 'sör-fis', category: 'Uzay', exampleEn: 'Mars has a dusty red surface.', exampleTr: 'Mars’ın tozlu kırmızı bir yüzeyi vardır.' },
      { id: 'v710-5', en: 'satellite', tr: 'uydu', pronunciation: 'se-tı-layt', category: 'Uzay', exampleEn: 'The Moon is Earth’s natural satellite.', exampleTr: 'Ay Dünya’nın doğal uydusudur.' },
      { id: 'v710-6', en: 'space shuttle', tr: 'uzay mekiği', pronunciation: 'speys şa-tıl', category: 'Araç', exampleEn: 'Astronauts traveled in a space shuttle.', exampleTr: 'Astronotlar uzay mekiğiyle seyahat etti.' },
      { id: 'v710-7', en: 'telescope', tr: 'teleskop', pronunciation: 'te-lis-kop', category: 'Araç', exampleEn: 'We observed craters through a telescope.', exampleTr: 'Kraterleri teleskopla gözlemledik.' },
      { id: 'v710-8', en: 'evidence', tr: 'kanıt', pronunciation: 'e-vi-dıns', category: 'Bilim', exampleEn: 'Scientists look for evidence of water.', exampleTr: 'Bilim insanları su kanıtı arıyor.' },
      { id: 'v710-9', en: 'dwarf planet', tr: 'cüce gezegen', pronunciation: 'dvoorf ple-nıt', category: 'Uzay', exampleEn: 'Pluto is a dwarf planet.', exampleTr: 'Plüton bir cüce gezegendir.' },
      { id: 'v710-10', en: 'observe', tr: 'gözlemlemek', pronunciation: 'ıb-zörv', category: 'Fiil', exampleEn: 'Astronomers observe stars every night.', exampleTr: 'Astronomlar her gece yıldızları gözlemler.' },
    ],
    matching: [
      { id: 'm710-1', left: 'solar system', right: 'güneş sistemi' },
      { id: 'm710-2', left: 'gravity', right: 'yer çekimi' },
      { id: 'm710-3', left: 'satellite', right: 'uydu' },
      { id: 'm710-4', left: 'surface', right: 'yüzey' },
      { id: 'm710-5', left: 'evidence', right: 'kanıt' },
      { id: 'm710-6', left: 'observe', right: 'gözlemlemek' },
    ],
    fillInBlanks: [
      { id: 'fb710-1', before: 'Jupiter is the', after: 'planet in our solar system.', answer: 'largest', options: ['larger', 'largest', 'large'], translationTr: 'Jüpiter güneş sistemimizdeki en büyük gezegendir.', explanationTr: 'Tek heceli sıfat üstünlük yapısında "the + -est" (largest) alır.' },
      { id: 'fb710-2', before: 'The Moon is Earth’s only natural', after: '.', answer: 'satellite', options: ['satellite', 'telescope', 'gravity'], translationTr: 'Ay Dünya’nın tek doğal uydusudur.', explanationTr: 'Doğal uydu = "natural satellite".' },
      { id: 'fb710-3', before: 'Venus is', after: 'than Mars.', answer: 'hotter', options: ['hot', 'hotter', 'hottest'], translationTr: 'Venüs Mars’tan daha sıcaktır.', explanationTr: '"than" olduğundan karşılaştırma hali "hotter" gelir.' },
      { id: 'fb710-4', before: 'Astronomers use a', after: 'to observe distant stars.', answer: 'telescope', options: ['telescope', 'shuttle', 'surface'], translationTr: 'Astronomlar uzak yıldızları gözlemlemek için teleskop kullanır.', explanationTr: 'Gözlem aracı "telescope"dur.' },
    ],
    listening: {
      title: 'Kızıl Gezegen Mars',
      contextTr: 'Bilim rehberinin Mars hakkındaki sunumunu dinle.',
      script: 'Mars is the fourth planet from the Sun and is often called the Red Planet because of its rusty surface. It is smaller than Earth, and it has two tiny moons. Space rovers are traveling on Mars right now to collect rocks and look for evidence of ancient water.',
      scriptTr: 'Mars Güneş’ten dördüncü gezegendir ve paslı yüzeyi yüzünden sık sık Kızıl Gezegen olarak adlandırılır. Dünya’dan daha küçüktür ve iki küçük uydusu vardır. Uzay araçları şu anda kaya toplamak ve eski su kanıtı aramak için Mars’ta dolaşıyor.',
      questions: [
        { id: 'lq710-1', question: 'Why is Mars called the Red Planet?', options: ['Because of its rusty surface', 'Because it is the hottest', 'Because of its rings'], correctIndex: 0, explanationTr: 'Paslı kırmızı yüzeyi ("rusty surface") yüzünden.' },
        { id: 'lq710-2', question: 'What are space rovers looking for?', options: ['Giant trees', 'Evidence of ancient water', 'New telescopes'], correctIndex: 1, explanationTr: 'Eski su kanıtı ("evidence of ancient water") arıyorlar.' },
      ],
      orderTask: {
        id: 'lo710-1',
        audioText: 'Mercury is the closest planet to the Sun.',
        translationTr: 'Merkür Güneş’e en yakın gezegendir.',
        words: ['Sun.', 'the', 'to', 'planet', 'closest', 'the', 'is', 'Mercury'],
      },
    },
    speaking: [
      { id: 'sp710-1', sentence: 'Jupiter is the largest planet in our solar system.', translationTr: 'Jüpiter güneş sistemimizdeki en büyük gezegendir.', phoneticTip: '"largest" → LAR-cıst.', focusWord: 'largest' },
      { id: 'sp710-2', sentence: 'There is no gravity in deep space.', translationTr: 'Derin uzayda yer çekimi yoktur.', phoneticTip: '"gravity" → GRE-vi-ti.', focusWord: 'gravity' },
      { id: 'sp710-3', sentence: 'Earth orbits the Sun once a year.', translationTr: 'Dünya Güneş’in yörüngesinde yılda bir kez döner.', phoneticTip: '"orbits" → OR-bits.', focusWord: 'orbits' },
      { id: 'sp710-4', sentence: 'Venus is hotter than Mars.', translationTr: 'Venüs Mars’tan daha sıcaktır.', phoneticTip: '"hotter" → HA-tır.', focusWord: 'hotter' },
      { id: 'sp710-5', sentence: 'Astronomers use telescopes to observe stars.', translationTr: 'Astronomlar yıldızları gözlemlemek için teleskop kullanır.', phoneticTip: '"observe" → ıb-ZÖRV.', focusWord: 'observe' },
    ],
    reading: {
      title: 'Exploring Our Solar System',
      levelLabel: 'A2',
      paragraphs: [
        'Eight amazing planets orbit the Sun in our solar system. The inner planets—Mercury, Venus, Earth, and Mars—have rocky surfaces.',
        'The outer planets—Jupiter, Saturn, Uranus, and Neptune—are much larger gas or ice giants. Neptune is the farthest planet from the Sun, so it is freezing cold.',
        'Earth is the only planet known to support life, thanks to its atmosphere, liquid water, and comfortable distance from the Sun.',
      ],
      glossary: [
        { word: 'inner', tr: 'iç (yakın)' },
        { word: 'outer', tr: 'dış (uzak)' },
        { word: 'freezing cold', tr: 'dondurucu soğuk' },
        { word: 'support life', tr: 'yaşamı desteklemek' },
        { word: 'distance', tr: 'mesafe' },
      ],
      questions: [
        { id: 'rq710-1', question: 'Which planet is the farthest from the Sun?', options: ['Mercury', 'Jupiter', 'Neptune'], correctIndex: 2, explanationTr: 'Neptün Güneş’e en uzak gezegendir ("farthest planet").' },
        { id: 'rq710-2', question: 'What kind of surface do the inner planets have?', options: ['Icy rings', 'Rocky surfaces', 'Liquid gas'], correctIndex: 1, explanationTr: 'İç gezegenlerin kayalık yüzeyleri ("rocky surfaces") vardır.' },
      ],
    },
    writing: {
      scramble: [
        { id: 'ws710-1', promptTr: 'Dünya Güneş’in yörüngesinde döner.', correctSentence: 'Earth orbits the Sun.', words: ['Sun.', 'the', 'orbits', 'Earth'] },
        { id: 'ws710-2', promptTr: 'Venüs en sıcak gezegendir.', correctSentence: 'Venus is the hottest planet.', words: ['planet.', 'hottest', 'the', 'is', 'Venus'] },
      ],
      translate: [
        { id: 'wt710-1', promptTr: 'Plüton bir cüce gezegendir.', acceptedAnswers: ['Pluto is a dwarf planet'], hintEn: 'Pluto is a d... planet.', explanationTr: '"cüce gezegen" = dwarf planet.' },
        { id: 'wt710-2', promptTr: 'Mars Dünya’dan daha küçüktür.', acceptedAnswers: ['Mars is smaller than Earth'], hintEn: 'Mars is s... than Earth.', explanationTr: 'Karşılaştırma hali: smaller than.' },
      ],
    },
    quiz: [
      { id: 'q710-1', question: 'Which planet is known for its bright rings?', options: ['Mercury', 'Saturn', 'Mars', 'Venus'], correctIndex: 1, explanationTr: 'Parlak halkalarıyla ünlü gezegen Satürn’dür.' },
      { id: 'q710-2', question: 'Neptune is _____ planet from the Sun.', options: ['far', 'farther', 'the farthest', 'more far'], correctIndex: 2, explanationTr: '"far" sıfatının üstünlük hali "the farthest"tır.' },
      { id: 'q710-3', question: 'Scientists sent a _____ into space to take photos of distant galaxies.', options: ['bakery', 'telescope', 'bicycle', 'leaflet'], correctIndex: 1, explanationTr: 'Uzak galaksileri gözlemlemek için teleskop ("telescope") kullanılır.' },
      { id: 'q710-4', question: 'Because there is very little _____ on the Moon, astronauts can jump very high.', options: ['surface', 'gravity', 'orbit', 'evidence'], correctIndex: 1, explanationTr: 'Ay’da yer çekimi ("gravity") çok azdır.' },
    ],
  },
};
