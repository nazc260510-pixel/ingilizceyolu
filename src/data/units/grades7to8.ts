import type { UnitContent } from '@/src/types/curriculum';

export const GRADES_7_TO_8_CONTENT: Record<string, UnitContent> = {
  'g7-u1': {
    unitId: 'g7-u1',
    grammar: {
      summary: 'İnsanların dış görünüşünü (appearance) ve kişilik özelliklerini (personality) tarif etmeyi ve karşılaştırma (comparatives) yapmayı öğreniyoruz.',
      rules: [
        {
          title: 'What does he look like? vs. What is he like?',
          tone: 'teal',
          explanation: 'Dış görünüşü sormak için "look like", kişilik özelliklerini sormak için "be like" kullanılır.',
          examples: [
            { en: 'What does she look like? — She is tall and slim with wavy hair.', tr: 'Dışarıdan nasıl görünür? — Dalgalı saçlı, uzun ve zayıftır.' },
            { en: 'What is he like? — He is generous, honest, and punctual.', tr: 'Nasıl biridir (kişiliği)? — Cömert, dürüst ve dakiktir.' },
          ],
          tip: 'Karıştırmamak için: "look" = bakmak/görünmek → dış görünüş!',
        },
        {
          title: 'Comparatives (Karşılaştırma Sıfatları)',
          tone: 'sky',
          explanation: 'Kısa sıfatlara "-er than", uzun sıfatların önüne "more ... than" gelir. Düzensiz sıfatlar: good → better, bad → worse.',
          formula: [
            { label: 'Özne 1', example: 'Ali', role: 'subject' },
            { label: 'Fiil', example: 'is', role: 'verb' },
            { label: 'Sıfat + er / more', example: 'taller / more stubborn', role: 'aux' },
            { label: 'Karşılaştırma', example: 'than Can.', role: 'object' },
          ],
          examples: [
            { en: 'Mert is taller than Efe.', tr: 'Mert Efe’den daha uzundur.' },
            { en: 'Elif is more outgoing than Selin.', tr: 'Elif Selin’den daha dışa dönüktür.' },
          ],
        },
      ],
      dialogue: {
        title: 'İki Kardeşin Karşılaştırması',
        lines: [
          { speaker: 'Bora', en: 'What does your brother look like, Defne?', tr: 'Abin nasıl görünüyor Defne?' },
          { speaker: 'Defne', en: 'He is well-built with short curly hair and hazel eyes.', tr: 'Kısa kıvırcık saçlı ve ela gözlü, yapılı biridir.' },
          { speaker: 'Bora', en: 'What is he like?', tr: 'Peki kişiliği nasıl?' },
          { speaker: 'Defne', en: 'He is thoughtful and punctual, but sometimes a bit stubborn!', tr: 'Düşünceli ve dakiktir ama bazen biraz inatçı!' },
        ],
      },
    },
    vocabulary: [
      { id: 'v71-1', en: 'generous', tr: 'cömert', pronunciation: 'ce-nı-rıs', category: 'Kişilik', exampleEn: 'My uncle is generous.', exampleTr: 'Amcam cömerttir.' },
      { id: 'v71-2', en: 'stubborn', tr: 'inatçı', pronunciation: 'sta-bırn', category: 'Kişilik', exampleEn: 'He never changes his mind; he is stubborn.', exampleTr: 'Fikrini asla değiştirmez; inatçıdır.' },
      { id: 'v71-3', en: 'punctual', tr: 'dakik', pronunciation: 'pank-çu-ıl', category: 'Kişilik', exampleEn: 'She is always on time; she is punctual.', exampleTr: 'O hep zamanındadır; dakiktir.' },
      { id: 'v71-4', en: 'outgoing', tr: 'dışa dönük / sosyal', pronunciation: 'aut-go-ing', category: 'Kişilik', exampleEn: 'Outgoing people make friends easily.', exampleTr: 'Dışa dönük insanlar kolay arkadaş edinir.' },
      { id: 'v71-5', en: 'clumsy', tr: 'sakar', pronunciation: 'klam-zi', category: 'Kişilik', exampleEn: 'I am clumsy; I often drop glasses.', exampleTr: 'Sakarım; sık sık bardak düşürürüm.' },
      { id: 'v71-6', en: 'honest', tr: 'dürüst', pronunciation: 'a-nıst', category: 'Kişilik', exampleEn: 'An honest person never tells lies.', exampleTr: 'Dürüst biri asla yalan söylemez.' },
      { id: 'v71-7', en: 'well-built', tr: 'yapılı / kaslı', pronunciation: 'vel-bilt', category: 'Görünüş', exampleEn: 'He is tall and well-built.', exampleTr: 'O uzun ve yapılıdır.' },
      { id: 'v71-8', en: 'wavy hair', tr: 'dalgalı saç', pronunciation: 'vey-vi her', category: 'Görünüş', exampleEn: 'She has long wavy hair.', exampleTr: 'Uzun dalgalı saçları var.' },
      { id: 'v71-9', en: 'hazel eyes', tr: 'ela gözler', pronunciation: 'hey-zıl ayz', category: 'Görünüş', exampleEn: 'He has beautiful hazel eyes.', exampleTr: 'Güzel ela gözleri var.' },
      { id: 'v71-10', en: 'thoughtful', tr: 'düşünceli / nazik', pronunciation: 'toot-fıl', category: 'Kişilik', exampleEn: 'It was thoughtful of you to call.', exampleTr: 'Araman çok düşünceliydi.' },
    ],
    matching: [
      { id: 'm71-1', left: 'generous', right: 'cömert' },
      { id: 'm71-2', left: 'stubborn', right: 'inatçı' },
      { id: 'm71-3', left: 'punctual', right: 'dakik' },
      { id: 'm71-4', left: 'outgoing', right: 'dışa dönük' },
      { id: 'm71-5', left: 'clumsy', right: 'sakar' },
      { id: 'm71-6', left: 'well-built', right: 'yapılı' },
    ],
    fillInBlanks: [
      { id: 'fb71-1', before: 'Arda always arrives on time. He is very', after: '.', answer: 'punctual', options: ['punctual', 'clumsy', 'stubborn'], translationTr: 'Arda hep zamanında gelir. Çok dakiktir.', explanationTr: 'Zamanında gelmek "punctual" (dakik) özelliğidir.' },
      { id: 'fb71-2', before: 'Selin is', after: 'than Maya.', answer: 'taller', options: ['tall', 'taller', 'more tall'], translationTr: 'Selin Maya’dan daha uzundur.', explanationTr: 'Tek heceli sıfat olan "tall" → "taller" şeklinde karşılaştırılır.' },
      { id: 'fb71-3', before: 'What does your sister', after: 'like? — She has curly hair.', answer: 'look', options: ['look', 'be', 'do'], translationTr: 'Kız kardeşin nasıl görünüyor? — Kıvırcık saçları var.', explanationTr: 'Dış görünüş sorusunda "look like" kullanılır.' },
      { id: 'fb71-4', before: 'Cem is', after: 'outgoing than his brother.', answer: 'more', options: ['more', 'er', 'very'], translationTr: 'Cem erkek kardeşinden daha dışa dönüktür.', explanationTr: 'Uzun sıfatların karşılaştırmasında önüne "more" gelir.' },
    ],
    listening: {
      title: 'Yeni Takım Arkadaşımız',
      contextTr: 'Konuşmacının yeni arkadaşını tarif edişini dinle.',
      script: 'We have a new player on our volleyball team, named Deniz. She is taller than most of us and has long straight dark hair. She is not only athletic but also very generous and cheerful. She is never late for training, so our coach loves how punctual she is.',
      scriptTr: 'Voleybol takımımızda Deniz adında yeni bir oyuncumuz var. Çoğumuzdan daha uzun ve uzun düz koyu saçları var. Sadece atletik değil aynı zamanda çok cömert ve neşeli. Antrenmanlara hiç geç kalmaz, bu yüzden koçumuz onun dakikliğini çok seviyor.',
      questions: [
        { id: 'lq71-1', question: 'What does Deniz look like?', options: ['Short with curly hair', 'Tall with straight dark hair', 'Plump with blonde hair'], correctIndex: 1, explanationTr: 'Metinde "taller... and has long straight dark hair" deniyor.' },
        { id: 'lq71-2', question: 'Why does the coach love Deniz?', options: ['She is stubborn', 'She is punctual', 'She is clumsy'], correctIndex: 1, explanationTr: 'Antrenmanlara hiç geç kalmadığı (punctual) için koçu onu seviyor.' },
      ],
      orderTask: {
        id: 'lo71-1',
        audioText: 'She is more honest than him.',
        translationTr: 'O ondan daha dürüsttür.',
        words: ['him.', 'honest', 'She', 'than', 'more', 'is'],
      },
    },
    speaking: [
      { id: 'sp71-1', sentence: 'What does your best friend look like?', translationTr: 'En iyi arkadaşın nasıl görünüyor?', phoneticTip: '"look like" iki kelimeyi akıcı birleştir.', focusWord: 'look' },
      { id: 'sp71-2', sentence: 'He is honest, generous, and punctual.', translationTr: 'O dürüst, cömert ve dakiktir.', phoneticTip: '"honest" başındaki "h" okunmaz: A-nıst!', focusWord: 'honest' },
      { id: 'sp71-3', sentence: 'My brother is more stubborn than me.', translationTr: 'Kardeşim benden daha inatçıdır.', phoneticTip: '"stubborn" → STA-bırn.', focusWord: 'stubborn' },
    ],
    reading: {
      title: 'Two Sisters, Different Worlds',
      levelLabel: 'A2',
      paragraphs: [
        'Sisters Ela and Ece look like twins, because they both have wavy brown hair and hazel eyes. However, their personalities are completely different.',
        'Ela is outgoing and cheerful. She loves meeting new people and sharing her things, which makes her very generous. She is also punctual and always finishes tasks early.',
        'Ece is shyer and sometimes clumsy, yet she is the most thoughtful listener in our family. Everyone trusts her because she is completely honest.',
      ],
      glossary: [
        { word: 'twins', tr: 'ikizler' },
        { word: 'however', tr: 'ancak / fakat' },
        { word: 'completely', tr: 'tamamen' },
        { word: 'tasks', tr: 'görevler' },
        { word: 'trusts', tr: 'güvenir' },
      ],
      questions: [
        { id: 'rq71-1', question: 'What is similar between Ela and Ece?', options: ['Their personalities', 'Their appearance', 'Their punctuality'], correctIndex: 1, explanationTr: 'İkisi de dalgalı kahverengi saçlı ve ela gözlü (appearance).' },
        { id: 'rq71-2', question: 'Why does everyone trust Ece?', options: ['She is outgoing', 'She is honest', 'She is tall'], correctIndex: 1, explanationTr: 'Tamamen dürüst (honest) olduğu için herkes ona güveniyor.' },
      ],
    },
    writing: {
      scramble: [
        { id: 'ws71-1', promptTr: 'O benden daha cömerttir.', correctSentence: 'She is more generous than me.', words: ['me.', 'generous', 'than', 'more', 'is', 'She'] },
        { id: 'ws71-2', promptTr: 'Onun kişiliği nasıldır?', correctSentence: 'What is he like?', words: ['like?', 'he', 'is', 'What'] },
      ],
      translate: [
        { id: 'wt71-1', promptTr: 'O asla yalan söylemez.', acceptedAnswers: ['He never tells lies', 'She never tells lies'], hintEn: 'He/She never t... l...', explanationTr: '"yalan söylemek" = tell lies.' },
        { id: 'wt71-2', promptTr: 'Mert Ali’den daha uzun.', acceptedAnswers: ['Mert is taller than Ali'], hintEn: 'Mert is t... than Ali.', explanationTr: 'Tek heceli sıfat karşılaştırması: taller than.' },
      ],
    },
    quiz: [
      { id: 'q71-1', question: 'Can always buys presents for his friends and shares his money. He is _____.', options: ['selfish', 'generous', 'clumsy', 'stubborn'], correctIndex: 1, explanationTr: 'Paylaşmayı seven ve hediye alan kişi cömerttir ("generous").' },
      { id: 'q71-2', question: 'A: What _____ your new teacher like?\nB: She is easygoing and thoughtful.', options: ['does', 'is', 'are', 'do'], correctIndex: 1, explanationTr: 'Kişilik sorulurken "What is ... like?" kullanılır.' },
      { id: 'q71-3', question: 'An honest person is someone who _____.', options: ['breaks things', 'always tells the truth', 'arrives late', 'never smiles'], correctIndex: 1, explanationTr: 'Dürüst kişi her zaman doğruyu söyler.' },
      { id: 'q71-4', question: 'My English is _____ than it was last year.', options: ['gooder', 'more good', 'better', 'best'], correctIndex: 2, explanationTr: '"good" düzensiz bir sıfattır; karşılaştırma hali "better"dır.' },
    ],
  },

  'g7-u2': {
    unitId: 'g7-u2',
    grammar: {
      summary: 'Spor türlerini (indoor/outdoor, individual/team), spor ekipmanlarını ve sıklık zarflarını (always, usually, often, never) öğreniyoruz.',
      rules: [
        {
          title: 'How often...? ve Sıklık Zarfları',
          tone: 'teal',
          explanation: 'Bir etkinliği ne sıklıkla yaptığımızı "How often...?" ile sorarız. Cevapta "once a week, twice a day, three times a month" ya da "always/usually/often/sometimes/rarely/never" kullanırız.',
          examples: [
            { en: 'How often do you go swimming? — Twice a week.', tr: 'Ne sıklıkla yüzmeye gidersin? — Haftada iki kez.' },
            { en: 'He rarely loses a match because he trains hard.', tr: 'Çok sıkı çalıştığı için nadiren maç kaybeder.' },
          ],
          tip: 'Spor fiilleri: PLAY (top oyunları: football, tennis), GO (-ing sporları: swimming, cycling), DO (bireysel/dövüş sporları: karate, yoga, gymnastics).',
        },
      ],
      dialogue: {
        title: 'Antrenman Rutini',
        lines: [
          { speaker: 'Ege', en: 'How often do you practice archery, Selin?', tr: 'Ne sıklıkla okçuluk çalışıyorsun Selin?' },
          { speaker: 'Selin', en: 'Three times a week. I need a bow and arrows.', tr: 'Haftada üç kez. Yay ve oklara ihtiyacım oluyor.' },
          { speaker: 'Ege', en: 'Do you ever watch professional tournaments?', tr: 'Hiç profesyonel turnuva izler misin?' },
          { speaker: 'Selin', en: 'Always! My dream is to win a gold medal and beat the record.', tr: 'Her zaman! Hayalim altın madalya kazanıp rekor kırmak.' },
        ],
      },
    },
    vocabulary: [
      { id: 'v72-1', en: 'archery', tr: 'okçuluk', pronunciation: 'ar-çı-ri', category: 'Spor', exampleEn: 'Archery is an individual sport.', exampleTr: 'Okçuluk bireysel bir spordur.' },
      { id: 'v72-2', en: 'equipment', tr: 'ekipman / malzemeler', pronunciation: 'ik-vip-mınt', category: 'Spor', exampleEn: 'Check your safety equipment.', exampleTr: 'Güvenlik ekipmanını kontrol et.' },
      { id: 'v72-3', en: 'spectator', tr: 'seyirci', pronunciation: 'spek-tey-tır', category: 'Spor', exampleEn: 'Thousands of spectators cheered.', exampleTr: 'Binlerce seyirci tezahürat yaptı.' },
      { id: 'v72-4', en: 'achieve', tr: 'başarmak', pronunciation: 'ı-çiiv', category: 'Fiil', exampleEn: 'You can achieve success.', exampleTr: 'Başarıya ulaşabilirsin.' },
      { id: 'v72-5', en: 'draw', tr: 'berabere kalmak', pronunciation: 'droo', category: 'Skor', exampleEn: 'The match ended in a draw.', exampleTr: 'Maç berabere bitti.' },
      { id: 'v72-6', en: 'beat', tr: 'yenmek', pronunciation: 'biit', category: 'Fiil', exampleEn: 'Our team beat the rivals.', exampleTr: 'Takımımız rakipleri yendi.' },
      { id: 'v72-7', en: 'injury', tr: 'sakatlık / yaralanma', pronunciation: 'in-cı-ri', category: 'Sağlık', exampleEn: 'Wear knee pads to prevent injury.', exampleTr: 'Sakatlığı önlemek için dizlik tak.' },
      { id: 'v72-8', en: 'twice a week', tr: 'haftada iki kez', pronunciation: 'tvays ı viik', category: 'Sıklık', exampleEn: 'I go jogging twice a week.', exampleTr: 'Haftada iki kez koşuya giderim.' },
      { id: 'v72-9', en: 'rarely', tr: 'nadiren', pronunciation: 'rer-li', category: 'Sıklık', exampleEn: 'He rarely eats fast food.', exampleTr: 'O nadiren fast food yer.' },
      { id: 'v72-10', en: 'helmet', tr: 'kask', pronunciation: 'hel-mıt', category: 'Ekipman', exampleEn: 'Always wear a helmet when cycling.', exampleTr: 'Bisiklet sürerken hep kask tak.' },
    ],
    matching: [
      { id: 'm72-1', left: 'archery', right: 'okçuluk' },
      { id: 'm72-2', left: 'spectator', right: 'seyirci' },
      { id: 'm72-3', left: 'equipment', right: 'ekipman' },
      { id: 'm72-4', left: 'draw', right: 'berabere kalmak' },
      { id: 'm72-5', left: 'injury', right: 'sakatlık' },
      { id: 'm72-6', left: 'rarely', right: 'nadiren' },
    ],
    fillInBlanks: [
      { id: 'fb72-1', before: 'How', after: 'do you go cycling? — Twice a week.', answer: 'often', options: ['often', 'many', 'old'], translationTr: 'Ne sıklıkla bisiklet sürmeye gidersin? — Haftada iki kez.', explanationTr: 'Sıklık soran kalıp "How often"dır.' },
      { id: 'fb72-2', before: 'My brother loves', after: 'karate on Fridays.', answer: 'doing', options: ['playing', 'doing', 'going'], translationTr: 'Kardeşim cuma günleri karate yapmayı sever.', explanationTr: 'Dövüş sporlarıyla "do" fiili kullanılır.' },
      { id: 'fb72-3', before: 'The final score was 2–2. It was a', after: '.', answer: 'draw', options: ['draw', 'beat', 'helmet'], translationTr: 'Final skoru 2-2 oldu. Berabere bitti.', explanationTr: 'Eşit skor "draw" (beraberlik) demektir.' },
      { id: 'fb72-4', before: 'You should wear a', after: 'when you ride a bike.', answer: 'helmet', options: ['helmet', 'bow', 'spectator'], translationTr: 'Bisiklet sürerken kask takmalısın.', explanationTr: 'Bisiklet güvenlik ekipmanı "helmet" (kask)tır.' },
    ],
    listening: {
      title: 'Altın Madalya Yolunda',
      contextTr: 'Bir sporcunun haftalık antrenman düzenini dinle.',
      script: 'Hi, I am Emre, a young swimmer. I never skip morning training. I swim six times a week and do stretching exercises every evening to avoid injuries. My coach says I can win a medal at the national championship next month.',
      scriptTr: 'Merhaba, ben genç yüzücü Emre. Sabah antrenmanlarını asla aksatmam. Haftada altı kez yüzerim ve sakatlıklardan kaçınmak için her akşam esneme hareketleri yaparım. Antrenörüm gelecek ay ulusal şampiyonada madalya kazanabileceğimi söylüyor.',
      questions: [
        { id: 'lq72-1', question: 'How often does Emre swim?', options: ['Twice a week', 'Three times a week', 'Six times a week'], correctIndex: 2, explanationTr: '"I swim six times a week" diyor.' },
        { id: 'lq72-2', question: 'Why does he do stretching exercises?', options: ['To avoid injuries', 'To buy equipment', 'To watch spectators'], correctIndex: 0, explanationTr: 'Sakatlıklardan kaçınmak için esneme yapıyor.' },
      ],
      orderTask: {
        id: 'lo72-1',
        audioText: 'We train three times a week.',
        translationTr: 'Haftada üç kez antrenman yaparız.',
        words: ['week.', 'times', 'train', 'a', 'three', 'We'],
      },
    },
    speaking: [
      { id: 'sp72-1', sentence: 'How often do you play basketball?', translationTr: 'Ne sıklıkla basketbol oynarsın?', phoneticTip: '"often" kelimesinde "t" genellikle okunmaz: A-fın.', focusWord: 'often' },
      { id: 'sp72-2', sentence: 'Always wear a helmet to prevent injury.', translationTr: 'Sakatlığı önlemek için her zaman kask tak.', phoneticTip: '"injury" → İN-cı-ri.', focusWord: 'injury' },
      { id: 'sp72-3', sentence: 'The match ended in a draw.', translationTr: 'Maç berabere bitti.', phoneticTip: '"draw" → DROO.', focusWord: 'draw' },
    ],
    reading: {
      title: 'Why Team Sports Matter',
      levelLabel: 'A2',
      paragraphs: [
        'Sports keep our bodies fit and our minds sharp. Some athletes prefer individual sports like archery, tennis, or swimming, where success depends mostly on personal discipline.',
        'Others enjoy team sports such as basketball, volleyball, and football. Team sports teach cooperation, respect, and how to stay calm when your team loses or draws a match.',
        'No matter which sport you choose, always warm up properly and use safe equipment!',
      ],
      glossary: [
        { word: 'sharp', tr: 'dinç / keskin' },
        { word: 'depends on', tr: '...-e bağlıdır' },
        { word: 'cooperation', tr: 'iş birliği' },
        { word: 'warm up', tr: 'ısınmak' },
        { word: 'properly', tr: 'düzgün şekilde' },
      ],
      questions: [
        { id: 'rq72-1', question: 'Which is an example of an individual sport?', options: ['Football', 'Volleyball', 'Archery'], correctIndex: 2, explanationTr: 'Parçada bireysel sporlar arasında "archery" sayılıyor.' },
        { id: 'rq72-2', question: 'What do team sports teach?', options: ['Cooperation and respect', 'Ignoring spectators', 'Skipping warm-up'], correctIndex: 0, explanationTr: 'Takım sporları iş birliği ve saygıyı öğretir.' },
      ],
    },
    writing: {
      scramble: [
        { id: 'ws72-1', promptTr: 'Haftada iki kez yüzmeye giderim.', correctSentence: 'I go swimming twice a week.', words: ['week.', 'swimming', 'I', 'twice', 'a', 'go'] },
        { id: 'ws72-2', promptTr: 'O nadiren maç kaybeder.', correctSentence: 'He rarely loses a match.', words: ['match.', 'loses', 'rarely', 'a', 'He'] },
      ],
      translate: [
        { id: 'wt72-1', promptTr: 'Ne sıklıkla antrenman yaparsın?', acceptedAnswers: ['How often do you train', 'How often do you practice'], hintEn: 'How often do you t...?', explanationTr: '"ne sıklıkla" = How often.' },
        { id: 'wt72-2', promptTr: 'Takımımız maçı kazandı.', acceptedAnswers: ['Our team won the match', 'Our team won the game'], hintEn: 'Our team won the m...', explanationTr: '"win" fiilinin geçmiş hali "won"dır.' },
      ],
    },
    quiz: [
      { id: 'q72-1', question: 'Which verb completes the sentence: "We _____ gymnastics every Saturday."', options: ['play', 'go', 'do', 'beat'], correctIndex: 2, explanationTr: 'Jimnastik gibi bireysel salon sporlarıyla "do" fiili kullanılır.' },
      { id: 'q72-2', question: 'A: _____ do you go jogging?\nB: Once a day, every morning.', options: ['What time', 'How often', 'Where', 'Why'], correctIndex: 1, explanationTr: '"Once a day" sıklık belirttiği için "How often" sorulmalıdır.' },
      { id: 'q72-3', question: 'What do you need to play archery?', options: ['Bow and arrow', 'Racket and ball', 'Goalkeeper gloves', 'Skateboard'], correctIndex: 0, explanationTr: 'Okçulukta yay ve ok ("bow and arrow") kullanılır.' },
      { id: 'q72-4', question: 'Both teams scored 1 goal, so the game ended in a _____.', options: ['victory', 'draw', 'medal', 'injury'], correctIndex: 1, explanationTr: 'Skor eşitse maç "draw" (beraberlik) ile biter.' },
    ],
  },

  'g8-u1': {
    unitId: 'g8-u1',
    grammar: {
      summary: 'LGS’de her yıl soru çıkan Friendship ünitesinde davet etme, kabul/reddetme, mazeret bildirme ve ideal arkadaşlık sıfatlarını eksiksiz öğreniyoruz.',
      rules: [
        {
          title: 'Davet Kalıpları (Making Invitations)',
          tone: 'indigo',
          explanation: 'Teklif ederken fiilin yalın hali (V1) mi yoksa "-ing" hali mi geldiğine LGS’de çok dikkat edilir!',
          examples: [
            { en: 'Would you like to join my slumber party? (to + V1)', tr: 'Pijama partime katılmak ister misin?' },
            { en: 'Shall we / Why don’t we / Let’s watch a thriller? (V1)', tr: 'Gerilim filmi izleyelim mi?' },
            { en: 'How about / What about going to the book fair? (V-ing)', tr: 'Kitap fuarına gitmeye ne dersin?' },
          ],
          tip: 'LGS Altın Kuralı: "How about / What about" → mutlaka V-ing! "Would you like" → to + V1!',
        },
        {
          title: 'Kabul Etme, Reddetme ve Mazeret (Excuse)',
          tone: 'emerald',
          explanation: 'Daveti kabul ederken "Awesome! / Sounds great! / I’d love to." deriz. Reddederken nazikçe mazeret sunarız.',
          examples: [
            { en: 'That sounds awesome, I’ll be there!', tr: 'Kulağa harika geliyor, orada olacağım!' },
            { en: 'I’d love to, but I have to look after my little brother.', tr: 'Çok isterdim ama küçük kardeşime bakmak zorundayım.' },
          ],
        },
      ],
      dialogue: {
        title: 'LGS Tipi Davet Diyaloğu',
        lines: [
          { speaker: 'Arda', en: 'Hey Mert! Are you doing anything on Saturday afternoon?', tr: 'Hey Mert! Cumartesi öğleden sonra bir şey yapıyor musun?' },
          { speaker: 'Mert', en: 'Not at all. Why do you ask?', tr: 'Hiçbir şey. Neden sordun?' },
          { speaker: 'Arda', en: 'We are throwing a barbecue party. Would you like to come?', tr: 'Bir mangal partisi veriyoruz. Gelmek ister misin?' },
          { speaker: 'Mert', en: 'Count me in! What time does it start?', tr: 'Beni de yaz! Saat kaçta başlıyor?' },
        ],
      },
    },
    vocabulary: [
      { id: 'v81-1', en: 'count on', tr: 'güvenmek', pronunciation: 'kaunt an', category: 'Arkadaşlık', exampleEn: 'I can always count on Selin.', exampleTr: 'Selin’e her zaman güvenebilirim.' },
      { id: 'v81-2', en: 'back up', tr: 'desteklemek', pronunciation: 'bek ap', category: 'Arkadaşlık', exampleEn: 'True friends always back you up.', exampleTr: 'Gerçek arkadaşlar seni hep destekler.' },
      { id: 'v81-3', en: 'get on well with', tr: 'iyi anlaşmak', pronunciation: 'get an vel vit', category: 'Arkadaşlık', exampleEn: 'I get on well with my buddies.', exampleTr: 'Kankalarımla iyi anlaşırım.' },
      { id: 'v81-4', en: 'keep a secret', tr: 'sır tutmak', pronunciation: 'kiip ı sii-krıt', category: 'Arkadaşlık', exampleEn: 'She always keeps my secrets.', exampleTr: 'O hep sırlarımı tutar.' },
      { id: 'v81-5', en: 'laid-back', tr: 'rahat / gamsız', pronunciation: 'leyd-bek', category: 'Kişilik', exampleEn: 'Ege is calm and laid-back.', exampleTr: 'Ege sakin ve rahattır.' },
      { id: 'v81-6', en: 'sneaky', tr: 'sinsi / güvenilmez', pronunciation: 'snii-ki', category: 'Kişilik', exampleEn: 'Avoid sneaky people.', exampleTr: 'Sinsi insanlardan uzak dur.' },
      { id: 'v81-7', en: 'self-centered', tr: 'bencil', pronunciation: 'self-sen-tırd', category: 'Kişilik', exampleEn: 'Self-centered friends only think about themselves.', exampleTr: 'Bencil arkadaşlar sadece kendilerini düşünür.' },
      { id: 'v81-8', en: 'slumber party', tr: 'pijama partisi', pronunciation: 'slam-bır par-ti', category: 'Etkinlik', exampleEn: 'We’re having a slumber party tonight.', exampleTr: 'Bu gece pijama partisi yapıyoruz.' },
      { id: 'v81-9', en: 'count me in', tr: 'beni de dahil et / ben varım', pronunciation: 'kaunt mi in', category: 'Kabul', exampleEn: 'Sounds fun! Count me in.', exampleTr: 'Eğlenceli görünüyor! Ben de varım.' },
      { id: 'v81-10', en: 'excuse', tr: 'mazeret / bahane', pronunciation: 'iks-kyuuz', category: 'İfade', exampleEn: 'She gave a polite excuse.', exampleTr: 'Nazik bir mazeret sundu.' },
      { id: 'v81-11', en: 'reunion', tr: 'buluşma / yeniden bir araya gelme', pronunciation: 'ri-yuun-yın', category: 'Etkinlik', exampleEn: 'Our class reunion is on Sunday.', exampleTr: 'Sınıf buluşmamız pazar günü.' },
      { id: 'v81-12', en: 'stuffed', tr: 'tıka basa doymuş', pronunciation: 'staft', category: 'İfade', exampleEn: 'No dessert, thanks. I am stuffed!', exampleTr: 'Tatlı almayayım, sağ ol. Tıka basa doydum!' },
    ],
    matching: [
      { id: 'm81-1', left: 'count on', right: 'güvenmek (trust)' },
      { id: 'm81-2', left: 'back up', right: 'desteklemek (support)' },
      { id: 'm81-3', left: 'self-centered', right: 'bencil (selfish)' },
      { id: 'm81-4', left: 'get on well with', right: 'iyi anlaşmak' },
      { id: 'm81-5', left: 'keep a secret', right: 'sır tutmak' },
      { id: 'm81-6', left: 'count me in', right: 'ben de varım' },
    ],
    fillInBlanks: [
      { id: 'fb81-1', before: 'How about', after: 'a science-fiction movie tonight?', answer: 'watching', options: ['watch', 'to watch', 'watching'], translationTr: 'Bu gece bilim kurgu filmi izlemeye ne dersin?', explanationTr: '"How about / What about" yapısından sonra mutlaka V-ing gelir.' },
      { id: 'fb81-2', before: 'Would you like', after: 'us for dinner?', answer: 'to join', options: ['join', 'to join', 'joining'], translationTr: 'Akşam yemeğinde bize katılmak ister misin?', explanationTr: '"Would you like" yapısından sonra "to + V1" gelir.' },
      { id: 'fb81-3', before: 'True friends always', after: 'each other up in hard times.', answer: 'back', options: ['back', 'count', 'make'], translationTr: 'Gerçek arkadaşlar zor zamanlarda hep birbirini destekler.', explanationTr: '"back up" = desteklemek.' },
      { id: 'fb81-4', before: 'No, thanks. I have eaten too much. I am', after: '.', answer: 'stuffed', options: ['stuffed', 'sneaky', 'awesome'], translationTr: 'Hayır sağ ol. Çok yedim. Tıka basa doydum.', explanationTr: 'Yemek teklifini tok olduğumuz için "I am stuffed" diyerek reddederiz.' },
    ],
    listening: {
      title: 'Sınıf Buluşması Planı',
      contextTr: 'LGS sınav tarzı: Konuşmayı dinle ve kimin hangi nedenle katılamayacağını yakala.',
      script: 'Hi guys! I am organizing a class reunion at Café Breeze on Sunday at 2 p.m. Let’s meet! Maya replied, "Sounds awesome, count me in!" However, Kaan said, "I’d love to, but I must visit my uncle in hospital." Finally, Zeynep texted, "Thanks for inviting me, I will definitely be there if I finish my project."',
      scriptTr: 'Selam millet! Pazar saat 14.00’te Café Breeze’de sınıf buluşması düzenliyorum. Buluşalım! Maya "Kulağa harika geliyor, ben de varım!" diye yanıtladı. Ancak Kaan "Çok isterdim ama hastanedeki amcamı ziyaret etmeliyim." dedi. Son olarak Zeynep "Davet ettiğin için teşekkürler, projemi bitirirsem kesinlikle orada olacağım." yazdı.',
      questions: [
        { id: 'lq81-1', question: 'Who refuses the invitation with an excuse?', options: ['Maya', 'Kaan', 'Zeynep'], correctIndex: 1, explanationTr: 'Kaan hastanedeki amcasını ziyaret edeceği için mazeret sunarak reddediyor.' },
        { id: 'lq81-2', question: 'Which expression shows Maya accepts the invitation?', options: ['Count me in!', 'Maybe later.', 'Not at all.'], correctIndex: 0, explanationTr: '"Count me in!" (Beni de yaz!) kesin kabul ifadesidir.' },
      ],
      orderTask: {
        id: 'lo81-1',
        audioText: 'Why don’t we throw a surprise party?',
        translationTr: 'Neden sürpriz bir parti düzenlemiyoruz?',
        words: ['party?', 'surprise', 'throw', 'we', 'don’t', 'a', 'Why'],
      },
    },
    speaking: [
      { id: 'sp81-1', sentence: 'True friends always back you up and keep secrets.', translationTr: 'Gerçek arkadaşlar seni hep destekler ve sır tutar.', phoneticTip: '"secrets" → Sİİ-krıts.', focusWord: 'secrets' },
      { id: 'sp81-2', sentence: 'I’d love to, but I have to study for my exam.', translationTr: 'Çok isterdim ama sınavıma çalışmak zorundayım.', phoneticTip: '"I’d love to" → ayd lav tu.', focusWord: 'exam' },
      { id: 'sp81-3', sentence: 'How about attending the book fair on Sunday?', translationTr: 'Pazar günü kitap fuarına katılmaya ne dersin?', phoneticTip: '"attending" → ı-TEN-ding.', focusWord: 'attending' },
    ],
    reading: {
      title: 'What Makes a True Friend?',
      levelLabel: 'B1 · LGS',
      paragraphs: [
        'In our busy teenage years, having a reliable buddy is priceless. According to a recent school survey, 90% of students say they prefer friends who are honest, loyal, and supportive.',
        'True friends don’t just share fun moments like slumber parties or concerts; they also back you up whenever you face difficulties. You can count on them to keep your secrets safe.',
        'On the other hand, self-centered or sneaky classmates often cause arguments. Remember: getting on well with others starts with being a good friend yourself!',
      ],
      glossary: [
        { word: 'reliable', tr: 'güvenilir' },
        { word: 'priceless', tr: 'paha biçilmez' },
        { word: 'survey', tr: 'anket' },
        { word: 'loyal', tr: 'sadık' },
        { word: 'arguments', tr: 'tartışmalar' },
      ],
      questions: [
        { id: 'rq81-1', question: 'According to the survey, which trait is NOT preferred by students?', options: ['Honest', 'Self-centered', 'Supportive'], correctIndex: 1, explanationTr: 'Öğrenciler dürüst, sadık ve destekleyici arkadaşları tercih eder; "self-centered" (bencil) olumsuz özelliktir.' },
        { id: 'rq81-2', question: 'What does "count on" mean in the text?', options: ['Trust / rely on', 'Argue with', 'Refuse politely'], correctIndex: 0, explanationTr: '"count on" güvenmek anlamında eş anlamlısı "trust / rely on"dır.' },
      ],
    },
    writing: {
      scramble: [
        { id: 'ws81-1', promptTr: 'Bu gece pijama partisine katılmak ister misin?', correctSentence: 'Would you like to join the slumber party tonight?', words: ['tonight?', 'party', 'slumber', 'the', 'join', 'to', 'like', 'you', 'Would'] },
        { id: 'ws81-2', promptTr: 'Sana her zaman güvenebilirim.', correctSentence: 'I can always count on you.', words: ['you.', 'on', 'count', 'always', 'can', 'I'] },
      ],
      translate: [
        { id: 'wt81-1', promptTr: 'Sinemaya gitmeye ne dersin?', acceptedAnswers: ['How about going to the cinema', 'What about going to the cinema', 'How about going to the movies', 'What about going to the movies'], hintEn: 'How about g... to the cinema?', explanationTr: '"How about / What about" sonrası fiil "-ing" alır.' },
        { id: 'wt81-2', promptTr: 'Çok isterdim ama gelemem.', acceptedAnswers: ["I'd love to, but I can't", 'I would love to, but I cannot', "I would love to but I can't"], hintEn: "I'd love to, but I c...", explanationTr: 'Klasik kibar reddetme kalıbıdır.' },
      ],
    },
    quiz: [
      {
        id: 'q81-1',
        questionType: 'lgs',
        stimulus: 'Davet Kartı — Class Reunion Party\n📅 Sunday, May 18  |  🕒 15:00  |  📍 Star Café\n"Bring your favorite board game and enjoy snacks!"',
        question: 'Which question CANNOT be answered according to the invitation card?',
        options: [
          'Where is the event going to take place?',
          'How much money should guests pay?',
          'What time does the reunion start?',
          'When is the party?',
        ],
        correctIndex: 1,
        explanationTr: 'Davetiye kartında yer (Star Café), saat (15:00) ve tarih (Sunday, May 18) var; ancak ücret (fee/price) bilgisi YOKTUR.',
      },
      {
        id: 'q81-2',
        questionType: 'dialogue',
        stimulus: 'Mert: Are you busy on Friday night?\nAli: _____\nMert: Great! Shall we go to the rock concert together?',
        question: 'Which of the following completes the dialogue appropriately?',
        options: [
          'Yes, I have a lot of homework.',
          'No, not at all. Why?',
          'I’m sorry, I can’t make it.',
          'I hate loud music.',
        ],
        correctIndex: 1,
        explanationTr: 'Mert "Great!" diyerek davete geçtiği için Ali’nin "Hayır, hiç meşgul değilim. Neden?" anlamındaki "No, not at all. Why?" cevabını vermesi gerekir.',
      },
      {
        id: 'q81-3',
        questionType: 'lgs',
        question: 'Selin always keeps my secrets and backs me up whenever I need her. That’s why I _____ her.',
        options: ['argue with', 'count on', 'refuse', 'ignore'],
        correctIndex: 1,
        explanationTr: 'Sır tutan ve destekleyen birine güveniriz ("count on").',
      },
      {
        id: 'q81-4',
        questionType: 'lgs',
        stimulus: 'A: Would you like some pizza?\nB: No, thanks. _____.',
        question: 'Which option best refuses the food offer politely?',
        options: [
          'I’m stuffed.',
          'Count me in!',
          'That sounds awesome.',
          'I’ll bring a movie.',
        ],
        correctIndex: 0,
        explanationTr: '"No, thanks." ile reddedildiğinde uygun neden "I’m stuffed." (Tıka basa doydum) olur.',
      },
    ],
  },

  'g8-u2': {
    unitId: 'g8-u2',
    grammar: {
      summary: 'Gençlerin günlük alışkanlıklarını, müzik/kitap/spor tercihlerini ("prefer") ve kişisel görüşlerini ifade etme kalıplarını LGS odağında inceliyoruz.',
      rules: [
        {
          title: 'prefer ... to ... (Tercih Etmek)',
          tone: 'orange',
          explanation: 'İki şeyi karşılaştırıp birini diğerine tercih ettiğimizi "prefer A to B" ile söyleriz. Fiil kullanırsak ikisi de "-ing" alır!',
          formula: [
            { label: 'Özne', example: 'I / She', role: 'subject' },
            { label: 'Fiil', example: 'prefer(s)', role: 'verb' },
            { label: 'Tercih 1', example: 'camping / jazz', role: 'object' },
            { label: 'Karşılaştırma', example: 'to staying home / pop.', role: 'aux' },
          ],
          examples: [
            { en: 'I prefer reading sci-fi books to watching TV.', tr: 'Bilim kurgu kitabı okumayı TV izlemeye tercih ederim.' },
            { en: 'He prefers classical music to heavy metal because it is relaxing.', tr: 'Rahatlatıcı olduğu için klasik müziği heavy metale tercih eder.' },
          ],
          tip: 'LGS Tuzağı: "than" değil, mutlaka "to" kullanılır! ❌ prefer tea than coffee — ✅ prefer tea to coffee.',
        },
        {
          title: 'Görüş Bildiren Sıfatlar',
          tone: 'teal',
          explanation: 'Neden tercih ettiğimizi açıklarken "terrific / impressive / harmonic / relaxing" (olumlu) veya "unbearable / ridiculous / boring" (olumsuz) sıfatlarını kullanırız.',
          examples: [
            { en: 'I can’t stand rap music; I find it unbearable.', tr: 'Rap müziğe katlanamıyorum; dayanılmaz buluyorum.' },
            { en: 'To be honest, I am fond of trekking in nature.', tr: 'Dürüst olmak gerekirse doğada yürüyüşe düşkünüm.' },
          ],
        },
      ],
      dialogue: {
        title: 'Gençlerin Müzik ve Kitap Zevki',
        lines: [
          { speaker: 'Ece', en: 'What type of music are you keen on, Burak?', tr: 'Ne tür müziğe meraklısın Burak?' },
          { speaker: 'Burak', en: 'I prefer rock music to pop. I think pop sounds ridiculous.', tr: 'Rock müziği popa tercih ederim. Bence pop gülünç geliyor.' },
          { speaker: 'Ece', en: 'Really? I can’t stand loud music. I find jazz relaxing and harmonic.', tr: 'Gerçekten mi? Yüksek sese katlanamıyorum. Cazı rahatlatıcı ve uyumlu buluyorum.' },
          { speaker: 'Burak', en: 'Fair enough! Everyone has different tastes.', tr: 'Mantıklı! Herkesin zevki farklı.' },
        ],
      },
    },
    vocabulary: [
      { id: 'v82-1', en: 'unbearable', tr: 'dayanılmaz / katlanılmaz', pronunciation: 'an-be-rı-bıl', category: 'Görüş', exampleEn: 'I think heavy metal is unbearable.', exampleTr: 'Bence heavy metal dayanılmaz.' },
      { id: 'v82-2', en: 'ridiculous', tr: 'gülünç / saçma', pronunciation: 'ri-dik-yu-lıs', category: 'Görüş', exampleEn: 'He finds fashion shows ridiculous.', exampleTr: 'Defileleri saçma buluyor.' },
      { id: 'v82-3', en: 'terrific', tr: 'müthiş / harika', pronunciation: 'tı-ri-fik', category: 'Görüş', exampleEn: 'The concert was terrific!', exampleTr: 'Konser müthişti!' },
      { id: 'v82-4', en: 'impressive', tr: 'etkileyici', pronunciation: 'im-pre-siv', category: 'Görüş', exampleEn: 'Her voice is very impressive.', exampleTr: 'Sesi çok etkileyici.' },
      { id: 'v82-5', en: 'snob', tr: 'kendini beğenmiş / züppe', pronunciation: 'snab', category: 'Kişilik', exampleEn: 'Don’t act like a snob.', exampleTr: 'Kendini beğenmiş gibi davranma.' },
      { id: 'v82-6', en: 'fond of', tr: 'düşkün olmak', pronunciation: 'fand ov', category: 'Tercih', exampleEn: 'I am fond of biographical books.', exampleTr: 'Biyografi kitaplarına düşkünüm.' },
      { id: 'v82-7', en: 'keen on', tr: 'meraklı / hevesli olmak', pronunciation: 'kiin an', category: 'Tercih', exampleEn: 'She is keen on camping.', exampleTr: 'O kamp yapmaya meraklıdır.' },
      { id: 'v82-8', en: 'can’t stand', tr: 'katlanamamak', pronunciation: 'kent stend', category: 'Tercih', exampleEn: 'I can’t stand waking up early.', exampleTr: 'Erken uyanmaya katlanamam.' },
      { id: 'v82-9', en: 'pitch a tent', tr: 'çadır kurmak', pronunciation: 'piç ı tent', category: 'Kamp', exampleEn: 'Let’s pitch a tent near the lake.', exampleTr: 'Göl kenarına çadır kuralım.' },
      { id: 'v82-10', en: 'campfire', tr: 'kamp ateşi', pronunciation: 'kemp-fayır', category: 'Kamp', exampleEn: 'We sing songs around the campfire.', exampleTr: 'Kamp ateşi etrafında şarkı söyleriz.' },
      { id: 'v82-11', en: 'trekking', tr: 'doğa yürüyüşü', pronunciation: 'tre-king', category: 'Etkinlik', exampleEn: 'Trekking keeps me healthy.', exampleTr: 'Doğa yürüyüşü beni sağlıklı tutar.' },
      { id: 'v82-12', en: 'to be honest', tr: 'dürüst olmak gerekirse', pronunciation: 'tu bi a-nıst', category: 'İfade', exampleEn: 'To be honest, I prefer staying home.', exampleTr: 'Dürüst olmak gerekirse evde kalmayı tercih ederim.' },
    ],
    matching: [
      { id: 'm82-1', left: 'unbearable', right: 'katlanılmaz' },
      { id: 'm82-2', left: 'terrific', right: 'müthiş / harika' },
      { id: 'm82-3', left: 'ridiculous', right: 'gülünç / saçma' },
      { id: 'm82-4', left: 'fond of / keen on', right: 'düşkün / meraklı' },
      { id: 'm82-5', left: 'pitch a tent', right: 'çadır kurmak' },
      { id: 'm82-6', left: 'to be honest', right: 'dürüst olmak gerekirse' },
    ],
    fillInBlanks: [
      { id: 'fb82-1', before: 'I prefer trekking in the forest', after: 'staying at home.', answer: 'to', options: ['to', 'than', 'with'], translationTr: 'Ormanda yürüyüş yapmayı evde kalmaya tercih ederim.', explanationTr: '"prefer ... to ..." kalıbı kullanılır, "than" gelmez.' },
      { id: 'fb82-2', before: 'I can’t', after: 'heavy metal music; it gives me a headache.', answer: 'stand', options: ['stand', 'fond', 'keen'], translationTr: 'Heavy metal müziğe katlanamam; başımı ağrıtıyor.', explanationTr: '"can’t stand" = katlanamamak.' },
      { id: 'fb82-3', before: 'Ela is very keen', after: 'reading detective novels.', answer: 'on', options: ['on', 'of', 'at'], translationTr: 'Ela polisiye roman okumaya çok meraklıdır.', explanationTr: '"keen on" (+ V-ing) ve "fond of" (+ V-ing) edatlarına dikkat!' },
      { id: 'fb82-4', before: 'The view from the mountain was truly', after: '!', answer: 'impressive', options: ['impressive', 'unbearable', 'ridiculous'], translationTr: 'Dağdan görünen manzara gerçekten etkileyiciydi!', explanationTr: 'Olumlu bir ifade olduğu için "impressive" (etkileyici) doğrudur.' },
    ],
    listening: {
      title: 'Kamp Hafta Sonu ve Gençlerin Rutini',
      contextTr: 'LGS tarzı dinleme: İki gencin tercihlerini dinle ve karşılaştırma sorularını yanıtla.',
      script: 'Hi! I am Emre. On weekends, I am crazy about camping in nature. First, my friends and I pitch our tents near the lake, then we go trekking and roast marshmallows around the campfire. My sister Aslı is totally different. She finds camping unbearable because of insects. She prefers reading gothic books and listening to harmonic classical music in her room.',
      scriptTr: 'Selam! Ben Emre. Hafta sonları doğada kamp yapmaya bayılırım. Önce arkadaşlarımla göl kenarına çadırlarımızı kurarız, sonra yürüyüşe çıkar ve kamp ateşi etrafında marşmelov kızartırız. Kız kardeşim Aslı tamamen farklı. Böcekler yüzünden kamp yapmayı dayanılmaz buluyor. Odasında gotik kitaplar okumayı ve uyumlu klasik müzik dinlemeyi tercih ediyor.',
      questions: [
        { id: 'lq82-1', question: 'Why does Aslı find camping unbearable?', options: ['Because of loud music', 'Because of insects', 'Because she hates trekking'], correctIndex: 1, explanationTr: 'Metinde "because of insects" (böcekler yüzünden) ifadesi geçiyor.' },
        { id: 'lq82-2', question: 'What does Emre do right after pitching the tents?', options: ['Reads a book', 'Goes trekking', 'Listens to classical music'], correctIndex: 1, explanationTr: 'Çadırları kurduktan sonra yürüyüşe ("go trekking") çıkıyorlar.' },
      ],
      orderTask: {
        id: 'lo82-1',
        audioText: 'I prefer jazz music to heavy metal.',
        translationTr: 'Caz müziği heavy metale tercih ederim.',
        words: ['metal.', 'heavy', 'to', 'music', 'prefer', 'jazz', 'I'],
      },
    },
    speaking: [
      { id: 'sp82-1', sentence: 'To be honest, I find pop music ridiculous.', translationTr: 'Dürüst olmak gerekirse pop müziği saçma buluyorum.', phoneticTip: '"ridiculous" → ri-DİK-yu-lıs.', focusWord: 'ridiculous' },
      { id: 'sp82-2', sentence: 'I prefer camping in nature to staying indoors.', translationTr: 'Doğada kamp yapmayı içeride kalmaya tercih ederim.', phoneticTip: '"prefer" kelimesinde ikinci hece vurgulu: pri-FÖR.', focusWord: 'prefer' },
      { id: 'sp82-3', sentence: 'She is fond of listening to harmonic melodies.', translationTr: 'O uyumlu melodiler dinlemeye düşkündür.', phoneticTip: '"harmonic" → har-MA-nik.', focusWord: 'harmonic' },
    ],
    reading: {
      title: 'Teen Free-Time Preferences Survey',
      levelLabel: 'B1 · LGS',
      paragraphs: [
        'A local youth magazine asked 100 teenagers about their weekend routines and tastes. The results showed fascinating differences between indoor and outdoor preferences.',
        'Around 45% of teens say they are keen on listening to rock or pop concerts with their friends. Meanwhile, 30% prefer reading science-fiction or fantasy books at quiet cafés.',
        'Only 25% enjoy trekking and pitching tents in the mountains, yet they describe those weekends as "terrific and unforgettable".',
      ],
      glossary: [
        { word: 'fascinating', tr: 'büyüleyici' },
        { word: 'meanwhile', tr: 'bu arada' },
        { word: 'quiet', tr: 'sakin / sessiz' },
        { word: 'describe', tr: 'tanımlamak' },
        { word: 'unforgettable', tr: 'unutulmaz' },
      ],
      questions: [
        { id: 'rq82-1', question: 'Which activity is the MOST popular among teens?', options: ['Attending concerts', 'Reading at cafés', 'Pitching tents'], correctIndex: 0, explanationTr: 'Gençlerin %45’i konserlere ve müziğe meraklı (en yüksek oran).' },
        { id: 'rq82-2', question: 'How many teens prefer trekking and camping?', options: ['25%', '30%', '45%'], correctIndex: 0, explanationTr: '"Only 25% enjoy trekking and pitching tents" yazıyor.' },
      ],
    },
    writing: {
      scramble: [
        { id: 'ws82-1', promptTr: 'Kitap okumayı TV izlemeye tercih ederim.', correctSentence: 'I prefer reading books to watching TV.', words: ['TV.', 'watching', 'to', 'books', 'reading', 'prefer', 'I'] },
        { id: 'ws82-2', promptTr: 'Yüksek sese katlanamıyorum.', correctSentence: 'I can’t stand loud music.', words: ['music.', 'loud', 'stand', 'can’t', 'I'] },
      ],
      translate: [
        { id: 'wt82-1', promptTr: 'Dürüst olmak gerekirse bu çok saçma.', acceptedAnswers: ['To be honest, it is ridiculous', "To be honest, it's ridiculous", 'To be honest, this is ridiculous'], hintEn: 'To be honest, it is r...', explanationTr: '"saçma / gülünç" = ridiculous.' },
        { id: 'wt82-2', promptTr: 'Ben kamp yapmaya düşkünüm.', acceptedAnswers: ['I am fond of camping', "I'm fond of camping", 'I am keen on camping', "I'm keen on camping"], hintEn: 'I am fond of c...', explanationTr: '"fond of / keen on" + V-ing.' },
      ],
    },
    quiz: [
      {
        id: 'q82-1',
        questionType: 'reading-table',
        stimulus: 'Weekend Preferences Table:\n• Ali: Jazz (✓) | Rock (✗) | Trekking (✓)\n• Ela: Jazz (✗) | Pop (✓) | Reading Sci-Fi (✓)\n• Mert: Heavy Metal (✓) | Camping (✓) | Sci-Fi (✗)',
        question: 'Which statement is CORRECT according to the table?',
        options: [
          'Ela is fond of listening to jazz music.',
          'Ali prefers trekking to reading sci-fi.',
          'Mert hates camping in nature.',
          'Ali and Ela both love pop music.',
        ],
        correctIndex: 1,
        explanationTr: 'Tabloya göre Ali trekking sever (✓), Ela jazz sevmez (✗), Mert camping sever (✓).',
      },
      {
        id: 'q82-2',
        questionType: 'dialogue',
        stimulus: 'Deniz: What do you think about rap music?\nCan: _____. It gives me energy!',
        question: 'Which phrase completes the dialogue?',
        options: [
          'It sounds unbearable.',
          'I can’t stand it.',
          'I think it’s terrific.',
          'It is totally ridiculous.',
        ],
        correctIndex: 2,
        explanationTr: '"It gives me energy!" olumlu bir gerekçe olduğundan "terrific" (müthiş) seçilmelidir.',
      },
      {
        id: 'q82-3',
        questionType: 'lgs',
        question: 'My sister prefers _____ classical music _____ rock music.',
        options: [
          'listening / than',
          'listening to / to',
          'listen / to',
          'to listen / than',
        ],
        correctIndex: 1,
        explanationTr: '"prefer" kalıbında "to" kullanılır ve müzik dinlemek "listen to" ile ifade edilir: "prefer listening to ... to ...".',
      },
      {
        id: 'q82-4',
        questionType: 'lgs',
        question: 'A: Why do you think Emre is a bit of a snob?\nB: Because he _____.',
        options: [
          'always respects everyone’s opinions',
          'thinks he is better than everyone else',
          'shares his camping equipment',
          'backs up his friends',
        ],
        correctIndex: 1,
        explanationTr: '"snob" (kendini beğenmiş) kişi kendisini herkesten üstün gören kişidir.',
      },
    ],
  },
};
