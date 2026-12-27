import { getUnitMeta, UNIT_CONTENT_REGISTRY } from '@/src/data/curriculumData';
import { QUIZ_EXTENSIONS } from '@/src/data/quizExtensions';
import type { GradeLevel, QuizQuestion } from '@/src/types/curriculum';

export type UnitQuizFormat = 'dialogue' | 'reading' | 'invitation' | 'chat' | 'table';

export interface UnitQuizDialogueLine {
  speaker: string;
  text: string;
}

export interface UnitQuizChatMessage {
  sender: string;
  text: string;
  time?: string;
  isMe?: boolean;
}

export interface UnitQuizInvitation {
  title: string;
  subtitle?: string;
  date: string;
  time: string;
  place: string;
  fee?: string;
  rsvp?: string;
  note?: string;
}

export interface UnitQuizTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface UnitQuizQuestion {
  id: string;
  /** Türkçe konu/kazanım etiketi (karne analizi için) */
  topic: string;
  format: UnitQuizFormat;
  badge?: string;
  dialogueLines?: UnitQuizDialogueLine[];
  passage?: string;
  invitation?: UnitQuizInvitation;
  chatMessages?: UnitQuizChatMessage[];
  table?: UnitQuizTable;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  /** Key clue + why each wrong option is eliminated (educational Turkish) */
  explanationTr: string;
}

/**
 * =====================================================================
 * KOLAY SORU EKLEME NESNESİ (quizData)
 * =====================================================================
 * Anahtar formatı: quizData[sinif][unite] (Örnek: quizData[2][1] -> 2. Sınıf 1. Ünite)
 * - Soru kökü, okuma parçası, diyalog, tablo ve şıklar: %100 İNGİLİZCE
 * - explanationTr (Çözüm Açıklaması): Türkçe (kilit ipucu + yanlış şık analizi)
 */
