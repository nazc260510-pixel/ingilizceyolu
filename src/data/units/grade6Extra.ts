import type { UnitContent } from '@/src/types/curriculum';

export const GRADE_6_EXTRA_CONTENT: Record<string, UnitContent> = {
  'g6-u3': {
    unitId: 'g6-u3',
    grammar: {
      summary: 'Şehir merkezi ile köy hayatını karşılaştırmayı (Comparatives) ve şu an olan eylemleri (Present Continuous) öğreniyoruz.',
      rules: [
        {
          title: 'Comparatives (Karşılaştırma Sıfatları)',
          tone: 'indigo',
          explanation: 'Tek heceli sıfatlara "-er than", uzun sıfatların önüne "more ... than" gelir. "y" ile biten sıfatlarda "-ier" olur (noisy → noisier, busy → busier).',
          formula: [
            { label: 'Yer 1', example: 'Downtown', role: 'subject' },
            { label: 'Fiil', example: 'is', role: 'verb' },
            { label: 'Karşılaştırma', example: 'crowded → more crowded', role: 'aux' },
            { label: 'Yer 2', example: 'than a village.', role: 'object' },
          ],
          examples: [
            { en: 'Cities are noisier and more crowded than towns.', tr: 'Şehirler kasabalardan daha gürültülü ve kalabalıktır.' },
            { en: 'Life in the village is quieter and healthier.', tr: 'Köy yaşamı daha sakin ve sağlıklıdır.' },
          ],
        },
      ],
      dialogue: {
        title: 'Şehir mi Köy mü?',
        lines: [
          { speaker: 'Kaan', en: 'Which one is better: downtown or the countryside?', tr: 'Hangisi daha iyi: şehir merkezi mi kırsal mı?' },
          { speaker: 'Selin', en: 'I prefer the countryside because it is greener and quieter.', tr: 'Kırsalı tercih ederim çünkü daha yeşil ve sakin.' },
          { speaker: 'Kaan', en: 'True, but skyscrapers and kiosks make downtown more exciting!', tr: 'Doğru ama gökdelenler ve büfeler şehir merkezini daha heyecanlı yapıyor!' },
        ],
      },
    },
    vocabulary: [
      { id: 'v63-1', en: 'skyscraper', tr: 'gökdelen', pronunciation: 'skay-skrey-pır', category: 'Şehir', exampleEn: 'Tall skyscrapers downtown.', exampleTr: 'Şehir merkezinde yüksek gökdelenler.' },
      { id: 'v63-2', en: 'traffic jam', tr: 'trafik sıkışıklığı', pronunciation: 'tre-fik cem', category: 'Şehir', exampleEn: 'Stuck in a traffic jam.', exampleTr: 'Trafik sıkışıklığına takılmak.' },
      { id: 'v63-3', en: 'crowded', tr: 'kalabalık', pronunciation: 'krau-dıd', category: 'Sıfat', exampleEn: 'The street is crowded.', exampleTr: 'Cadde kalabalık.' },
      { id: 'v63-4', en: 'noisy', tr: 'gürültülü', pronunciation: 'noy-zi', category: 'Sıfat', exampleEn: 'Noisier than the village.', exampleTr: 'Köyden daha gürültülü.' },
      { id: 'v63-5', en: 'quiet', tr: 'sakin / sessiz', pronunciation: 'kvay-ıt', category: 'Sıfat', exampleEn: 'A quiet park.', exampleTr: 'Sakin bir park.' },
      { id: 'v63-6', en: 'kiosk', tr: 'büfe', pronunciation: 'kii-ask', category: 'Yer', exampleEn: 'Wait in line at the kiosk.', exampleTr: 'Büfede sıra bekle.' },
      { id: 'v63-7', en: 'downtown', tr: 'şehir merkezi', pronunciation: 'daun-taun', category: 'Yer', exampleEn: 'Live downtown.', exampleTr: 'Şehir merkezinde yaşa.' },
      { id: 'v63-8', en: 'uptown', tr: 'şehrin dış kesimi', pronunciation: 'ap-taun', category: 'Yer', exampleEn: 'Quiet uptown.', exampleTr: 'Sakin dış kesim.' },
      { id: 'v63-9', en: 'feed the street animals', tr: 'sokak hayvanlarını beslemek', pronunciation: 'fiid dı striit e-ni-mılz', category: 'Fiil', exampleEn: 'We are feeding the street cats.', exampleTr: 'Sokak kedilerini besliyoruz.' },
      { id: 'v63-10', en: 'expensive', tr: 'pahalı', pronunciation: 'iks-pen-siv', category: 'Sıfat', exampleEn: 'Cities are more expensive.', exampleTr: 'Şehirler daha pahalıdır.' },
    ],
    matching: [
      { id: 'm63-1', left: 'skyscraper', right: 'gökdelen' },
      { id: 'm63-2', left: 'traffic jam', right: 'trafik sıkışıklığı' },
      { id: 'm63-3', left: 'crowded', right: 'kalabalık' },
      { id: 'm63-4', left: 'kiosk', right: 'büfe' },
      { id: 'm63-5', left: 'noisy', right: 'gürültülü' },
      { id: 'm63-6', left: 'expensive', right: 'pahalı' },
    ],
    fillInBlanks: [
      { id: 'fb63-1', before: 'A city is', after: 'than a village.', answer: 'more crowded', options: ['crowdeder', 'more crowded', 'most crowded'], translationTr: 'Şehir köyden daha kalabalıktır.', explanationTr: 'Uzun sıfat: "more crowded than".' },
      { id: 'fb63-2', before: 'My town is', after: 'than İstanbul.', answer: 'quieter', options: ['quieter', 'more quiet', 'noisier'], translationTr: 'Kasabam İstanbul’dan daha sakindir.', explanationTr: '"quiet" → "quieter".' },
      { id: 'fb63-3', before: 'Look! The cars are stuck in a', after: 'jam.', answer: 'traffic', options: ['traffic', 'skyscraper', 'kiosk'], translationTr: 'Bak! Arabalar trafik sıkışıklığında kalmış.', explanationTr: '"traffic jam" trafik sıkışıklığıdır.' },
      { id: 'fb63-4', before: 'Life downtown is', after: 'expensive than uptown.', answer: 'more', options: ['more', 'er', 'very'], translationTr: 'Şehir merkezinde yaşam daha pahalıdır.', explanationTr: '"more expensive than".' },
    ],
    listening: {
      title: 'İstanbul ve Şirin Bir Köy',
      contextTr: 'Konuşmacının şehir ve köyü karşılaştırmasını dinle.',
      script: 'Today I am visiting my grandparents in a small village. It is much quieter and greener than downtown İstanbul! There are no skyscrapers or traffic jams here. Right now, my grandma is knitting and I am feeding the chickens!',
      scriptTr: 'Bugün küçük bir köyde büyükanne ve dedemi ziyaret ediyorum. İstanbul şehir merkezinden çok daha sakin ve yeşil! Burada gökdelen veya trafik sıkışıklığı yok. Şu an büyükannem örgü örüyor ve ben tavukları besliyorum!',
      questions: [
        { id: 'lq63-1', question: 'What is the village like?', options: ['Noisier than İstanbul', 'Quieter and greener', 'Full of skyscrapers'], correctIndex: 1, explanationTr: 'Köy daha sakin ve yeşildir.' },
        { id: 'lq63-2', question: 'What is the speaker doing right now?', options: ['Feeding the chickens', 'Knitting', 'Waiting in traffic'], correctIndex: 0, explanationTr: 'Şu anda tavukları besliyor.' },
      ],
      orderTask: {
        id: 'lo63-1',
        audioText: 'Downtown is noisier than the village.',
        translationTr: 'Şehir merkezi köyden daha gürültülüdür.',
        words: ['village.', 'the', 'than', 'noisier', 'is', 'Downtown'],
      },
    },
    speaking: [
      { id: 'sp63-1', sentence: 'Cities are more crowded than towns.', translationTr: 'Şehirler kasabalardan daha kalabalıktır.', phoneticTip: '"crowded" → KRAU-dıd.', focusWord: 'crowded' },
      { id: 'sp63-2', sentence: 'Look at those tall skyscrapers!', translationTr: 'Şu yüksek gökdelenlere bak!', phoneticTip: '"skyscraper" → SKAY-skrey-pır.', focusWord: 'skyscraper' },
      { id: 'sp63-3', sentence: 'The village is quieter and healthier.', translationTr: 'Köy daha sakin ve sağlıklıdır.', phoneticTip: '"quieter" → KVAY-ı-tır.', focusWord: 'quieter' },
      { id: 'sp63-4', sentence: 'Life in the country is more peaceful.', translationTr: 'Kırsalda hayat daha huzurludur.', phoneticTip: '"peaceful" → PİİS-fıl.', focusWord: 'peaceful' },
      { id: 'sp63-5', sentence: 'He is feeding the ducks downtown.', translationTr: 'O, şehir merkezinde ördekleri besliyor.', phoneticTip: '"downtown" → DAUN-taun.', focusWord: 'downtown' },
    ],
    reading: {
      title: 'Life Downtown vs. Country Life',
      levelLabel: 'A1+',
      paragraphs: [
        'People enjoy different lifestyles. Living downtown means easy access to museums, kiosks, malls, and buses, but traffic jams make streets noisy and crowded.',
        'On the other hand, living in the countryside is peaceful. Houses are cheaper, the air is cleaner, and neighbors know each other well.',
        'Which place is better for you: exciting city life or relaxing village life?',
      ],
      glossary: [
        { word: 'lifestyles', tr: 'yaşam tarzları' },
        { word: 'access', tr: 'erişim' },
        { word: 'cheaper', tr: 'daha ucuz' },
        { word: 'neighbors', tr: 'komşular' },
      ],
      questions: [
        { id: 'rq63-1', question: 'What is a problem downtown?', options: ['Clean air', 'Traffic jams', 'Cheap houses'], correctIndex: 1, explanationTr: 'Trafik sıkışıklığı caddeleri gürültülü ve kalabalık yapıyor.' },
        { id: 'rq63-2', question: 'How are houses in the countryside?', options: ['More expensive', 'Cheaper', 'Skyscrapers'], correctIndex: 1, explanationTr: 'Kırsalda evler daha ucuzdur ("cheaper").' },
      ],
    },
    writing: {
      scramble: [
        { id: 'ws63-1', promptTr: 'Köy şehirden daha sakindir.', correctSentence: 'The village is quieter than the city.', words: ['city.', 'the', 'than', 'quieter', 'is', 'village', 'The'] },
        { id: 'ws63-2', promptTr: 'Şehir daha pahalıdır.', correctSentence: 'The city is more expensive.', words: ['expensive.', 'more', 'is', 'city', 'The'] },
      ],
      translate: [
        { id: 'wt63-1', promptTr: 'İstanbul Ankara’dan daha kalabalık.', acceptedAnswers: ['Istanbul is more crowded than Ankara', 'İstanbul is more crowded than Ankara'], hintEn: 'İstanbul is more c... than Ankara.', explanationTr: 'Uzun sıfat: more crowded than.' },
        { id: 'wt63-2', promptTr: 'O sokak hayvanlarını besliyor.', acceptedAnswers: ['She is feeding the street animals', 'He is feeding the street animals'], hintEn: 'She is feeding the s... animals.', explanationTr: 'Şimdiki zaman: is feeding.' },
      ],
    },
    quiz: [
      { id: 'q63-1', question: 'A skyscraper is _____ than a house.', options: ['higher', 'more high', 'quiet', 'smaller'], correctIndex: 0, explanationTr: '"high" → "higher than".' },
      { id: 'q63-2', question: 'The streets are very noisy because there is a _____.', options: ['kiosk', 'traffic jam', 'park', 'lake'], correctIndex: 1, explanationTr: 'Trafik sıkışıklığı gürültüye neden olur.' },
      { id: 'q63-3', question: 'Village life is _____ than city life.', options: ['more peaceful', 'peacefuler', 'noisier', 'more crowded'], correctIndex: 0, explanationTr: 'Uzun sıfat: "more peaceful than".' },
      { id: 'q63-4', question: 'My mom is _____ in the queue at the kiosk right now.', options: ['wait', 'waits', 'waiting', 'waited'], correctIndex: 2, explanationTr: '"right now" şimdiki zamanı gösterir: "is waiting".' },
    ],
  },

  'g6-u4': {
    unitId: 'g6-u4',
    grammar: {
      summary: 'Farklı hava koşullarını, sıcaklık derecelerini ve havanın duygularımıza etkisini ("I feel moody on foggy days") anlatmayı öğreniyoruz.',
      rules: [
        {
          title: 'Hava Durumu ve Duygular',
          tone: 'sky',
          explanation: 'Sıcaklık söylerken "It is 25 degrees Celsius." deriz. Hissiyatımızı "I feel anxious when it is stormy." ile ifade ederiz.',
          examples: [
            { en: 'What is the weather like? — It is foggy and minus five degrees.', tr: 'Hava nasıl? — Sisli ve eksi beş derece.' },
            { en: 'I feel scared during lightning storms.', tr: 'Şimşekli fırtınalarda korkmuş hissederim.' },
          ],
        },
      ],
      dialogue: {
        title: 'Hava Nasıl Etkiliyor?',
        lines: [
          { speaker: 'Deniz', en: 'Look! It is hailing outside. How do you feel?', tr: 'Bak! Dışarıda dolu yağıyor. Nasıl hissediyorsun?' },
          { speaker: 'Ege', en: 'I feel anxious and scared during storms.', tr: 'Fırtınalarda endişeli ve korkmuş hissederim.' },
          { speaker: 'Deniz', en: 'I prefer sunny days! They make me energetic.', tr: 'Ben güneşli günleri tercih ederim! Beni enerjik yapıyor.' },
        ],
      },
    },
    vocabulary: [
      { id: 'v64-1', en: 'foggy', tr: 'sisli', pronunciation: 'fa-gi', category: 'Hava', exampleEn: 'Drive carefully on foggy days.', exampleTr: 'Sisli günlerde dikkatli sür.' },
      { id: 'v64-2', en: 'stormy', tr: 'fırtınalı', pronunciation: 'stor-mi', category: 'Hava', exampleEn: 'A stormy night.', exampleTr: 'Fırtınalı bir gece.' },
      { id: 'v64-3', en: 'hailing', tr: 'dolu yağışlı', pronunciation: 'hey-ling', category: 'Hava', exampleEn: 'It is hailing outside!', exampleTr: 'Dışarıda dolu yağıyor!' },
      { id: 'v64-4', en: 'lightning', tr: 'şimşek / yıldırım', pronunciation: 'layt-ning', category: 'Hava', exampleEn: 'Thunder and lightning.', exampleTr: 'Gök gürültüsü ve şimşek.' },
      { id: 'v64-5', en: 'anxious', tr: 'endişeli / kaygılı', pronunciation: 'enk-şıs', category: 'Duygu', exampleEn: 'I feel anxious in storms.', exampleTr: 'Fırtınada endişeli hissederim.' },
      { id: 'v64-6', en: 'moody', tr: 'karamsar / huysuz', pronunciation: 'muu-di', category: 'Duygu', exampleEn: 'Rain makes him moody.', exampleTr: 'Yağmur onu karamsar yapar.' },
      { id: 'v64-7', en: 'scared', tr: 'korkmuş', pronunciation: 'skerd', category: 'Duygu', exampleEn: 'She feels scared of thunder.', exampleTr: 'Gök gürültüsünden korkar.' },
      { id: 'v64-8', en: 'sleepy', tr: 'uykulu', pronunciation: 'slii-pi', category: 'Duygu', exampleEn: 'Cloudy days make me sleepy.', exampleTr: 'Bulutlu günler beni uykulu yapar.' },
      { id: 'v64-9', en: 'degrees Celsius', tr: 'santigrat derece', pronunciation: 'di-griiz sel-si-ıs', category: 'Sıcaklık', exampleEn: 'It is 18 degrees Celsius.', exampleTr: 'Hava 18 derece.' },
      { id: 'v64-10', en: 'minus', tr: 'eksi (-)', pronunciation: 'may-nıs', category: 'Sıcaklık', exampleEn: 'Minus ten degrees.', exampleTr: 'Eksi on derece.' },
    ],
    matching: [
      { id: 'm64-1', left: 'foggy', right: 'sisli' },
      { id: 'm64-2', left: 'lightning', right: 'şimşek' },
      { id: 'm64-3', left: 'anxious', right: 'endişeli' },
      { id: 'm64-4', left: 'moody', right: 'karamsar' },
      { id: 'm64-5', left: 'sleepy', right: 'uykulu' },
      { id: 'm64-6', left: 'minus', right: 'eksi (-)' },
    ],
    fillInBlanks: [
      { id: 'fb64-1', before: 'I feel', after: 'when I hear loud thunder.', answer: 'scared', options: ['scared', 'sunny', 'foggy'], translationTr: 'Gök gürültüsü duyduğumda korkmuş hissederim.', explanationTr: '"scared" korkmuş demektir.' },
      { id: 'fb64-2', before: 'It is', after: 'five degrees Celsius today.', answer: 'minus', options: ['minus', 'moody', 'hailing'], translationTr: 'Bugün hava eksi beş derece.', explanationTr: '"minus" eksi sıcaklık için kullanılır.' },
      { id: 'fb64-3', before: 'I can’t see the road because it is very', after: '.', answer: 'foggy', options: ['foggy', 'sleepy', 'warm'], translationTr: 'Hava çok sisli olduğu için yolu göremiyorum.', explanationTr: 'Görüşü düşüren hava sislidir ("foggy").' },
      { id: 'fb64-4', before: 'Cloudy weather always makes me feel', after: '.', answer: 'moody', options: ['moody', 'minus', 'lightning'], translationTr: 'Bulutlu hava beni hep karamsar hissettirir.', explanationTr: 'Duygu bildiren sıfat "moody"dir.' },
    ],
    listening: {
      title: 'Hava Durumu ve Hislerimiz',
      contextTr: 'Konuşmacının sıcaklık ve duygu notlarını dinle.',
      script: 'Good morning! Today in Trabzon, it is stormy with heavy rain and lightning. The temperature is 11 degrees Celsius. I feel a bit anxious, so I stay inside with hot tea. My sister feels sleepy on rainy days!',
      scriptTr: 'Günaydın! Bugün Trabzon’da şiddetli yağmur ve şimşekli fırtına var. Sıcaklık 11 santigrat derece. Biraz endişeli hissediyorum, bu yüzden sıcak çayla içeride kalıyorum. Kız kardeşim yağmurlu günlerde uykulu hissediyor!',
      questions: [
        { id: 'lq64-1', question: 'What is the temperature in Trabzon?', options: ['11°C', '20°C', '-5°C'], correctIndex: 0, explanationTr: 'Sıcaklık 11 derece.' },
        { id: 'lq64-2', question: 'How does the sister feel on rainy days?', options: ['Energetic', 'Sleepy', 'Angry'], correctIndex: 1, explanationTr: 'Yağmurlu günlerde uykulu hissediyor.' },
      ],
      orderTask: {
        id: 'lo64-1',
        audioText: 'I feel anxious on stormy days.',
        translationTr: 'Fırtınalı günlerde endişeli hissederim.',
        words: ['days.', 'stormy', 'on', 'anxious', 'feel', 'I'],
      },
    },
    speaking: [
      { id: 'sp64-1', sentence: 'It is minus four degrees Celsius.', translationTr: 'Hava eksi dört derece.', phoneticTip: '"Celsius" → SEL-si-ıs.', focusWord: 'Celsius' },
      { id: 'sp64-2', sentence: 'I feel sleepy when it is cloudy.', translationTr: 'Bulutlu olunca uykulu hissederim.', phoneticTip: '"sleepy" → SLİİ-pi.', focusWord: 'sleepy' },
      { id: 'sp64-3', sentence: 'Don’t be scared of lightning.', translationTr: 'Şimşekten korkma.', phoneticTip: '"lightning" → LAYT-ning.', focusWord: 'lightning' },
      { id: 'sp64-4', sentence: 'What is the weather like in autumn?', translationTr: 'Sonbaharda hava nasıldır?', phoneticTip: '"autumn" → O-tım.', focusWord: 'autumn' },
      { id: 'sp64-5', sentence: 'I feel anxious during loud storms.', translationTr: 'Gürültülü fırtınalarda endişeli hissederim.', phoneticTip: '"anxious" → ENK-şıs.', focusWord: 'anxious' },
    ],
    reading: {
      title: 'How Weather Affects Our Mood',
      levelLabel: 'A1+',
      paragraphs: [
        'Did you know weather changes how we feel? Sunny days give us energy and happiness because sunlight boosts our mood.',
        'On foggy or freezing days, many people prefer staying indoors and feel sleepy or moody.',
        'During stormy nights with lightning, drinking warm soup and reading a cozy book helps you feel calm instead of anxious!',
      ],
      glossary: [
        { word: 'affects', tr: 'etkiler' },
        { word: 'boosts', tr: 'yükseltir / güçlendirir' },
        { word: 'calm', tr: 'sakin' },
        { word: 'instead of', tr: 'yerine' },
      ],
      questions: [
        { id: 'rq64-1', question: 'Why do sunny days make us happy?', options: ['Sunlight boosts our mood', 'They are freezing', 'There is lightning'], correctIndex: 0, explanationTr: 'Güneş ışığı ruh halimizi yükseltir.' },
        { id: 'rq64-2', question: 'What helps you feel calm on stormy nights?', options: ['Going outside', 'Warm soup and a book', 'Watching lightning'], correctIndex: 1, explanationTr: 'Sıcak çorba içmek ve kitap okumak.' },
      ],
    },
    writing: {
      scramble: [
        { id: 'ws64-1', promptTr: 'Dışarıda dolu yağıyor.', correctSentence: 'It is hailing outside.', words: ['outside.', 'hailing', 'is', 'It'] },
        { id: 'ws64-2', promptTr: 'Fırtınada korkarım.', correctSentence: 'I feel scared in storms.', words: ['storms.', 'in', 'scared', 'feel', 'I'] },
      ],
      translate: [
        { id: 'wt64-1', promptTr: 'Hava sisli ve soğuk.', acceptedAnswers: ['It is foggy and cold', "It's foggy and cold"], hintEn: 'It is f... and cold.', explanationTr: '"foggy" sisli demektir.' },
        { id: 'wt64-2', promptTr: 'Uykulu hissediyorum.', acceptedAnswers: ['I feel sleepy', 'I am sleepy'], hintEn: 'I feel s...', explanationTr: '"sleepy" uykulu demektir.' },
      ],
    },
    quiz: [
      { id: 'q64-1', question: 'It is -6°C. It is _____ outside!', options: ['boiling', 'freezing', 'warm', 'sunny'], correctIndex: 1, explanationTr: '-6°C dondurucu soğuktur ("freezing").' },
      { id: 'q64-2', question: 'Drivers can’t see clearly when it is _____.', options: ['sunny', 'foggy', 'warm', 'calm'], correctIndex: 1, explanationTr: 'Sisli ("foggy") havada görüş azalır.' },
      { id: 'q64-3', question: 'Feeling worried or nervous means feeling _____.', options: ['happy', 'energetic', 'anxious', 'sleepy'], correctIndex: 2, explanationTr: 'Endişeli = "anxious".' },
      { id: 'q64-4', question: 'Hangisi gök olayını ifade eder?', options: ['moody', 'sleepy', 'lightning', 'anxious'], correctIndex: 2, explanationTr: '"lightning" şimşek demektir.' },
    ],
  },

  'g6-u5': {
    unitId: 'g6-u5',
    grammar: {
      summary: 'Lunapark oyuncaklarını, kişisel görüşlerimizi ("I agree / I disagree", "I think it is thrilling") ve tercihlerimizi ifade etmeyi öğreniyoruz.',
      rules: [
        {
          title: 'Katılma ve Katılmama (I agree / I disagree)',
          tone: 'indigo',
          explanation: 'Birinin görüşüne katılırken "I agree with you!", katılmazken "I disagree. I think..." deriz.',
          examples: [
            { en: 'I think roller coasters are thrilling! — I agree!', tr: 'Bence hız trenleri heyecan verici! — Katılıyorum!' },
            { en: 'I disagree. I think ghost trains are scary, not funny.', tr: 'Katılmıyorum. Bence korku tünelleri komik değil korkutucu.' },
          ],
        },
      ],
      dialogue: {
        title: 'Lunaparkta Heyecan',
        lines: [
          { speaker: 'Ece', en: 'Let’s get on the Ferris wheel!', tr: 'Hadi dönme dolaba binelim!' },
          { speaker: 'Bora', en: 'No, I think it is boring. What about bumper cars?', tr: 'Hayır, bence sıkıcı. Çarpışan arabalara ne dersin?' },
          { speaker: 'Ece', en: 'I disagree, the view is amazing—but bumper cars sound fun too!', tr: 'Katılmıyorum, manzara harika—ama çarpışan arabalar da eğlenceli!' },
        ],
      },
    },
    vocabulary: [
      { id: 'v65-1', en: 'Ferris wheel', tr: 'dönme dolap', pronunciation: 'fe-ris viil', category: 'Lunapark', exampleEn: 'Ride the Ferris wheel.', exampleTr: 'Dönme dolaba bin.' },
      { id: 'v65-2', en: 'roller coaster', tr: 'hız treni', pronunciation: 'ro-lır ko-stır', category: 'Lunapark', exampleEn: 'The roller coaster is fast!', exampleTr: 'Hız treni çok hızlı!' },
      { id: 'v65-3', en: 'bumper cars', tr: 'çarpışan arabalar', pronunciation: 'bam-pır karz', category: 'Lunapark', exampleEn: 'I love bumper cars.', exampleTr: 'Çarpışan arabaları severim.' },
      { id: 'v65-4', en: 'carousel', tr: 'atlıkarınca', pronunciation: 'ke-ru-sel', category: 'Lunapark', exampleEn: 'Kids ride the carousel.', exampleTr: 'Çocuklar atlıkarıncaya biner.' },
      { id: 'v65-5', en: 'ghost train', tr: 'korku tüneli', pronunciation: 'gost treyn', category: 'Lunapark', exampleEn: 'The ghost train is frightening.', exampleTr: 'Korku tüneli korkutucu.' },
      { id: 'v65-6', en: 'thrilling', tr: 'çok heyecan verici', pronunciation: 'tri-ling', category: 'Sıfat', exampleEn: 'A thrilling ride!', exampleTr: 'Heyecan dolu bir sürüş!' },
      { id: 'v65-7', en: 'dull', tr: 'sıkıcı / donuk', pronunciation: 'dal', category: 'Sıfat', exampleEn: 'I find carousels dull.', exampleTr: 'Atlıkarıncayı sıkıcı bulurum.' },
      { id: 'v65-8', en: 'terrifying', tr: 'dehşet verici / korkunç', pronunciation: 'te-ri-fay-ing', category: 'Sıfat', exampleEn: 'It looks terrifying!', exampleTr: 'Çok korkunç görünüyor!' },
      { id: 'v65-9', en: 'agree / disagree', tr: 'katılmak / katılmamak', pronunciation: 'ı-grii / dis-ı-grii', category: 'İfade', exampleEn: 'I agree with you.', exampleTr: 'Sana katılıyorum.' },
      { id: 'v65-10', en: 'token', tr: 'jeton', pronunciation: 'to-kın', category: 'Lunapark', exampleEn: 'Buy three tokens.', exampleTr: 'Üç jeton al.' },
    ],
    matching: [
      { id: 'm65-1', left: 'Ferris wheel', right: 'dönme dolap' },
      { id: 'm65-2', left: 'roller coaster', right: 'hız treni' },
      { id: 'm65-3', left: 'bumper cars', right: 'çarpışan arabalar' },
      { id: 'm65-4', left: 'carousel', right: 'atlıkarınca' },
      { id: 'm65-5', left: 'thrilling', right: 'çok heyecanlı' },
      { id: 'm65-6', left: 'token', right: 'jeton' },
    ],
    fillInBlanks: [
      { id: 'fb65-1', before: 'I think roller coasters are', after: '! I love speed.', answer: 'thrilling', options: ['thrilling', 'dull', 'boring'], translationTr: 'Bence hız trenleri heyecan verici! Hızı severim.', explanationTr: 'Hızı seven kişi için olumlu sıfat "thrilling"tir.' },
      { id: 'fb65-2', before: 'We need two', after: 'to get on the bumper cars.', answer: 'tokens', options: ['tokens', 'ghosts', 'wheels'], translationTr: 'Çarpışan arabalara binmek için iki jetona ihtiyacımız var.', explanationTr: 'Lunapark jetonu = "token".' },
      { id: 'fb65-3', before: 'I', after: 'with you. The ghost train is scary.', answer: 'agree', options: ['agree', 'hate', 'ride'], translationTr: 'Sana katılıyorum. Korku tüneli korkutucu.', explanationTr: '"agree with" katılmaktır.' },
      { id: 'fb65-4', before: 'He thinks the carousel is', after: 'and slow.', answer: 'dull', options: ['dull', 'terrifying', 'exciting'], translationTr: 'Atlıkarıncanın sıkıcı ve yavaş olduğunu düşünüyor.', explanationTr: '"dull" sıkıcı/monoton demektir.' },
    ],
    listening: {
      title: 'Lunapark Gecesi',
      contextTr: 'Çocukların hangi oyuncakları sevdiğini ve bilet fiyatlarını dinle.',
      script: 'Welcome to Fun Fair! One token costs twenty liras. I love the roller coaster because it is thrilling and crazy! My little sister thinks it is terrifying, so she prefers the colorful carousel and the Ferris wheel!',
      scriptTr: 'Fun Fair’e hoş geldiniz! Bir jeton yirmi lira. Hız trenini seviyorum çünkü çok heyecanlı ve çılgınca! Küçük kız kardeşim onu korkunç buluyor, bu yüzden renkli atlıkarınca ve dönme dolabı tercih ediyor!',
      questions: [
        { id: 'lq65-1', question: 'Why does the sister prefer the carousel?', options: ['She finds the roller coaster terrifying', 'It is cheaper', 'She hates colors'], correctIndex: 0, explanationTr: 'Hız trenini korkunç buluyor.' },
        { id: 'lq65-2', question: 'How much is one token?', options: ['Ten liras', 'Twenty liras', 'Thirty liras'], correctIndex: 1, explanationTr: 'Bir jeton yirmi lira.' },
      ],
      orderTask: {
        id: 'lo65-1',
        audioText: 'I think bumper cars are fun.',
        translationTr: 'Bence çarpışan arabalar eğlencelidir.',
        words: ['fun.', 'are', 'cars', 'bumper', 'think', 'I'],
      },
    },
    speaking: [
      { id: 'sp65-1', sentence: 'The roller coaster is thrilling and fast.', translationTr: 'Hız treni heyecan verici ve hızlıdır.', phoneticTip: '"thrilling" → TRİ-ling.', focusWord: 'thrilling' },
      { id: 'sp65-2', sentence: 'I disagree. I think it is dull.', translationTr: 'Katılmıyorum. Bence sıkıcı.', phoneticTip: '"disagree" → dis-ı-GRİİ.', focusWord: 'disagree' },
      { id: 'sp65-3', sentence: 'Let’s buy tokens for the Ferris wheel.', translationTr: 'Dönme dolap için jeton alalım.', phoneticTip: '"wheel" → VİİL.', focusWord: 'wheel' },
      { id: 'sp65-4', sentence: 'I think bumper cars are amazing.', translationTr: 'Bence çarpışan arabalar harika.', phoneticTip: '"bumper" → BAM-pır.', focusWord: 'bumper' },
      { id: 'sp65-5', sentence: 'The ghost train is too frightening for me.', translationTr: 'Korku treni benim için fazla korkutucu.', phoneticTip: '"ghost" → GOST.', focusWord: 'ghost' },
    ],
    reading: {
      title: 'A Day at the Fairground',
      levelLabel: 'A1+',
      paragraphs: [
        'Every summer, a lively fair comes to our town with bright lights and happy music. The biggest attraction is the giant Ferris wheel.',
        'Brave teenagers stand in line for the ghost train and roller coaster, screaming with excitement! Younger children enjoy cotton candy and the slow carousel.',
        'What is your favorite ride at the fair?',
      ],
      glossary: [
        { word: 'fairground', tr: 'lunapark alanı' },
        { word: 'attraction', tr: 'ilgi çekici oyuncak' },
        { word: 'screaming', tr: 'çığlık atarak' },
        { word: 'cotton candy', tr: 'pamuk şeker' },
      ],
      questions: [
        { id: 'rq65-1', question: 'What is the biggest attraction?', options: ['The giant Ferris wheel', 'Cotton candy', 'The bus stop'], correctIndex: 0, explanationTr: 'Dev dönme dolap en büyük ilgi odağı.' },
        { id: 'rq65-2', question: 'What do younger children enjoy?', options: ['Ghost train', 'Cotton candy and carousel', 'Skyscrapers'], correctIndex: 1, explanationTr: 'Pamuk şeker ve yavaş atlıkarıncayı seviyorlar.' },
      ],
    },
    writing: {
      scramble: [
        { id: 'ws65-1', promptTr: 'Bence korku tüneli korkunç.', correctSentence: 'I think the ghost train is terrifying.', words: ['terrifying.', 'is', 'train', 'ghost', 'the', 'think', 'I'] },
        { id: 'ws65-2', promptTr: 'Sana katılmıyorum.', correctSentence: 'I disagree with you.', words: ['you.', 'with', 'disagree', 'I'] },
      ],
      translate: [
        { id: 'wt65-1', promptTr: 'Hız trenine binelim.', acceptedAnswers: ["Let's ride the roller coaster", "Let's get on the roller coaster"], hintEn: "Let's ride the r... coaster.", explanationTr: '"roller coaster" hız trenidir.' },
        { id: 'wt65-2', promptTr: 'Sana katılıyorum.', acceptedAnswers: ['I agree with you'], hintEn: 'I agree w... you.', explanationTr: '"agree with"' },
      ],
    },
    quiz: [
      { id: 'q65-1', question: 'A: I think bumper cars are dull.\nB: _____! I love them!', options: ['I agree', 'I disagree', 'Yes, they are', 'Me too'], correctIndex: 1, explanationTr: 'Sevdiği için katılmadığını ("I disagree!") söyler.' },
      { id: 'q65-2', question: 'Which word is similar to "boring"?', options: ['thrilling', 'dull', 'fun', 'fantastic'], correctIndex: 1, explanationTr: '"dull" sıkıcı demektir.' },
      { id: 'q65-3', question: 'You pay with a _____ at the fun fair.', options: ['token', 'cloud', 'flag', 'barn'], correctIndex: 0, explanationTr: 'Lunaparkta jeton ("token") kullanılır.' },
      { id: 'q65-4', question: 'You can see the whole city from the top of the _____.', options: ['bumper cars', 'Ferris wheel', 'ghost train', 'kiosk'], correctIndex: 1, explanationTr: 'Dönme dolaptan ("Ferris wheel") şehir görünür.' },
    ],
  },

  'g6-u6': {
    unitId: 'g6-u6',
    grammar: {
      summary: 'Mesleklerin görevlerini, çalışma tarihlerini ve "was / were" (Simple Past of be) yapısını öğreniyoruz.',
      rules: [
        {
          title: 'was / were (Geçmiş Zaman "olmak" fiili)',
          tone: 'indigo',
          explanation: 'Geçmişte nerede olduğumuzu veya birinin ne olduğunu söylerken I/He/She/It için "was", You/We/They için "were" kullanırız.',
          examples: [
            { en: 'My grandfather was a tailor in 1980.', tr: 'Dedem 1980’de terziydi.' },
            { en: 'Where were you yesterday? — I was at the clinic.', tr: 'Dün neredeydin? — Klinikteydim.' },
          ],
          tip: 'Tarih yıllarından önce "in" gelir: in 1998, in 2010.',
        },
      ],
      dialogue: {
        title: 'Meslekler ve Geçmiş',
        lines: [
          { speaker: 'Mert', en: 'What is your uncle’s occupation?', tr: 'Amcanın mesleği ne?' },
          { speaker: 'Ela', en: 'He is an architect. He designs modern bridges and houses.', tr: 'O bir mimar. Modern köprüler ve evler tasarlar.' },
          { speaker: 'Mert', en: 'Was he always an architect?', tr: 'Her zaman mimar mıydı?' },
          { speaker: 'Ela', en: 'No, he was a student in İzmir in 2012!', tr: 'Hayır, 2012’de İzmir’de öğrenciydi!' },
        ],
      },
    },
    vocabulary: [
      { id: 'v66-1', en: 'architect', tr: 'mimar', pronunciation: 'ar-ki-tekt', category: 'Meslek', exampleEn: 'An architect designs buildings.', exampleTr: 'Mimar bina tasarlar.' },
      { id: 'v66-2', en: 'tailor', tr: 'terzi', pronunciation: 'tey-lır', category: 'Meslek', exampleEn: 'A tailor sews clothes.', exampleTr: 'Terzi kıyafet diker.' },
      { id: 'v66-3', en: 'mechanic', tr: 'tamirci', pronunciation: 'mı-ke-nik', category: 'Meslek', exampleEn: 'A mechanic repairs cars.', exampleTr: 'Tamirci araba tamir eder.' },
      { id: 'v66-4', en: 'lawyer', tr: 'avukat', pronunciation: 'loo-yır', category: 'Meslek', exampleEn: 'A lawyer defends people.', exampleTr: 'Avukat insanları savunur.' },
      { id: 'v66-5', en: 'hairdresser', tr: 'kuaför', pronunciation: 'her-dre-sır', category: 'Meslek', exampleEn: 'She cuts hair.', exampleTr: 'Saç keser.' },
      { id: 'v66-6', en: 'dentist', tr: 'diş hekimi', pronunciation: 'den-tist', category: 'Meslek', exampleEn: 'The dentist checks teeth.', exampleTr: 'Dişçi dişleri kontrol eder.' },
      { id: 'v66-7', en: 'waiter / waitress', tr: 'garson', pronunciation: 'vey-tır / vey-trıs', category: 'Meslek', exampleEn: 'Serves food and drinks.', exampleTr: 'Yemek ve içecek servis eder.' },
      { id: 'v66-8', en: 'repair', tr: 'tamir etmek', pronunciation: 'ri-per', category: 'Fiil', exampleEn: 'Repair a broken bike.', exampleTr: 'Bozuk bisikleti tamir et.' },
      { id: 'v66-9', en: 'design', tr: 'tasarlamak', pronunciation: 'di-zayn', category: 'Fiil', exampleEn: 'Design a safe house.', exampleTr: 'Güvenli bir ev tasarla.' },
      { id: 'v66-10', en: 'born', tr: 'doğmuş', pronunciation: 'born', category: 'Geçmiş', exampleEn: 'I was born in 2014.', exampleTr: '2014’te doğdum.' },
    ],
    matching: [
      { id: 'm66-1', left: 'architect', right: 'mimar' },
      { id: 'm66-2', left: 'tailor', right: 'terzi' },
      { id: 'm66-3', left: 'mechanic', right: 'tamirci' },
      { id: 'm66-4', left: 'lawyer', right: 'avukat' },
      { id: 'm66-5', left: 'repair', right: 'tamir etmek' },
      { id: 'm66-6', left: 'design', right: 'tasarlamak' },
    ],
    fillInBlanks: [
      { id: 'fb66-1', before: 'I', after: 'born in Ankara in 2013.', answer: 'was', options: ['was', 'were', 'am'], translationTr: '2013’te Ankara’da doğdum.', explanationTr: '"I" öznesiyle geçmiş zamanda "was" kullanılır.' },
      { id: 'fb66-2', before: 'A', after: 'repairs cars and buses.', answer: 'mechanic', options: ['mechanic', 'tailor', 'dentist'], translationTr: 'Tamirci araba ve otobüs tamir eder.', explanationTr: 'Tamirci = "mechanic".' },
      { id: 'fb66-3', before: 'A', after: 'sews fabric and designs dresses.', answer: 'tailor', options: ['tailor', 'lawyer', 'architect'], translationTr: 'Terzi kumaş diker ve elbise tasarlar.', explanationTr: 'Terzi = "tailor".' },
      { id: 'fb66-4', before: 'Where', after: 'you yesterday afternoon?', answer: 'were', options: ['was', 'were', 'are'], translationTr: 'Dün öğleden sonra neredeydin?', explanationTr: '"you" öznesiyle "were" kullanılır.' },
    ],
    listening: {
      title: 'Ailemin Meslek Hikayesi',
      contextTr: 'Aile üyelerinin mesleklerini ve doğum tarihlerini dinle.',
      script: 'Hi! My grandmother was born in 1955. She was a talented tailor and sewed beautiful coats! My mother is a dentist, and my dad is a mechanic. They were both born in Konya!',
      scriptTr: 'Selam! Büyükannem 1955’te doğdu. Yetenekli bir terziydi ve güzel paltolar dikerdi! Annem diş hekimi ve babam tamirci. İkisi de Konya’da doğdu!',
      questions: [
        { id: 'lq66-1', question: 'What was the grandmother’s job?', options: ['Dentist', 'Tailor', 'Lawyer'], correctIndex: 1, explanationTr: 'Büyükanne yetenekli bir terziydi.' },
        { id: 'lq66-2', question: 'When was the grandmother born?', options: ['In 1955', 'In 1985', 'In 2005'], correctIndex: 0, explanationTr: '1955’te doğdu.' },
      ],
      orderTask: {
        id: 'lo66-1',
        audioText: 'An architect designs safe buildings.',
        translationTr: 'Mimar güvenli binalar tasarlar.',
        words: ['buildings.', 'safe', 'designs', 'architect', 'An'],
      },
    },
    speaking: [
      { id: 'sp66-1', sentence: 'I was born in two thousand and fourteen.', translationTr: '2014’te doğdum.', phoneticTip: '"born" → BORN.', focusWord: 'born' },
      { id: 'sp66-2', sentence: 'An architect designs houses and bridges.', translationTr: 'Mimar ev ve köprü tasarlar.', phoneticTip: '"architect" → AR-ki-tekt.', focusWord: 'architect' },
      { id: 'sp66-3', sentence: 'A mechanic repairs broken cars.', translationTr: 'Tamirci bozuk arabaları tamir eder.', phoneticTip: '"mechanic" → mı-KE-nik.', focusWord: 'mechanic' },
      { id: 'sp66-4', sentence: 'A tailor sews dresses and suits.', translationTr: 'Terzi elbise ve takım diker.', phoneticTip: '"tailor" → TEY-lır.', focusWord: 'tailor' },
      { id: 'sp66-5', sentence: 'Where did you grow up?', translationTr: 'Nerede büyüdün?', phoneticTip: '"grow" → GRO.', focusWord: 'grow' },
    ],
    reading: {
      title: 'Jobs That Build Our World',
      levelLabel: 'A1+',
      paragraphs: [
        'Every occupation solves a real problem! Architects draw plans for safe schools, libraries, and homes.',
        'Lawyers defend people’s rights in court, while mechanics keep our vehicles running smoothly on the roads.',
        'My sister was afraid of dentists when she was young, but now she wants to become a caring dentist herself!',
      ],
      glossary: [
        { word: 'occupation', tr: 'meslek' },
        { word: 'defend', tr: 'savunmak' },
        { word: 'court', tr: 'mahkeme' },
        { word: 'smoothly', tr: 'sorunsuzca' },
      ],
      questions: [
        { id: 'rq66-1', question: 'Who defends people’s rights in court?', options: ['Architects', 'Lawyers', 'Waiters'], correctIndex: 1, explanationTr: 'Avukatlar ("lawyers") mahkemede hakları savunur.' },
        { id: 'rq66-2', question: 'What does the sister want to become now?', options: ['A dentist', 'A mechanic', 'A tailor'], correctIndex: 0, explanationTr: 'Şimdi şefkatli bir diş hekimi olmak istiyor.' },
      ],
    },
    writing: {
      scramble: [
        { id: 'ws66-1', promptTr: 'Dün okuldaydım.', correctSentence: 'I was at school yesterday.', words: ['yesterday.', 'school', 'at', 'was', 'I'] },
        { id: 'ws66-2', promptTr: 'O bir avukattır.', correctSentence: 'She is a lawyer.', words: ['lawyer.', 'a', 'is', 'She'] },
      ],
      translate: [
        { id: 'wt66-1', promptTr: 'Dedem bir terziydi.', acceptedAnswers: ['My grandfather was a tailor', 'My grandpa was a tailor'], hintEn: 'My grandfather w... a tailor.', explanationTr: 'Geçmiş zaman: was.' },
        { id: 'wt66-2', promptTr: 'Dün neredeydin?', acceptedAnswers: ['Where were you yesterday'], hintEn: 'Where w... you yesterday?', explanationTr: '"you" ile "were" kullanılır.' },
      ],
    },
    quiz: [
      { id: 'q66-1', question: 'A person who cuts and styles hair is a _____.', options: ['hairdresser', 'mechanic', 'lawyer', 'tailor'], correctIndex: 0, explanationTr: 'Kuaför = "hairdresser".' },
      { id: 'q66-2', question: 'My parents _____ in İzmir last week.', options: ['was', 'were', 'is', 'am'], correctIndex: 1, explanationTr: 'Çoğul özne ("parents") için "were" kullanılır.' },
      { id: 'q66-3', question: 'An architect _____ bridges and buildings.', options: ['sews', 'repairs', 'designs', 'defends'], correctIndex: 2, explanationTr: 'Mimar tasarlar ("designs").' },
      { id: 'q66-4', question: 'I _____ born in May 2014.', options: ['am', 'was', 'were', 'be'], correctIndex: 1, explanationTr: 'Doğum ifadesi her zaman "was born" şeklindedir.' },
    ],
  },

  'g6-u7': {
    unitId: 'g6-u7',
    grammar: {
      summary: 'Geçmiş zamanda (Simple Past Tense) tatil anılarımızı anlatmayı ve düzenli/düzensiz fiilleri kullanmayı öğreniyoruz.',
      rules: [
        {
          title: 'Simple Past Tense (Geçmiş Zaman)',
          tone: 'sky',
          explanation: 'Geçmişte olup bitmiş tatil anılarını anlatırken düzenli fiillere "-ed" (visited, stayed, climbed) ekleriz; düzensiz fiiller değişir (go → went, swim → swam, see → saw).',
          examples: [
            { en: 'We stayed in a tent and climbed a mountain.', tr: 'Çadırda kaldık ve bir dağa tırmandık.' },
            { en: 'Did you swim in the sea? — Yes, I did!', tr: 'Denizde yüzdün mü? — Evet!' },
          ],
          tip: 'Soru ("Did you go...?") ve olumsuz ("I didn’t go...") cümlelerde fiil 1. (yalın) haline döner!',
        },
      ],
      dialogue: {
        title: 'Yaz Tatili Anıları',
        lines: [
          { speaker: 'Ada', en: 'Where did you go on holiday?', tr: 'Tatilde nereye gittin?' },
          { speaker: 'Tuna', en: 'I went to Fethiye! I learned diving and swam every day.', tr: 'Fethiye’ye gittim! Dalış öğrendim ve her gün yüzdüm.' },
          { speaker: 'Ada', en: 'Did you try paragliding?', tr: 'Yamaç paraşütü denedin mi?' },
          { speaker: 'Tuna', en: 'No, I didn’t, but I walked in the forest!', tr: 'Hayır denemedim ama ormanda yürüdüm!' },
        ],
      },
    },
    vocabulary: [
      { id: 'v67-1', en: 'sightseeing', tr: 'gezip görme / şehir turu', pronunciation: 'sayt-sii-ing', category: 'Tatil', exampleEn: 'We went sightseeing.', exampleTr: 'Şehir turuna çıktık.' },
      { id: 'v67-2', en: 'skiing', tr: 'kayak yapma', pronunciation: 'skii-ing', category: 'Tatil', exampleEn: 'Try skiing in Uludağ.', exampleTr: 'Uludağ’da kayak dene.' },
      { id: 'v67-3', en: 'tent', tr: 'çadır', pronunciation: 'tent', category: 'Kamp', exampleEn: 'Stay in a tent.', exampleTr: 'Çadırda kal.' },
      { id: 'v67-4', en: 'climb', tr: 'tırmanmak', pronunciation: 'klaym', category: 'Fiil', exampleEn: 'We climbed a hill.', exampleTr: 'Bir tepeye tırmandık.' },
      { id: 'v67-5', en: 'pick fruit', tr: 'meyve toplamak', pronunciation: 'pik fruut', category: 'Etkinlik', exampleEn: 'I picked fresh apples.', exampleTr: 'Taze elmalar topladım.' },
      { id: 'v67-6', en: 'lake / river', tr: 'göl / nehir', pronunciation: 'leyk / ri-vır', category: 'Doğa', exampleEn: 'Sailed on the lake.', exampleTr: 'Gölde tekne sürdük.' },
      { id: 'v67-7', en: 'seaside', tr: 'deniz kenarı', pronunciation: 'sii-sayd', category: 'Tatil', exampleEn: 'Holiday by the seaside.', exampleTr: 'Deniz kenarında tatil.' },
      { id: 'v67-8', en: 'went (go)', tr: 'gitti (geçmiş hal)', pronunciation: 'vent', category: 'Fiil', exampleEn: 'We went to Bodrum.', exampleTr: 'Bodrum’a gittik.' },
      { id: 'v67-9', en: 'swam (swim)', tr: 'yüzdü (geçmiş hal)', pronunciation: 'svem', category: 'Fiil', exampleEn: 'She swam in the pool.', exampleTr: 'Havuzda yüzdü.' },
      { id: 'v67-10', en: 'visited', tr: 'ziyaret etti', pronunciation: 'vi-zi-tıd', category: 'Fiil', exampleEn: 'Visited ancient places.', exampleTr: 'Tarihi yerleri ziyaret etti.' },
    ],
    matching: [
      { id: 'm67-1', left: 'sightseeing', right: 'gezip görme' },
      { id: 'm67-2', left: 'seaside', right: 'deniz kenarı' },
      { id: 'm67-3', left: 'pick fruit', right: 'meyve toplamak' },
      { id: 'm67-4', left: 'went', right: 'gitti (go)' },
      { id: 'm67-5', left: 'swam', right: 'yüzdü (swim)' },
      { id: 'm67-6', left: 'tent', right: 'çadır' },
    ],
    fillInBlanks: [
      { id: 'fb67-1', before: 'Last summer, we', after: 'to Antalya.', answer: 'went', options: ['go', 'went', 'going'], translationTr: 'Geçen yaz Antalya’ya gittik.', explanationTr: '"go" fiilinin geçmiş hali "went"tir.' },
      { id: 'fb67-2', before: 'Did you', after: 'ancient museums?', answer: 'visit', options: ['visit', 'visited', 'visiting'], translationTr: 'Tarihi müzeleri ziyaret ettin mi?', explanationTr: '"Did" sorusunda fiil yalın haldedir.' },
      { id: 'fb67-3', before: 'We', after: 'in a tent near the lake.', answer: 'stayed', options: ['stay', 'stayed', 'staying'], translationTr: 'Göl kenarında çadırda kaldık.', explanationTr: 'Düzenli fiil: "stay → stayed".' },
      { id: 'fb67-4', before: 'She didn’t', after: 'skiing because it was warm.', answer: 'try', options: ['try', 'tried', 'trying'], translationTr: 'Hava ılık olduğu için kayağı denemedi.', explanationTr: '"didn’t" sonrası fiil yalın haldedir.' },
    ],
    listening: {
      title: 'Karadeniz ve Ege Tatilim',
      contextTr: 'Geçen yaz yapılan etkinlikleri dinle.',
      script: 'Last August, I spent a week in Kapadokya and a week by the seaside! In Kapadokya, we went sightseeing and saw colorful hot air balloons. By the seaside, I learned swimming and built sandcastles!',
      scriptTr: 'Geçen ağustosta bir hafta Kapadokya’da ve bir hafta deniz kenarında geçirdim! Kapadokya’da şehir turu yaptık ve renkli sıcak hava balonlarını gördük. Deniz kenarında yüzmeyi öğrendim ve kumdan kaleler yaptım!',
      questions: [
        { id: 'lq67-1', question: 'What did the speaker see in Kapadokya?', options: ['Hot air balloons', 'Skiers', 'Snowmen'], correctIndex: 0, explanationTr: 'Renkli sıcak hava balonlarını gördü.' },
        { id: 'lq67-2', question: 'What did he learn by the seaside?', options: ['Skiing', 'Swimming', 'Climbing'], correctIndex: 1, explanationTr: 'Yüzmeyi öğrendi.' },
      ],
      orderTask: {
        id: 'lo67-1',
        audioText: 'We visited ancient places last summer.',
        translationTr: 'Geçen yaz tarihi yerleri ziyaret ettik.',
        words: ['summer.', 'last', 'places', 'ancient', 'visited', 'We'],
      },
    },
    speaking: [
      { id: 'sp67-1', sentence: 'We stayed in a tent near the lake.', translationTr: 'Göl kenarında çadırda kaldık.', phoneticTip: '"stayed" → STEYD.', focusWord: 'stayed' },
      { id: 'sp67-2', sentence: 'I learned skiing last winter.', translationTr: 'Geçen kış kayak yapmayı öğrendim.', phoneticTip: '"skiing" → SKİİ-ing.', focusWord: 'skiing' },
      { id: 'sp67-3', sentence: 'Did you enjoy your summer holiday?', translationTr: 'Yaz tatilinden keyif aldın mı?', phoneticTip: '"holiday" → HA-lı-dey.', focusWord: 'holiday' },
      { id: 'sp67-4', sentence: 'We climbed high mountains and took photos.', translationTr: 'Yüksek dağlara tırmandık ve fotoğraf çektik.', phoneticTip: '"climbed" → KLAYMD.', focusWord: 'climbed' },
      { id: 'sp67-5', sentence: 'Yesterday I visited my grandparents.', translationTr: 'Dün büyükanne ve büyükbabamı ziyaret ettim.', phoneticTip: '"visited" → Vİ-zi-tıd.', focusWord: 'visited' },
    ],
    reading: {
      title: 'A Postcard from Marmaris',
      levelLabel: 'A1+',
      paragraphs: [
        'Dear Ece, I arrived in Marmaris on Monday! Yesterday, we sailed on a boat and swam in turquoise water.',
        'In the afternoon, we went sightseeing in the old town and picked fresh oranges from my uncle’s garden.',
        'Wish you were here! Love, Zeynep.',
      ],
      glossary: [
        { word: 'postcard', tr: 'kartpostal' },
        { word: 'sailed', tr: 'tekneyle açıldık' },
        { word: 'turquoise', tr: 'turkuaz' },
        { word: 'old town', tr: 'eski şehir' },
      ],
      questions: [
        { id: 'rq67-1', question: 'Where did Zeynep go?', options: ['Marmaris', 'Uludağ', 'Kars'], correctIndex: 0, explanationTr: 'Marmaris’e gitti.' },
        { id: 'rq67-2', question: 'What fruit did she pick?', options: ['Apples', 'Fresh oranges', 'Grapes'], correctIndex: 1, explanationTr: 'Amcasının bahçesinden taze portakal topladı.' },
      ],
    },
    writing: {
      scramble: [
        { id: 'ws67-1', promptTr: 'Geçen yaz yüzdük.', correctSentence: 'We swam last summer.', words: ['summer.', 'last', 'swam', 'We'] },
        { id: 'ws67-2', promptTr: 'Dağa tırmandın mı?', correctSentence: 'Did you climb the mountain?', words: ['mountain?', 'the', 'climb', 'you', 'Did'] },
      ],
      translate: [
        { id: 'wt67-1', promptTr: 'Köye gittim.', acceptedAnswers: ['I went to the village'], hintEn: 'I went to the v...', explanationTr: '"go" → "went".' },
        { id: 'wt67-2', promptTr: 'Çadırda kalmadık.', acceptedAnswers: ["We didn't stay in a tent", 'We did not stay in a tent'], hintEn: "We didn't s... in a tent.", explanationTr: '"didn’t" + yalın fiil.' },
      ],
    },
    quiz: [
      { id: 'q67-1', question: 'Yesterday, I _____ a lot of photos at the seaside.', options: ['take', 'took', 'taking', 'takes'], correctIndex: 1, explanationTr: '"take" fiilinin geçmiş hali "took"tur.' },
      { id: 'q67-2', question: 'A: Did she climb the tree?\nB: No, she _____.', options: ["doesn't", "wasn't", "didn't", "can't"], correctIndex: 2, explanationTr: '"Did" sorusuna "didn’t" ile cevap verilir.' },
      { id: 'q67-3', question: 'Visiting famous historical places is called _____.', options: ['skiing', 'sightseeing', 'camping', 'picking'], correctIndex: 1, explanationTr: 'Tarihi yerleri gezmek = "sightseeing".' },
      { id: 'q67-4', question: 'They stayed in a _____ in the forest.', options: ['tent', 'lake', 'plane', 'fruit'], correctIndex: 0, explanationTr: 'Ormanda çadırda ("tent") kalınır.' },
    ],
  },

  'g6-u8': {
    unitId: 'g6-u8',
    grammar: {
      summary: 'Kitap türlerini, kütüphane kelimelerini, yer edatlarını ve geçmiş zamanda okuduğumuz kitapları ("I borrowed a novel") anlatmayı öğreniyoruz.',
      rules: [
        {
          title: 'Yer Edatları & Simple Past Kitap Eylemleri',
          tone: 'indigo',
          explanation: 'Eşyaların yerini "next to, in front of, behind, between, under" ile söyleriz. Kitap ödünç alırken "borrow", ödünç verirken "lend" kullanırız.',
          examples: [
            { en: 'The dictionary is between the atlas and the novel.', tr: 'Sözlük atlas ile romanın arasındadır.' },
            { en: 'I borrowed an e-book from the library yesterday.', tr: 'Dün kütüphaneden e-kitap ödünç aldım.' },
          ],
        },
      ],
      dialogue: {
        title: 'Kütüphanede',
        lines: [
          { speaker: 'Beren', en: 'Excuse me, where is the poetry section?', tr: 'Affedersiniz, şiir bölümü nerede?' },
          { speaker: 'Librarian', en: 'It is behind the magazines and next to the dictionaries.', tr: 'Dergilerin arkasında ve sözlüklerin bitişiğinde.' },
          { speaker: 'Beren', en: 'Thank you! I want to borrow a poetry book.', tr: 'Teşekkürler! Bir şiir kitabı ödünç almak istiyorum.' },
        ],
      },
    },
    vocabulary: [
      { id: 'v68-1', en: 'novel', tr: 'roman', pronunciation: 'na-vıl', category: 'Kitap', exampleEn: 'I finished a long novel.', exampleTr: 'Uzun bir roman bitirdim.' },
      { id: 'v68-2', en: 'dictionary', tr: 'sözlük', pronunciation: 'dik-şı-ne-ri', category: 'Kitap', exampleEn: 'Look up words in a dictionary.', exampleTr: 'Kelimelere sözlükten bak.' },
      { id: 'v68-3', en: 'magazine', tr: 'dergi', pronunciation: 'me-gı-ziin', category: 'Kitap', exampleEn: 'A science magazine.', exampleTr: 'Bir bilim dergisi.' },
      { id: 'v68-4', en: 'poetry', tr: 'şiir', pronunciation: 'po-ı-tri', category: 'Kitap', exampleEn: 'I love poetry books.', exampleTr: 'Şiir kitaplarını severim.' },
      { id: 'v68-5', en: 'author', tr: 'yazar', pronunciation: 'oo-tır', category: 'Kişi', exampleEn: 'Who is the author?', exampleTr: 'Yazar kim?' },
      { id: 'v68-6', en: 'bookshelf', tr: 'kitaplık rafı', pronunciation: 'buk-şelf', category: 'Eşya', exampleEn: 'On the bookshelf.', exampleTr: 'Kitaplık rafında.' },
      { id: 'v68-7', en: 'borrow', tr: 'ödünç almak', pronunciation: 'ba-rov', category: 'Fiil', exampleEn: 'Borrow a book.', exampleTr: 'Kitap ödünç al.' },
      { id: 'v68-8', en: 'lend', tr: 'ödünç vermek', pronunciation: 'lend', category: 'Fiil', exampleEn: 'Lend me your pen.', exampleTr: 'Kalemini ödünç ver.' },
      { id: 'v68-9', en: 'look up', tr: 'sözlükten bakmak', pronunciation: 'luk ap', category: 'Fiil', exampleEn: 'Look up new words.', exampleTr: 'Yeni kelimelere bak.' },
      { id: 'v68-10', en: 'bookworm', tr: 'kitap kurdu', pronunciation: 'buk-vörm', category: 'Kişi', exampleEn: 'She is a real bookworm!', exampleTr: 'Gerçek bir kitap kurdu!' },
    ],
    matching: [
      { id: 'm68-1', left: 'novel', right: 'roman' },
      { id: 'm68-2', left: 'dictionary', right: 'sözlük' },
      { id: 'm68-3', left: 'author', right: 'yazar' },
      { id: 'm68-4', left: 'borrow', right: 'ödünç almak' },
      { id: 'm68-5', left: 'lend', right: 'ödünç vermek' },
      { id: 'm68-6', left: 'bookworm', right: 'kitap kurdu' },
    ],
    fillInBlanks: [
      { id: 'fb68-1', before: 'I use a', after: 'to look up unknown words.', answer: 'dictionary', options: ['dictionary', 'novel', 'magazine'], translationTr: 'Bilmediğim kelimelere bakmak için sözlük kullanırım.', explanationTr: 'Kelime anlamına sözlükten ("dictionary") bakılır.' },
      { id: 'fb68-2', before: 'Who is the', after: 'of this story?', answer: 'author', options: ['author', 'bookshelf', 'library'], translationTr: 'Bu hikayenin yazarı kim?', explanationTr: '"author" yazar demektir.' },
      { id: 'fb68-3', before: 'Can you', after: 'me your e-book reader?', answer: 'lend', options: ['lend', 'borrow', 'look'], translationTr: 'Bana e-kitap okuyucunu ödünç verir misin?', explanationTr: 'Birinden sana vermesini isterken "lend" kullanılır.' },
      { id: 'fb68-4', before: 'The novel is', after: 'the bookshelf.', answer: 'on', options: ['on', 'between', 'under'], translationTr: 'Roman kitaplık rafının üstünde.', explanationTr: 'Rafın üzerinde = "on the bookshelf".' },
    ],
    listening: {
      title: 'Kitap Kurdu Arkadaşım',
      contextTr: 'Konuşmacının kütüphane gününü dinle.',
      script: 'Hi! I am a real bookworm. Yesterday, I went to the library and borrowed a mystery novel and a science magazine. When I didn’t know a word, I looked it up in my English dictionary. Reading opens new worlds!',
      scriptTr: 'Selam! Ben gerçek bir kitap kurduyum. Dün kütüphaneye gittim ve bir gizem romanı ile bilim dergisi ödünç aldım. Bir kelimeyi bilmediğimde İngilizce sözlüğümden baktım. Okumak yeni dünyalar açar!',
      questions: [
        { id: 'lq68-1', question: 'What did the speaker borrow?', options: ['A novel and a magazine', 'A poetry book', 'An atlas'], correctIndex: 0, explanationTr: 'Gizem romanı ve bilim dergisi ödünç aldı.' },
        { id: 'lq68-2', question: 'What did he use for unknown words?', options: ['A dictionary', 'A newspaper', 'A poster'], correctIndex: 0, explanationTr: 'İngilizce sözlüğünü kullandı.' },
      ],
      orderTask: {
        id: 'lo68-1',
        audioText: 'I borrowed a novel from the library.',
        translationTr: 'Kütüphaneden bir roman ödünç aldım.',
        words: ['library.', 'the', 'from', 'novel', 'a', 'borrowed', 'I'],
      },
    },
    speaking: [
      { id: 'sp68-1', sentence: 'Look up new words in a dictionary.', translationTr: 'Yeni kelimelere sözlükten bak.', phoneticTip: '"dictionary" → DİK-şı-ne-ri.', focusWord: 'dictionary' },
      { id: 'sp68-2', sentence: 'Who is your favorite author?', translationTr: 'En sevdiğin yazar kim?', phoneticTip: '"author" → OO-tır.', focusWord: 'author' },
      { id: 'sp68-3', sentence: 'The magazine is on the bookshelf.', translationTr: 'Dergi kitaplık rafında.', phoneticTip: '"magazine" → me-gı-ZİİN.', focusWord: 'magazine' },
      { id: 'sp68-4', sentence: 'I borrowed a novel from the library.', translationTr: 'Kütüphaneden bir roman ödünç aldım.', phoneticTip: '"borrowed" → BA-rovd.', focusWord: 'borrowed' },
      { id: 'sp68-5', sentence: 'She reads e-books on her tablet.', translationTr: 'O, tabletinde e-kitap okur.', phoneticTip: '"tablet" → TEB-lıt.', focusWord: 'tablet' },
    ],
    reading: {
      title: 'The Quiet Corner',
      levelLabel: 'A1+',
      paragraphs: [
        'In my bedroom, there is a cozy reading corner next to the window. My tall bookshelf is full of novels, short stories, and science magazines.',
        'Last night, I read thirty pages of an adventure book by my favorite author. Sometimes I lend books to my classmates and borrow new ones from them.',
        'Every book teaches us something valuable!',
      ],
      glossary: [
        { word: 'corner', tr: 'köşe' },
        { word: 'adventure', tr: 'macera' },
        { word: 'valuable', tr: 'değerli' },
      ],
      questions: [
        { id: 'rq68-1', question: 'Where is the reading corner?', options: ['Next to the window', 'In the kitchen', 'At the mall'], correctIndex: 0, explanationTr: 'Pencerenin yanında.' },
        { id: 'rq68-2', question: 'What does the writer do with classmates?', options: ['Lends and borrows books', 'Plays football', 'Sells magazines'], correctIndex: 0, explanationTr: 'Sınıf arkadaşlarıyla kitap ödünç alıp veriyor.' },
      ],
    },
    writing: {
      scramble: [
        { id: 'ws68-1', promptTr: 'Dün bir şiir kitabı okudum.', correctSentence: 'I read a poetry book yesterday.', words: ['yesterday.', 'book', 'poetry', 'a', 'read', 'I'] },
        { id: 'ws68-2', promptTr: 'Bu kitap kime ait?', correctSentence: 'Who is the author of this book?', words: ['book?', 'this', 'of', 'author', 'the', 'is', 'Who'] },
      ],
      translate: [
        { id: 'wt68-1', promptTr: 'Kitaplığım penceremin yanında.', acceptedAnswers: ['My bookshelf is next to the window', 'My bookcase is next to the window'], hintEn: 'My bookshelf is next to ...', explanationTr: '"next to" bitişiğinde demektir.' },
        { id: 'wt68-2', promptTr: 'O bir kitap kurdu.', acceptedAnswers: ['She is a bookworm', 'He is a bookworm'], hintEn: 'She is a b...', explanationTr: '"bookworm" kitap kurdudur.' },
      ],
    },
    quiz: [
      { id: 'q68-1', question: 'I want to find the meaning of "brave". I need a _____.', options: ['novel', 'dictionary', 'magazine', 'poem'], correctIndex: 1, explanationTr: 'Anlam bulmak için sözlük ("dictionary") gerekir.' },
      { id: 'q68-2', question: 'Opposite of "borrow":', options: ['read', 'lend', 'find', 'look'], correctIndex: 1, explanationTr: 'Ödünç almanın zıttı ödünç vermektir ("lend").' },
      { id: 'q68-3', question: 'The person who writes books is an _____.', options: ['author', 'architect', 'actor', 'mechanic'], correctIndex: 0, explanationTr: 'Yazar = "author".' },
      { id: 'q68-4', question: 'The atlas is _____ the dictionary and the novel.', options: ['on', 'in', 'between', 'under'], correctIndex: 2, explanationTr: 'İki nesne + "and" → "between".' },
    ],
  },

  'g6-u9': {
    unitId: 'g6-u9',
    grammar: {
      summary: 'Çevre sorunlarını ve gezegenimizi korumak için önerilerimizi ("should / shouldn’t") ve neden-sonuç cümlelerini öğreniyoruz.',
      rules: [
        {
          title: 'Gezegeni Korumak İçin should / shouldn’t',
          tone: 'emerald',
          explanation: 'Geri dönüşüm, enerji tasarrufu ve kirliliği önleme önerilerinde "should / shouldn’t + V1" kullanırız.',
          examples: [
            { en: 'We should recycle paper, plastic, and glass.', tr: 'Kağıt, plastik ve camı geri dönüştürmeliyiz.' },
            { en: 'You shouldn’t waste water or throw rubbish on the ground.', tr: 'Suyu israf etmemeli ve yere çöp atmamalısın.' },
          ],
        },
      ],
      dialogue: {
        title: 'Yeşil Okul Projesi',
        lines: [
          { speaker: 'Efe', en: 'How can we save energy at home?', tr: 'Evde nasıl enerji tasarrufu yapabiliriz?' },
          { speaker: 'Maya', en: 'We should unplug devices and turn off the lights!', tr: 'Cihazların fişini çekmeli ve ışıkları kapatmalıyız!' },
          { speaker: 'Efe', en: 'And we shouldn’t waste water while brushing our teeth.', tr: 'Ve dişlerimizi fırçalarken suyu israf etmemeliyiz.' },
        ],
      },
    },
    vocabulary: [
      { id: 'v69-1', en: 'recycle', tr: 'geri dönüştürmek', pronunciation: 'rii-say-kıl', category: 'Çevre', exampleEn: 'Recycle plastic bottles.', exampleTr: 'Plastik şişeleri geri dönüştür.' },
      { id: 'v69-2', en: 'rubbish / garbage', tr: 'çöp', pronunciation: 'ra-biş / gar-bic', category: 'Çevre', exampleEn: 'Put rubbish in the bin.', exampleTr: 'Çöpü kutuya at.' },
      { id: 'v69-3', en: 'unplug', tr: 'fişi çekmek', pronunciation: 'an-plag', category: 'Eylem', exampleEn: 'Unplug the TV.', exampleTr: 'Televizyonun fişini çek.' },
      { id: 'v69-4', en: 'turn off', tr: 'kapatmak (ışık/musluk)', pronunciation: 'törn of', category: 'Eylem', exampleEn: 'Turn off the tap.', exampleTr: 'Musluğu kapat.' },
      { id: 'v69-5', en: 'waste', tr: 'israf etmek', pronunciation: 'veyst', category: 'Eylem', exampleEn: 'Don’t waste electricity.', exampleTr: 'Elektriği israf etme.' },
      { id: 'v69-6', en: 'pollution', tr: 'kirlilik', pronunciation: 'pı-luu-şın', category: 'Sorun', exampleEn: 'Stop air pollution.', exampleTr: 'Hava kirliliğini durdur.' },
      { id: 'v69-7', en: 'global warming', tr: 'küresel ısınma', pronunciation: 'glo-bıl vor-ming', category: 'Sorun', exampleEn: 'Global warming harms ice.', exampleTr: 'Küresel ısınma buzlara zarar verir.' },
      { id: 'v69-8', en: 'environment', tr: 'çevre', pronunciation: 'in-vay-rın-mınt', category: 'Çevre', exampleEn: 'Protect the environment.', exampleTr: 'Çevreyi koru.' },
      { id: 'v69-9', en: 'harm', tr: 'zarar vermek', pronunciation: 'harm', category: 'Eylem', exampleEn: 'Smoke harms animals.', exampleTr: 'Duman hayvanlara zarar verir.' },
      { id: 'v69-10', en: 'eco-friendly', tr: 'çevre dostu', pronunciation: 'ii-ko frend-li', category: 'Sıfat', exampleEn: 'Use eco-friendly bags.', exampleTr: 'Çevre dostu çantalar kullan.' },
    ],
    matching: [
      { id: 'm69-1', left: 'recycle', right: 'geri dönüştürmek' },
      { id: 'm69-2', left: 'unplug', right: 'fişi çekmek' },
      { id: 'm69-3', left: 'waste', right: 'israf etmek' },
      { id: 'm69-4', left: 'pollution', right: 'kirlilik' },
      { id: 'm69-5', left: 'global warming', right: 'küresel ısınma' },
      { id: 'm69-6', left: 'eco-friendly', right: 'çevre dostu' },
    ],
    fillInBlanks: [
      { id: 'fb69-1', before: 'We should', after: 'electrical devices when not in use.', answer: 'unplug', options: ['unplug', 'waste', 'harm'], translationTr: 'Kullanılmayan elektrikli cihazların fişini çekmeliyiz.', explanationTr: '"unplug" fişten çekmektir.' },
      { id: 'fb69-2', before: 'We shouldn’t', after: 'water or energy.', answer: 'waste', options: ['waste', 'recycle', 'save'], translationTr: 'Suyu veya enerjiyi israf etmemeliyiz.', explanationTr: '"waste" israf etmektir.' },
      { id: 'fb69-3', before: 'Put your', after: 'into the recycling bin.', answer: 'rubbish', options: ['rubbish', 'pollution', 'warming'], translationTr: 'Çöpünü geri dönüşüm kutusuna at.', explanationTr: '"rubbish" çöp demektir.' },
      { id: 'fb69-4', before: 'Factories cause air and water', after: '.', answer: 'pollution', options: ['pollution', 'plants', 'trees'], translationTr: 'Fabrikalar hava ve su kirliliğine neden olur.', explanationTr: '"pollution" kirliliktir.' },
    ],
    listening: {
      title: 'Gezegenimizi Kurtaralım',
      contextTr: 'Üç basit çevre önerisini dinle.',
      script: 'Our Earth needs our help! First, we should recycle plastic, paper, and glass instead of throwing them away. Second, use public transportation or ride bikes to stop air pollution. Third, plant more trees and never waste water!',
      scriptTr: 'Dünyamızın yardımımıza ihtiyacı var! İlk olarak plastik, kağıt ve camı çöpe atmak yerine geri dönüştürmeliyiz. İkinci olarak hava kirliliğini durdurmak için toplu taşıma kullanın veya bisiklete binin. Üçüncü olarak daha fazla ağaç dikin ve suyu asla israf etmeyin!',
      questions: [
        { id: 'lq69-1', question: 'How can we stop air pollution?', options: ['Drive big cars', 'Use public transportation or bikes', 'Waste electricity'], correctIndex: 1, explanationTr: 'Toplu taşıma veya bisiklet kullanarak.' },
        { id: 'lq69-2', question: 'What should we recycle?', options: ['Plastic, paper, and glass', 'Only water', 'Food'], correctIndex: 0, explanationTr: 'Plastik, kağıt ve cam geri dönüştürülmeli.' },
      ],
      orderTask: {
        id: 'lo69-1',
        audioText: 'We should turn off the lights.',
        translationTr: 'Işıkları kapatmalıyız.',
        words: ['lights.', 'the', 'off', 'turn', 'should', 'We'],
      },
    },
    speaking: [
      { id: 'sp69-1', sentence: 'We should recycle paper and glass.', translationTr: 'Kağıt ve camı geri dönüştürmeliyiz.', phoneticTip: '"recycle" → rii-SAY-kıl.', focusWord: 'recycle' },
      { id: 'sp69-2', sentence: 'Don’t waste water; turn off the tap.', translationTr: 'Suyu israf etme; musluğu kapat.', phoneticTip: '"waste" → VEYST.', focusWord: 'waste' },
      { id: 'sp69-3', sentence: 'Unplug the TV before sleeping.', translationTr: 'Uyumadan önce televizyonun fişini çek.', phoneticTip: '"unplug" → an-PLAG.', focusWord: 'unplug' },
      { id: 'sp69-4', sentence: 'We shouldn’t throw litter on the streets.', translationTr: 'Sokaklara çöp atmamalıyız.', phoneticTip: '"litter" → Lİ-tır.', focusWord: 'litter' },
      { id: 'sp69-5', sentence: 'Plant more trees to keep the air clean.', translationTr: 'Havayı temiz tutmak için daha fazla ağaç dik.', phoneticTip: '"clean" → KLİİN.', focusWord: 'clean' },
    ],
    reading: {
      title: 'The Three R’s: Reduce, Reuse, Recycle',
      levelLabel: 'A1+',
      paragraphs: [
        'Protecting the environment starts with small daily habits. Eco-friendly students follow the Three R’s: Reduce waste, Reuse bags, and Recycle materials.',
        'Global warming and pollution harm animals and forests. By using less plastic and turning off unused lights, every child can be a hero for our planet!',
      ],
      glossary: [
        { word: 'habits', tr: 'alışkanlıklar' },
        { word: 'reduce', tr: 'azaltmak' },
        { word: 'reuse', tr: 'yeniden kullanmak' },
        { word: 'unused', tr: 'kullanılmayan' },
      ],
      questions: [
        { id: 'rq69-1', question: 'What are the Three R’s?', options: ['Run, Read, Rest', 'Reduce, Reuse, Recycle', 'Rain, River, Road'], correctIndex: 1, explanationTr: 'Azalt, yeniden kullan, geri dönüştür.' },
        { id: 'rq69-2', question: 'What harms animals and forests?', options: ['Global warming and pollution', 'Eco-friendly bags', 'Turning off lights'], correctIndex: 0, explanationTr: 'Küresel ısınma ve kirlilik.' },
      ],
    },
    writing: {
      scramble: [
        { id: 'ws69-1', promptTr: 'Çevreyi korumalıyız.', correctSentence: 'We should protect the environment.', words: ['environment.', 'the', 'protect', 'should', 'We'] },
        { id: 'ws69-2', promptTr: 'Yere çöp atmamalısın.', correctSentence: 'You shouldn’t throw rubbish on the ground.', words: ['ground.', 'the', 'on', 'rubbish', 'throw', 'shouldn’t', 'You'] },
      ],
      translate: [
        { id: 'wt69-1', promptTr: 'Musluğu kapatmalıyız.', acceptedAnswers: ['We should turn off the tap'], hintEn: 'We should turn off the t...', explanationTr: '"turn off the tap" musluğu kapatmaktır.' },
        { id: 'wt69-2', promptTr: 'Elektriği israf etme.', acceptedAnswers: ["Don't waste electricity", 'Do not waste electricity'], hintEn: "Don't waste e...", explanationTr: '"waste" israf etmektir.' },
      ],
    },
    quiz: [
      { id: 'q69-1', question: 'To save electricity, you should _____ the lights when you leave.', options: ['turn on', 'turn off', 'waste', 'harm'], correctIndex: 1, explanationTr: 'Işıkları kapatmak = "turn off".' },
      { id: 'q69-2', question: 'We shouldn’t _____ forests; we need more trees!', options: ['plant', 'protect', 'cut down', 'save'], correctIndex: 2, explanationTr: 'Ağaçları kesmemeliyiz ("cut down").' },
      { id: 'q69-3', question: 'Glass, paper, and plastic go into the _____ bin.', options: ['rubbish', 'recycling', 'water', 'air'], correctIndex: 1, explanationTr: 'Geri dönüşüm kutusu = "recycling bin".' },
      { id: 'q69-4', question: 'An _____ bag helps reduce plastic pollution.', options: ['eco-friendly', 'expensive', 'noisy', 'moody'], correctIndex: 0, explanationTr: 'Çevre dostu = "eco-friendly".' },
    ],
  },

  'g6-u10': {
    unitId: 'g6-u10',
    grammar: {
      summary: 'Sınıf başkanlığı seçimi adımlarını, adayların özelliklerini ve "should" ile demokratik haklarımızı (Simple Past + should) anlatmayı öğreniyoruz.',
      rules: [
        {
          title: 'Seçim Süreci ve Demokratik İlkeler',
          tone: 'indigo',
          explanation: 'İyi bir adayın özelliklerini "A candidate should be fair and respectful." ile anlatırız. Seçim gününü geçmiş zamanla ifade ederiz.',
          examples: [
            { en: 'We had a class president election yesterday.', tr: 'Dün sınıf başkanlığı seçimi yaptık.' },
            { en: 'Fold the ballot paper and put it into the ballot box.', tr: 'Oy pusulasını katla ve sandığa at.' },
          ],
        },
      ],
      dialogue: {
        title: 'Sınıf Başkanlığı Seçimi',
        lines: [
          { speaker: 'Arda', en: 'Who did you vote for in the election?', tr: 'Seçimde kime oy verdin?' },
          { speaker: 'Selin', en: 'It is a secret! Everyone should respect the result.', tr: 'Bu bir sır! Herkes sonuca saygı duymalı.' },
          { speaker: 'Arda', en: 'I agree! A good president should be honest and fair.', tr: 'Katılıyorum! İyi bir başkan dürüst ve adil olmalı.' },
        ],
      },
    },
    vocabulary: [
      { id: 'v610-1', en: 'election', tr: 'seçim', pronunciation: 'i-lek-şın', category: 'Demokrasi', exampleEn: 'Class president election.', exampleTr: 'Sınıf başkanlığı seçimi.' },
      { id: 'v610-2', en: 'candidate', tr: 'aday', pronunciation: 'ken-di-deyt', category: 'Demokrasi', exampleEn: 'She is a good candidate.', exampleTr: 'O iyi bir aday.' },
      { id: 'v610-3', en: 'vote', tr: 'oy vermek', pronunciation: 'vot', category: 'Fiil', exampleEn: 'Vote for the best person.', exampleTr: 'En iyi kişiye oy ver.' },
      { id: 'v610-4', en: 'ballot box', tr: 'oy sandığı', pronunciation: 'be-lıt baks', category: 'Demokrasi', exampleEn: 'Drop the paper into the ballot box.', exampleTr: 'Pusulanı sandığa at.' },
      { id: 'v610-5', en: 'speech', tr: 'konuşma', pronunciation: 'spiiç', category: 'Demokrasi', exampleEn: 'Give a short speech.', exampleTr: 'Kısa bir konuşma yap.' },
      { id: 'v610-6', en: 'fair', tr: 'adil', pronunciation: 'fer', category: 'Sıfat', exampleEn: 'A fair election.', exampleTr: 'Adil bir seçim.' },
      { id: 'v610-7', en: 'respectful', tr: 'saygılı', pronunciation: 'ris-pekt-fıl', category: 'Sıfat', exampleEn: 'Be respectful to everyone.', exampleTr: 'Herkese saygılı ol.' },
      { id: 'v610-8', en: 'envelope', tr: 'zarf', pronunciation: 'en-vı-lop', category: 'Eşya', exampleEn: 'Put the vote in the envelope.', exampleTr: 'Oyu zarfa koy.' },
      { id: 'v610-9', en: 'result', tr: 'sonuç', pronunciation: 'ri-zalt', category: 'Demokrasi', exampleEn: 'Announce the result.', exampleTr: 'Sonucu açıkla.' },
      { id: 'v610-10', en: 'equal', tr: 'eşit', pronunciation: 'ii-kvıl', category: 'Sıfat', exampleEn: 'Everyone has equal rights.', exampleTr: 'Herkes eşit haklara sahiptir.' },
    ],
    matching: [
      { id: 'm610-1', left: 'election', right: 'seçim' },
      { id: 'm610-2', left: 'candidate', right: 'aday' },
      { id: 'm610-3', left: 'ballot box', right: 'oy sandığı' },
      { id: 'm610-4', left: 'fair', right: 'adil' },
      { id: 'm610-5', left: 'speech', right: 'konuşma' },
      { id: 'm610-6', left: 'equal', right: 'eşit' },
    ],
    fillInBlanks: [
      { id: 'fb610-1', before: 'A good candidate should be honest and', after: '.', answer: 'fair', options: ['fair', 'lazy', 'selfish'], translationTr: 'İyi bir aday dürüst ve adil olmalıdır.', explanationTr: 'Adil = "fair".' },
      { id: 'fb610-2', before: 'Fold the paper and put it into the', after: 'box.', answer: 'ballot', options: ['ballot', 'speech', 'vote'], translationTr: 'Kağıdı katla ve oy sandığına at.', explanationTr: '"ballot box" oy sandığıdır.' },
      { id: 'fb610-3', before: 'Every student should give a short', after: 'before voting.', answer: 'speech', options: ['speech', 'envelope', 'result'], translationTr: 'Oylamadan önce her aday kısa bir konuşma yapmalıdır.', explanationTr: 'Konuşma = "speech".' },
      { id: 'fb610-4', before: 'In democracy, everyone has', after: 'rights.', answer: 'equal', options: ['equal', 'unfair', 'secret'], translationTr: 'Demokraside herkes eşit haklara sahiptir.', explanationTr: '"equal" eşit demektir.' },
    ],
    listening: {
      title: '6-A Sınıfı Seçimi',
      contextTr: 'Seçim gününün adımlarını ve kazananı dinle.',
      script: 'Yesterday was election day in class 6-A! Three candidates gave honest speeches about their plans. Then we wrote our choice secretly, put the paper into an envelope, and dropped it into the ballot box. After counting, Deniz won—and everyone congratulated her!',
      scriptTr: 'Dün 6-A sınıfında seçim günüydü! Üç aday planları hakkında dürüst konuşmalar yaptı. Sonra seçimimizi gizlice yazdık, kağıdı zarfa koyduk ve oy sandığına attık. Sayımdan sonra Deniz kazandı ve herkes onu tebrik etti!',
      questions: [
        { id: 'lq610-1', question: 'How many candidates were there?', options: ['Two', 'Three', 'Five'], correctIndex: 1, explanationTr: 'Üç aday ("three candidates") vardı.' },
        { id: 'lq610-2', question: 'Who won the election?', options: ['Deniz', 'Mert', 'Kaan'], correctIndex: 0, explanationTr: 'Deniz kazandı.' },
      ],
      orderTask: {
        id: 'lo610-1',
        audioText: 'Everyone should respect the election results.',
        translationTr: 'Herkes seçim sonuçlarına saygı duymalıdır.',
        words: ['results.', 'election', 'the', 'respect', 'should', 'Everyone'],
      },
    },
    speaking: [
      { id: 'sp610-1', sentence: 'A good president should be fair and respectful.', translationTr: 'İyi bir başkan adil ve saygılı olmalıdır.', phoneticTip: '"respectful" → ris-PEKT-fıl.', focusWord: 'respectful' },
      { id: 'sp610-2', sentence: 'Put your vote into the ballot box.', translationTr: 'Oyunu oy sandığına at.', phoneticTip: '"ballot" → BE-lıt.', focusWord: 'ballot' },
      { id: 'sp610-3', sentence: 'Everyone has equal rights in democracy.', translationTr: 'Demokraside herkes eşit haklara sahiptir.', phoneticTip: '"equal" → İİ-kvıl.', focusWord: 'equal' },
      { id: 'sp610-4', sentence: 'Every candidate gave a helpful speech.', translationTr: 'Her aday faydalı bir konuşma yaptı.', phoneticTip: '"candidate" → KEN-di-deyt.', focusWord: 'candidate' },
      { id: 'sp610-5', sentence: 'Who did you support in the election?', translationTr: 'Seçimde kimi destekledin?', phoneticTip: '"election" → i-LEK-şın.', focusWord: 'election' },
    ],
    reading: {
      title: 'Steps of a Fair Election',
      levelLabel: 'A1+',
      paragraphs: [
        'Democracy means people choose their leaders fairly and freely! First, candidates prepare posters and give speeches explaining how they will help the class.',
        'On election day, students vote secretly in a booth, place their paper in an envelope, and drop it into the ballot box.',
        'After the votes are counted publicly, we announce the winner and respect the final result together!',
      ],
      glossary: [
        { word: 'freely', tr: 'özgürce' },
        { word: 'booth', tr: 'oy kabini' },
        { word: 'publicly', tr: 'herkesin önünde / açıkça' },
        { word: 'announce', tr: 'duyurmak' },
      ],
      questions: [
        { id: 'rq610-1', question: 'How should students vote?', options: ['Secretly in a booth', 'Out loud', 'On the board'], correctIndex: 0, explanationTr: 'Kabinde gizlice oy verirler.' },
        { id: 'rq610-2', question: 'How are votes counted?', options: ['Publicly', 'Secretly', 'Never'], correctIndex: 0, explanationTr: 'Oylar açıkça ("publicly") sayılır.' },
      ],
    },
    writing: {
      scramble: [
        { id: 'ws610-1', promptTr: 'Adaylar adil olmalıdır.', correctSentence: 'Candidates should be fair.', words: ['fair.', 'be', 'should', 'Candidates'] },
        { id: 'ws610-2', promptTr: 'Dün oy kullandım.', correctSentence: 'I voted yesterday.', words: ['yesterday.', 'voted', 'I'] },
      ],
      translate: [
        { id: 'wt610-1', promptTr: 'Herkes eşit haklara sahiptir.', acceptedAnswers: ['Everyone has equal rights', 'Everybody has equal rights'], hintEn: 'Everyone has e... rights.', explanationTr: '"equal rights" eşit haklardır.' },
        { id: 'wt610-2', promptTr: 'Sonuçlara saygı duymalıyız.', acceptedAnswers: ['We should respect the results'], hintEn: 'We should r... the results.', explanationTr: '"respect" saygı duymaktır.' },
      ],
    },
    quiz: [
      { id: 'q610-1', question: 'A person who wants to be class president is a _____.', options: ['ballot', 'candidate', 'speech', 'result'], correctIndex: 1, explanationTr: 'Başkanlık için yarışan kişi adaydır ("candidate").' },
      { id: 'q610-2', question: 'After voting secretly, drop your envelope into the _____.', options: ['ballot box', 'bookshelf', 'poster', 'speech'], correctIndex: 0, explanationTr: 'Oy sandığı = "ballot box".' },
      { id: 'q610-3', question: 'Which trait should a president NOT have?', options: ['Fair', 'Respectful', 'Selfish', 'Honest'], correctIndex: 2, explanationTr: 'Bencil ("selfish") olumsuz bir özelliktir.' },
      { id: 'q610-4', question: 'In democracy, everybody has _____ rights.', options: ['equal', 'unfair', 'lazy', 'broken'], correctIndex: 0, explanationTr: 'Herkes eşit ("equal") haklara sahiptir.' },
    ],
  },
};
