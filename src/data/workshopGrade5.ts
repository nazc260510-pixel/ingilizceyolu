import type { WorkshopUnitContent } from '@/src/types/workshop';

export const WORKSHOP_GRADE_5: WorkshopUnitContent[] = [
  {
    "unitId": "g5-u1",
    "grade": 5,
    "unitNumber": 1,
    "title": "Hello!",
    "titleTr": "Merhaba!",
    "grammarFocusTr": "Kendini Tanıtma · Ülkeler & Diller · Like / Dislike · Ders Programı",
    "vocabulary": [
      {
        "en": "Maths",
        "tr": "Matematik",
        "exampleEn": "I love solving problems in Maths.",
        "exampleTr": "Matematikte problem çözmeyi severim."
      },
      {
        "en": "Science",
        "tr": "Fen Bilimleri",
        "exampleEn": "We do fun experiments in Science.",
        "exampleTr": "Fen Bilimlerinde eğlenceli deneyler yaparız."
      },
      {
        "en": "Social Studies",
        "tr": "Sosyal Bilgiler",
        "exampleEn": "Social Studies is on Monday.",
        "exampleTr": "Sosyal Bilgiler dersi pazartesi günü."
      },
      {
        "en": "P.E. (Physical Education)",
        "tr": "Beden Eğitimi",
        "exampleEn": "We play basketball in P.E. class.",
        "exampleTr": "Beden Eğitimi dersinde basketbol oynarız."
      },
      {
        "en": "Art",
        "tr": "Görsel Sanatlar / Resim",
        "exampleEn": "She draws colorful pictures in Art.",
        "exampleTr": "Resim dersinde renkli resimler çizer."
      },
      {
        "en": "Music",
        "tr": "Müzik",
        "exampleEn": "We sing English songs in Music.",
        "exampleTr": "Müzik dersinde İngilizce şarkılar söyleriz."
      },
      {
        "en": "Information Technology",
        "tr": "Bilişim Teknolojileri",
        "exampleEn": "I learn coding in Information Technology.",
        "exampleTr": "Bilişim Teknolojilerinde kodlama öğrenirim."
      },
      {
        "en": "English",
        "tr": "İngilizce",
        "exampleEn": "English is my favorite class.",
        "exampleTr": "İngilizce benim en sevdiğim ders."
      },
      {
        "en": "Turkish",
        "tr": "Türkçe",
        "exampleEn": "I speak Turkish and English.",
        "exampleTr": "Türkçe ve İngilizce konuşurum."
      },
      {
        "en": "History",
        "tr": "Tarih",
        "exampleEn": "He enjoys reading History books.",
        "exampleTr": "Tarih kitapları okumaktan hoşlanır."
      },
      {
        "en": "Geography",
        "tr": "Coğrafya",
        "exampleEn": "We look at maps in Geography.",
        "exampleTr": "Coğrafyada haritalara bakarız."
      },
      {
        "en": "timetable",
        "tr": "ders programı",
        "exampleEn": "Check your weekly timetable.",
        "exampleTr": "Haftalık ders programını kontrol et."
      },
      {
        "en": "language",
        "tr": "dil",
        "exampleEn": "How many languages do you speak?",
        "exampleTr": "Kaç tane dil konuşuyorsun?"
      },
      {
        "en": "nationality",
        "tr": "milliyet / uyruk",
        "exampleEn": "What is your nationality?",
        "exampleTr": "Uyruğun nedir?"
      },
      {
        "en": "country",
        "tr": "ülke",
        "exampleEn": "Turkey is a beautiful country.",
        "exampleTr": "Türkiye güzel bir ülkedir."
      },
      {
        "en": "experiment",
        "tr": "deney",
        "exampleEn": "Let’s do a science experiment.",
        "exampleTr": "Hadi bir fen deneyi yapalım."
      },
      {
        "en": "solve problems",
        "tr": "problem çözmek",
        "exampleEn": "She can solve problems fast.",
        "exampleTr": "Problemleri hızlıca çözebilir."
      },
      {
        "en": "dislike",
        "tr": "sevmemek / hoşlanmamak",
        "exampleEn": "I dislike waking up early.",
        "exampleTr": "Erken uyanmaktan hoşlanmam."
      },
      {
        "en": "favorite",
        "tr": "en sevilen / favori",
        "exampleEn": "What is your favorite subject?",
        "exampleTr": "En sevdiğin ders nedir?"
      },
      {
        "en": "glad to meet you",
        "tr": "tanıştığımıza sevindim",
        "exampleEn": "Nice to see you, glad to meet you!",
        "exampleTr": "Seni gördüğüme ve tanıştığımıza sevindim!"
      },
      {
        "en": "primary school",
        "tr": "ilkokul",
        "exampleEn": "My little brother goes to primary school.",
        "exampleTr": "Küçük kardeşim ilkokula gidiyor."
      },
      {
        "en": "secondary school",
        "tr": "ortaokul",
        "exampleEn": "I am a fifth-grade student at secondary school.",
        "exampleTr": "Ortaokulda 5. sınıf öğrencisiyim."
      }
    ],
    "listening": [
      {
        "id": "w51-l1",
        "audioText": "My favorite class is Science because I love doing experiments.",
        "promptTr": "Konuşmacı Fen Bilimleri dersini neden seviyor?",
        "options": [
          "Because he/she loves doing experiments",
          "Because he/she likes singing",
          "Because he/she likes drawing pictures"
        ],
        "correctIndex": 0,
        "explanationTr": "\"I love doing experiments\" deney yapmayı severim anlamına gelir.",
        "promptEn": "Why does the speaker like Science?"
      },
      {
        "id": "w51-l2",
        "audioText": "I am from Spain and I speak Spanish and English.",
        "promptTr": "Konuşmacı hangi dilleri konuşabiliyor?",
        "options": [
          "Italian and Turkish",
          "Spanish and English",
          "French and German"
        ],
        "correctIndex": 1,
        "explanationTr": "Ses kaydında \"Spanish and English\" ifadeleri geçiyor.",
        "promptEn": "Which languages can the speaker speak?"
      },
      {
        "id": "w51-l3",
        "audioText": "We have double Maths on Tuesday morning.",
        "promptTr": "Salı sabahı hangi ders var?",
        "options": [
          "Double Maths",
          "Music",
          "P.E."
        ],
        "correctIndex": 0,
        "explanationTr": "\"double Maths\" iki saat üst üste Matematik dersi demektir.",
        "promptEn": "Which class is on Tuesday morning?"
      },
      {
        "id": "w51-l4",
        "audioText": "I like Art and Music, but I dislike P.E.",
        "promptTr": "Öğrencinin sevmediği ders hangisidir?",
        "options": [
          "Art",
          "Music",
          "P.E."
        ],
        "correctIndex": 2,
        "explanationTr": "\"dislike P.E.\" Beden Eğitimi dersinden hoşlanmam demektir.",
        "promptEn": "Which class does the student dislike?"
      },
      {
        "id": "w51-l5",
        "audioText": "Look at the timetable! Information Technology is on Friday.",
        "promptTr": "Bilişim Teknolojileri dersi hangi gündür?",
        "options": [
          "Friday",
          "Monday",
          "Wednesday"
        ],
        "correctIndex": 0,
        "explanationTr": "\"on Friday\" Cuma günü anlamına gelir.",
        "promptEn": "Which day is Information Technology on?"
      }
    ],
    "reading": {
      "title": "A New Classmate",
      "textEn": "Hello! My name is Lucas. I am eleven years old and I am from Germany. I live in İzmir with my family now. I go to Atatürk Secondary School. I speak German, English, and a little Turkish. My favorite subjects are Maths and Science because I enjoy solving problems and doing experiments. I dislike History, though.",
      "textTr": "Merhaba! Benim adım Lucas. On bir yaşındayım ve Almanyalıyım. Şimdi ailemle İzmir’de yaşıyorum. Atatürk Ortaokuluna gidiyorum. Almanca, İngilizce ve biraz Türkçe konuşuyorum. En sevdiğim dersler Matematik ve Fen Bilimleri çünkü problem çözmekten ve deney yapmaktan hoşlanıyorum. Ancak Tarih dersini sevmiyorum.",
      "questions": [
        {
          "id": "w51-r1",
          "statementEn": "Lucas is from Germany.",
          "isTrue": true,
          "explanationTr": "Doğru! Metinde \"I am from Germany\" yazıyor."
        },
        {
          "id": "w51-r2",
          "statementEn": "Lucas speaks four languages.",
          "isTrue": false,
          "explanationTr": "Yanlış! Almanca, İngilizce ve biraz Türkçe olmak üzere üç dil konuşuyor."
        },
        {
          "id": "w51-r3",
          "statementEn": "He likes doing experiments in Science.",
          "isTrue": true,
          "explanationTr": "Doğru! \"doing experiments\" ifadesi parçada geçiyor."
        },
        {
          "id": "w51-r4",
          "statementEn": "History is his favorite subject.",
          "isTrue": false,
          "explanationTr": "Yanlış! \"I dislike History\" diyerek Tarih dersini sevmediğini belirtiyor."
        }
      ]
    },
    "writing": [
      {
        "id": "w51-w1",
        "promptTr": "İki dil konuşurum.",
        "answerEn": "I speak two languages.",
        "words": [
          "languages.",
          "speak",
          "I",
          "two"
        ],
        "explanationTr": "Doğru sıralama: \"I speak two languages.\"",
        "promptEn": "Write about speaking two languages."
      },
      {
        "id": "w51-w2",
        "promptTr": "En sevdiğin ders nedir?",
        "answerEn": "What is your favorite class?",
        "words": [
          "favorite",
          "What",
          "class?",
          "your",
          "is"
        ],
        "explanationTr": "Soru kelimesi başta yer alır.",
        "promptEn": "Ask about someone's favorite class."
      },
      {
        "id": "w51-w3",
        "promptTr": "Fen Bilimlerinde deney yapmayı severim.",
        "answerEn": "I love doing experiments in Science.",
        "words": [
          "experiments",
          "doing",
          "Science.",
          "I",
          "in",
          "love"
        ],
        "explanationTr": "\"love + V-ing\" kalıbı kullanılır.",
        "promptEn": "Write about loving to do experiments in Science."
      },
      {
        "id": "w51-w4",
        "promptTr": "O, Türkiyeli ve Türkçe konuşur.",
        "answerEn": "She is from Turkey and speaks Turkish.",
        "words": [
          "speaks",
          "Turkey",
          "from",
          "She",
          "is",
          "Turkish.",
          "and"
        ],
        "explanationTr": "Ülke \"Turkey\", dil \"Turkish\" olur.",
        "promptEn": "Write about someone being from Turkey and speaking Turkish."
      },
      {
        "id": "w51-w5",
        "promptTr": "Çarşamba günü Beden Eğitimi dersimiz var.",
        "answerEn": "We have P.E. on Wednesday.",
        "words": [
          "on",
          "P.E.",
          "We",
          "Wednesday.",
          "have"
        ],
        "explanationTr": "Günlerden önce \"on\" edatı kullanılır.",
        "promptEn": "Write about having P.E. on Wednesday."
      }
    ],
    "grammar": [
      {
        "id": "w51-g1",
        "before": "Where",
        "after": "you from? — I am from Italy.",
        "options": [
          "is",
          "are",
          "do"
        ],
        "answer": "are",
        "translationTr": "Nerelisin? — İtalyalıyım.",
        "explanationTr": "\"you\" öznesiyle \"are\" yardımcı fiili kullanılır."
      },
      {
        "id": "w51-g2",
        "before": "She is French. She is from",
        "after": ".",
        "options": [
          "France",
          "French",
          "Spain"
        ],
        "answer": "France",
        "translationTr": "O Fransız. Fransa’dan geliyor.",
        "explanationTr": "\"from\" edatından sonra ülke adı (France) gelir."
      },
      {
        "id": "w51-g3",
        "before": "I enjoy",
        "after": "pictures in Art class.",
        "options": [
          "draw",
          "draws",
          "drawing"
        ],
        "answer": "drawing",
        "translationTr": "Resim dersinde resim çizmekten hoşlanırım.",
        "explanationTr": "\"enjoy\" fiilinden sonra gelen fiil \"-ing\" alır."
      },
      {
        "id": "w51-g4",
        "before": "How many languages",
        "after": "Mert speak?",
        "options": [
          "do",
          "does",
          "is"
        ],
        "answer": "does",
        "translationTr": "Mert kaç dil konuşur?",
        "explanationTr": "Üçüncü tekil şahıs (Mert) ile geniş zaman sorusunda \"does\" kullanılır."
      },
      {
        "id": "w51-g5",
        "before": "We have Music",
        "after": "Thursday.",
        "options": [
          "in",
          "at",
          "on"
        ],
        "answer": "on",
        "translationTr": "Perşembe günü Müzik dersimiz var.",
        "explanationTr": "Haftanın günlerinden önce \"on\" gelir."
      }
    ],
    "speaking": [
      {
        "id": "w51-s1",
        "speakerPromptEn": "Where are you from?",
        "speakerPromptTr": "Nerelisin?",
        "options": [
          "I am from Canada.",
          "I am eleven years old.",
          "Science is fun."
        ],
        "correctIndex": 0,
        "explanationTr": "\"Where are you from?\" sorusuna ülke ile cevap verilir."
      },
      {
        "id": "w51-s2",
        "speakerPromptEn": "What is your favorite school subject?",
        "speakerPromptTr": "En sevdiğin okul dersi nedir?",
        "options": [
          "I speak English.",
          "My favorite subject is Maths.",
          "Nice to meet you."
        ],
        "correctIndex": 1,
        "explanationTr": "Ders sorulduğunda sevilen ders belirtilir."
      },
      {
        "id": "w51-s3",
        "speakerPromptEn": "Glad to meet you, Selin!",
        "speakerPromptTr": "Tanıştığımıza sevindim, Selin!",
        "options": [
          "Me too! Nice to meet you.",
          "I dislike Art.",
          "It is on Monday."
        ],
        "correctIndex": 0,
        "explanationTr": "\"Glad to meet you\" ifadesine \"Me too! Nice to meet you.\" diye karşılık verilir."
      },
      {
        "id": "w51-s4",
        "speakerPromptEn": "How many languages does Leo speak?",
        "speakerPromptTr": "Leo kaç dil konuşuyor?",
        "options": [
          "He speaks two: German and English.",
          "He is in the classroom.",
          "On Tuesday morning."
        ],
        "correctIndex": 0,
        "explanationTr": "\"How many languages\" sorusu konuşulan dil sayısıyla yanıtlanır."
      }
    ]
  },
  {
    "unitId": "g5-u2",
    "grade": 5,
    "unitNumber": 2,
    "title": "My Town",
    "titleTr": "Kasabam",
    "grammarFocusTr": "Yer Edatları (Opposite, Between, Next to) · Yol Tarifi Verme",
    "vocabulary": [
      {
        "en": "bakery",
        "tr": "fırın",
        "exampleEn": "I buy fresh bread at the bakery.",
        "exampleTr": "Fırından taze ekmek alırım."
      },
      {
        "en": "pharmacy",
        "tr": "eczane",
        "exampleEn": "The pharmacy is next to the hospital.",
        "exampleTr": "Eczane hastanenin bitişiğindedir."
      },
      {
        "en": "library",
        "tr": "kütüphane",
        "exampleEn": "Be quiet in the library.",
        "exampleTr": "Kütüphanede sessiz ol."
      },
      {
        "en": "post office",
        "tr": "postane",
        "exampleEn": "Send the letter at the post office.",
        "exampleTr": "Mektubu postaneden gönder."
      },
      {
        "en": "mosque",
        "tr": "cami",
        "exampleEn": "There is an old mosque near the square.",
        "exampleTr": "Meydanın yanında eski bir cami var."
      },
      {
        "en": "bus stop",
        "tr": "otobüs durağı",
        "exampleEn": "Wait at the bus stop.",
        "exampleTr": "Otobüs durağında bekle."
      },
      {
        "en": "hospital",
        "tr": "hastane",
        "exampleEn": "Doctors work at the hospital.",
        "exampleTr": "Doktorlar hastanede çalışır."
      },
      {
        "en": "police station",
        "tr": "polis karakolu",
        "exampleEn": "The police station is on Gazi Street.",
        "exampleTr": "Polis karakolu Gazi Caddesi üzerindedir."
      },
      {
        "en": "grocery",
        "tr": "bakkal / market",
        "exampleEn": "Buy some milk from the grocery.",
        "exampleTr": "Bakkaldan biraz süt al."
      },
      {
        "en": "butcher’s",
        "tr": "kasap",
        "exampleEn": "We buy meat at the butcher’s.",
        "exampleTr": "Kasaptan et alırız."
      },
      {
        "en": "bookshop",
        "tr": "kitapçı",
        "exampleEn": "The bookshop is opposite the bank.",
        "exampleTr": "Kitapçı bankanın karşısındadır."
      },
      {
        "en": "toy shop",
        "tr": "oyuncakçı",
        "exampleEn": "Children love the toy shop.",
        "exampleTr": "Çocuklar oyuncakçıyı çok sever."
      },
      {
        "en": "barber’s",
        "tr": "berber",
        "exampleEn": "My dad is at the barber’s.",
        "exampleTr": "Babam berberde."
      },
      {
        "en": "cinema",
        "tr": "sinema",
        "exampleEn": "Let’s meet in front of the cinema.",
        "exampleTr": "Sinemanın önünde buluşalım."
      },
      {
        "en": "opposite",
        "tr": "karşısında",
        "exampleEn": "The bank is opposite the park.",
        "exampleTr": "Banka parkın karşısındadır."
      },
      {
        "en": "between",
        "tr": "arasında",
        "exampleEn": "The café is between the school and the museum.",
        "exampleTr": "Kafe okul ile müzenin arasındadır."
      },
      {
        "en": "next to",
        "tr": "bitişiğinde / yanında",
        "exampleEn": "The post office is next to the library.",
        "exampleTr": "Postane kütüphanenin bitişiğindedir."
      },
      {
        "en": "in front of",
        "tr": "önünde",
        "exampleEn": "Wait in front of the bakery.",
        "exampleTr": "Fırının önünde bekle."
      },
      {
        "en": "behind",
        "tr": "arkasında",
        "exampleEn": "The car park is behind the mall.",
        "exampleTr": "Otopark alışveriş merkezinin arkasındadır."
      },
      {
        "en": "go straight ahead",
        "tr": "dümdüz ileri git",
        "exampleEn": "Go straight ahead for two blocks.",
        "exampleTr": "İki blok dümdüz ilerle."
      },
      {
        "en": "turn left / right",
        "tr": "sola / sağa dön",
        "exampleEn": "Turn left at the traffic lights.",
        "exampleTr": "Trafik ışıklarından sola dön."
      },
      {
        "en": "excuse me",
        "tr": "affedersiniz",
        "exampleEn": "Excuse me, how can I get to the bank?",
        "exampleTr": "Affedersiniz, bankaya nasıl gidebilirim?"
      }
    ],
    "listening": [
      {
        "id": "w52-l1",
        "audioText": "Excuse me, where is the pharmacy? Go straight ahead and turn right.",
        "promptTr": "Eczaneye gitmek için nereye dönülmelidir?",
        "options": [
          "Left",
          "Right",
          "Back"
        ],
        "correctIndex": 1,
        "explanationTr": "\"turn right\" sağa dön demektir.",
        "promptEn": "Where should you turn to get to the pharmacy?"
      },
      {
        "id": "w52-l2",
        "audioText": "The bakery is between the library and the post office.",
        "promptTr": "Fırının konumu neresidir?",
        "options": [
          "Between the library and the post office",
          "Behind the hospital",
          "In front of the park"
        ],
        "correctIndex": 0,
        "explanationTr": "\"between the library and the post office\" iki binanın arasında olduğunu belirtir.",
        "promptEn": "What is the location of the bakery?"
      },
      {
        "id": "w52-l3",
        "audioText": "The toy shop is opposite the cinema.",
        "promptTr": "Oyuncakçı sinemaya göre nerededir?",
        "options": [
          "Next to it",
          "Behind it",
          "Opposite it"
        ],
        "correctIndex": 2,
        "explanationTr": "\"opposite\" karşısında demektir.",
        "promptEn": "Where is the toy shop according to the cinema?"
      },
      {
        "id": "w52-l4",
        "audioText": "Turn left into Oak Street. The bus stop is next to the mosque.",
        "promptTr": "Otobüs durağı neyin bitişiğindedir?",
        "options": [
          "The mosque",
          "The bookshop",
          "The bakery"
        ],
        "correctIndex": 0,
        "explanationTr": "\"next to the mosque\" caminin bitişiğinde demektir.",
        "promptEn": "What is the bus stop next to?"
      },
      {
        "id": "w52-l5",
        "audioText": "My mom buys meat at the butcher’s every Saturday.",
        "promptTr": "Annesi cumartesi günleri nereden et alıyor?",
        "options": [
          "At the bakery",
          "At the butcher's",
          "At the pharmacy"
        ],
        "correctIndex": 1,
        "explanationTr": "\"butcher’s\" kasap anlamına gelir.",
        "promptEn": "Where does her mom buy meat every Saturday?"
      }
    ],
    "reading": {
      "title": "A Walk in My Town",
      "textEn": "Welcome to my town! It is small and clean. On Atatürk Street, there is a bakery next to the bookshop. Opposite the bakery, you can see a big park and a mosque. Between the hospital and the police station, there is a pharmacy. To get to my school, go straight ahead and turn left at the bus stop.",
      "textTr": "Kasabama hoş geldiniz! Burası küçük ve temiz. Atatürk Caddesi’nde kitapçının bitişiğinde bir fırın var. Fırının karşısında büyük bir park ve bir cami görebilirsiniz. Hastane ile polis karakolunun arasında bir eczane bulunuyor. Okuluma gitmek için dümdüz gidin ve otobüs durağından sola dönün.",
      "questions": [
        {
          "id": "w52-r1",
          "statementEn": "The bakery is next to the bookshop.",
          "isTrue": true,
          "explanationTr": "Doğru! Metinde \"a bakery next to the bookshop\" yazıyor."
        },
        {
          "id": "w52-r2",
          "statementEn": "The pharmacy is opposite the hospital.",
          "isTrue": false,
          "explanationTr": "Yanlış! Eczane hastane ile polis karakolunun arasındadır."
        },
        {
          "id": "w52-r3",
          "statementEn": "There is a mosque opposite the bakery.",
          "isTrue": true,
          "explanationTr": "Doğru! Fırının karşısında park ve cami bulunduğu belirtiliyor."
        },
        {
          "id": "w52-r4",
          "statementEn": "You should turn right at the bus stop to go to school.",
          "isTrue": false,
          "explanationTr": "Yanlış! Otobüs durağından sola (\"turn left\") dönülmesi gerekiyor."
        }
      ]
    },
    "writing": [
      {
        "id": "w52-w1",
        "promptTr": "Affedersiniz, postane nerede?",
        "answerEn": "Excuse me, where is the post office?",
        "words": [
          "where",
          "office?",
          "Excuse",
          "post",
          "me,",
          "the",
          "is"
        ],
        "explanationTr": "Kibarca yer sorma kalıbı: \"Excuse me, where is...?\"",
        "promptEn": "Ask where the post office is."
      },
      {
        "id": "w52-w2",
        "promptTr": "Dümdüz gidin ve sola dönün.",
        "answerEn": "Go straight ahead and turn left.",
        "words": [
          "turn",
          "ahead",
          "Go",
          "left.",
          "and",
          "straight"
        ],
        "explanationTr": "Yol tarifi emir cümleleriyle verilir.",
        "promptEn": "Give directions to go straight ahead and turn left."
      },
      {
        "id": "w52-w3",
        "promptTr": "Eczane fırının karşısındadır.",
        "answerEn": "The pharmacy is opposite the bakery.",
        "words": [
          "opposite",
          "bakery.",
          "The",
          "the",
          "pharmacy",
          "is"
        ],
        "explanationTr": "\"opposite\" karşısında edatıdır.",
        "promptEn": "Write that the pharmacy is opposite the bakery."
      },
      {
        "id": "w52-w4",
        "promptTr": "Kitapçı bankanın bitişiğindedir.",
        "answerEn": "The bookshop is next to the bank.",
        "words": [
          "to",
          "next",
          "The",
          "bank.",
          "bookshop",
          "the",
          "is"
        ],
        "explanationTr": "\"next to\" bitişiğinde demektir.",
        "promptEn": "Write that the bookshop is next to the bank."
      },
      {
        "id": "w52-w5",
        "promptTr": "Park müze ile okul arasındadır.",
        "answerEn": "The park is between the museum and the school.",
        "words": [
          "museum",
          "between",
          "school.",
          "The",
          "the",
          "park",
          "is",
          "and",
          "the"
        ],
        "explanationTr": "İki yerin ortası için \"between ... and ...\" kullanılır.",
        "promptEn": "Write that the park is between the museum and the school."
      }
    ],
    "grammar": [
      {
        "id": "w52-g1",
        "before": "The café is",
        "after": "the library and the cinema.",
        "options": [
          "between",
          "next",
          "opposite"
        ],
        "answer": "between",
        "translationTr": "Kafe, kütüphane ile sinemanın arasındadır.",
        "explanationTr": "İki yer \"... and ...\" ile bağlandığında \"between\" kullanılır."
      },
      {
        "id": "w52-g2",
        "before": "Wait for me",
        "after": "front of the toy shop.",
        "options": [
          "on",
          "in",
          "at"
        ],
        "answer": "in",
        "translationTr": "Beni oyuncakçının önünde bekle.",
        "explanationTr": "\"önünde\" edatı \"in front of\" kalıbıdır."
      },
      {
        "id": "w52-g3",
        "before": "How can I",
        "after": "to the train station?",
        "options": [
          "go",
          "get",
          "turn"
        ],
        "answer": "get",
        "translationTr": "Tren istasyonuna nasıl ulaşabilirim?",
        "explanationTr": "\"How can I get to...?\" standart yol sorma kalıbıdır."
      },
      {
        "id": "w52-g4",
        "before": "The police station is next",
        "after": "the hospital.",
        "options": [
          "to",
          "of",
          "from"
        ],
        "answer": "to",
        "translationTr": "Polis karakolu hastanenin bitişiğindedir.",
        "explanationTr": "\"next\" edatı \"to\" ile birlikte kullanılır."
      },
      {
        "id": "w52-g5",
        "before": "Go straight",
        "after": "and take the second right.",
        "options": [
          "left",
          "ahead",
          "opposite"
        ],
        "answer": "ahead",
        "translationTr": "Dümdüz ilerle ve ikinci sağa dön.",
        "explanationTr": "\"go straight ahead\" dümdüz git kalıbıdır."
      }
    ],
    "speaking": [
      {
        "id": "w52-s1",
        "speakerPromptEn": "Excuse me, how can I get to the library?",
        "speakerPromptTr": "Affedersiniz, kütüphaneye nasıl gidebilirim?",
        "options": [
          "Go straight ahead and turn left. It is on your right.",
          "I like reading novels.",
          "Yes, I am a student."
        ],
        "correctIndex": 0,
        "explanationTr": "Yol tarifi istendiğinde yön ve konum bilgisi verilir."
      },
      {
        "id": "w52-s2",
        "speakerPromptEn": "Where do you buy medicine?",
        "speakerPromptTr": "İlacı nereden alırsın?",
        "options": [
          "At the bakery.",
          "At the pharmacy.",
          "At the toy shop."
        ],
        "correctIndex": 1,
        "explanationTr": "İlaçlar eczaneden (\"pharmacy\") alınır."
      },
      {
        "id": "w52-s3",
        "speakerPromptEn": "Is the bank near here?",
        "speakerPromptTr": "Banka buralara yakın mı?",
        "options": [
          "Yes, it is opposite the park.",
          "I have Maths today.",
          "Thank you very much."
        ],
        "correctIndex": 0,
        "explanationTr": "Yakınlığı ve tam yerini söylemek en uygun yanıttır."
      },
      {
        "id": "w52-s4",
        "speakerPromptEn": "Thank you for your help!",
        "speakerPromptTr": "Yardımınız için teşekkür ederim!",
        "options": [
          "You’re welcome!",
          "Turn right.",
          "It is a hospital."
        ],
        "correctIndex": 0,
        "explanationTr": "Teşekküre \"You’re welcome!\" (Rica ederim) diye karşılık verilir."
      }
    ]
  },
  {
    "unitId": "g5-u3",
    "grade": 5,
    "unitNumber": 3,
    "title": "Games and Hobbies",
    "titleTr": "Oyunlar ve Hobiler",
    "grammarFocusTr": "Can / Can’t · Sevilen Oyunlar & Hobiler · Be good at",
    "vocabulary": [
      {
        "en": "blind man’s buff",
        "tr": "körebe",
        "exampleEn": "Kids play blind man’s buff in the garden.",
        "exampleTr": "Çocuklar bahçede körebe oynar."
      },
      {
        "en": "dodgeball",
        "tr": "yakartop",
        "exampleEn": "We love playing dodgeball at recess.",
        "exampleTr": "Teneffüste yakartop oynamayı çok severiz."
      },
      {
        "en": "hopscotch",
        "tr": "seksek",
        "exampleEn": "Can you play hopscotch?",
        "exampleTr": "Seksek oynayabilir misin?"
      },
      {
        "en": "checkers",
        "tr": "dama",
        "exampleEn": "My grandpa teaches me checkers.",
        "exampleTr": "Dedem bana dama öğretiyor."
      },
      {
        "en": "chess",
        "tr": "satranç",
        "exampleEn": "Emre is good at playing chess.",
        "exampleTr": "Emre satranç oynamakta iyidir."
      },
      {
        "en": "hide and seek",
        "tr": "saklambaç",
        "exampleEn": "Let’s play hide and seek!",
        "exampleTr": "Hadi saklambaç oynayalım!"
      },
      {
        "en": "tag",
        "tr": "ebelemece",
        "exampleEn": "They run fast when they play tag.",
        "exampleTr": "Ebelemece oynarken hızlı koşarlar."
      },
      {
        "en": "origami",
        "tr": "kağıt katlama sanatı",
        "exampleEn": "She does origami in her free time.",
        "exampleTr": "Boş zamanında origami yapar."
      },
      {
        "en": "sculpting",
        "tr": "heykeltıraşlık / kil şekillendirme",
        "exampleEn": "Sculpting is a creative hobby.",
        "exampleTr": "Kil şekillendirme yaratıcı bir hobidir."
      },
      {
        "en": "camping",
        "tr": "kamp yapma",
        "exampleEn": "We go camping in the forest.",
        "exampleTr": "Ormanda kampa gideriz."
      },
      {
        "en": "fishing",
        "tr": "balık tutma",
        "exampleEn": "My uncle enjoys fishing by the lake.",
        "exampleTr": "Amcam göl kenarında balık tutmaktan hoşlanır."
      },
      {
        "en": "collect stamps",
        "tr": "pul biriktirmek",
        "exampleEn": "I collect stamps from different countries.",
        "exampleTr": "Farklı ülkelerden pul biriktiririm."
      },
      {
        "en": "tic-tac-toe",
        "tr": "üç taş / X-O-X oyunu",
        "exampleEn": "Let’s play a quick game of tic-tac-toe.",
        "exampleTr": "Hadi hızlı bir X-O-X oyunu oynayalım."
      },
      {
        "en": "skip rope",
        "tr": "ip atlamak",
        "exampleEn": "Ece can skip rope very well.",
        "exampleTr": "Ece çok iyi ip atlayabilir."
      },
      {
        "en": "do puzzles",
        "tr": "yapboz yapmak",
        "exampleEn": "Do you like doing puzzles?",
        "exampleTr": "Yapboz yapmayı sever misin?"
      },
      {
        "en": "take photos",
        "tr": "fotoğraf çekmek",
        "exampleEn": "He takes photos of wild birds.",
        "exampleTr": "Yabani kuşların fotoğraflarını çeker."
      },
      {
        "en": "play marbles",
        "tr": "misket oynamak",
        "exampleEn": "Children play marbles on sunny days.",
        "exampleTr": "Çocuklar güneşli günlerde misket oynar."
      },
      {
        "en": "Chinese whispers",
        "tr": "kulaktan kulağa",
        "exampleEn": "Chinese whispers is a funny game.",
        "exampleTr": "Kulaktan kulağa komik bir oyundur."
      },
      {
        "en": "hangman",
        "tr": "adam asmaca",
        "exampleEn": "We play hangman to learn new words.",
        "exampleTr": "Yeni kelimeler öğrenmek için adam asmaca oynarız."
      },
      {
        "en": "roller skating",
        "tr": "paten kayma",
        "exampleEn": "I can’t do roller skating yet.",
        "exampleTr": "Henüz paten kayamıyorum."
      }
    ],
    "listening": [
      {
        "id": "w53-l1",
        "audioText": "My favorite outdoor game is hide and seek, and I can run very fast.",
        "promptTr": "Konuşmacının en sevdiği açık hava oyunu hangisidir?",
        "options": [
          "Hide and seek",
          "Checkers",
          "Blind man's buff"
        ],
        "correctIndex": 0,
        "explanationTr": "\"hide and seek\" saklambaç anlamına gelir.",
        "promptEn": "What is the speaker's favorite outdoor game?"
      },
      {
        "id": "w53-l2",
        "audioText": "Elif does origami and collects stamps in her free time.",
        "promptTr": "Elif boş zamanlarında hangi iki hobiyi yapıyor?",
        "options": [
          "Fishing and camping",
          "Origami and collecting stamps",
          "Chess and dodgeball"
        ],
        "correctIndex": 1,
        "explanationTr": "\"does origami and collects stamps\" origami yapmak ve pul biriktirmektir.",
        "promptEn": "Which two hobbies does Elif do in her free time?"
      },
      {
        "id": "w53-l3",
        "audioText": "Can you play chess? — No, I can’t, but I can play checkers.",
        "promptTr": "Kişi hangi oyunu oynayabiliyor?",
        "options": [
          "Chess",
          "Checkers",
          "Hopscotch"
        ],
        "correctIndex": 1,
        "explanationTr": "\"I can play checkers\" dama oynayabilirim demektir.",
        "promptEn": "Which game can the person play?"
      },
      {
        "id": "w53-l4",
        "audioText": "Let’s play dodgeball in the school garden!",
        "promptTr": "Konuşmacı hangi oyunu oynamayı teklif ediyor?",
        "options": [
          "Dodgeball",
          "Tic-tac-toe",
          "Skipping rope"
        ],
        "correctIndex": 0,
        "explanationTr": "\"dodgeball\" yakartop oyunudur.",
        "promptEn": "Which game does the speaker invite others to play?"
      },
      {
        "id": "w53-l5",
        "audioText": "My brother is good at sculpting and doing puzzles.",
        "promptTr": "Kardeşi nelerde iyidir?",
        "options": [
          "Roller skating and football",
          "Sculpting and doing puzzles",
          "Taking photos and camping"
        ],
        "correctIndex": 1,
        "explanationTr": "\"sculpting and doing puzzles\" kil şekillendirme ve yapboz yapmadır.",
        "promptEn": "What is her/his brother good at?"
      }
    ],
    "reading": {
      "title": "Weekend Hobby Club",
      "textEn": "Every Saturday afternoon, our friends meet at the Youth Club. Arda loves board games, so he plays chess and checkers. Zeynep is great at outdoor games like hopscotch and dodgeball. Kerem prefers quiet hobbies; he does origami and collects colorful stamps. Everyone has fun together!",
      "textTr": "Her cumartesi öğleden sonra arkadaşlarımızla Gençlik Kulübü’nde buluşuruz. Arda masa oyunlarını çok sever, bu yüzden satranç ve dama oynar. Zeynep seksek ve yakartop gibi açık hava oyunlarında harikadır. Kerem sessiz hobileri tercih eder; origami yapar ve renkli pullar biriktirir. Herkes birlikte çok eğlenir!",
      "questions": [
        {
          "id": "w53-r1",
          "statementEn": "The friends meet on Sunday morning.",
          "isTrue": false,
          "explanationTr": "Yanlış! Cumartesi öğleden sonra (\"Saturday afternoon\") buluşuyorlar."
        },
        {
          "id": "w53-r2",
          "statementEn": "Arda likes playing chess and checkers.",
          "isTrue": true,
          "explanationTr": "Doğru! Arda masa oyunlarından satranç ve dama oynuyor."
        },
        {
          "id": "w53-r3",
          "statementEn": "Zeynep is good at hopscotch and dodgeball.",
          "isTrue": true,
          "explanationTr": "Doğru! Açık hava oyunlarında harika olduğu belirtiliyor."
        },
        {
          "id": "w53-r4",
          "statementEn": "Kerem goes fishing at the club.",
          "isTrue": false,
          "explanationTr": "Yanlış! Kerem origami yapıyor ve pul biriktiriyor."
        }
      ]
    },
    "writing": [
      {
        "id": "w53-w1",
        "promptTr": "Satranç oynayabilir misin?",
        "answerEn": "Can you play chess?",
        "words": [
          "chess?",
          "Can",
          "play",
          "you"
        ],
        "explanationTr": "Yetenek sorusunda \"Can\" başa gelir.",
        "promptEn": "Ask if someone can play chess."
      },
      {
        "id": "w53-w2",
        "promptTr": "Boş zamanımda origami yaparım.",
        "answerEn": "I do origami in my free time.",
        "words": [
          "time.",
          "do",
          "my",
          "I",
          "in",
          "origami",
          "free"
        ],
        "explanationTr": "Origami için \"do origami\" fiili kullanılır.",
        "promptEn": "Write about doing origami in free time."
      },
      {
        "id": "w53-w3",
        "promptTr": "O, ip atlamakta çok iyidir.",
        "answerEn": "She is good at skipping rope.",
        "words": [
          "rope.",
          "at",
          "good",
          "is",
          "She",
          "skipping"
        ],
        "explanationTr": "\"good at\" kalıbından sonra fiil \"-ing\" alır.",
        "promptEn": "Write about someone being good at skipping rope."
      },
      {
        "id": "w53-w4",
        "promptTr": "Yakartop ve körebe oynamayı severiz.",
        "answerEn": "We love playing dodgeball and blind man’s buff.",
        "words": [
          "buff.",
          "love",
          "and",
          "We",
          "dodgeball",
          "playing",
          "man’s",
          "blind"
        ],
        "explanationTr": "\"love + V-ing\" ile hobiler sıralanır.",
        "promptEn": "Write about loving to play dodgeball and blind man's buff."
      },
      {
        "id": "w53-w5",
        "promptTr": "Paten kayamam ama balık tutabilirim.",
        "answerEn": "I can’t do roller skating, but I can go fishing.",
        "words": [
          "can",
          "skating,",
          "can’t",
          "go",
          "do",
          "but",
          "I",
          "I",
          "fishing.",
          "roller"
        ],
        "explanationTr": "Zıt yetenekler \"but\" ile bağlanır.",
        "promptEn": "Write about not being able to do roller skating but being able to go fishing."
      }
    ],
    "grammar": [
      {
        "id": "w53-g1",
        "before": "Can Ali play hopscotch? — Yes, he",
        "after": ".",
        "options": [
          "can",
          "is",
          "does"
        ],
        "answer": "can",
        "translationTr": "Ali seksek oynayabilir mi? — Evet, oynayabilir.",
        "explanationTr": "\"Can\" ile sorulan sorulara yine \"can\" ile kısa cevap verilir."
      },
      {
        "id": "w53-g2",
        "before": "Selin",
        "after": "origami every weekend.",
        "options": [
          "plays",
          "does",
          "goes"
        ],
        "answer": "does",
        "translationTr": "Selin her hafta sonu origami yapar.",
        "explanationTr": "\"origami\" ve \"puzzles\" ile \"do\" fiili kullanılır."
      },
      {
        "id": "w53-g3",
        "before": "My grandfather enjoys",
        "after": "fishing by the sea.",
        "options": [
          "going",
          "doing",
          "playing"
        ],
        "answer": "going",
        "translationTr": "Dedem deniz kenarında balık tutmaya gitmekten hoşlanır.",
        "explanationTr": "\"fishing\" ve \"camping\" için \"go\" fiili kullanılır."
      },
      {
        "id": "w53-g4",
        "before": "Efe is bad",
        "after": "playing tic-tac-toe.",
        "options": [
          "in",
          "on",
          "at"
        ],
        "answer": "at",
        "translationTr": "Efe X-O-X oynamakta kötüdür.",
        "explanationTr": "\"good at / bad at\" kalıbı \"at\" edatıyla kullanılır."
      },
      {
        "id": "w53-g5",
        "before": "I",
        "after": "hide and seek with my cousins.",
        "options": [
          "play",
          "do",
          "go"
        ],
        "answer": "play",
        "translationTr": "Kuzenlerimle saklambaç oynarım.",
        "explanationTr": "Oyunlardan önce \"play\" fiili gelir."
      }
    ],
    "speaking": [
      {
        "id": "w53-s1",
        "speakerPromptEn": "What are your hobbies?",
        "speakerPromptTr": "Hobilerin nelerdir?",
        "options": [
          "I like doing origami and taking photos.",
          "I am from Ankara.",
          "Turn right at the corner."
        ],
        "correctIndex": 0,
        "explanationTr": "Hobiler sorulduğunda yapılan serbest zaman etkinlikleri söylenir."
      },
      {
        "id": "w53-s2",
        "speakerPromptEn": "Can you play checkers?",
        "speakerPromptTr": "Dama oynayabilir misin?",
        "options": [
          "Yes, I am very good at it.",
          "My name is Emir.",
          "It is opposite the bank."
        ],
        "correctIndex": 0,
        "explanationTr": "Yetenek sorusuna \"Yes, I can\" veya iyilik derecesiyle cevap verilir."
      },
      {
        "id": "w53-s3",
        "speakerPromptEn": "Shall we play blind man’s buff?",
        "speakerPromptTr": "Körebe oynayalım mı?",
        "options": [
          "Great idea! Let’s go outside.",
          "I have Science on Friday.",
          "I am fine, thanks."
        ],
        "correctIndex": 0,
        "explanationTr": "Oyun teklifine \"Great idea!\" ile olumlu yanıt verilebilir."
      },
      {
        "id": "w53-s4",
        "speakerPromptEn": "Do you enjoy camping?",
        "speakerPromptTr": "Kamp yapmaktan hoşlanır mısın?",
        "options": [
          "No, I don’t. I prefer indoor games.",
          "Yes, it is a pharmacy.",
          "Twenty-five stamps."
        ],
        "correctIndex": 0,
        "explanationTr": "\"Do you enjoy...?\" sorusuna \"Yes, I do\" veya \"No, I don’t\" ile yanıt verilir."
      }
    ]
  },
  {
    "unitId": "g5-u4",
    "grade": 5,
    "unitNumber": 4,
    "title": "My Daily Routine",
    "titleTr": "Günlük Rutinim",
    "grammarFocusTr": "Geniş Zaman (Simple Present) · Saat Sorma · Sayılar 1–100",
    "vocabulary": [
      {
        "en": "wake up",
        "tr": "uyanmak",
        "exampleEn": "I wake up at seven o’clock.",
        "exampleTr": "Saat yedide uyanırım."
      },
      {
        "en": "wash face and hands",
        "tr": "elini yüzünü yıkamak",
        "exampleEn": "Wash your face and hands every morning.",
        "exampleTr": "Her sabah elini yüzünü yıka."
      },
      {
        "en": "brush teeth",
        "tr": "diş fırçalamak",
        "exampleEn": "I brush my teeth twice a day.",
        "exampleTr": "Dişlerimi günde iki kez fırçalarım."
      },
      {
        "en": "comb hair",
        "tr": "saç taramak",
        "exampleEn": "She combs her hair before school.",
        "exampleTr": "Okuldan önce saçını tarar."
      },
      {
        "en": "get dressed",
        "tr": "giyinmek",
        "exampleEn": "He gets dressed quickly.",
        "exampleTr": "Hızlıca giyinir."
      },
      {
        "en": "have breakfast",
        "tr": "kahvaltı yapmak",
        "exampleEn": "We have breakfast at half past seven.",
        "exampleTr": "Yedi buçukta kahvaltı yaparız."
      },
      {
        "en": "get on the bus",
        "tr": "otobüse binmek",
        "exampleEn": "I get on the school bus at eight.",
        "exampleTr": "Saat sekizde okul servisine binerim."
      },
      {
        "en": "get off the bus",
        "tr": "otobüsten inmek",
        "exampleEn": "Students get off the bus carefully.",
        "exampleTr": "Öğrenciler otobüsten dikkatlice iner."
      },
      {
        "en": "leave home",
        "tr": "evden ayrılmak",
        "exampleEn": "My dad leaves home early.",
        "exampleTr": "Babam evden erken çıkar."
      },
      {
        "en": "arrive at school",
        "tr": "okula varmak",
        "exampleEn": "Classes start after I arrive at school.",
        "exampleTr": "Okula vardıktan sonra dersler başlar."
      },
      {
        "en": "have lunch",
        "tr": "öğle yemeği yemek",
        "exampleEn": "I have lunch at the school canteen.",
        "exampleTr": "Öğle yemeğini okul kantininde yerim."
      },
      {
        "en": "arrive home",
        "tr": "eve varmak",
        "exampleEn": "She arrives home at half past three.",
        "exampleTr": "Saat üç buçukta eve varır."
      },
      {
        "en": "do homework",
        "tr": "ödev yapmak",
        "exampleEn": "I do my homework before dinner.",
        "exampleTr": "Akşam yemeğinden önce ödevimi yaparım."
      },
      {
        "en": "have dinner",
        "tr": "akşam yemeği yemek",
        "exampleEn": "We have dinner together at seven.",
        "exampleTr": "Saat yedide birlikte akşam yemeği yeriz."
      },
      {
        "en": "call friends",
        "tr": "arkadaşları aramak",
        "exampleEn": "Sometimes I call my friends in the evening.",
        "exampleTr": "Bazen akşamları arkadaşlarımı ararım."
      },
      {
        "en": "go online",
        "tr": "internete girmek",
        "exampleEn": "He goes online to read English stories.",
        "exampleTr": "İngilizce hikaye okumak için internete girer."
      },
      {
        "en": "go to bed",
        "tr": "yatmak / uyumak",
        "exampleEn": "I go to bed at quarter to ten.",
        "exampleTr": "Ona çeyrek kala yatarım."
      },
      {
        "en": "sixty / seventy",
        "tr": "altmış / yetmiş",
        "exampleEn": "There are sixty minutes in an hour.",
        "exampleTr": "Bir saatte altmış dakika vardır."
      },
      {
        "en": "eighty / ninety",
        "tr": "seksen / doksan",
        "exampleEn": "My grandma is eighty years old.",
        "exampleTr": "Büyükannem seksen yaşında."
      },
      {
        "en": "a hundred",
        "tr": "yüz (100)",
        "exampleEn": "Count from one to a hundred.",
        "exampleTr": "Birden yüze kadar say."
      }
    ],
    "listening": [
      {
        "id": "w54-l1",
        "audioText": "I get up at quarter past seven and brush my teeth.",
        "promptTr": "Konuşmacı saat kaçta kalkıyor?",
        "options": [
          "07:15",
          "07:45",
          "07:30"
        ],
        "correctIndex": 0,
        "explanationTr": "\"quarter past seven\" yedi çeyrek (07:15) demektir.",
        "promptEn": "What time does the speaker get up?"
      },
      {
        "id": "w54-l2",
        "audioText": "After school, Deniz arrives home at four o’clock and does his homework.",
        "promptTr": "Deniz eve geldikten sonra ne yapıyor?",
        "options": [
          "Waits for the bus",
          "Does his homework",
          "Brushes his hair"
        ],
        "correctIndex": 1,
        "explanationTr": "\"does his homework\" ödevini yapıyor demektir.",
        "promptEn": "What does Deniz do after arriving home from school?"
      },
      {
        "id": "w54-l3",
        "audioText": "She gets on the bus at eight o’clock and gets off near the library.",
        "promptTr": "Otobüsle ilgili verilen bilgi nedir?",
        "options": [
          "She gets on at eight and gets off near the library",
          "She goes to school on foot",
          "She gets off the bus at nine o'clock"
        ],
        "correctIndex": 0,
        "explanationTr": "Sekizde binip kütüphane yakınında indiği söyleniyor.",
        "promptEn": "What is the information given about the bus?"
      },
      {
        "id": "w54-l4",
        "audioText": "My grandfather is seventy-five years old.",
        "promptTr": "Dedesi kaç yaşındadır?",
        "options": [
          "65",
          "75",
          "85"
        ],
        "correctIndex": 1,
        "explanationTr": "\"seventy-five\" yetmiş beş (75) demektir.",
        "promptEn": "How old is the grandfather?"
      },
      {
        "id": "w54-l5",
        "audioText": "We have dinner at half past six, and then I call my best friend.",
        "promptTr": "Akşam yemeği saat kaçta yeniyor?",
        "options": [
          "06:30",
          "06:15",
          "07:30"
        ],
        "correctIndex": 0,
        "explanationTr": "\"half past six\" altı buçuk (06:30) anlamına gelir.",
        "promptEn": "What time is dinner eaten?"
      }
    ],
    "reading": {
      "title": "Kaan’s Weekday Routine",
      "textEn": "Kaan is a 5th-grade student. On weekdays, he wakes up at 7:00 a.m. First, he washes his face, combs his hair, and gets dressed. He has breakfast with his parents at 7:30. At 8:00, he gets on the school bus. He arrives home at 3:15 p.m., rests for a while, and does his homework. At night, he brushes his teeth and goes to bed at 9:45 p.m.",
      "textTr": "Kaan 5. sınıf öğrencisidir. Hafta içi saat 07.00’de uyanır. Önce yüzünü yıkar, saçını tarar ve giyinir. 07.30’da anne babasıyla kahvaltı yapar. Saat 08.00’de okul servisine biner. Öğleden sonra 15.15’te eve varır, biraz dinlenir ve ödevini yapar. Gece dişlerini fırçalar ve 21.45’te yatar.",
      "questions": [
        {
          "id": "w54-r1",
          "statementEn": "Kaan wakes up at half past seven.",
          "isTrue": false,
          "explanationTr": "Yanlış! Saat 07.00’de (\"at 7:00 a.m.\") uyanıyor."
        },
        {
          "id": "w54-r2",
          "statementEn": "He goes to school by bus.",
          "isTrue": true,
          "explanationTr": "Doğru! Saat 08.00’de okul otobüsüne (\"school bus\") biniyor."
        },
        {
          "id": "w54-r3",
          "statementEn": "He arrives home at quarter past three.",
          "isTrue": true,
          "explanationTr": "Doğru! 3:15 p.m. üçe çeyrek geçe demektir."
        },
        {
          "id": "w54-r4",
          "statementEn": "He goes to bed at 10:00 p.m.",
          "isTrue": false,
          "explanationTr": "Yanlış! 9:45 p.m. yani ona çeyrek kala yatıyor."
        }
      ]
    },
    "writing": [
      {
        "id": "w54-w1",
        "promptTr": "Saat kaç?",
        "answerEn": "What time is it?",
        "words": [
          "it?",
          "time",
          "is",
          "What"
        ],
        "explanationTr": "Saat sorma sorusu: \"What time is it?\"",
        "promptEn": "Ask what time it is."
      },
      {
        "id": "w54-w2",
        "promptTr": "Her gün saat yedide uyanırım.",
        "answerEn": "I wake up at seven every day.",
        "words": [
          "every",
          "seven",
          "at",
          "I",
          "up",
          "day.",
          "wake"
        ],
        "explanationTr": "Saatlerden önce \"at\" edatı gelir.",
        "promptEn": "Write about waking up at seven o'clock every day."
      },
      {
        "id": "w54-w3",
        "promptTr": "O, akşam yemeğinden önce ödevini yapar.",
        "answerEn": "She does her homework before dinner.",
        "words": [
          "before",
          "homework",
          "does",
          "She",
          "dinner.",
          "her"
        ],
        "explanationTr": "\"She\" öznesinde \"do\" fiili \"does\" olur.",
        "promptEn": "Write about someone doing homework before dinner."
      },
      {
        "id": "w54-w4",
        "promptTr": "Saat sekiz buçukta kahvaltı yaparız.",
        "answerEn": "We have breakfast at half past eight.",
        "words": [
          "eight.",
          "half",
          "at",
          "breakfast",
          "past",
          "We",
          "have"
        ],
        "explanationTr": "\"half past eight\" sekiz buçuk demektir.",
        "promptEn": "Write about having breakfast at half past eight."
      },
      {
        "id": "w54-w5",
        "promptTr": "Akşamları saat dokuzda uyur.",
        "answerEn": "He goes to bed at nine p.m.",
        "words": [
          "p.m.",
          "to",
          "nine",
          "He",
          "bed",
          "goes",
          "at"
        ],
        "explanationTr": "\"He\" ile \"go\" fiili \"goes\" olur.",
        "promptEn": "Write about going to bed at nine p.m. in the evenings."
      }
    ],
    "grammar": [
      {
        "id": "w54-g1",
        "before": "Eda",
        "after": "her hair every morning.",
        "options": [
          "comb",
          "combs",
          "combing"
        ],
        "answer": "combs",
        "translationTr": "Eda her sabah saçını tarar.",
        "explanationTr": "Tekil öznede (Eda) geniş zamanda fiil \"-s\" takısı alır."
      },
      {
        "id": "w54-g2",
        "before": "What time",
        "after": "your brother arrive home?",
        "options": [
          "do",
          "is",
          "does"
        ],
        "answer": "does",
        "translationTr": "Erkek kardeşin saat kaçta eve varır?",
        "explanationTr": "\"your brother\" (he) öznesiyle soruda \"does\" kullanılır."
      },
      {
        "id": "w54-g3",
        "before": "I don’t",
        "after": "online on school nights.",
        "options": [
          "go",
          "goes",
          "going"
        ],
        "answer": "go",
        "translationTr": "Okul akşamları internete girmem.",
        "explanationTr": "\"don’t\" sonrasında fiil yalın (go) kalır."
      },
      {
        "id": "w54-g4",
        "before": "My classes finish",
        "after": "three o’clock.",
        "options": [
          "on",
          "in",
          "at"
        ],
        "answer": "at",
        "translationTr": "Derslerim saat üçte biter.",
        "explanationTr": "Saatlerden önce daima \"at\" edatı kullanılır."
      },
      {
        "id": "w54-g5",
        "before": "Forty plus fifty equals",
        "after": ".",
        "options": [
          "eighty",
          "ninety",
          "seventy"
        ],
        "answer": "ninety",
        "translationTr": "Kırk artı elli doksan eder.",
        "explanationTr": "40 + 50 = 90 (ninety)."
      }
    ],
    "speaking": [
      {
        "id": "w54-s1",
        "speakerPromptEn": "What time do you wake up on weekdays?",
        "speakerPromptTr": "Hafta içi saat kaçta uyanırsın?",
        "options": [
          "I wake up at seven o’clock.",
          "I play dodgeball.",
          "It is opposite the bank."
        ],
        "correctIndex": 0,
        "explanationTr": "Saat sorusuna saat belirterek yanıt verilir."
      },
      {
        "id": "w54-s2",
        "speakerPromptEn": "What do you do after school?",
        "speakerPromptTr": "Okuldan sonra ne yaparsın?",
        "options": [
          "I rest and do my homework.",
          "I am from Turkey.",
          "Yes, it is half past two."
        ],
        "correctIndex": 0,
        "explanationTr": "Okul sonrası yapılan rutin eylemler söylenir."
      },
      {
        "id": "w54-s3",
        "speakerPromptEn": "Excuse me, what time is it?",
        "speakerPromptTr": "Affedersiniz, saat kaç?",
        "options": [
          "It is quarter to four.",
          "I brush my teeth.",
          "Ninety-two books."
        ],
        "correctIndex": 0,
        "explanationTr": "Saati söylemek için \"It is...\" yapısı kullanılır."
      },
      {
        "id": "w54-s4",
        "speakerPromptEn": "Does your sister get on the bus at 8:00?",
        "speakerPromptTr": "Kız kardeşin saat 8’de otobüse biner mi?",
        "options": [
          "Yes, she does.",
          "Yes, she is.",
          "No, I am fine."
        ],
        "correctIndex": 0,
        "explanationTr": "\"Does\" ile başlayan soruya \"Yes, she does.\" diye cevap verilir."
      }
    ]
  },
  {
    "unitId": "g5-u5",
    "grade": 5,
    "unitNumber": 5,
    "title": "Health",
    "titleTr": "Sağlık",
    "grammarFocusTr": "Hastalıklar (What is the matter?) · Tavsiye (Should / Shouldn’t)",
    "vocabulary": [
      {
        "en": "toothache",
        "tr": "diş ağrısı",
        "exampleEn": "I have a terrible toothache.",
        "exampleTr": "Çok kötü diş ağrım var."
      },
      {
        "en": "headache",
        "tr": "baş ağrısı",
        "exampleEn": "She has a headache and needs to rest.",
        "exampleTr": "Baş ağrısı var ve dinlenmesi gerekiyor."
      },
      {
        "en": "stomachache",
        "tr": "karın / mide ağrısı",
        "exampleEn": "Don’t eat too much candy or you will have a stomachache.",
        "exampleTr": "Çok şeker yeme yoksa karnın ağrır."
      },
      {
        "en": "sore throat",
        "tr": "boğaz ağrısı",
        "exampleEn": "Drink warm tea for your sore throat.",
        "exampleTr": "Boğaz ağrın için ılık çay iç."
      },
      {
        "en": "backache",
        "tr": "sırt / bel ağrısı",
        "exampleEn": "He shouldn’t carry heavy boxes with a backache.",
        "exampleTr": "Sırt ağrısı varken ağır kutular taşımamalı."
      },
      {
        "en": "fever",
        "tr": "ateş",
        "exampleEn": "The little boy has a high fever.",
        "exampleTr": "Küçük çocuğun yüksek ateşi var."
      },
      {
        "en": "cough",
        "tr": "öksürük",
        "exampleEn": "Take this syrup for your cough.",
        "exampleTr": "Öksürüğün için bu şurubu iç."
      },
      {
        "en": "the flu",
        "tr": "grip",
        "exampleEn": "I have the flu, so I stay in bed.",
        "exampleTr": "Grip oldum, bu yüzden yatakta kalıyorum."
      },
      {
        "en": "cold",
        "tr": "soğuk algınlığı",
        "exampleEn": "Wear your coat so you don’t catch a cold.",
        "exampleTr": "Soğuk algınlığına yakalanmamak için montunu giy."
      },
      {
        "en": "measles",
        "tr": "kızamık",
        "exampleEn": "A child with measles has red spots.",
        "exampleTr": "Kızamık olan çocukta kırmızı lekeler olur."
      },
      {
        "en": "broken leg",
        "tr": "kırık bacak",
        "exampleEn": "He can’t play football because of his broken leg.",
        "exampleTr": "Kırık bacağı yüzünden futbol oynayamıyor."
      },
      {
        "en": "cut on the finger",
        "tr": "parmakta kesik",
        "exampleEn": "Put a plaster on the cut on your finger.",
        "exampleTr": "Parmağındaki kesiğe yara bandı yapıştır."
      },
      {
        "en": "tissue",
        "tr": "kağıt mendil",
        "exampleEn": "Here is a box of tissues for you.",
        "exampleTr": "İşte senin için bir kutu mendil."
      },
      {
        "en": "blanket",
        "tr": "battaniye",
        "exampleEn": "Keep warm under a soft blanket.",
        "exampleTr": "Yumuşak bir battaniyenin altında sıcak kal."
      },
      {
        "en": "plaster",
        "tr": "yara bandı",
        "exampleEn": "Do you have a plaster in the kit?",
        "exampleTr": "Çantada yara bandın var mı?"
      },
      {
        "en": "medicine / pill",
        "tr": "ilaç / hap",
        "exampleEn": "Take your medicine after meals.",
        "exampleTr": "İlacını yemeklerden sonra al."
      },
      {
        "en": "syrup",
        "tr": "şurup",
        "exampleEn": "The doctor gave me cough syrup.",
        "exampleTr": "Doktor bana öksürük şurubu verdi."
      },
      {
        "en": "thermometer",
        "tr": "ateşölçer",
        "exampleEn": "Check her fever with a thermometer.",
        "exampleTr": "Ateşini ateşölçerle kontrol et."
      },
      {
        "en": "dentist",
        "tr": "diş hekimi",
        "exampleEn": "You should see a dentist soon.",
        "exampleTr": "Yakında bir diş hekimine görünmelisin."
      },
      {
        "en": "get well soon",
        "tr": "geçmiş olsun",
        "exampleEn": "Get well soon, my friend!",
        "exampleTr": "Geçmiş olsun arkadaşım!"
      }
    ],
    "listening": [
      {
        "id": "w55-l1",
        "audioText": "What is the matter with you, Ali? — I have a sore throat and a fever.",
        "promptTr": "Ali’nin şikayeti nedir?",
        "options": [
          "A sore throat and a fever",
          "A toothache",
          "A broken arm"
        ],
        "correctIndex": 0,
        "explanationTr": "\"sore throat and a fever\" boğaz ağrısı ve ateş demektir.",
        "promptEn": "What is Ali's complaint?"
      },
      {
        "id": "w55-l2",
        "audioText": "You have a terrible toothache. You shouldn’t eat chocolate and you should see a dentist.",
        "promptTr": "Dinlediğin cümleye göre ne yapılmamalıdır?",
        "options": [
          "Not go to the dentist",
          "Not eat chocolate",
          "Not rest"
        ],
        "correctIndex": 1,
        "explanationTr": "\"shouldn’t eat chocolate\" çikolata yememelisin tavsiyesidir.",
        "promptEn": "According to the listening, what should you NOT do?"
      },
      {
        "id": "w55-l3",
        "audioText": "I feel cold and I am sneezing. Can you pass me a tissue and a blanket?",
        "promptTr": "Konuşmacı hangi iki eşyayı istiyor?",
        "options": [
          "A tissue and a blanket",
          "Syrup and a plaster",
          "Water and medicine"
        ],
        "correctIndex": 0,
        "explanationTr": "\"tissue and a blanket\" mendil ve battaniye demektir.",
        "promptEn": "Which two items does the speaker want?"
      },
      {
        "id": "w55-l4",
        "audioText": "Mert has a cut on his finger. Put a plaster on it!",
        "promptTr": "Mert’in parmağı için ne gerekiyor?",
        "options": [
          "A plaster",
          "A thermometer",
          "A pill"
        ],
        "correctIndex": 0,
        "explanationTr": "\"plaster\" yara bandı anlamına gelir.",
        "promptEn": "What is needed for Mert's finger?"
      },
      {
        "id": "w55-l5",
        "audioText": "Get well soon, Elif! Stay in bed and drink warm mint and lemon tea.",
        "promptTr": "Elif’e hangi tavsiye veriliyor?",
        "options": [
          "To run outside",
          "To stay in bed and drink warm mint and lemon tea",
          "To drink cold water"
        ],
        "correctIndex": 1,
        "explanationTr": "Yatakta kalıp ılık çay içmesi öğütleniyor.",
        "promptEn": "What advice is given to Elif?"
      }
    ],
    "reading": {
      "title": "A Day at the Clinic",
      "textEn": "Today Dr. Kaya sees three young patients. First, Emre comes in with a bad cough and a sore throat. Dr. Kaya says, \"You have the flu. You should stay in bed, keep warm under a blanket, and drink warm tea.\" Next, Selin has a toothache because she eats too many sweets. The doctor tells her to visit a dentist. Finally, Bora has a small cut on his finger, so the nurse puts a plaster on it.",
      "textTr": "Bugün Dr. Kaya üç genç hastayı muayene ediyor. İlk olarak Emre kötü bir öksürük ve boğaz ağrısıyla geliyor. Dr. Kaya \"Grip olmuşsun. Yatakta kalmalı, battaniyenin altında sıcak durmalı ve ılık çay içmelisin\" diyor. Ardından Selin çok fazla tatlı yediği için diş ağrısı çekiyor. Doktor ona diş hekimine gitmesini söylüyor. Son olarak Bora’nın parmağında küçük bir kesik var, bu yüzden hemşire oraya yara bandı yapıştırıyor.",
      "questions": [
        {
          "id": "w55-r1",
          "statementEn": "Emre has a stomachache.",
          "isTrue": false,
          "explanationTr": "Yanlış! Emre’nin öksürüğü ve boğaz ağrısı (grip) var."
        },
        {
          "id": "w55-r2",
          "statementEn": "Dr. Kaya advises Emre to stay in bed.",
          "isTrue": true,
          "explanationTr": "Doğru! Doktor yatakta kalmasını tavsiye ediyor."
        },
        {
          "id": "w55-r3",
          "statementEn": "Selin has a toothache because she eats too many sweets.",
          "isTrue": true,
          "explanationTr": "Doğru! Çok tatlı yediği için dişi ağrıyor."
        },
        {
          "id": "w55-r4",
          "statementEn": "Bora needs cough syrup.",
          "isTrue": false,
          "explanationTr": "Yanlış! Bora’nın parmağındaki kesik için yara bandı (\"plaster\") gerekiyor."
        }
      ]
    },
    "writing": [
      {
        "id": "w55-w1",
        "promptTr": "Neyin var?",
        "answerEn": "What is the matter with you?",
        "words": [
          "matter",
          "the",
          "What",
          "with",
          "you?",
          "is"
        ],
        "explanationTr": "Rahatsızlık sormak için \"What is the matter with you?\" denir.",
        "promptEn": "Ask someone what the matter is with them."
      },
      {
        "id": "w55-w2",
        "promptTr": "Kötü bir baş ağrım var.",
        "answerEn": "I have a bad headache.",
        "words": [
          "headache.",
          "have",
          "bad",
          "I",
          "a"
        ],
        "explanationTr": "\"I have a ...\" kalıbı ile hastalık ifade edilir.",
        "promptEn": "Write about having a bad headache."
      },
      {
        "id": "w55-w3",
        "promptTr": "Soğuk su içmemelisin.",
        "answerEn": "You shouldn’t drink cold water.",
        "words": [
          "cold",
          "drink",
          "shouldn’t",
          "water.",
          "You"
        ],
        "explanationTr": "\"shouldn’t\" olumsuzluk tavsiye kalıbıdır.",
        "promptEn": "Write about advising someone not to drink cold water."
      },
      {
        "id": "w55-w4",
        "promptTr": "O, bir diş hekimine gitmeli.",
        "answerEn": "She should see a dentist.",
        "words": [
          "a",
          "should",
          "dentist.",
          "She",
          "see"
        ],
        "explanationTr": "Tavsiye verirken \"should + fiil (yalın)\" kullanılır.",
        "promptEn": "Write about someone needing to see a dentist."
      },
      {
        "id": "w55-w5",
        "promptTr": "Geçmiş olsun, arkadaşım!",
        "answerEn": "Get well soon, my friend!",
        "words": [
          "my",
          "soon,",
          "Get",
          "friend!",
          "well"
        ],
        "explanationTr": "İyi dilek ifadesi: \"Get well soon!\"",
        "promptEn": "Wish someone well and say get well soon."
      }
    ],
    "grammar": [
      {
        "id": "w55-g1",
        "before": "You have a sore throat. You",
        "after": "eat ice cream.",
        "options": [
          "should",
          "shouldn’t",
          "are"
        ],
        "answer": "shouldn’t",
        "translationTr": "Boğazın ağrıyor. Dondurma yememelisin.",
        "explanationTr": "Boğaz ağrısında soğuk yiyeceklerden kaçınmak için \"shouldn’t\" kullanılır."
      },
      {
        "id": "w55-g2",
        "before": "What is the",
        "after": "with Ece? — She has a fever.",
        "options": [
          "matter",
          "name",
          "hobby"
        ],
        "answer": "matter",
        "translationTr": "Ece’nin nesi var? — Ateşi var.",
        "explanationTr": "\"What is the matter with...?\" sağlık durumu sorusudur."
      },
      {
        "id": "w55-g3",
        "before": "Can has a",
        "after": ", so he should take cough syrup.",
        "options": [
          "toothache",
          "cough",
          "broken arm"
        ],
        "answer": "cough",
        "translationTr": "Can’ın öksürüğü var, bu yüzden öksürük şurubu içmeli.",
        "explanationTr": "Şurup (cough syrup) öksürük için alınır."
      },
      {
        "id": "w55-g4",
        "before": "You should",
        "after": "in bed and rest.",
        "options": [
          "stay",
          "stays",
          "staying"
        ],
        "answer": "stay",
        "translationTr": "Yatakta kalıp dinlenmelisin.",
        "explanationTr": "\"should\" yardımcı fiilinden sonra fiil yalın gelir."
      },
      {
        "id": "w55-g5",
        "before": "Ayşe needs a",
        "after": "because she has a cold.",
        "options": [
          "tissue",
          "chalk",
          "ball"
        ],
        "answer": "tissue",
        "translationTr": "Ayşe’nin soğuk algınlığı olduğu için mendile ihtiyacı var.",
        "explanationTr": "Nezle/soğuk algınlığında kağıt mendil (\"tissue\") gerekir."
      }
    ],
    "speaking": [
      {
        "id": "w55-s1",
        "speakerPromptEn": "What is the matter with you?",
        "speakerPromptTr": "Neyin var / Sorun nedir?",
        "options": [
          "I have a terrible stomachache.",
          "I am eleven years old.",
          "I like Maths."
        ],
        "correctIndex": 0,
        "explanationTr": "Rahatsızlık sorulduğunda hastalık belirtilir."
      },
      {
        "id": "w55-s2",
        "speakerPromptEn": "I have the flu and a high fever.",
        "speakerPromptTr": "Grip oldum ve yüksek ateşim var.",
        "options": [
          "Get well soon! You should rest at home.",
          "Let’s play dodgeball!",
          "The bakery is next to the park."
        ],
        "correctIndex": 0,
        "explanationTr": "Hasta birine \"Get well soon!\" denir ve tavsiye verilir."
      },
      {
        "id": "w55-s3",
        "speakerPromptEn": "Do you need a blanket?",
        "speakerPromptTr": "Battaniyeye ihtiyacın var mı?",
        "options": [
          "Yes, please. I feel very cold.",
          "No, I have a toothache.",
          "At half past seven."
        ],
        "correctIndex": 0,
        "explanationTr": "\"I feel very cold\" (Çok üşüyorum) battaniye istemek için anlamlıdır."
      },
      {
        "id": "w55-s4",
        "speakerPromptEn": "I have a toothache. What should I do?",
        "speakerPromptTr": "Dişim ağrıyor. Ne yapmalıyım?",
        "options": [
          "You should see a dentist.",
          "You should eat more candy.",
          "You should run in the park."
        ],
        "correctIndex": 0,
        "explanationTr": "Diş ağrısında diş hekimine gidilmelidir."
      }
    ]
  },
  {
    "unitId": "g5-u6",
    "grade": 5,
    "unitNumber": 6,
    "title": "Movies",
    "titleTr": "Filmler",
    "grammarFocusTr": "Film Türleri · Karakter Sıfatları · Fikir Beyan Etme (I think...)",
    "vocabulary": [
      {
        "en": "animation",
        "tr": "animasyon / çizgi film",
        "exampleEn": "Kids love watching animation movies.",
        "exampleTr": "Çocuklar animasyon filmi izlemeyi sever."
      },
      {
        "en": "comedy",
        "tr": "komedi",
        "exampleEn": "A comedy makes people laugh.",
        "exampleTr": "Komedi filmi insanları güldürür."
      },
      {
        "en": "horror",
        "tr": "korku filmi",
        "exampleEn": "I don’t watch horror movies at night.",
        "exampleTr": "Geceleri korku filmi izlemem."
      },
      {
        "en": "sci-fi (science fiction)",
        "tr": "bilim kurgu",
        "exampleEn": "This sci-fi film is about space robots.",
        "exampleTr": "Bu bilim kurgu filmi uzay robotları hakkında."
      },
      {
        "en": "action",
        "tr": "aksiyon",
        "exampleEn": "Action films are fast and exciting.",
        "exampleTr": "Aksiyon filmleri hızlı ve heyecanlıdır."
      },
      {
        "en": "adventure",
        "tr": "macera",
        "exampleEn": "We watched an adventure movie yesterday.",
        "exampleTr": "Dün bir macera filmi izledik."
      },
      {
        "en": "documentary",
        "tr": "belgesel",
        "exampleEn": "I learn about nature from documentaries.",
        "exampleTr": "Belgesellerden doğa hakkında bilgi öğrenirim."
      },
      {
        "en": "cartoon",
        "tr": "çizgi film",
        "exampleEn": "My sister watches cartoons after school.",
        "exampleTr": "Kız kardeşim okuldan sonra çizgi film izler."
      },
      {
        "en": "brave",
        "tr": "cesur",
        "exampleEn": "The main character is very brave.",
        "exampleTr": "Ana karakter çok cesur."
      },
      {
        "en": "evil / wicked",
        "tr": "kötü kalpli",
        "exampleEn": "The evil wizard wants the magic key.",
        "exampleTr": "Kötü büyücü sihirli anahtarı istiyor."
      },
      {
        "en": "honest",
        "tr": "dürüst",
        "exampleEn": "An honest hero always tells the truth.",
        "exampleTr": "Dürüst bir kahraman her zaman doğruyu söyler."
      },
      {
        "en": "helpful",
        "tr": "yardımsever",
        "exampleEn": "She is kind and helpful to everyone.",
        "exampleTr": "Herkese karşı nazik ve yardımseverdir."
      },
      {
        "en": "strong",
        "tr": "güçlü",
        "exampleEn": "The superhero is strong and fast.",
        "exampleTr": "Süper kahraman güçlü ve hızlı."
      },
      {
        "en": "ugly",
        "tr": "çirkin",
        "exampleEn": "The monster in the movie looks ugly.",
        "exampleTr": "Filmdeki canavar çirkin görünüyor."
      },
      {
        "en": "clever / smart",
        "tr": "zeki / akıllı",
        "exampleEn": "The clever detective solves the mystery.",
        "exampleTr": "Zeki dedektif gizemi çözer."
      },
      {
        "en": "frightening / scary",
        "tr": "korkutucu",
        "exampleEn": "Horror movies are too frightening for me.",
        "exampleTr": "Korku filmleri benim için fazla korkutucu."
      },
      {
        "en": "exciting",
        "tr": "heyecan verici",
        "exampleEn": "That car chase scene is exciting.",
        "exampleTr": "O araba kovalamaca sahnesi çok heyecan verici."
      },
      {
        "en": "boring",
        "tr": "sıkıcı",
        "exampleEn": "I slept because the film was boring.",
        "exampleTr": "Film sıkıcı olduğu için uyudum."
      },
      {
        "en": "funny",
        "tr": "komik / eğlenceli",
        "exampleEn": "The clown in the film is very funny.",
        "exampleTr": "Filmdeki palyaço çok komik."
      },
      {
        "en": "movie theater / cinema",
        "tr": "sinema salonu",
        "exampleEn": "Let’s meet at the movie theater at five.",
        "exampleTr": "Saat beşte sinema salonunda buluşalım."
      }
    ],
    "listening": [
      {
        "id": "w56-l1",
        "audioText": "I love sci-fi movies because they are exciting and full of space adventures.",
        "promptTr": "Konuşmacı hangi film türünü seviyor?",
        "options": [
          "Sci-fi",
          "Horror",
          "Documentary"
        ],
        "correctIndex": 0,
        "explanationTr": "\"sci-fi movies\" bilim kurgu filmleri demektir.",
        "promptEn": "Which movie genre does the speaker like?"
      },
      {
        "id": "w56-l2",
        "audioText": "The hero in the movie is brave, honest, and helpful.",
        "promptTr": "Filmdeki kahraman nasıl biridir?",
        "options": [
          "Scary and bad",
          "Brave, honest, and helpful",
          "Boring and lazy"
        ],
        "correctIndex": 1,
        "explanationTr": "\"brave, honest, and helpful\" cesur, dürüst ve yardımsever anlamına gelir.",
        "promptEn": "What is the hero in the movie like?"
      },
      {
        "id": "w56-l3",
        "audioText": "I think horror films are very frightening, so I prefer animations.",
        "promptTr": "Kişi neden animasyonları tercih ediyor?",
        "options": [
          "Because they find horror films very frightening",
          "Because animations are boring",
          "Because they do not like comedies"
        ],
        "correctIndex": 0,
        "explanationTr": "\"horror films are very frightening\" korku filmleri çok korkutucu demektir.",
        "promptEn": "Why does the person prefer animations?"
      },
      {
        "id": "w56-l4",
        "audioText": "What is the movie about? — It is a comedy about a funny talking dog.",
        "promptTr": "Film ne hakkındadır?",
        "options": [
          "A funny talking dog",
          "An evil wizard",
          "A history lesson"
        ],
        "correctIndex": 0,
        "explanationTr": "\"a funny talking dog\" komik konuşan bir köpek demektir.",
        "promptEn": "What is the movie about?"
      },
      {
        "id": "w56-l5",
        "audioText": "The movie is on at half past four at Star Cinema.",
        "promptTr": "Film saat kaçta başlıyor?",
        "options": [
          "04:30",
          "05:30",
          "04:15"
        ],
        "correctIndex": 0,
        "explanationTr": "\"half past four\" dört buçuk (04:30) demektir.",
        "promptEn": "What time does the movie start?"
      }
    ],
    "reading": {
      "title": "Friday Movie Night",
      "textEn": "Every Friday evening, Kerem and his sister Duru watch a movie together. Kerem likes action and sci-fi films because he finds them exciting. Duru prefers animations and comedies. She thinks horror movies are boring and frightening. Tonight, they choose a clever animation about a brave robot who helps his honest friends save their city.",
      "textTr": "Her cuma akşamı Kerem ve kız kardeşi Duru birlikte film izler. Kerem aksiyon ve bilim kurgu filmlerini sever çünkü onları heyecan verici bulur. Duru ise animasyonları ve komedileri tercih eder. Korku filmlerinin sıkıcı ve korkutucu olduğunu düşünür. Bu akşam, dürüst arkadaşlarının şehrini kurtarmasına yardım eden cesur bir robot hakkındaki zekice bir animasyonu seçiyorlar.",
      "questions": [
        {
          "id": "w56-r1",
          "statementEn": "Kerem and Duru watch movies on Friday evenings.",
          "isTrue": true,
          "explanationTr": "Doğru! \"Every Friday evening\" ifadesi parçada geçiyor."
        },
        {
          "id": "w56-r2",
          "statementEn": "Kerem thinks sci-fi films are boring.",
          "isTrue": false,
          "explanationTr": "Yanlış! Onları heyecan verici (\"exciting\") buluyor."
        },
        {
          "id": "w56-r3",
          "statementEn": "Duru enjoys watching horror movies.",
          "isTrue": false,
          "explanationTr": "Yanlış! Duru korku filmlerini sıkıcı ve korkutucu buluyor."
        },
        {
          "id": "w56-r4",
          "statementEn": "Tonight’s movie is about a brave robot.",
          "isTrue": true,
          "explanationTr": "Doğru! Cesur bir robot hakkındaki animasyonu seçiyorlar."
        }
      ]
    },
    "writing": [
      {
        "id": "w56-w1",
        "promptTr": "Ne tür filmler seversin?",
        "answerEn": "What kind of movies do you like?",
        "words": [
          "movies",
          "do",
          "kind",
          "What",
          "like?",
          "of",
          "you"
        ],
        "explanationTr": "Tür sormak için \"What kind of...?\" kalıbı kullanılır.",
        "promptEn": "Ask about someone's favorite movie genres."
      },
      {
        "id": "w56-w2",
        "promptTr": "Bence komedi filmleri çok eğlenceli.",
        "answerEn": "I think comedy movies are very funny.",
        "words": [
          "funny.",
          "I",
          "movies",
          "are",
          "think",
          "comedy",
          "very"
        ],
        "explanationTr": "Fikir belirtirken \"I think...\" ile başlanır.",
        "promptEn": "Express an opinion about comedy movies being fun."
      },
      {
        "id": "w56-w3",
        "promptTr": "Bu film cesur bir kahraman hakkında.",
        "answerEn": "This movie is about a brave hero.",
        "words": [
          "hero.",
          "about",
          "movie",
          "brave",
          "a",
          "is",
          "This"
        ],
        "explanationTr": "\"be about\" bir şey hakkında olmak demektir.",
        "promptEn": "Describe what the movie is about using a character trait."
      },
      {
        "id": "w56-w4",
        "promptTr": "Korku filmlerini sevmem çünkü korkutucular.",
        "answerEn": "I dislike horror films because they are frightening.",
        "words": [
          "frightening.",
          "because",
          "horror",
          "are",
          "dislike",
          "I",
          "they",
          "films"
        ],
        "explanationTr": "Neden açıklamak için \"because\" bağlacı kullanılır.",
        "promptEn": "State a reason for not liking horror films."
      },
      {
        "id": "w56-w5",
        "promptTr": "Animasyon saat dörtte başlıyor.",
        "answerEn": "The animation is on at four o’clock.",
        "words": [
          "on",
          "at",
          "The",
          "o’clock.",
          "is",
          "animation",
          "four"
        ],
        "explanationTr": "Gösterimde olmak için \"be on\" kalıbı kullanılır.",
        "promptEn": "State the start time of the animation."
      }
    ],
    "grammar": [
      {
        "id": "w56-g1",
        "before": "What is your favorite film",
        "after": "? — I love animations.",
        "options": [
          "type",
          "hobby",
          "matter"
        ],
        "answer": "type",
        "translationTr": "En sevdiğin film türü nedir? — Animasyonları severim.",
        "explanationTr": "\"film type\" film türü anlamına gelir."
      },
      {
        "id": "w56-g2",
        "before": "The film is",
        "after": "a clever young detective.",
        "options": [
          "on",
          "about",
          "between"
        ],
        "answer": "about",
        "translationTr": "Film zeki bir genç dedektif hakkında.",
        "explanationTr": "Konu anlatılırken \"about\" (hakkında) edatı kullanılır."
      },
      {
        "id": "w56-g3",
        "before": "I love comedies",
        "after": "they make me laugh.",
        "options": [
          "because",
          "but",
          "or"
        ],
        "answer": "because",
        "translationTr": "Komedileri severim çünkü beni güldürürler.",
        "explanationTr": "Sebep bildirmek için \"because\" kullanılır."
      },
      {
        "id": "w56-g4",
        "before": "The witch in the cartoon is",
        "after": "and scary.",
        "options": [
          "honest",
          "helpful",
          "evil"
        ],
        "answer": "evil",
        "translationTr": "Çizgi filmdeki cadı kötü kalpli ve korkutucudur.",
        "explanationTr": "\"scary\" ile uyumlu olumsuz karakter sıfatı \"evil\" olur."
      },
      {
        "id": "w56-g5",
        "before": "What time is the movie",
        "after": "? — At six p.m.",
        "options": [
          "in",
          "on",
          "under"
        ],
        "answer": "on",
        "translationTr": "Film saat kaçta gösterimde? — Akşam altıda.",
        "explanationTr": "Etkinlik/film yayın saati için \"on\" kullanılır."
      }
    ],
    "speaking": [
      {
        "id": "w56-s1",
        "speakerPromptEn": "What kind of movies do you like?",
        "speakerPromptTr": "Ne tür filmler seversin?",
        "options": [
          "I love adventure and sci-fi films.",
          "He is brave and strong.",
          "At the hospital."
        ],
        "correctIndex": 0,
        "explanationTr": "Film türü sorulduğunda tür isimleriyle cevap verilir."
      },
      {
        "id": "w56-s2",
        "speakerPromptEn": "What is the main character like?",
        "speakerPromptTr": "Ana karakter nasıl biri?",
        "options": [
          "She is honest, clever, and brave.",
          "It starts at 5 p.m.",
          "It is a comedy."
        ],
        "correctIndex": 0,
        "explanationTr": "Karakter özelliği sorulduğunda kişilik sıfatlarıyla yanıtlanır."
      },
      {
        "id": "w56-s3",
        "speakerPromptEn": "Do you think horror movies are exciting?",
        "speakerPromptTr": "Sence korku filmleri heyecan verici mi?",
        "options": [
          "No, I think they are too frightening.",
          "Yes, it is on Friday.",
          "I have a sore throat."
        ],
        "correctIndex": 0,
        "explanationTr": "Fikir sorusuna \"I think...\" ile katılıp katılmadığımız söylenir."
      },
      {
        "id": "w56-s4",
        "speakerPromptEn": "Let’s watch the new animation tonight!",
        "speakerPromptTr": "Hadi bu akşam yeni animasyonu izleyelim!",
        "options": [
          "Sounds great! What time is it on?",
          "I can’t skip rope.",
          "Where is the post office?"
        ],
        "correctIndex": 0,
        "explanationTr": "Öneriye \"Sounds great!\" ile katılınıp saati sorulabilir."
      }
    ]
  },
  {
    "unitId": "g5-u7",
    "grade": 5,
    "unitNumber": 7,
    "title": "Party Time",
    "titleTr": "Parti Zamanı",
    "grammarFocusTr": "Aylar & Tarihler · İzin İsteme (Can I / May I?) · Parti Hazırlıkları",
    "vocabulary": [
      {
        "en": "birthday party",
        "tr": "doğum günü partisi",
        "exampleEn": "I am throwing a birthday party on Sunday.",
        "exampleTr": "Pazar günü doğum günü partisi veriyorum."
      },
      {
        "en": "invitation card",
        "tr": "davetiye kartı",
        "exampleEn": "Write the time on the invitation card.",
        "exampleTr": "Davetiye kartının üzerine saati yaz."
      },
      {
        "en": "gift / present",
        "tr": "hediye",
        "exampleEn": "I bought a lovely gift for Defne.",
        "exampleTr": "Defne için hoş bir hediye aldım."
      },
      {
        "en": "candles",
        "tr": "mumlar",
        "exampleEn": "Blow out the candles and make a wish!",
        "exampleTr": "Mumları üfle ve bir dilek tut!"
      },
      {
        "en": "beverages",
        "tr": "içecekler",
        "exampleEn": "We need cold beverages like lemonade.",
        "exampleTr": "Limonata gibi soğuk içeceklere ihtiyacımız var."
      },
      {
        "en": "decorate",
        "tr": "süslemek",
        "exampleEn": "Let’s decorate the room with balloons.",
        "exampleTr": "Odayı balonlarla süsleyelim."
      },
      {
        "en": "invite",
        "tr": "davet etmek",
        "exampleEn": "I want to invite all my classmates.",
        "exampleTr": "Tüm sınıf arkadaşlarımı davet etmek istiyorum."
      },
      {
        "en": "to-do list",
        "tr": "yapılacaklar listesi",
        "exampleEn": "Check the party to-do list first.",
        "exampleTr": "Önce parti yapılacaklar listesini kontrol et."
      },
      {
        "en": "party hat",
        "tr": "parti şapkası",
        "exampleEn": "Everyone wears a colorful party hat.",
        "exampleTr": "Herkes renkli bir parti şapkası takıyor."
      },
      {
        "en": "clown",
        "tr": "palyaço",
        "exampleEn": "The funny clown makes balloon animals.",
        "exampleTr": "Komik palyaço balondan hayvanlar yapıyor."
      },
      {
        "en": "wrap",
        "tr": "paketlemek / sarmak",
        "exampleEn": "Can you help me wrap the present?",
        "exampleTr": "Hediyeyi paketlememe yardım edebilir misin?"
      },
      {
        "en": "order a cake",
        "tr": "pasta sipariş etmek",
        "exampleEn": "Mom will order a big chocolate cake.",
        "exampleTr": "Annem büyük bir çikolatalı pasta sipariş edecek."
      },
      {
        "en": "join / attend",
        "tr": "katılmak",
        "exampleEn": "Can you join my party at four?",
        "exampleTr": "Saat dörtteki partime katılabilir misin?"
      },
      {
        "en": "must",
        "tr": "meli / malı (zorunluluk)",
        "exampleEn": "We must buy balloons before Saturday.",
        "exampleTr": "Cumartesiden önce balon almalıyız."
      },
      {
        "en": "January / February",
        "tr": "Ocak / Şubat",
        "exampleEn": "My birthday is in January.",
        "exampleTr": "Doğum günüm Ocak ayında."
      },
      {
        "en": "March / April",
        "tr": "Mart / Nisan",
        "exampleEn": "Spring begins in March.",
        "exampleTr": "İlkbahar Mart ayında başlar."
      },
      {
        "en": "May / June",
        "tr": "Mayıs / Haziran",
        "exampleEn": "Schools close in June.",
        "exampleTr": "Okullar Haziran’da kapanır."
      },
      {
        "en": "July / August",
        "tr": "Temmuz / Ağustos",
        "exampleEn": "We go swimming in July and August.",
        "exampleTr": "Temmuz ve Ağustos’ta yüzmeye gideriz."
      },
      {
        "en": "September / October",
        "tr": "Eylül / Ekim",
        "exampleEn": "School starts in September.",
        "exampleTr": "Okul Eylül’de açılır."
      },
      {
        "en": "November / December",
        "tr": "Kasım / Aralık",
        "exampleEn": "It often snows in December.",
        "exampleTr": "Aralık ayında sık sık kar yağar."
      }
    ],
    "listening": [
      {
        "id": "w57-l1",
        "audioText": "My birthday is on the tenth of April. Please join my party!",
        "promptTr": "Konuşmacının doğum günü hangi aydadır?",
        "options": [
          "April",
          "May",
          "September"
        ],
        "correctIndex": 0,
        "explanationTr": "\"April\" Nisan ayıdır.",
        "promptEn": "In which month is the speaker's birthday?"
      },
      {
        "id": "w57-l2",
        "audioText": "We have a big chocolate cake, ten candles, and cold beverages.",
        "promptTr": "Partide kaç tane mum var?",
        "options": [
          "Eight",
          "Ten",
          "Twelve"
        ],
        "correctIndex": 1,
        "explanationTr": "\"ten candles\" on mum demektir.",
        "promptEn": "How many candles are there at the party?"
      },
      {
        "id": "w57-l3",
        "audioText": "Mom, may I invite my friends and decorate the living room?",
        "promptTr": "Çocuk annesinden ne için izin istiyor?",
        "options": [
          "To invite friends and decorate the living room",
          "To ride a bicycle",
          "To go to the cinema"
        ],
        "correctIndex": 0,
        "explanationTr": "\"invite my friends and decorate\" arkadaşlarını davet edip süslemek istediğini gösterir.",
        "promptEn": "What is the child asking permission for?"
      },
      {
        "id": "w57-l4",
        "audioText": "First, we must buy invitation cards and wrap the gifts.",
        "promptTr": "Yapılacaklar listesinde ilk ne var?",
        "options": [
          "Buying invitation cards and wrapping the gifts",
          "Calling a clown",
          "Playing games"
        ],
        "correctIndex": 0,
        "explanationTr": "\"buy invitation cards and wrap the gifts\" ilk yapılacaklardır.",
        "promptEn": "What is first on the to-do list?"
      },
      {
        "id": "w57-l5",
        "audioText": "Of course you can have a party! Let’s order a strawberry cake.",
        "promptTr": "Anne nasıl bir pasta sipariş etmeyi öneriyor?",
        "options": [
          "Strawberry cake",
          "Lemon cake",
          "Banana cake"
        ],
        "correctIndex": 0,
        "explanationTr": "\"strawberry cake\" çilekli pasta demektir.",
        "promptEn": "What kind of cake does the mother suggest ordering?"
      }
    ],
    "reading": {
      "title": "Tuna’s Birthday To-Do List",
      "textEn": "Tuna’s 11th birthday is on May 14th. He asks his parents, \"May I throw a party in the garden?\" They say, \"Of course!\" Now Tuna has a clear to-do list. First, he must write the invitation cards and give them to his friends. Second, he must buy balloons, party hats, and beverages. His sister Melis will wrap the gifts and help decorate the garden table.",
      "textTr": "Tuna’nın 11. doğum günü 14 Mayıs’ta. Anne babasına \"Bahçede bir parti verebilir miyim?\" diye soruyor. Onlar da \"Elbette!\" diyor. Şimdi Tuna’nın net bir yapılacaklar listesi var. İlk olarak davetiye kartlarını yazıp arkadaşlarına vermeli. İkinci olarak balon, parti şapkası ve içecek almalı. Kız kardeşi Melis hediyeleri paketleyecek ve bahçe masasını süslemeye yardım edecek.",
      "questions": [
        {
          "id": "w57-r1",
          "statementEn": "Tuna’s birthday is in June.",
          "isTrue": false,
          "explanationTr": "Yanlış! Doğum günü 14 Mayıs (\"May 14th\") tarihindedir."
        },
        {
          "id": "w57-r2",
          "statementEn": "His parents let him throw a garden party.",
          "isTrue": true,
          "explanationTr": "Doğru! Anne babası \"Of course!\" diyerek izin veriyor."
        },
        {
          "id": "w57-r3",
          "statementEn": "Tuna must buy beverages and balloons.",
          "isTrue": true,
          "explanationTr": "Doğru! Yapılacaklar listesinde bunlar yer alıyor."
        },
        {
          "id": "w57-r4",
          "statementEn": "Melis is going to order the pizza.",
          "isTrue": false,
          "explanationTr": "Yanlış! Melis hediyeleri paketleyecek ve masayı süslemeye yardım edecek."
        }
      ]
    },
    "writing": [
      {
        "id": "w57-w1",
        "promptTr": "Odayı süsleyebilir miyim?",
        "answerEn": "May I decorate the room?",
        "words": [
          "the",
          "decorate",
          "I",
          "room?",
          "May"
        ],
        "explanationTr": "Nazikçe izin isterken \"May I ...?\" başa gelir.",
        "promptEn": "Ask for permission to decorate the room."
      },
      {
        "id": "w57-w2",
        "promptTr": "Doğum günün ne zaman?",
        "answerEn": "When is your birthday?",
        "words": [
          "your",
          "is",
          "birthday?",
          "When"
        ],
        "explanationTr": "Zaman sorma sorusu \"When\" ile başlar.",
        "promptEn": "Ask someone about their birthday date."
      },
      {
        "id": "w57-w3",
        "promptTr": "Benim doğum günüm Ekim ayında.",
        "answerEn": "My birthday is in October.",
        "words": [
          "is",
          "October.",
          "birthday",
          "My",
          "in"
        ],
        "explanationTr": "Tek başına aylardan önce \"in\" edatı kullanılır.",
        "promptEn": "State that your birthday is in October."
      },
      {
        "id": "w57-w4",
        "promptTr": "Bir pasta sipariş etmeliyiz.",
        "answerEn": "We must order a cake.",
        "words": [
          "a",
          "order",
          "must",
          "We",
          "cake."
        ],
        "explanationTr": "\"must\" kalıbından sonra fiil yalın gelir.",
        "promptEn": "State the necessity of ordering a cake."
      },
      {
        "id": "w57-w5",
        "promptTr": "Lütfen hediyemi paketle.",
        "answerEn": "Please wrap my gift.",
        "words": [
          "gift.",
          "wrap",
          "Please",
          "my"
        ],
        "explanationTr": "Rica cümlesinde \"Please\" başta kullanılır.",
        "promptEn": "Ask someone to wrap your gift."
      }
    ],
    "grammar": [
      {
        "id": "w57-g1",
        "before": "My sister’s birthday is",
        "after": "November.",
        "options": [
          "at",
          "in",
          "on"
        ],
        "answer": "in",
        "translationTr": "Kız kardeşimin doğum günü Kasım ayındadır.",
        "explanationTr": "Ay isimlerinden önce (gün belirtilmediyse) \"in\" kullanılır."
      },
      {
        "id": "w57-g2",
        "before": "May I",
        "after": "my classmates to the party?",
        "options": [
          "invite",
          "invites",
          "inviting"
        ],
        "answer": "invite",
        "translationTr": "Sınıf arkadaşlarımı partiye davet edebilir miyim?",
        "explanationTr": "\"May I\" sonrasında fiil yalın (invite) kullanılır."
      },
      {
        "id": "w57-g3",
        "before": "The party is",
        "after": "the twentieth of June.",
        "options": [
          "in",
          "on",
          "at"
        ],
        "answer": "on",
        "translationTr": "Parti Haziran’ın yirmisindedir.",
        "explanationTr": "Belirli bir gün ve tarih verilirken \"on\" edatı kullanılır."
      },
      {
        "id": "w57-g4",
        "before": "We",
        "after": "make a shopping list before going out.",
        "options": [
          "must",
          "does",
          "are"
        ],
        "answer": "must",
        "translationTr": "Dışarı çıkmadan önce alışveriş listesi yapmalıyız.",
        "explanationTr": "Gereklilik bildirmek için \"must\" kullanılır."
      },
      {
        "id": "w57-g5",
        "before": "Which month comes after March? —",
        "after": ".",
        "options": [
          "February",
          "April",
          "May"
        ],
        "answer": "April",
        "translationTr": "Mart’tan sonra hangi ay gelir? — Nisan.",
        "explanationTr": "Mart (March) ayından sonra Nisan (April) gelir."
      }
    ],
    "speaking": [
      {
        "id": "w57-s1",
        "speakerPromptEn": "When is your birthday?",
        "speakerPromptTr": "Doğum günün ne zaman?",
        "options": [
          "It is on the fifth of September.",
          "Yes, I have balloons.",
          "I dislike horror films."
        ],
        "correctIndex": 0,
        "explanationTr": "Doğum günü sorusuna ay/gün belirtilerek cevap verilir."
      },
      {
        "id": "w57-s2",
        "speakerPromptEn": "Mom, can I have a birthday party on Saturday?",
        "speakerPromptTr": "Anne, cumartesi günü doğum günü partisi yapabilir miyim?",
        "options": [
          "Sure, let’s make a to-do list!",
          "I have a fever.",
          "Turn left at the bank."
        ],
        "correctIndex": 0,
        "explanationTr": "İzin isteğine \"Sure / Of course\" ile yanıt verilir."
      },
      {
        "id": "w57-s3",
        "speakerPromptEn": "What do we need for the party?",
        "speakerPromptTr": "Parti için nelere ihtiyacımız var?",
        "options": [
          "We need a cake, candles, and beverages.",
          "He is brave and honest.",
          "In the library."
        ],
        "correctIndex": 0,
        "explanationTr": "Parti malzemeleri listelenir."
      },
      {
        "id": "w57-s4",
        "speakerPromptEn": "Would you like to join my party?",
        "speakerPromptTr": "Partime katılmak ister misin?",
        "options": [
          "Yes, I’d love to! Thanks for inviting me.",
          "My dad is a doctor.",
          "I wake up at 7."
        ],
        "correctIndex": 0,
        "explanationTr": "Davete nazikçe kabul veya teşekkür ifadesiyle yanıtlanır."
      }
    ]
  },
  {
    "unitId": "g5-u8",
    "grade": 5,
    "unitNumber": 8,
    "title": "Fitness",
    "titleTr": "Spor ve Sağlık",
    "grammarFocusTr": "Öneri Cümleleri (Let’s / How about / What about?) · Kabul & Red",
    "vocabulary": [
      {
        "en": "jogging",
        "tr": "tempolu yürüyüş / hafif koşu",
        "exampleEn": "I go jogging in the park every morning.",
        "exampleTr": "Her sabah parkta hafif koşu yaparım."
      },
      {
        "en": "hiking",
        "tr": "doğa yürüyüşü",
        "exampleEn": "Let’s go hiking in the mountains.",
        "exampleTr": "Hadi dağlarda doğa yürüyüşüne çıkalım."
      },
      {
        "en": "cycling",
        "tr": "bisiklet sürme",
        "exampleEn": "Cycling is great exercise for legs.",
        "exampleTr": "Bisiklet sürmek bacaklar için harika bir egzersizdir."
      },
      {
        "en": "workout",
        "tr": "antrenman / egzersiz",
        "exampleEn": "Do a 20-minute workout every day.",
        "exampleTr": "Her gün 20 dakikalık antrenman yap."
      },
      {
        "en": "weightlifting",
        "tr": "halter / ağırlık kaldırma",
        "exampleEn": "Weightlifting makes your arms strong.",
        "exampleTr": "Ağırlık kaldırma kollarını güçlendirir."
      },
      {
        "en": "ice skating",
        "tr": "buz pateni",
        "exampleEn": "How about going ice skating this winter?",
        "exampleTr": "Bu kış buz patenine gitmeye ne dersin?"
      },
      {
        "en": "horse riding",
        "tr": "ata binme",
        "exampleEn": "She loves horse riding on her uncle’s farm.",
        "exampleTr": "Amcasının çiftliğinde ata binmeyi sever."
      },
      {
        "en": "trekking",
        "tr": "uzun doğa yürüyüşü",
        "exampleEn": "Wear strong boots for trekking.",
        "exampleTr": "Doğa yürüyüşü için sağlam botlar giy."
      },
      {
        "en": "swimming",
        "tr": "yüzme",
        "exampleEn": "Swimming keeps the whole body fit.",
        "exampleTr": "Yüzme tüm vücudu zinde tutar."
      },
      {
        "en": "climbing",
        "tr": "tırmanış",
        "exampleEn": "Rock climbing is exciting.",
        "exampleTr": "Kaya tırmanışı heyecan vericidir."
      },
      {
        "en": "camping",
        "tr": "kamp yapma",
        "exampleEn": "We go camping near the lake.",
        "exampleTr": "Göl kenarında kampa gideriz."
      },
      {
        "en": "skiing",
        "tr": "kayak yapma",
        "exampleEn": "People go skiing in snowy winter.",
        "exampleTr": "İnsanlar karlı kışta kayağa gider."
      },
      {
        "en": "push-up / sit-up",
        "tr": "şınav / mekik",
        "exampleEn": "I can do ten push-ups easily.",
        "exampleTr": "On şınavı kolayca çekebilirim."
      },
      {
        "en": "stretch",
        "tr": "esneme hareketi yapmak",
        "exampleEn": "Always stretch before running.",
        "exampleTr": "Koşmadan önce mutlaka esneme hareketi yap."
      },
      {
        "en": "healthy / fit",
        "tr": "sağlıklı / zinde",
        "exampleEn": "Eat vegetables and do sports to stay fit.",
        "exampleTr": "Zinde kalmak için sebze ye ve spor yap."
      },
      {
        "en": "tired / exhausted",
        "tr": "yorgun / bitkin",
        "exampleEn": "I am too tired to go jogging now.",
        "exampleTr": "Şu an koşuya gitmek için fazla yorgunum."
      },
      {
        "en": "sounds great",
        "tr": "kulağa harika geliyor",
        "exampleEn": "Cycling by the river? That sounds great!",
        "exampleTr": "Nehir kenarında bisiklet mi? Kulağa harika geliyor!"
      },
      {
        "en": "I’m afraid I can’t",
        "tr": "korkarım yapamam",
        "exampleEn": "I’d love to, but I’m afraid I can’t.",
        "exampleTr": "Çok isterim ama korkarım gelemem."
      },
      {
        "en": "how about / what about",
        "tr": "...ya ne dersin?",
        "exampleEn": "How about playing table tennis?",
        "exampleTr": "Masa tenisi oynamaya ne dersin?"
      },
      {
        "en": "equipment",
        "tr": "ekipman / malzeme",
        "exampleEn": "You need a helmet as cycling equipment.",
        "exampleTr": "Bisiklet ekipmanı olarak kaska ihtiyacın var."
      }
    ],
    "listening": [
      {
        "id": "w58-l1",
        "audioText": "How about going cycling in the park? — That sounds great!",
        "promptTr": "Konuşmacılar ne yapmaya karar veriyor?",
        "options": [
          "Go cycling in the park",
          "Go ice skating",
          "Lift weights"
        ],
        "correctIndex": 0,
        "explanationTr": "\"going cycling in the park\" parkta bisiklet sürmeye gitmektir.",
        "promptEn": "What do the speakers decide to do?"
      },
      {
        "id": "w58-l2",
        "audioText": "Let’s go jogging! — I’m sorry, I can’t. I am very tired today.",
        "promptTr": "İkinci kişi teklifi neden reddediyor?",
        "options": [
          "Because they are very tired",
          "Because their bicycle is broken",
          "Because it is raining"
        ],
        "correctIndex": 0,
        "explanationTr": "\"I am very tired today\" bugün çok yorgunum demektir.",
        "promptEn": "Why does the second person refuse the offer?"
      },
      {
        "id": "w58-l3",
        "audioText": "Which activity do you like best? — My favorite activity is horse riding.",
        "promptTr": "Konuşmacının en sevdiği spor hangisidir?",
        "options": [
          "Swimming",
          "Horse riding",
          "Climbing"
        ],
        "correctIndex": 1,
        "explanationTr": "\"horse riding\" ata binme anlamına gelir.",
        "promptEn": "Which activity is the speaker's favorite?"
      },
      {
        "id": "w58-l4",
        "audioText": "What about doing a quick workout before breakfast?",
        "promptTr": "Teklif edilen zaman ve etkinlik nedir?",
        "options": [
          "A quick workout before breakfast",
          "An evening ice skating session",
          "A noon nature walk"
        ],
        "correctIndex": 0,
        "explanationTr": "\"workout before breakfast\" kahvaltıdan önce antrenman demektir.",
        "promptEn": "What is the suggested time and activity?"
      },
      {
        "id": "w58-l5",
        "audioText": "Don’t forget to stretch your legs before you go trekking.",
        "promptTr": "Yürüyüşten önce ne yapılması hatırlatılıyor?",
        "options": [
          "To stretch legs",
          "To do push-ups",
          "To lift weights"
        ],
        "correctIndex": 0,
        "explanationTr": "\"stretch your legs\" bacakları esnetmek demektir.",
        "promptEn": "What is reminded to do before trekking?"
      }
    ],
    "reading": {
      "title": "Stay Fit Every Day",
      "textEn": "Doing sports helps us stay fit and happy. Mert and his friends have an active weekend plan. On Saturday morning, they go jogging in the city park for thirty minutes. After resting, they go cycling together. Mert asks, \"How about going ice skating on Sunday?\" His friend Kerem says, \"Sounds great! I love winter sports.\" However, Can can’t join them because he has a horse riding lesson.",
      "textTr": "Spor yapmak zinde ve mutlu kalmamıza yardımcı olur. Mert ve arkadaşlarının aktif bir hafta sonu planı var. Cumartesi sabahı şehir parkında otuz dakika hafif koşu yapıyorlar. Dinlendikten sonra birlikte bisiklet sürüyorlar. Mert \"Pazar günü buz patenine gitmeye ne dersiniz?\" diye soruyor. Arkadaşı Kerem \"Kulağa harika geliyor! Kış sporlarını severim\" diyor. Ancak Can onlara katılamıyor çünkü ata binme dersi var.",
      "questions": [
        {
          "id": "w58-r1",
          "statementEn": "They go jogging for one hour on Saturday.",
          "isTrue": false,
          "explanationTr": "Yanlış! Otuz dakika (\"thirty minutes\") koşu yapıyorlar."
        },
        {
          "id": "w58-r2",
          "statementEn": "Kerem accepts Mert’s offer to go ice skating.",
          "isTrue": true,
          "explanationTr": "Doğru! \"Sounds great!\" diyerek kabul ediyor."
        },
        {
          "id": "w58-r3",
          "statementEn": "Can is going to join them for ice skating.",
          "isTrue": false,
          "explanationTr": "Yanlış! Can’ın ata binme dersi olduğu için katılamıyor."
        },
        {
          "id": "w58-r4",
          "statementEn": "Doing sports helps keep our bodies fit.",
          "isTrue": true,
          "explanationTr": "Doğru! İlk cümlede bu bilgi açıkça yer alıyor."
        }
      ]
    },
    "writing": [
      {
        "id": "w58-w1",
        "promptTr": "Hadi hafta sonu yürüyüşe çıkalım.",
        "answerEn": "Let’s go hiking at the weekend.",
        "words": [
          "weekend.",
          "go",
          "at",
          "Let’s",
          "hiking",
          "the"
        ],
        "explanationTr": "Öneri cümlesi \"Let’s + V1\" ile kurulur.",
        "promptEn": "Suggest going hiking for the weekend."
      },
      {
        "id": "w58-w2",
        "promptTr": "Buz pateni yapmaya ne dersin?",
        "answerEn": "How about going ice skating?",
        "words": [
          "skating?",
          "ice",
          "How",
          "going",
          "about"
        ],
        "explanationTr": "\"How about\" sonrasında fiil \"-ing\" alır.",
        "promptEn": "Make an invitation for ice skating."
      },
      {
        "id": "w58-w3",
        "promptTr": "Bu kulağa harika geliyor!",
        "answerEn": "That sounds great!",
        "words": [
          "great!",
          "sounds",
          "That"
        ],
        "explanationTr": "Kabul ifadesi: \"That sounds great!\"",
        "promptEn": "Express enthusiastic agreement to a suggestion."
      },
      {
        "id": "w58-w4",
        "promptTr": "Korkarım yüzmeye gidemem.",
        "answerEn": "I’m afraid I can’t go swimming.",
        "words": [
          "swimming.",
          "afraid",
          "can’t",
          "go",
          "I’m",
          "I"
        ],
        "explanationTr": "Nazikçe reddetme kalıbı: \"I’m afraid I can’t...\"",
        "promptEn": "Politely decline an invitation to go swimming."
      },
      {
        "id": "w58-w5",
        "promptTr": "En sevdiğim spor bisiklet sürmektir.",
        "answerEn": "My favorite sport is cycling.",
        "words": [
          "is",
          "sport",
          "cycling.",
          "My",
          "favorite"
        ],
        "explanationTr": "Favori spor belirtme cümlesidir.",
        "promptEn": "State your favorite sport."
      }
    ],
    "grammar": [
      {
        "id": "w58-g1",
        "before": "What about",
        "after": "horse riding tomorrow?",
        "options": [
          "go",
          "going",
          "goes"
        ],
        "answer": "going",
        "translationTr": "Yarın ata binmeye gitmeye ne dersin?",
        "explanationTr": "\"What about\" edatından sonra fiil \"-ing\" takısı alır."
      },
      {
        "id": "w58-g2",
        "before": "Let’s",
        "after": "table tennis in the gym.",
        "options": [
          "play",
          "playing",
          "to play"
        ],
        "answer": "play",
        "translationTr": "Hadi spor salonunda masa tenisi oynayalım.",
        "explanationTr": "\"Let’s\" sonrasında fiil daima yalın halde (play) gelir."
      },
      {
        "id": "w58-g3",
        "before": "Can you do weightlifting? — No, I can’t. I am too",
        "after": ".",
        "options": [
          "tired",
          "great",
          "healthy"
        ],
        "answer": "tired",
        "translationTr": "Halter kaldırabilir misin? — Hayır, çok yorgunum.",
        "explanationTr": "Yapamama gerekçesi olarak \"tired\" (yorgun) uygundur."
      },
      {
        "id": "w58-g4",
        "before": "How about jogging? —",
        "after": "I love running!",
        "options": [
          "Sounds great!",
          "I’m afraid not.",
          "I dislike it."
        ],
        "answer": "Sounds great!",
        "translationTr": "Koşuya ne dersin? — Harika fikir! Koşmayı severim!",
        "explanationTr": "Devamındaki olumlu cümle kabul ifadesi gerektirir."
      },
      {
        "id": "w58-g5",
        "before": "You need a warm jacket when you go",
        "after": "in winter.",
        "options": [
          "skiing",
          "swimming",
          "weightlifting"
        ],
        "answer": "skiing",
        "translationTr": "Kışın kayağa giderken sıcak bir monta ihtiyacın olur.",
        "explanationTr": "Kış sporu olan \"skiing\" doğru seçenektir."
      }
    ],
    "speaking": [
      {
        "id": "w58-s1",
        "speakerPromptEn": "How about going cycling in the afternoon?",
        "speakerPromptTr": "Öğleden sonra bisiklet sürmeye ne dersin?",
        "options": [
          "That sounds great! Let’s meet at two.",
          "I have a dentist appointment.",
          "I am eleven."
        ],
        "correctIndex": 0,
        "explanationTr": "Öneri cümlesine kabul ve buluşma önerisiyle yanıt verilir."
      },
      {
        "id": "w58-s2",
        "speakerPromptEn": "Let’s go trekking in the forest!",
        "speakerPromptTr": "Hadi ormanda doğa yürüyüşüne çıkalım!",
        "options": [
          "I’d love to, but I must finish my homework.",
          "It is on March 10th.",
          "The pharmacy is next to the bank."
        ],
        "correctIndex": 0,
        "explanationTr": "Mazeret bildirerek nazikçe reddetme kalıbı uygundur."
      },
      {
        "id": "w58-s3",
        "speakerPromptEn": "What is your favorite fitness activity?",
        "speakerPromptTr": "En sevdiğin spor etkinliği nedir?",
        "options": [
          "I really enjoy swimming and jogging.",
          "Yes, she can.",
          "I am sorry to hear that."
        ],
        "correctIndex": 0,
        "explanationTr": "Sevilen spor dallarıyla cevap verilir."
      },
      {
        "id": "w58-s4",
        "speakerPromptEn": "Are you good at ice skating?",
        "speakerPromptTr": "Buz pateninde iyi misin?",
        "options": [
          "Yes, I practice every winter.",
          "It is a comedy movie.",
          "Good night!"
        ],
        "correctIndex": 0,
        "explanationTr": "Buz pateniyle ilgili yetenek ve sıklık belirtilir."
      }
    ]
  },
  {
    "unitId": "g5-u9",
    "grade": 5,
    "unitNumber": 9,
    "title": "The Animal Shelter",
    "titleTr": "Hayvan Barınağı",
    "grammarFocusTr": "Şimdiki Zaman (Present Continuous: am/is/are + V-ing) · Hayvanlara Yardım",
    "vocabulary": [
      {
        "en": "animal shelter",
        "tr": "hayvan barınağı",
        "exampleEn": "Volunteers help animals at the animal shelter.",
        "exampleTr": "Gönüllüler hayvan barınağında hayvanlara yardım eder."
      },
      {
        "en": "examine",
        "tr": "muayene etmek",
        "exampleEn": "The vet is examining the little puppy.",
        "exampleTr": "Veteriner küçük yavru köpeği muayene ediyor."
      },
      {
        "en": "feed",
        "tr": "beslemek",
        "exampleEn": "The children are feeding the street cats.",
        "exampleTr": "Çocuklar sokak kedilerini besliyor."
      },
      {
        "en": "adopt",
        "tr": "sahiplenmek / evlat edinmek",
        "exampleEn": "We want to adopt a cute kitten.",
        "exampleTr": "Sevimli bir kedi yavrusu sahiplenmek istiyoruz."
      },
      {
        "en": "donate",
        "tr": "bağış yapmak",
        "exampleEn": "People can donate food or money to the shelter.",
        "exampleTr": "İnsanlar barınağa mama veya para bağışlayabilir."
      },
      {
        "en": "vet (veterinarian)",
        "tr": "veteriner",
        "exampleEn": "Take the sick bird to the vet.",
        "exampleTr": "Hasta kuşu veterinere götür."
      },
      {
        "en": "bark",
        "tr": "havlamak",
        "exampleEn": "The dog is barking happily at the gate.",
        "exampleTr": "Köpek kapıda neşeyle havlıyor."
      },
      {
        "en": "puppy / kitten",
        "tr": "köpek yavrusu / kedi yavrusu",
        "exampleEn": "The puppy is sleeping next to the kitten.",
        "exampleTr": "Köpek yavrusu kedi yavrusunun yanında uyuyor."
      },
      {
        "en": "claw",
        "tr": "pençe",
        "exampleEn": "Cats have sharp claws.",
        "exampleTr": "Kedilerin keskin pençeleri vardır."
      },
      {
        "en": "wing",
        "tr": "kanat",
        "exampleEn": "That parrot has colorful wings.",
        "exampleTr": "O papağanın renkli kanatları var."
      },
      {
        "en": "tail",
        "tr": "kuyruk",
        "exampleEn": "The happy puppy is wagging its tail.",
        "exampleTr": "Mutlu köpek yavrusu kuyruğunu sallıyor."
      },
      {
        "en": "beak",
        "tr": "gaga",
        "exampleEn": "The duck has a yellow beak.",
        "exampleTr": "Ördeğin sarı bir gagası var."
      },
      {
        "en": "barn",
        "tr": "ahır",
        "exampleEn": "The cows are sleeping in the barn.",
        "exampleTr": "İnekler ahırda uyuyor."
      },
      {
        "en": "milk the cow",
        "tr": "inek sağmak",
        "exampleEn": "The farmer is milking the cow right now.",
        "exampleTr": "Çiftçi şu an ineği sağıyor."
      },
      {
        "en": "water the vegetables",
        "tr": "sebzeleri sulamak",
        "exampleEn": "Grandma is watering the vegetables.",
        "exampleTr": "Büyükanne sebzeleri suluyor."
      },
      {
        "en": "collect the eggs",
        "tr": "yumurtaları toplamak",
        "exampleEn": "I am collecting fresh eggs from the coop.",
        "exampleTr": "Kümesten taze yumurta topluyorum."
      },
      {
        "en": "clean the cages",
        "tr": "kafesleri temizlemek",
        "exampleEn": "The keeper is cleaning the cages.",
        "exampleTr": "Bakıcı kafesleri temizliyor."
      },
      {
        "en": "climb a tree",
        "tr": "ağaca tırmanmak",
        "exampleEn": "Look! The squirrel is climbing a tree.",
        "exampleTr": "Bak! Sincap ağaca tırmanıyor."
      },
      {
        "en": "fly",
        "tr": "uçmak",
        "exampleEn": "The storks are flying south.",
        "exampleTr": "Leylekler güneye uçuyor."
      },
      {
        "en": "run / jump",
        "tr": "koşmak / zıplamak",
        "exampleEn": "The rabbits are jumping in the grass.",
        "exampleTr": "Tavşanlar çimlerde zıplıyor."
      }
    ],
    "listening": [
      {
        "id": "w59-l1",
        "audioText": "Look at the vet! He is examining a puppy with a hurt paw.",
        "promptTr": "Veteriner şu an ne yapıyor?",
        "options": [
          "Examining a puppy",
          "Milking a cow",
          "Painting cages"
        ],
        "correctIndex": 0,
        "explanationTr": "\"examining a puppy\" yavru köpeği muayene etmek demektir.",
        "promptEn": "What is the vet doing right now?"
      },
      {
        "id": "w59-l2",
        "audioText": "My sister is feeding the hungry kittens in the garden.",
        "promptTr": "Kız kardeşi ne yapıyor?",
        "options": [
          "Feeding the kittens",
          "Watering the vegetables",
          "Riding a horse"
        ],
        "correctIndex": 0,
        "explanationTr": "\"feeding the hungry kittens\" aç kedicikleri besliyor demektir.",
        "promptEn": "What is her sister doing?"
      },
      {
        "id": "w59-l3",
        "audioText": "Can I adopt a puppy? — Of course, let’s ask the shelter keeper first.",
        "promptTr": "Konuşmacı barınaktan ne yapmak istiyor?",
        "options": [
          "Adopt a puppy",
          "Fly birds",
          "Collect eggs"
        ],
        "correctIndex": 0,
        "explanationTr": "\"adopt a puppy\" yavru köpek sahiplenmek demektir.",
        "promptEn": "What does the speaker want to do from the shelter?"
      },
      {
        "id": "w59-l4",
        "audioText": "On the farm, the farmer is milking the cows in the barn.",
        "promptTr": "Çiftçi ahırda ne yapıyor?",
        "options": [
          "Milking the cows",
          "Grazing the sheep",
          "Walking the dogs"
        ],
        "correctIndex": 0,
        "explanationTr": "\"milking the cows in the barn\" ahırda inekleri sağmak demektir.",
        "promptEn": "What is the farmer doing in the barn?"
      },
      {
        "id": "w59-l5",
        "audioText": "The eagle has huge wings and strong claws.",
        "promptTr": "Kartalın hangi özellikleri anlatılıyor?",
        "options": [
          "Huge wings and strong claws",
          "Yellow beak and short tail",
          "Small ears"
        ],
        "correctIndex": 0,
        "explanationTr": "\"huge wings and strong claws\" büyük kanatlar ve güçlü pençeler demektir.",
        "promptEn": "Which features of the eagle are described?"
      }
    ],
    "reading": {
      "title": "A Busy Morning at the Shelter",
      "textEn": "Today Class 5B is visiting the Green Paws Animal Shelter. Everyone is helping! Dr. Yılmaz is examining a small bird with a broken wing. Zeynep and Emre are cleaning the cages and giving fresh water to the dogs. Near the gate, a cute puppy is barking and wagging its tail. Our teacher says, \"We can donate pet food to support them!\"",
      "textTr": "Bugün 5B sınıfı Yeşil Patiler Hayvan Barınağı’nı ziyaret ediyor. Herkes yardım ediyor! Dr. Yılmaz kanadı kırık küçük bir kuşu muayene ediyor. Zeynep ve Emre kafesleri temizleyip köpeklere taze su veriyor. Kapının yanında sevimli bir yavru köpek havlayıp kuyruğunu sallıyor. Öğretmenimiz \"Onlara destek olmak için evcil hayvan maması bağışlayabiliriz!\" diyor.",
      "questions": [
        {
          "id": "w59-r1",
          "statementEn": "The vet is examining a bird with a broken wing.",
          "isTrue": true,
          "explanationTr": "Doğru! Dr. Yılmaz kanadı kırık bir kuşu muayene ediyor."
        },
        {
          "id": "w59-r2",
          "statementEn": "Zeynep and Emre are milking the cows.",
          "isTrue": false,
          "explanationTr": "Yanlış! Onlar kafesleri temizleyip köpeklere su veriyorlar."
        },
        {
          "id": "w59-r3",
          "statementEn": "A puppy is sleeping quietly near the gate.",
          "isTrue": false,
          "explanationTr": "Yanlış! Kapının yanında havlayıp kuyruğunu sallıyor."
        },
        {
          "id": "w59-r4",
          "statementEn": "The students can donate food to help the shelter.",
          "isTrue": true,
          "explanationTr": "Doğru! Öğretmen mama bağışlayabileceklerini söylüyor."
        }
      ]
    },
    "writing": [
      {
        "id": "w59-w1",
        "promptTr": "Veteriner şu an köpeği muayene ediyor.",
        "answerEn": "The vet is examining the dog right now.",
        "words": [
          "is",
          "right",
          "examining",
          "now.",
          "The",
          "dog",
          "vet",
          "the"
        ],
        "explanationTr": "Şimdiki zaman: \"is + examining\".",
        "promptEn": "Describe what the vet is doing to the dog."
      },
      {
        "id": "w59-w2",
        "promptTr": "Sokak kedilerini besliyoruz.",
        "answerEn": "We are feeding the street cats.",
        "words": [
          "street",
          "are",
          "cats.",
          "feeding",
          "the",
          "We"
        ],
        "explanationTr": "\"We\" öznesiyle \"are + V-ing\" kullanılır.",
        "promptEn": "Talk about feeding street cats."
      },
      {
        "id": "w59-w3",
        "promptTr": "Bir yavru kedi sahiplenebilir miyim?",
        "answerEn": "Can I adopt a kitten?",
        "words": [
          "a",
          "I",
          "kitten?",
          "Can",
          "adopt"
        ],
        "explanationTr": "İzin/rica sorusu: \"Can I adopt...?\"",
        "promptEn": "Ask for permission to adopt a kitten."
      },
      {
        "id": "w59-w4",
        "promptTr": "Yavru köpek mutlu bir şekilde havlıyor.",
        "answerEn": "The puppy is barking happily.",
        "words": [
          "happily.",
          "barking",
          "The",
          "is",
          "puppy"
        ],
        "explanationTr": "Tekil öznede \"is + V-ing\" gelir.",
        "promptEn": "Describe a puppy barking happily."
      },
      {
        "id": "w59-w5",
        "promptTr": "Kuşların iki kanadı ve bir gagası vardır.",
        "answerEn": "Birds have two wings and a beak.",
        "words": [
          "have",
          "wings",
          "and",
          "a",
          "two",
          "beak.",
          "Birds"
        ],
        "explanationTr": "Vücut bölümlerini \"have\" ile anlatırız.",
        "promptEn": "Describe the body parts of birds."
      }
    ],
    "grammar": [
      {
        "id": "w59-g1",
        "before": "Look! The farmer",
        "after": "the vegetables in the garden.",
        "options": [
          "waters",
          "is watering",
          "watered"
        ],
        "answer": "is watering",
        "translationTr": "Bak! Çiftçi bahçede sebzeleri suluyor.",
        "explanationTr": "\"Look!\" şimdiki zamanı (am/is/are + V-ing) gerektirir."
      },
      {
        "id": "w59-g2",
        "before": "What are the volunteers",
        "after": "at the shelter?",
        "options": [
          "do",
          "does",
          "doing"
        ],
        "answer": "doing",
        "translationTr": "Gönüllüler barınakta ne yapıyorlar?",
        "explanationTr": "\"are\" yardımcı fiilinden sonra gelen ana fiil \"-ing\" alır."
      },
      {
        "id": "w59-g3",
        "before": "The kittens",
        "after": "sleeping in a warm basket right now.",
        "options": [
          "is",
          "are",
          "am"
        ],
        "answer": "are",
        "translationTr": "Yavru kediler şu an sıcak bir sepette uyuyor.",
        "explanationTr": "Çoğul özne (The kittens) ile \"are\" kullanılır."
      },
      {
        "id": "w59-g4",
        "before": "A parrot has colorful",
        "after": "so it can fly high.",
        "options": [
          "wings",
          "claws",
          "barns"
        ],
        "answer": "wings",
        "translationTr": "Papağanın renkli kanatları vardır, böylece yükseğe uçabilir.",
        "explanationTr": "Uçmayı sağlayan organ \"wings\" (kanatlar) olur."
      },
      {
        "id": "w59-g5",
        "before": "May I",
        "after": "some money to the animal shelter?",
        "options": [
          "donate",
          "donating",
          "donates"
        ],
        "answer": "donate",
        "translationTr": "Hayvan barınağına biraz para bağışlayabilir miyim?",
        "explanationTr": "\"May I\" sorusundan sonra fiil yalın (donate) kullanılır."
      }
    ],
    "speaking": [
      {
        "id": "w59-s1",
        "speakerPromptEn": "What is the vet doing right now?",
        "speakerPromptTr": "Veteriner şu an ne yapıyor?",
        "options": [
          "He is examining a cute puppy.",
          "He likes playing chess.",
          "It is on Sunday."
        ],
        "correctIndex": 0,
        "explanationTr": "Şu an yapılan iş yine şimdiki zamanla yanıtlanır."
      },
      {
        "id": "w59-s2",
        "speakerPromptEn": "Can I feed the rabbits, please?",
        "speakerPromptTr": "Tavşanları besleyebilir miyim lütfen?",
        "options": [
          "Sure! Here are some fresh carrots.",
          "No, it is a hospital.",
          "I am eleven years old."
        ],
        "correctIndex": 0,
        "explanationTr": "İzin isteğine \"Sure!\" ile onay verilebilir."
      },
      {
        "id": "w59-s3",
        "speakerPromptEn": "How can we help homeless animals?",
        "speakerPromptTr": "Evsiz hayvanlara nasıl yardım edebiliriz?",
        "options": [
          "We can adopt them or donate food.",
          "We have Maths on Monday.",
          "Go straight and turn left."
        ],
        "correctIndex": 0,
        "explanationTr": "Sahiplenme ve bağış yapma önerileri sunulur."
      },
      {
        "id": "w59-s4",
        "speakerPromptEn": "Are the dogs barking outside?",
        "speakerPromptTr": "Köpekler dışarıda havlıyor mu?",
        "options": [
          "No, they aren’t. They are sleeping.",
          "Yes, I am fine.",
          "At quarter past nine."
        ],
        "correctIndex": 0,
        "explanationTr": "Şimdiki zaman sorusuna çoğul özne \"they\" ile cevap verilir."
      }
    ]
  },
  {
    "unitId": "g5-u10",
    "grade": 5,
    "unitNumber": 10,
    "title": "Festivals",
    "titleTr": "Bayramlar",
    "grammarFocusTr": "Ulusal & Dini Bayramlar · Büyük Sayılar (100–1000) · Kutlama Kalıpları",
    "vocabulary": [
      {
        "en": "Children’s Day",
        "tr": "23 Nisan Çocuk Bayramı",
        "exampleEn": "We celebrate Children’s Day on April 23rd.",
        "exampleTr": "23 Nisan’da Çocuk Bayramını kutlarız."
      },
      {
        "en": "Youth and Sports Day",
        "tr": "19 Mayıs Gençlik ve Spor Bayramı",
        "exampleEn": "Students perform shows on Youth and Sports Day.",
        "exampleTr": "Öğrenciler Gençlik ve Spor Bayramında gösteriler yapar."
      },
      {
        "en": "Victory Day",
        "tr": "30 Ağustos Zafer Bayramı",
        "exampleEn": "Victory Day is on August 30th.",
        "exampleTr": "Zafer Bayramı 30 Ağustos’tadır."
      },
      {
        "en": "Republic Day",
        "tr": "29 Ekim Cumhuriyet Bayramı",
        "exampleEn": "Cities look red and white on Republic Day.",
        "exampleTr": "Cumhuriyet Bayramında şehirler kırmızı beyaz görünür."
      },
      {
        "en": "Ramadan Feast",
        "tr": "Ramazan Bayramı",
        "exampleEn": "People visit relatives during Ramadan Feast.",
        "exampleTr": "İnsanlar Ramazan Bayramında akrabalarını ziyaret eder."
      },
      {
        "en": "Sacrifice Feast",
        "tr": "Kurban Bayramı",
        "exampleEn": "Families share food and help the poor at Sacrifice Feast.",
        "exampleTr": "Aileler Kurban Bayramında yemek paylaşır ve ihtiyaç sahiplerine yardım eder."
      },
      {
        "en": "celebrate",
        "tr": "kutlamak",
        "exampleEn": "How do you celebrate national festivals?",
        "exampleTr": "Milli bayramları nasıl kutlarsınız?"
      },
      {
        "en": "fireworks",
        "tr": "havai fişekler",
        "exampleEn": "People watch colorful fireworks at night.",
        "exampleTr": "İnsanlar gece renkli havai fişekleri izler."
      },
      {
        "en": "parade",
        "tr": "resmî geçit / kortej",
        "exampleEn": "There is a big parade in the stadium.",
        "exampleTr": "Stadyumda büyük bir resmî geçit var."
      },
      {
        "en": "flag",
        "tr": "bayrak",
        "exampleEn": "We hang Turkish flags on our balconies.",
        "exampleTr": "Balkonlarımıza Türk bayrakları asarız."
      },
      {
        "en": "read poems",
        "tr": "şiir okumak",
        "exampleEn": "Students read poems in the ceremony.",
        "exampleTr": "Öğrenciler törende şiirler okur."
      },
      {
        "en": "folk dance",
        "tr": "halk oyunu",
        "exampleEn": "Children perform traditional folk dances.",
        "exampleTr": "Çocuklar geleneksel halk oyunları oynar."
      },
      {
        "en": "kiss hands",
        "tr": "el öpmek",
        "exampleEn": "Young people kiss elders’ hands to show respect.",
        "exampleTr": "Gençler saygı göstermek için büyüklerin elini öper."
      },
      {
        "en": "visit relatives",
        "tr": "akraba ziyaret etmek",
        "exampleEn": "We visit our relatives on religious feasts.",
        "exampleTr": "Dini bayramlarda akrabalarımızı ziyaret ederiz."
      },
      {
        "en": "pocket money",
        "tr": "bayram harçlığı",
        "exampleEn": "Children get sweets and pocket money.",
        "exampleTr": "Çocuklar şeker ve harçlık alır."
      },
      {
        "en": "traditional dessert",
        "tr": "geleneksel tatlı",
        "exampleEn": "Baklava is our favorite traditional dessert.",
        "exampleTr": "Baklava en sevdiğimiz geleneksel tatlıdır."
      },
      {
        "en": "decorate streets",
        "tr": "caddeleri süslemek",
        "exampleEn": "We decorate streets with red balloons and flags.",
        "exampleTr": "Caddeleri kırmızı balonlar ve bayraklarla süsleriz."
      },
      {
        "en": "two hundred / five hundred",
        "tr": "iki yüz / beş yüz",
        "exampleEn": "Five hundred guests watched the parade.",
        "exampleTr": "Beş yüz konuk geçit törenini izledi."
      },
      {
        "en": "seven hundred fifty",
        "tr": "yedi yüz elli (750)",
        "exampleEn": "There are seven hundred fifty students here.",
        "exampleTr": "Burada yedi yüz elli öğrenci var."
      },
      {
        "en": "one thousand",
        "tr": "bin (1000)",
        "exampleEn": "One thousand paper cranes decorated the hall.",
        "exampleTr": "Bin kağıt turna salonu süsledi."
      }
    ],
    "listening": [
      {
        "id": "w510-l1",
        "audioText": "On April 23rd, we celebrate Children’s Day and decorate our classrooms with flags.",
        "promptTr": "23 Nisan’da hangi bayram kutlanıyor?",
        "options": [
          "Children's Day",
          "Victory Day",
          "Republic Day"
        ],
        "correctIndex": 0,
        "explanationTr": "\"Children’s Day\" 23 Nisan Ulusal Egemenlik ve Çocuk Bayramıdır.",
        "promptEn": "Which holiday is celebrated on April 23rd?"
      },
      {
        "id": "w510-l2",
        "audioText": "During Ramadan Feast, children kiss their elders’ hands and get sweets.",
        "promptTr": "Ramazan Bayramında çocuklar ne yapıyor?",
        "options": [
          "Kiss elders' hands and get sweets",
          "Only sleep",
          "Study lessons at school"
        ],
        "correctIndex": 0,
        "explanationTr": "\"kiss their elders’ hands and get sweets\" büyüklerin elini öpüp şeker almak demektir.",
        "promptEn": "What do children do during Ramadan Feast?"
      },
      {
        "id": "w510-l3",
        "audioText": "On Republic Day, six hundred students walk in the parade.",
        "promptTr": "Geçit töreninde kaç öğrenci yürüyor?",
        "options": [
          "400",
          "600",
          "800"
        ],
        "correctIndex": 1,
        "explanationTr": "\"six hundred\" altı yüz (600) anlamına gelir.",
        "promptEn": "How many students walk in the parade on Republic Day?"
      },
      {
        "id": "w510-l4",
        "audioText": "At night, everyone watches bright fireworks over the city.",
        "promptTr": "Gece gökyüzünde ne izleniyor?",
        "options": [
          "Fireworks",
          "Balloons",
          "Kites"
        ],
        "correctIndex": 0,
        "explanationTr": "\"fireworks\" havai fişekler demektir.",
        "promptEn": "What do people watch in the sky at night?"
      },
      {
        "id": "w510-l5",
        "audioText": "There are nine hundred and fifty flags in the school yard.",
        "promptTr": "Okul bahçesinde kaç bayrak var?",
        "options": [
          "905",
          "950",
          "590"
        ],
        "correctIndex": 1,
        "explanationTr": "\"nine hundred and fifty\" dokuz yüz elli (950) demektir.",
        "promptEn": "How many flags are there in the school yard?"
      }
    ],
    "reading": {
      "title": "Celebrating October 29th",
      "textEn": "October 29th is Republic Day in Turkey. It is a very special national festival. In the morning, people decorate their balconies with Turkish flags. At school, eight hundred students join the ceremony. Some students read poems, and others perform traditional folk dances. In the evening, families walk in lantern parades and watch exciting fireworks in the sky.",
      "textTr": "29 Ekim Türkiye’de Cumhuriyet Bayramıdır. Çok özel bir milli bayramdır. Sabahları insanlar balkonlarını Türk bayraklarıyla süsler. Okulda sekiz yüz öğrenci törene katılır. Bazı öğrenciler şiir okur, diğerleri ise geleneksel halk oyunları oynar. Akşamları aileler fener alaylarında yürür ve gökyüzündeki heyecan verici havai fişekleri izler.",
      "questions": [
        {
          "id": "w510-r1",
          "statementEn": "Republic Day is celebrated on October 29th.",
          "isTrue": true,
          "explanationTr": "Doğru! Metnin ilk cümlesinde bu tarih belirtiliyor."
        },
        {
          "id": "w510-r2",
          "statementEn": "Five hundred students join the school ceremony.",
          "isTrue": false,
          "explanationTr": "Yanlış! Sekiz yüz (\"eight hundred\") öğrenci katılıyor."
        },
        {
          "id": "w510-r3",
          "statementEn": "Some students read poems during the celebration.",
          "isTrue": true,
          "explanationTr": "Doğru! Bazı öğrencilerin şiir okuduğu (\"read poems\") belirtiliyor."
        },
        {
          "id": "w510-r4",
          "statementEn": "There are no fireworks in the evening.",
          "isTrue": false,
          "explanationTr": "Yanlış! Akşamları heyecan verici havai fişekler izleniyor."
        }
      ]
    },
    "writing": [
      {
        "id": "w510-w1",
        "promptTr": "Sınıflarımızı bayraklarla süsleriz.",
        "answerEn": "We decorate our classrooms with flags.",
        "words": [
          "with",
          "our",
          "flags.",
          "decorate",
          "We",
          "classrooms"
        ],
        "explanationTr": "\"decorate ... with ...\" bir şeyi bir şeyle süslemektir.",
        "promptEn": "Describe how classrooms are decorated with flags."
      },
      {
        "id": "w510-w2",
        "promptTr": "29 Ekim’de Cumhuriyet Bayramını kutlarız.",
        "answerEn": "We celebrate Republic Day on October 29th.",
        "words": [
          "29th.",
          "Republic",
          "We",
          "on",
          "celebrate",
          "October",
          "Day"
        ],
        "explanationTr": "Tam tarihten önce \"on\" edatı kullanılır.",
        "promptEn": "State when Republic Day is celebrated."
      },
      {
        "id": "w510-w3",
        "promptTr": "Öğrenciler törende şiir okur.",
        "answerEn": "Students read poems in the ceremony.",
        "words": [
          "the",
          "poems",
          "ceremony.",
          "Students",
          "in",
          "read"
        ],
        "explanationTr": "\"read poems\" şiir okumak demektir.",
        "promptEn": "Mention students reading poems at a ceremony."
      },
      {
        "id": "w510-w4",
        "promptTr": "Bayramda akrabalarımızı ziyaret ederiz.",
        "answerEn": "We visit our relatives during the feast.",
        "words": [
          "the",
          "our",
          "visit",
          "during",
          "We",
          "relatives",
          "feast."
        ],
        "explanationTr": "\"visit relatives\" akraba ziyaret etmektir.",
        "promptEn": "Talk about visiting relatives during religious feasts."
      },
      {
        "id": "w510-w5",
        "promptTr": "Stadyumda bin kişi var.",
        "answerEn": "There are one thousand people in the stadium.",
        "words": [
          "in",
          "thousand",
          "people",
          "There",
          "one",
          "stadium.",
          "are",
          "the"
        ],
        "explanationTr": "1000 sayısı \"one thousand\" şeklinde yazılır.",
        "promptEn": "State the number of people in the stadium."
      }
    ],
    "grammar": [
      {
        "id": "w510-g1",
        "before": "We celebrate Children’s Day",
        "after": "April 23rd.",
        "options": [
          "in",
          "on",
          "at"
        ],
        "answer": "on",
        "translationTr": "Çocuk Bayramını 23 Nisan’da kutlarız.",
        "explanationTr": "Gün ve ay birlikte (April 23rd) olduğunda \"on\" edatı kullanılır."
      },
      {
        "id": "w510-g2",
        "before": "Five hundred plus three hundred equals",
        "after": ".",
        "options": [
          "seven hundred",
          "eight hundred",
          "nine hundred"
        ],
        "answer": "eight hundred",
        "translationTr": "500 artı 300 sekiz yüz eder.",
        "explanationTr": "500 + 300 = 800 (eight hundred)."
      },
      {
        "id": "w510-g3",
        "before": "Kids",
        "after": "traditional folk dances at the festival.",
        "options": [
          "perform",
          "kick",
          "eat"
        ],
        "answer": "perform",
        "translationTr": "Çocuklar bayramda geleneksel halk oyunları sergiler.",
        "explanationTr": "Gösteri veya dans sunmak için \"perform\" fiili kullanılır."
      },
      {
        "id": "w510-g4",
        "before": "How",
        "after": "students are marching in the parade? — Four hundred.",
        "options": [
          "much",
          "many",
          "old"
        ],
        "answer": "many",
        "translationTr": "Geçit töreninde kaç öğrenci yürüyor? — Dört yüz.",
        "explanationTr": "Sayılabilen çoğul isimlerin sayısını sormak için \"How many\" kullanılır."
      },
      {
        "id": "w510-g5",
        "before": "People",
        "after": "baklava and tea to their guests.",
        "options": [
          "serve",
          "bark",
          "wrap"
        ],
        "answer": "serve",
        "translationTr": "İnsanlar misafirlerine baklava ve çay ikram eder.",
        "explanationTr": "İkram etmek için \"serve\" fiili kullanılır."
      }
    ],
    "speaking": [
      {
        "id": "w510-s1",
        "speakerPromptEn": "Which national festival do you celebrate on August 30th?",
        "speakerPromptTr": "30 Ağustos’ta hangi milli bayramı kutlarsınız?",
        "options": [
          "We celebrate Victory Day.",
          "We celebrate Ramadan Feast.",
          "I like sci-fi movies."
        ],
        "correctIndex": 0,
        "explanationTr": "30 Ağustos Zafer Bayramı (\"Victory Day\") olarak kutlanır."
      },
      {
        "id": "w510-s2",
        "speakerPromptEn": "How do you celebrate Children’s Day?",
        "speakerPromptTr": "Çocuk Bayramını nasıl kutlarsınız?",
        "options": [
          "We decorate our school, read poems, and dance.",
          "I have a sore throat.",
          "Go straight and turn right."
        ],
        "correctIndex": 0,
        "explanationTr": "Kutlama etkinlikleriyle yanıt verilir."
      },
      {
        "id": "w510-s3",
        "speakerPromptEn": "How many balloons are there for the festival?",
        "speakerPromptTr": "Bayram için kaç tane balon var?",
        "options": [
          "There are two hundred red and white balloons.",
          "Yes, we can celebrate.",
          "In October."
        ],
        "correctIndex": 0,
        "explanationTr": "\"How many\" sorusuna sayı verilerek cevap verilir."
      },
      {
        "id": "w510-s4",
        "speakerPromptEn": "Happy Ramadan Feast!",
        "speakerPromptTr": "Ramazan Bayramınız kutlu olsun!",
        "options": [
          "Thank you! Happy feast to you too!",
          "I am from Turkey.",
          "I can’t do weightlifting."
        ],
        "correctIndex": 0,
        "explanationTr": "Bayram tebriğine karşılıklı iyi dilekle cevap verilir."
      }
    ]
  }
];