export const quizData: Record<number, Record<number, UnitQuizQuestion[]>> = {
  // -------------------------------------------------------------------
  // GRADE 2 · UNIT 1 — WORDS (5 Complete MEB Questions)
  // -------------------------------------------------------------------
  2: {
    1: [
    {
      id: 'g2-u1-q1',
      topic: 'Kelime Bilgisi (Vocabulary)',
      format: 'dialogue',
      badge: 'Dialogue · Grade 2',
      dialogueLines: [
        { speaker: 'Teacher', text: 'Look! It is a big yellow vehicle. It takes students to school.' },
        { speaker: 'Ece', text: 'I know! It is a ________.' },
      ],
      question: 'Which word completes the dialogue?',
      options: ['bus', 'lemon', 'balloon', 'train'],
      correctIndex: 0,
      explanationTr:
        'Kilit ipucu: "big yellow vehicle" (büyük sarı araç) ve "takes students to school" (öğrencileri okula götürür) ifadeleri "bus" (okul otobüsü) kelimesini anlatır. Yanlış şıklar: B) "lemon" (limon) bir meyvedir. C) "balloon" (balon) oyuncaktır. D) "train" (tren) raylarda gider, okul servisi değildir.',
    },
    {
      id: 'g2-u1-q2',
      topic: 'Kelime Bilgisi (Vocabulary)',
      format: 'dialogue',
      badge: 'Dialogue · Grade 2',
      dialogueLines: [
        { speaker: 'Mom', text: 'We are at the cafe. Do you want a cold, sweet dessert?' },
        { speaker: 'Can', text: 'Yes, please! ________, please.' },
      ],
      question: 'Choose the best option to complete the conversation.',
      options: ['A taxi', 'An ice cream', 'A television', 'A hospital'],
      correctIndex: 1,
      explanationTr:
        'Kilit ipucu: "cold, sweet dessert" (soğuk ve tatlı bir tatlı) ifadesi doğrudan "ice cream" (dondurma) anlamını verir. Yanlış şıklar: A) "taxi" (taksi) ulaşım aracıdır. C) "television" (televizyon) eşyadır. D) "hospital" (hastane) bir yerdir.',
    },
    {
      id: 'g2-u1-q3',
      topic: 'Diyalog Tamamlama',
      format: 'dialogue',
      badge: 'Dialogue · Grade 2',
      dialogueLines: [
        { speaker: 'Ali', text: 'My uncle works with doctors. He helps sick people.' },
        { speaker: 'Mina', text: 'So, he works at a ________.' },
      ],
      question: 'Complete the dialogue with the correct word.',
      options: ['park', 'restaurant', 'hospital', 'radio'],
      correctIndex: 2,
      explanationTr:
        'Kilit ipucu: "doctors" (doktorlar) ve "helps sick people" (hasta insanlara yardım eder) sözcükleri "hospital" (hastane) kelimesine götürür. Yanlış şıklar: A) "park" oyun alanıdır. B) "restaurant" yemek yenilen yerdir. D) "radio" bir elektronik eşyadır.',
    },
    {
      id: 'g2-u1-q4',
      topic: 'Kelime Bilgisi (Vocabulary)',
      format: 'dialogue',
      badge: 'Dialogue · Grade 2',
      dialogueLines: [
        { speaker: 'Elif', text: 'Look up! It has two wings and it is flying in the sky.' },
        { speaker: 'Kerem', text: 'Oh, it is a ________!' },
      ],
      question: 'What does Kerem say?',
      options: ['telephone', 'biscuit', 'cake', 'plane'],
      correctIndex: 3,
      explanationTr:
        'Kilit ipucu: "two wings" (iki kanat) ve "flying in the sky" (gökyüzünde uçuyor) ipuçları "plane" (uçak) anlamına gelir. Yanlış şıklar: A) "telephone" (telefon) konuşma aracıdır. B) "biscuit" (bisküvi) ve C) "cake" (pasta) yiyecektir, uçamaz.',
    },
    {
      id: 'g2-u1-q5',
      topic: 'Diyalog Tamamlama',
      format: 'dialogue',
      badge: 'Dialogue · Grade 2',
      dialogueLines: [
        { speaker: 'Deniz', text: 'Let’s buy milk, bread, and eggs for breakfast. Is there a ________ near here?' },
        { speaker: 'Yusuf', text: 'Yes! It is right next to the park.' },
      ],
      question: 'Which of the following fills in the blank?',
      options: ['supermarket', 'guitar', 'zebra', 'ambulance'],
      correctIndex: 0,
      explanationTr:
        'Kilit ipucu: "buy milk, bread, and eggs" (süt, ekmek ve yumurta satın almak) ifadesi yiyecek alınan "supermarket"i gösterir. Yanlış şıklar: B) "guitar" (gitar) müzik aletidir. C) "zebra" bir hayvandır. D) "ambulance" (ambulans) hasta taşıyan araçtır.',
    },
    ],
  },

  // -------------------------------------------------------------------
  // GRADE 3 · UNIT 1 — GREETING (5 Complete MEB Questions)
  // -------------------------------------------------------------------
  3: {
    1: [
    {
      id: 'g3-u1-q1',
      topic: 'Selamlaşma İfadeleri (Greeting)',
      format: 'dialogue',
      badge: 'Dialogue · Grade 3',
      dialogueLines: [
        { speaker: 'Selin', text: 'Hello! It is 8:00 a.m. in the morning. ________, Miss Kaya!' },
        { speaker: 'Miss Kaya', text: 'Good morning, Selin! How are you today?' },
      ],
      question: 'Which of the following completes the dialogue?',
      options: ['Good night', 'Good morning', 'Goodbye', 'Good evening'],
      correctIndex: 1,
      explanationTr:
        'Kilit ipucu: Saat "8:00 a.m. in the morning" (sabah 08:00) ve öğretmen "Good morning" diye karşılık veriyor. Doğru selamlaşma "Good morning" (Günaydın) olmalıdır. Yanlış şıklar: A) "Good night" yatarken söylenir. C) "Goodbye" ayrılırken kullanılır. D) "Good evening" akşam selamıdır.',
    },
    {
      id: 'g3-u1-q2',
      topic: 'Tanışma ve Soru Kalıpları',
      format: 'dialogue',
      badge: 'Dialogue · Grade 3',
      dialogueLines: [
        { speaker: 'Mert', text: 'Hi! My name is Mert. ________?' },
        { speaker: 'Zeynep', text: 'My name is Zeynep. Nice to meet you!' },
      ],
      question: 'Which question does Mert ask?',
      options: ['How old are you', 'How are you', 'What is your name', 'Spell your name'],
      correctIndex: 2,
      explanationTr:
        'Kilit ipucu: Zeynep "My name is Zeynep." (Benim adım Zeynep.) diye yanıt verdiği için Mert isim sormuştur: "What is your name?". Yanlış şıklar: A) "How old are you" yaş sorar. B) "How are you" hal hatır sorar. D) "Spell your name" adın harflerini tek tek söylemeyi ister.',
    },
    {
      id: 'g3-u1-q3',
      topic: 'Sayılar ve İşlemler (Numbers)',
      format: 'dialogue',
      badge: 'Dialogue · Grade 3',
      dialogueLines: [
        { speaker: 'Ege', text: 'Happy birthday, Aras! Are you nine years old now?' },
        { speaker: 'Aras', text: 'No, I am ________. (7 + 5 = ?)' },
      ],
      question: 'According to the dialogue, how old is Aras?',
      options: ['eleven', 'thirteen', 'fourteen', 'twelve'],
      correctIndex: 3,
      explanationTr:
        'Kilit ipucu: "7 + 5 = 12" işleminin İngilizce karşılığı "twelve" (on iki)dir. Yanlış şıklar: A) "eleven" 11, B) "thirteen" 13, C) "fourteen" 14 demektir.',
    },
    {
      id: 'g3-u1-q4',
      topic: 'Vedalaşma İfadeleri (Farewell)',
      format: 'dialogue',
      badge: 'Dialogue · Grade 3',
      dialogueLines: [
        { speaker: 'Ceren', text: 'It is 10:30 p.m. and I am going to bed now. ________, Dad.' },
        { speaker: 'Dad', text: 'Sweet dreams, honey!' },
      ],
      question: 'Choose the correct expression to complete the dialogue.',
      options: ['Good night', 'Good afternoon', 'Great, thanks', 'Hello'],
      correctIndex: 0,
      explanationTr:
        'Kilit ipucu: "going to bed" (yatağa gidiyorum) ve babanın "Sweet dreams" (tatlı rüyalar) demesi gece vedalaşması olan "Good night" (İyi geceler) ifadesini gerektirir. Yanlış şıklar: B) "Good afternoon" öğleden sonra selamıdır. C) "Great, thanks" hal hatır sorusuna cevaptır. D) "Hello" karşılaşma selamıdır.',
    },
    {
      id: 'g3-u1-q5',
      topic: 'Diyalog Tamamlama',
      format: 'dialogue',
      badge: 'Dialogue · Grade 3',
      dialogueLines: [
        { speaker: 'Lina', text: 'How do you spell your name?' },
        { speaker: 'Tom', text: 'T - O - M.' },
        { speaker: 'Lina', text: 'Great! ________?' },
        { speaker: 'Tom', text: 'I am ten years old.' },
      ],
      question: 'Which question completes the end of the dialogue?',
      options: ['What is that', 'How old are you', 'Who is she', 'Good evening'],
      correctIndex: 1,
      explanationTr:
        'Kilit ipucu: Tom "I am ten years old." (On yaşındayım.) diye cevap verdiğine göre Lina yaş sormuştur: "How old are you?". Yanlış şıklar: A) "What is that" nesne sorar. C) "Who is she" bir kızın kim olduğunu sorar. D) "Good evening" soru değildir.',
    },
    ],
  },

  // -------------------------------------------------------------------
  // GRADE 4 · UNIT 1 — CLASSROOM RULES (5 Complete MEB Questions)
  // -------------------------------------------------------------------
  4: {
    1: [
    {
      id: 'g4-u1-q1',
      topic: 'İzin İsteme (May I?)',
      format: 'dialogue',
      badge: 'Dialogue · Grade 4',
      dialogueLines: [
        { speaker: 'Defne', text: 'Excuse me, teacher. It is very hot in the classroom. ________?' },
        { speaker: 'Teacher', text: 'Of course, you may. Go ahead.' },
      ],
      question: 'Which of the following completes Defne’s request?',
      options: [
        'May I open the window',
        'May I close the window',
        'May I sharpen my pencil',
        'May I clean the board',
      ],
      correctIndex: 0,
      explanationTr:
        'Kilit ipucu: "It is very hot in the classroom." (Sınıf çok sıcak.) ifadesi sınıfı serinletmek için pencere açma iznini gerektirir: "May I open the window?". Yanlış şıklar: B) pencereyi kapatmak sınıfı daha sıcak yapar. C) kalem açmak ve D) tahtayı silmek sıcaklıkla ilgili değildir.',
    },
    {
      id: 'g4-u1-q2',
      topic: 'Diyalog Tamamlama',
      format: 'dialogue',
      badge: 'Dialogue · Grade 4',
      dialogueLines: [
        { speaker: 'Emir', text: 'Can I borrow your eraser, please?' },
        { speaker: 'Ada', text: '________. I need it right now.' },
      ],
      question: 'What does Ada say to refuse politely?',
      options: ['Here you are', 'Sure, of course', 'Sorry, not right now', 'You are welcome'],
      correctIndex: 2,
      explanationTr:
        'Kilit ipucu: "I need it right now." (Şu an ona ihtiyacım var.) cümlesi kibarca reddetmeyi gerektirir: "Sorry, not right now." (Üzgünüm, şu an olmaz.). Yanlış şıklar: A) "Here you are" ve B) "Sure, of course" kabul ifadeleridir. D) "You are welcome" ise "Thank you" karşılığında söylenir.',
    },
    {
      id: 'g4-u1-q3',
      topic: 'Sınıf İçi Yönergeler (Classroom Rules)',
      format: 'dialogue',
      badge: 'Dialogue · Grade 4',
      dialogueLines: [
        { speaker: 'Teacher', text: 'I cannot hear you well! ________, please.' },
        { speaker: 'Ozan', text: 'OK, teacher. Page twenty-five!' },
      ],
      question: 'Complete the teacher’s sentence.',
      options: ['Sit down', 'Be quiet', 'Say that again', 'Turn on the lights'],
      correctIndex: 2,
      explanationTr:
        'Kilit ipucu: "I cannot hear you!" (Seni duyamıyorum!) ve Ozan’ın sayfa numarasını tekrar söylemesi "Say that again, please." (Tekrar söyler misin lütfen.) ifadesini gerektirir. Yanlış şıklar: A) "Sit down" (Otur), B) "Be quiet" (Sessiz ol) ve D) "Turn on the lights" (Işıkları aç) duymamakla ilgili değildir.',
    },
    {
      id: 'g4-u1-q4',
      topic: 'Sayılar ve İşlemler (Numbers)',
      format: 'dialogue',
      badge: 'Dialogue · Grade 4',
      dialogueLines: [
        { speaker: 'Teacher', text: 'There are thirty pencils on the green desk and fifteen on the blue desk.' },
        { speaker: 'Sude', text: 'In total, there are ________ pencils!' },
      ],
      question: 'Which number completes Sude’s answer?',
      options: ['thirty-five', 'forty-five', 'fifty', 'forty'],
      correctIndex: 1,
      explanationTr:
        'Kilit ipucu: "thirty" (30) + "fifteen" (15) = 45. 45’in İngilizce yazılışı "forty-five"dır. Yanlış şıklar: A) 35, C) 50, D) 40 demektir.',
    },
    {
      id: 'g4-u1-q5',
      topic: 'Rica ve Yanıt Kalıpları',
      format: 'dialogue',
      badge: 'Dialogue · Grade 4',
      dialogueLines: [
        { speaker: 'Pelin', text: 'Give me the scissors, please.' },
        { speaker: 'Bora', text: '________.' },
        { speaker: 'Pelin', text: 'Thank you very much!' },
      ],
      question: 'Which of the following fits the blank?',
      options: ['No, sorry', 'Stay quiet', 'Go to the board', 'Here you are'],
      correctIndex: 3,
      explanationTr:
        'Kilit ipucu: Pelin hemen ardından "Thank you very much!" (Çok teşekkür ederim!) dediği için Bora makası uzatmış olmalıdır: "Here you are." (Buyurun.). Yanlış şıklar: A) "No, sorry" reddetmedir. B) "Stay quiet" ve C) "Go to the board" eşya verirken kullanılmaz.',
    },
    ],
  },

  // -------------------------------------------------------------------
  // GRADE 5 · UNIT 1 — HELLO! (5 Complete MEB Questions)
  // -------------------------------------------------------------------
  5: {
    1: [
    {
      id: 'g5-u1-q1',
      topic: 'Okuduğunu Anlama (Reading)',
      format: 'reading',
      badge: 'Reading · Grade 5',
      passage:
        'Hi! I am Lucia. I am from Spain and I am 11 years old. I study at Sunflower Secondary School. I can speak Spanish and English, and I am learning Turkish now. My favorite class is Science because I love doing experiments, but I dislike History.',
      question: 'Which of the following is CORRECT according to the text?',
      options: [
        'She can speak three languages fluently.',
        'She enjoys History lessons very much.',
        'She is a Spanish student who likes Science.',
        'She is twelve years old.',
      ],
      correctIndex: 2,
      explanationTr:
        'Kilit ipucu: Metinde "I am from Spain" (İspanyol) ve "My favorite class is Science" (En sevdiğim ders Fen Bilimleri) cümleleri yer alır. Yanlış şıklar: A) Türkçeyi henüz öğreniyor ("learning Turkish now"), üç dili akıcı konuşmuyor. B) Tarih dersini sevmediğini ("dislike History") söylüyor. D) 12 değil 11 yaşındadır.',
    },
    {
      id: 'g5-u1-q2',
      topic: 'Ülkeler ve Milliyetler (Countries)',
      format: 'dialogue',
      badge: 'Dialogue · Grade 5',
      dialogueLines: [
        { speaker: 'Arda', text: '________?' },
        { speaker: 'Kenji', text: 'I am from Japan. I am Japanese.' },
        { speaker: 'Arda', text: 'Cool! How many languages do you speak?' },
        { speaker: 'Kenji', text: 'Two. Japanese and English.' },
      ],
      question: 'Which question does Arda ask first?',
      options: [
        'What is your favorite class',
        'Where are you from',
        'How old are you',
        'When is your P.E. class',
      ],
      correctIndex: 1,
      explanationTr:
        'Kilit ipucu: Kenji "I am from Japan. I am Japanese." (Japonya’danım, Japonum.) diye cevap verdiği için Arda ülkesini/nereli olduğunu sormuştur: "Where are you from?". Yanlış şıklar: A) favori dersi, C) yaşı, D) beden eğitimi dersinin zamanını sorar.',
    },
    {
      id: 'g5-u1-q3',
      topic: 'Okul Dersleri (School Subjects)',
      format: 'dialogue',
      badge: 'Dialogue · Grade 5',
      dialogueLines: [
        { speaker: 'Eylül', text: 'I love solving problems and working with numbers.' },
        { speaker: 'Berat', text: 'Oh, really? So your favorite lesson must be ________!' },
      ],
      question: 'Complete the dialogue with the correct school subject.',
      options: ['Maths', 'Art', 'Music', 'Geography'],
      correctIndex: 0,
      explanationTr:
        'Kilit ipucu: "solving problems" (problem çözmek) ve "working with numbers" (sayılarla çalışmak) doğrudan "Maths" (Matematik) dersini gösterir. Yanlış şıklar: B) Resim, C) Müzik ve D) Coğrafya sayılar ve problem çözme odaklı değildir.',
    },
    {
      id: 'g5-u1-q4',
      topic: 'Okuduğunu Anlama (Reading)',
      format: 'reading',
      badge: 'Reading · Grade 5',
      passage:
        'Welcome to our school club! Let’s meet our new friend, Daniel. He comes from Germany, so he speaks German. He hates drawing pictures, but he is great at playing basketball and running fast. His favorite day at school is Wednesday because he has double P.E. on that day.',
      question: 'According to the text, why does Daniel love Wednesdays?',
      options: [
        'He has double Art lessons on that day.',
        'He enjoys doing sports in his P.E. classes.',
        'He learns German at the school club.',
        'He plays music with his new friends.',
      ],
      correctIndex: 1,
      explanationTr:
        'Kilit ipucu: Metinde "playing basketball and running fast" ve "double P.E. on that day" (o gün çift Beden Eğitimi dersi var) ifadeleri geçer. Yanlış şıklar: A) Resim çizmeyi sevmiyor ("hates drawing pictures"). C) Almancayı zaten Almanya’dan geldiği için konuşuyor, kulüpte öğrenmiyor. D) Müzikten hiç söz edilmiyor.',
    },
    {
      id: 'g5-u1-q5',
      topic: 'Diyalog Tamamlama',
      format: 'dialogue',
      badge: 'Dialogue · Grade 5',
      dialogueLines: [
        { speaker: 'Nisa', text: 'Hi, Mark! This is my friend, Tom.' },
        { speaker: 'Mark', text: '________, Tom!' },
        { speaker: 'Tom', text: 'Glad to meet you too, Mark!' },
      ],
      question: 'Which expression best completes the dialogue?',
      options: [
        'I am bad at Maths',
        'I don’t like English',
        'Nice to meet you',
        'See you tomorrow',
      ],
      correctIndex: 2,
      explanationTr:
        'Kilit ipucu: Tom "Glad to meet you too!" (Ben de tanıştığımıza memnun oldum!) diye yanıtladığı için Mark tanışma ifadesi olan "Nice to meet you"yu kullanmıştır. Yanlış şıklar: A) ve B) derslerle ilgili olumsuz cümlelerdir; D) "See you tomorrow" ayrılırken söylenir.',
    },
    ],
  },

  // -------------------------------------------------------------------
  // GRADE 6 · UNIT 1 — LIFE (5 Complete MEB Questions)
  // -------------------------------------------------------------------
  6: {
    1: [
    {
      id: 'g6-u1-q1',
      topic: 'Okuduğunu Anlama (Reading)',
      format: 'reading',
      badge: 'Reading · Grade 6',
      passage:
        'On weekdays, Berk wakes up at quarter past seven. He has a healthy breakfast with his family at half past seven and catches the school bus at eight o’clock. His classes finish at three o’clock. After school, he attends a guitar course on Tuesdays and Fridays, and he rests at home on other days.',
      question: 'Which of the following is TRUE according to the text?',
      options: [
        'He wakes up at 7:30 on weekdays.',
        'He goes to his guitar course twice a week.',
        'He takes the school bus at 7:15.',
        'His school finishes in the morning.',
      ],
      correctIndex: 1,
      explanationTr:
        'Kilit ipucu: "on Tuesdays and Fridays" (Salı ve Cuma günleri) haftada iki gün demektir; yani "twice a week" (haftada iki kez) doğrudur. Yanlış şıklar: A) 7:30 kahvaltı saatidir; uyanma saati 7:15’tir ("quarter past seven"). C) Servis saati 8:00’dir. D) Dersler öğleden sonra 15:00’te biter.',
    },
    {
      id: 'g6-u1-q2',
      topic: 'Tarihler (Dates)',
      format: 'dialogue',
      badge: 'Dialogue · Grade 6',
      dialogueLines: [
        { speaker: 'Sena', text: '________?' },
        { speaker: 'Mert', text: 'It is the twenty-third of April.' },
        { speaker: 'Sena', text: 'Oh, it is Children’s Day in Türkiye!' },
      ],
      question: 'Which question does Sena ask Mert?',
      options: [
        'What time is it',
        'Where do you study',
        'What is the date today',
        'How do you go to school',
      ],
      correctIndex: 2,
      explanationTr:
        'Kilit ipucu: "the twenty-third of April" (23 Nisan) bir tarih ifadesidir. Tarih sormak için "What is the date today?" kullanılır. Yanlış şıklar: A) saat sorar. B) okulun yerini sorar. D) okula nasıl gidildiğini sorar.',
    },
    {
      id: 'g6-u1-q3',
      topic: 'Saatleri Söyleme (Telling the Time)',
      format: 'dialogue',
      badge: 'Dialogue · Grade 6',
      dialogueLines: [
        { speaker: 'Teacher', text: 'The science exam starts at 10:45.' },
        { speaker: 'Efe', text: 'Oh, let’s hurry! It starts at ________!' },
      ],
      question: 'Choose the correct way to say "10:45".',
      options: [
        'quarter past ten',
        'quarter to eleven',
        'half past ten',
        'quarter to ten',
      ],
      correctIndex: 1,
      explanationTr:
        'Kilit ipucu: 10:45 = 11’e çeyrek var. İngilizcede "çeyrek var" kalıbı "quarter to" + bir sonraki saat olduğundan doğru cevap "quarter to eleven"dir. Yanlış şıklar: A) 10:15, C) 10:30, D) 09:45 demektir.',
    },
    {
      id: 'g6-u1-q4',
      topic: 'Okuduğunu Anlama (Reading)',
      format: 'reading',
      badge: 'Reading · Grade 6',
      passage:
        'Hello, I am Maya. My weekends are very different from my weekdays. I usually get up late, around 10 a.m. After a big breakfast, I visit my grandparents with my parents on Saturdays. On Sundays, I always tidy my room and do my homework before evening.',
      question: 'Which question does NOT have an answer in the text?',
      options: [
        'When does Maya visit her grandparents?',
        'What does Maya do on Sundays?',
        'What time does Maya get up on weekends?',
        'What is Maya’s favorite school subject?',
      ],
      correctIndex: 3,
      explanationTr:
        'Kilit ipucu: Parçada okul derslerinden hiç bahsedilmediği için "favori okul dersi" sorusunun cevabı yoktur. Diğer soruların cevapları metindedir: A) "on Saturdays". B) "tidy my room and do my homework". C) "around 10 a.m.".',
    },
    {
      id: 'g6-u1-q5',
      topic: 'Günlük Rutinler (Daily Routines)',
      format: 'dialogue',
      badge: 'Dialogue · Grade 6',
      dialogueLines: [
        { speaker: 'Kaan', text: 'I help my mom in the kitchen, ________ the dog, and take a nap after school.' },
        { speaker: 'Deniz', text: 'You have a very busy afternoon!' },
      ],
      question: 'Which verb correctly completes the sentence?',
      options: ['walk', 'listen', 'read', 'attend'],
      correctIndex: 0,
      explanationTr:
        'Kilit ipucu: Köpekle yapılan günlük rutin kalıbı "walk the dog" (köpeği gezdirmek) ifadesidir. Yanlış şıklar: B) "listen" (müzik dinlemek), C) "read" (kitap okumak) ve D) "attend" (kursa katılmak) "the dog" ile kullanılmaz.',
    },
    ],
  },

  // -------------------------------------------------------------------
  // GRADE 7 · UNIT 1 — APPEARANCE AND PERSONALITY (5 Complete MEB Questions)
  // -------------------------------------------------------------------
  7: {
    1: [
    {
      id: 'g7-u1-q1',
      topic: 'Okuduğunu Anlama (Reading)',
      format: 'reading',
      badge: 'Reading · Grade 7',
      passage:
        'Melis is my best friend. She never tells lies, so everyone trusts her completely. When I have a problem, she always listens and shares her things with me. However, she never changes her mind once she makes a decision!',
      question: 'Which personality trait is NOT mentioned in the text?',
      options: ['honest', 'generous', 'punctual', 'stubborn'],
      correctIndex: 2,
      explanationTr:
        'Kilit ipucu: Metinde dakik olmakla ("punctual") ilgili hiçbir bilgi yoktur. Diğer üç sıfat doğrudan metinden çıkarılır: A) "never tells lies" → honest (dürüst). B) "shares her things" → generous (cömert). D) "never changes her mind" → stubborn (inatçı).',
    },
    {
      id: 'g7-u1-q2',
      topic: 'Dilbilgisi (Grammar) · Dış Görünüş Sorusu',
      format: 'dialogue',
      badge: 'Dialogue · Grade 7',
      dialogueLines: [
        { speaker: 'Tuna', text: 'Who is the new student in your class? ________?' },
        { speaker: 'İrem', text: 'She is tall and slim with long curly brown hair and green eyes.' },
      ],
      question: 'Which question completes the dialogue?',
      options: [
        'What is she like',
        'What does she look like',
        'What does she like doing',
        'Where does she live',
      ],
      correctIndex: 1,
      explanationTr:
        'Kilit ipucu: İrem fiziksel görünüşü (uzun, ince, kıvırcık kahverengi saç, yeşil göz) anlattığı için dış görünüş sorusu "What does she look like?" kullanılmalıdır. Yanlış şıklar: A) kişilik sorar. C) hobilerini sorar. D) yaşadığı yeri sorar.',
    },
    {
      id: 'g7-u1-q3',
      topic: 'Karşılaştırma Sıfatları (Comparatives)',
      format: 'reading',
      badge: 'Reading · Grade 7',
      passage:
        'Ali and his brother Emre are very different. Ali loves meeting new people and goes to school clubs every day, so he has lots of friends. Emre prefers staying at home and feels nervous when he speaks in front of the class. Also, Ali is 175 cm tall, while Emre is 162 cm tall.',
      question: 'Which comparison is CORRECT according to the text?',
      options: [
        'Emre is more outgoing than Ali.',
        'Ali is shorter than Emre.',
        'Emre is shyer than Ali.',
        'Both brothers hate meeting new people.',
      ],
      correctIndex: 2,
      explanationTr:
        'Kilit ipucu: Emre sınıfta konuşurken gerginleşiyor ve evde kalmayı tercih ediyor ("feels nervous", "prefers staying at home"); yani Ali’den daha utangaçtır ("shyer than Ali"). Yanlış şıklar: A) Daha dışa dönük olan Ali’dir. B) Ali (175 cm) Emre’den (162 cm) daha uzundur. D) Sadece Emre çekingen; Ali yeni insanlarla tanışmayı sever.',
    },
    {
      id: 'g7-u1-q4',
      topic: 'Kelime Bilgisi (Vocabulary) · Kişilik',
      format: 'dialogue',
      badge: 'Dialogue · Grade 7',
      dialogueLines: [
        { speaker: 'Dad', text: 'Your cousin Burak always breaks things at home. Why?' },
        { speaker: 'Sinem', text: 'Oh Dad, he is just a bit ________! He doesn’t do it on purpose.' },
      ],
      question: 'Which word best completes Sinem’s sentence?',
      options: ['clumsy', 'selfish', 'easygoing', 'thoughtful'],
      correctIndex: 0,
      explanationTr:
        'Kilit ipucu: "always breaks things" (sürekli bir şeyleri kırıyor) ve "doesn’t do it on purpose" (bilerek yapmıyor) ifadeleri "sakar" anlamındaki "clumsy" kelimesini verir. Yanlış şıklar: B) "selfish" bencil, C) "easygoing" uyumlu/rahat, D) "thoughtful" düşünceli demektir.',
    },
    {
      id: 'g7-u1-q5',
      topic: 'Kelime Bilgisi (Vocabulary) · Kişilik',
      format: 'dialogue',
      badge: 'Dialogue · Grade 7',
      dialogueLines: [
        { speaker: 'Selma', text: 'My uncle arrives at every meeting five minutes early.' },
        { speaker: 'Kerem', text: 'Wow, he is really ________! I am usually late.' },
      ],
      question: 'Choose the correct adjective to describe Selma’s uncle.',
      options: ['forgetful', 'stingy', 'mean', 'punctual'],
      correctIndex: 3,
      explanationTr:
        'Kilit ipucu: "arrives five minutes early" (beş dakika erken varır) ifadesi dakikliği, yani "punctual" sıfatını gösterir. Yanlış şıklar: A) "forgetful" unutkan, B) "stingy" cimri, C) "mean" kaba/cimri anlamındadır ve erken gelmekle ilgisi yoktur.',
    },
    ],
  },

  // -------------------------------------------------------------------
  // GRADE 8 · UNIT 1 — FRIENDSHIP (5 Complete LGS New-Gen Questions)
  // -------------------------------------------------------------------
  8: {
    1: [
    {
      id: 'g8-u1-q1',
      topic: 'Davetiye ve Bilgi Analizi (LGS)',
      format: 'invitation',
      badge: 'LGS Style · Invitation',
      invitation: {
        title: 'SPRING PICNIC & BARBECUE PARTY',
        subtitle: 'Class 8-B Reunion — Don’t miss the fun!',
        date: 'Sunday, May 18',
        time: '12:30 p.m. – 17:00 p.m.',
        place: 'Pine Forest Picnic Area',
        fee: '150 TL per person (drinks included)',
        rsvp: 'Please text Efe before May 15.',
      },
      question: 'Which question does NOT have an answer on the invitation card?',
      options: [
        'Where is the event going to take place?',
        'How much do students need to pay?',
        'Who is going to prepare the food?',
        'When is the deadline to inform Efe?',
      ],
      correctIndex: 2,
      explanationTr:
        'Kilit ipucu: Davetiyede yemeği kimin hazırlayacağı ("Who is going to prepare the food?") hiç belirtilmemiştir. Yanlış şıklar (cevabı kartta vardır): A) Yer: "Pine Forest Picnic Area". B) Ücret: "150 TL per person". D) Son bildirim tarihi: "before May 15".',
    },
    {
      id: 'g8-u1-q2',
      topic: 'Mesajlaşma ve Mazeret Analizi (LGS)',
      format: 'chat',
      badge: 'LGS Style · Group Chat',
      chatMessages: [
        { sender: 'Kaan', text: 'Hey guys! Shall we watch a sci-fi movie at my place tonight?', time: '14:10', isMe: true },
        { sender: 'Mina', text: 'Awesome! I’ll bring popcorn and juice. Count me in!', time: '14:12' },
        { sender: 'Arda', text: 'I’d love to, but my grandparents are visiting us tonight.', time: '14:15' },
        { sender: 'Selin', text: 'Sci-fi isn’t really my thing. Can we watch a comedy instead?', time: '14:17' },
        { sender: 'Tuna', text: 'Sounds great! What time does it start?', time: '14:19' },
      ],
      question: 'Who refuses the invitation by giving an excuse?',
      options: ['Mina', 'Arda', 'Selin', 'Tuna'],
      correctIndex: 1,
      explanationTr:
        'Kilit ipucu: Arda "I’d love to, but my grandparents are visiting us tonight." (Çok isterdim ama bu akşam büyükanne ve büyükbabam bizi ziyaret ediyor.) diyerek mazeret bildirip reddetmiştir. Yanlış şıklar: A) Mina "Count me in!" diyerek kabul ediyor. C) Selin mazeret vermiyor; sadece film türünü değiştirmeyi öneriyor. D) Tuna "Sounds great!" diyerek kabul edip saati soruyor.',
    },
    {
      id: 'g8-u1-q3',
      topic: 'Tablo Yorumlama (LGS)',
      format: 'table',
      badge: 'LGS Style · Table',
      table: {
        caption: 'Weekend plans and preferences of four friends',
        headers: ['Student', 'Saturday at 3 p.m.', 'Likes', 'Dislikes'],
        rows: [
          ['Zeynep', 'Cinema club', 'Sci-fi movies', 'Concerts'],
          ['Emir', 'Free (Available)', 'Live rock music', 'Book fairs'],
          ['Defne', 'Family dinner', 'Bowling', 'Horror movies'],
          ['Ozan', 'Free (Available)', 'Author talks', 'Rock concerts'],
        ],
      },
      question: 'According to the table, who is the BEST person to invite to a rock concert on Saturday at 3 p.m.?',
      options: ['Zeynep', 'Emir', 'Defne', 'Ozan'],
      correctIndex: 1,
      explanationTr:
        'Kilit ipucu: İki koşul birlikte sağlanmalı: (1) Cumartesi 15:00’te müsait olmak ("Free") ve (2) rock müziği sevmek ("Live rock music"). Sadece Emir her iki koşulu da sağlar. Yanlış şıklar: A) Zeynep hem meşgul hem de konser sevmiyor. C) Defne’nin aile yemeği var. D) Ozan müsait ama rock konserlerini sevmiyor.',
    },
    {
      id: 'g8-u1-q4',
      topic: 'Diyalog Tamamlama (Davet Kabul/Red)',
      format: 'chat',
      badge: 'LGS Style · Chat',
      chatMessages: [
        { sender: 'Nehir', text: 'Are you doing anything on Sunday afternoon?', time: '10:05' },
        { sender: 'Can', text: 'No, not at all. Why do you ask?', time: '10:07', isMe: true },
        { sender: 'Nehir', text: 'Would you like to join our cycling tour by the lake?', time: '10:08' },
        { sender: 'Can', text: '________ I never miss outdoor activities!', time: '10:09', isMe: true },
      ],
      question: 'Which of the following completes Can’s message?',
      options: [
        'I’m sorry, I have to study for Maths.',
        'I definitely can’t stand cycling.',
        'Maybe another time, I feel tired.',
        'Why not? That sounds terrific!',
      ],
      correctIndex: 3,
      explanationTr:
        'Kilit ipucu: Can boşluktan hemen sonra "I never miss outdoor activities!" (Açık hava etkinliklerini asla kaçırmam!) dediğine göre daveti istekle kabul etmiştir: "Why not? That sounds terrific!". Yanlış şıklar: A) mazeretli red. B) olumsuz tutum ("can’t stand"). C) kibarca erteleme/reddir.',
    },
    {
      id: 'g8-u1-q5',
      topic: 'Tablo ve Anket Yorumlama (LGS)',
      format: 'table',
      badge: 'LGS Style · Survey',
      table: {
        caption: 'Survey: "What is the most important quality in a true friend?" (100 Students)',
        headers: ['Quality', 'Number of Students', 'Description'],
        rows: [
          ['Honest', '42', 'Always tells the truth'],
          ['Supportive', '28', 'Backs you up in hard times'],
          ['Funny', '18', 'Makes you laugh and have fun'],
          ['Generous', '12', 'Shares things with others'],
        ],
      },
      question: 'Which of the following is CORRECT according to the survey results?',
      options: [
        'Students think making jokes is more important than telling the truth.',
        'More than half of the students care about sharing things.',
        'Being supportive is less popular than being funny.',
        'Honesty is the most important quality for the students.',
      ],
      correctIndex: 3,
      explanationTr:
        'Kilit ipucu: En yüksek sayı 42 ile "Honest" (Dürüst) seçeneğindedir; bu yüzden "Honesty is the most important quality" (Dürüstlük en önemli özelliktir) çıkarımı doğrudur. Yanlış şıklar: A) Şaka yapmak (18) doğru söylemekten (42) daha önemli değildir. B) Paylaşımcılık (12) yarıdan (50) çok azdır. C) Destekleyici olmak (28) komik olmaktan (18) daha popülerdir.',
    },
    ],
  },
};

/** Normalleştirilmiş sayı ayrıştırıcı ("g2", "2. sınıf", "2" -> 2). */
function parseQuizNum(value: GradeLevel | number | string): number {
  const digits = String(value ?? '').replace(/\D/g, '');
  return digits ? parseInt(digits, 10) : NaN;
}

function parseDialogueLines(raw: string): UnitQuizDialogueLine[] | null {
  const lines = raw
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
  if (lines.length < 2) return null;
  const parsed: UnitQuizDialogueLine[] = [];
  for (const line of lines) {
    const match = line.match(/^([A-Za-zÇĞİÖŞÜçğıöşü0-9.\s]{1,20}):\s*(.+)$/);
    if (!match) return null;
    parsed.push({ speaker: match[1].trim(), text: match[2].trim() });
  }
  return parsed.length >= 2 ? parsed : null;
}

function inferTopicLabel(q: QuizQuestion, unitTitleTr?: string): string {
  const stim = (q.stimulus || '').toLowerCase();
  const text = (q.question || '').toLowerCase();
  if (q.questionType === 'reading-table' || stim.includes('table') || stim.includes('match:')) {
    return 'Tablo ve Bilgi Analizi';
  }
  if (stim.includes('davet') || stim.includes('invitation')) {
    return 'Davetiye ve Bilgi Analizi (LGS)';
  }
  if (q.questionType === 'dialogue' || parseDialogueLines(q.stimulus || '') || parseDialogueLines(q.question || '')) {
    return 'Diyalog Tamamlama';
  }
  if (q.stimulus || text.includes('according to the text') || text.includes('news report')) {
    return 'Okuduğunu Anlama (Reading)';
  }
  if (unitTitleTr) {
    return `Kelime ve Dilbilgisi (${unitTitleTr})`;
  }
  return 'Kelime ve Dilbilgisi';
}

function adaptCurriculumQuestion(
  q: QuizQuestion,
  grade: number,
  unitNumber: number,
  unitTitleTr?: string
): UnitQuizQuestion {
  const safeOptions: [string, string, string, string] = [
    q.options[0] ?? '',
    q.options[1] ?? '',
    q.options[2] ?? '',
    q.options[3] ?? '',
  ];
  const safeCorrect = (q.correctIndex >= 0 && q.correctIndex <= 3 ? q.correctIndex : 0) as 0 | 1 | 2 | 3;
  const topic = inferTopicLabel(q, unitTitleTr);

  const badge =
    q.questionType === 'lgs'
      ? `LGS Style · Grade ${grade}`
      : q.questionType === 'reading-table'
      ? `Reading & Table · Grade ${grade}`
      : q.questionType === 'dialogue'
      ? `Dialogue · Grade ${grade}`
      : `MEB · Grade ${grade} · Unit ${unitNumber}`;

  if (q.stimulus && q.stimulus.trim().length > 0) {
    const stimDialogue = q.questionType === 'dialogue' ? parseDialogueLines(q.stimulus) : null;
    if (stimDialogue) {
      return {
        id: q.id,
        topic,
        format: 'dialogue',
        badge,
        dialogueLines: stimDialogue,
        question: q.question,
        options: safeOptions,
        correctIndex: safeCorrect,
        explanationTr: q.explanationTr,
      };
    }
    return {
      id: q.id,
      topic,
      format: 'reading',
      badge,
      passage: q.stimulus.trim(),
      question: q.question,
      options: safeOptions,
      correctIndex: safeCorrect,
      explanationTr: q.explanationTr,
    };
  }

  const inlineDialogue = parseDialogueLines(q.question || '');
  if (inlineDialogue) {
    return {
      id: q.id,
      topic,
      format: 'dialogue',
      badge: `Dialogue · Grade ${grade}`,
      dialogueLines: inlineDialogue,
      question: 'Choose the best option to complete the dialogue.',
      options: safeOptions,
      correctIndex: safeCorrect,
      explanationTr: q.explanationTr,
    };
  }

  return {
    id: q.id,
    topic,
    format: 'reading',
    badge,
    question: q.question,
    options: safeOptions,
    correctIndex: safeCorrect,
    explanationTr: q.explanationTr,
  };
}

const adaptedCache = new Map<string, UnitQuizQuestion[]>();

export function getUnitQuizKey(grade: GradeLevel | number | string, unitNumber: number | string): string {
  return `${parseQuizNum(grade)}-${parseQuizNum(unitNumber)}`;
}

export function getUnitQuizQuestions(
  grade: GradeLevel | number | string,
  unitNumber: number | string
): UnitQuizQuestion[] {
  const g = parseQuizNum(grade);
  const u = parseQuizNum(unitNumber);
  if (!Number.isFinite(g) || !Number.isFinite(u)) return [];

  const cacheKey = `${g}-${u}`;
  const cached = adaptedCache.get(cacheKey);
  if (cached) return cached;

  // 1) Mevcut sorular korunur (1. ünitelerde quizData'daki 5 özgün soru; 2–10. ünitelerde soru bankasındaki 4 soru)
  const gradeBucket = quizData[g];
  let baseQuestions: UnitQuizQuestion[];

  if (gradeBucket && Array.isArray(gradeBucket[u]) && gradeBucket[u].length > 0) {
    baseQuestions = gradeBucket[u];
  } else {
    const unitId = `g${g}-u${u}`;
    const content = UNIT_CONTENT_REGISTRY[unitId];
    const rawQuiz = content?.quiz || [];
    const unitMeta = getUnitMeta(unitId);
    baseQuestions = rawQuiz.map((q) => adaptCurriculumQuestion(q, g, u, unitMeta?.titleTr));
  }

  // 2) Her üniteyi eksiksiz 10 özgün soruya tamamlayan ek sorular bağlanır
  const extensions = QUIZ_EXTENSIONS[g]?.[u] || [];
  const merged = extensions.length > 0 ? [...baseQuestions, ...extensions] : baseQuestions;

  adaptedCache.set(cacheKey, merged);
  return merged;
}

export function hasUnitQuiz(
  grade: GradeLevel | number | string,
  unitNumber: number | string
): boolean {
  return getUnitQuizQuestions(grade, unitNumber).length > 0;
}
