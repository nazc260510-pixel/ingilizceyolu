import type { WorkshopUnitContent } from '@/src/types/workshop';

export const WORKSHOP_GRADE_2: WorkshopUnitContent[] = [
  {
    "unitId": "g2-u1",
    "grade": 2,
    "unitNumber": 1,
    "title": "Words",
    "titleTr": "Kelimeler",
    "grammarFocusTr": "It is a / an ... · What is this?",
    "vocabulary": [
      {
        "en": "ambulance",
        "tr": "ambulans",
        "exampleEn": "It is an ambulance.",
        "exampleTr": "Bu bir ambulans."
      },
      {
        "en": "balloon",
        "tr": "balon",
        "exampleEn": "It is a red balloon.",
        "exampleTr": "Bu kırmızı bir balon."
      },
      {
        "en": "cake",
        "tr": "pasta / kek",
        "exampleEn": "It is a birthday cake.",
        "exampleTr": "Bu bir doğum günü pastası."
      },
      {
        "en": "doctor",
        "tr": "doktor",
        "exampleEn": "He is a doctor.",
        "exampleTr": "O bir doktor."
      },
      {
        "en": "email",
        "tr": "e-posta",
        "exampleEn": "It is an email.",
        "exampleTr": "Bu bir e-posta."
      },
      {
        "en": "gorilla",
        "tr": "goril",
        "exampleEn": "Look at the gorilla.",
        "exampleTr": "Gorile bak."
      },
      {
        "en": "hamburger",
        "tr": "hamburger",
        "exampleEn": "I like hamburger.",
        "exampleTr": "Hamburgeri severim."
      },
      {
        "en": "kangaroo",
        "tr": "kanguru",
        "exampleEn": "It is a funny kangaroo.",
        "exampleTr": "Bu komik bir kanguru."
      },
      {
        "en": "lemon",
        "tr": "limon",
        "exampleEn": "It is a yellow lemon.",
        "exampleTr": "Bu sarı bir limon."
      },
      {
        "en": "microphone",
        "tr": "mikrofon",
        "exampleEn": "This is a microphone.",
        "exampleTr": "Bu bir mikrofon."
      },
      {
        "en": "note",
        "tr": "not",
        "exampleEn": "Read the note.",
        "exampleTr": "Notu oku."
      },
      {
        "en": "pizza",
        "tr": "pizza",
        "exampleEn": "It is a hot pizza.",
        "exampleTr": "Bu sıcak bir pizza."
      },
      {
        "en": "radio",
        "tr": "radyo",
        "exampleEn": "It is a small radio.",
        "exampleTr": "Bu küçük bir radyo."
      },
      {
        "en": "robot",
        "tr": "robot",
        "exampleEn": "It is a blue robot.",
        "exampleTr": "Bu mavi bir robot."
      },
      {
        "en": "stop",
        "tr": "dur / durak",
        "exampleEn": "Stop at the red light.",
        "exampleTr": "Kırmızı ışıkta dur."
      },
      {
        "en": "supermarket",
        "tr": "süpermarket",
        "exampleEn": "Go to the supermarket.",
        "exampleTr": "Süpermarkete git."
      },
      {
        "en": "taxi",
        "tr": "taksi",
        "exampleEn": "It is a yellow taxi.",
        "exampleTr": "Bu sarı bir taksi."
      },
      {
        "en": "telephone",
        "tr": "telefon",
        "exampleEn": "Answer the telephone.",
        "exampleTr": "Telefona cevap ver."
      },
      {
        "en": "television",
        "tr": "televizyon",
        "exampleEn": "Watch television.",
        "exampleTr": "Televizyon izle."
      },
      {
        "en": "train",
        "tr": "tren",
        "exampleEn": "The train is fast.",
        "exampleTr": "Tren hızlıdır."
      },
      {
        "en": "university",
        "tr": "üniversite",
        "exampleEn": "This is a university.",
        "exampleTr": "Bu bir üniversite."
      },
      {
        "en": "wagon",
        "tr": "vagon",
        "exampleEn": "Look at the green wagon.",
        "exampleTr": "Yeşil vagona bak."
      },
      {
        "en": "yoghurt",
        "tr": "yoğurt",
        "exampleEn": "Eat fresh yoghurt.",
        "exampleTr": "Taze yoğurt ye."
      },
      {
        "en": "zebra",
        "tr": "zebra",
        "exampleEn": "It is a zebra.",
        "exampleTr": "Bu bir zebra."
      }
    ],
    "listening": [
      {
        "id": "w21-l1",
        "audioText": "It is a yellow taxi.",
        "promptTr": "Dinlediğin cümlede hangi araçtan bahsediliyor?",
        "options": [
          "Taxi",
          "Train",
          "Ambulance"
        ],
        "correctIndex": 0,
        "explanationTr": "\"yellow taxi\" sarı taksi demektir.",
        "promptEn": "What vehicle is this?"
      },
      {
        "id": "w21-l2",
        "audioText": "It is an ambulance.",
        "promptTr": "Dinlediğin ses hangi kelimeyi söylüyor?",
        "options": [
          "Balloon",
          "Ambulance",
          "Gorilla"
        ],
        "correctIndex": 1,
        "explanationTr": "\"ambulance\" ambulans anlamına gelir.",
        "promptEn": "What is this word?"
      },
      {
        "id": "w21-l3",
        "audioText": "Look at the kangaroo.",
        "promptTr": "Ses kaydında hangi hayvan geçiyor?",
        "options": [
          "Zebra",
          "Gorilla",
          "Kangaroo"
        ],
        "correctIndex": 2,
        "explanationTr": "\"kangaroo\" kanguru demektir.",
        "promptEn": "What animal is it?"
      },
      {
        "id": "w21-l4",
        "audioText": "It is a birthday cake.",
        "promptTr": "Dinlediğin yiyecek veya nesne hangisidir?",
        "options": [
          "Birthday cake",
          "Lemon",
          "Pizza"
        ],
        "correctIndex": 0,
        "explanationTr": "\"birthday cake\" doğum günü pastasıdır.",
        "promptEn": "What food is this?"
      },
      {
        "id": "w21-l5",
        "audioText": "This is a blue robot.",
        "promptTr": "Ses kaydında ne anlatılıyor?",
        "options": [
          "Red radio",
          "Blue robot",
          "Yellow wagon"
        ],
        "correctIndex": 1,
        "explanationTr": "\"blue robot\" mavi robot anlamına gelir.",
        "promptEn": "What toy is this?"
      }
    ],
    "reading": {
      "title": "My Picture Box",
      "textEn": "Hello! I am Can. Look at my picture box! Here is a yellow taxi and a fast train. There is an ambulance and a kind doctor. I also have a funny kangaroo and a black and white zebra. English words are easy!",
      "textTr": "Merhaba! Ben Can. Resim kutuma bak! İşte sarı bir taksi ve hızlı bir tren. Bir ambulans ve nazik bir doktor var. Ayrıca komik bir kangurum ve siyah beyaz bir zebram var. İngilizce kelimeler çok kolay!",
      "questions": [
        {
          "id": "w21-r1",
          "statementEn": "Can has a red taxi.",
          "isTrue": false,
          "explanationTr": "Yanlış! Metinde taksinin sarı (\"yellow taxi\") olduğu söyleniyor."
        },
        {
          "id": "w21-r2",
          "statementEn": "The train is fast.",
          "isTrue": true,
          "explanationTr": "Doğru! Parçada \"a fast train\" ifadesi geçiyor."
        },
        {
          "id": "w21-r3",
          "statementEn": "There is a gorilla in the box.",
          "isTrue": false,
          "explanationTr": "Yanlış! Kutuda goril değil, kanguru ve zebra var."
        },
        {
          "id": "w21-r4",
          "statementEn": "The zebra is black and white.",
          "isTrue": true,
          "explanationTr": "Doğru! Metinde \"black and white zebra\" deniyor."
        }
      ]
    },
    "writing": [
      {
        "id": "w21-w1",
        "promptTr": "Bu bir balon.",
        "answerEn": "It is a balloon.",
        "words": [
          "balloon.",
          "is",
          "It",
          "a"
        ],
        "explanationTr": "Doğru sıralama: \"It is a balloon.\"",
        "promptEn": "Write about a balloon."
      },
      {
        "id": "w21-w2",
        "promptTr": "Bu bir ambulans.",
        "answerEn": "It is an ambulance.",
        "words": [
          "an",
          "It",
          "ambulance.",
          "is"
        ],
        "explanationTr": "Sesli harfle başladığı için \"an ambulance\" olur.",
        "promptEn": "Write about an ambulance."
      },
      {
        "id": "w21-w3",
        "promptTr": "Bu nedir?",
        "answerEn": "What is this?",
        "words": [
          "this?",
          "What",
          "is"
        ],
        "explanationTr": "Soru kelimesi başta gelir: \"What is this?\"",
        "promptEn": "Ask what this is."
      },
      {
        "id": "w21-w4",
        "promptTr": "Bu sarı bir taksi.",
        "answerEn": "It is a yellow taxi.",
        "words": [
          "taxi.",
          "a",
          "It",
          "yellow",
          "is"
        ],
        "explanationTr": "Sıfat isimden önce gelir: \"yellow taxi\".",
        "promptEn": "About a yellow taxi."
      },
      {
        "id": "w21-w5",
        "promptTr": "Kanguruya bak.",
        "answerEn": "Look at the kangaroo.",
        "words": [
          "the",
          "Look",
          "kangaroo.",
          "at"
        ],
        "explanationTr": "Doğru sıralama: \"Look at the kangaroo.\"",
        "promptEn": "Write about a kangaroo."
      }
    ],
    "grammar": [
      {
        "id": "w21-g1",
        "before": "It is",
        "after": "ambulance.",
        "options": [
          "a",
          "an",
          "are"
        ],
        "answer": "an",
        "translationTr": "Bu bir ambulans.",
        "explanationTr": "\"ambulance\" sesli harfle (a) başladığı için \"an\" gelir."
      },
      {
        "id": "w21-g2",
        "before": "It is",
        "after": "cake.",
        "options": [
          "a",
          "an",
          "am"
        ],
        "answer": "a",
        "translationTr": "Bu bir pasta.",
        "explanationTr": "\"cake\" sessiz harfle başladığı için \"a\" kullanılır."
      },
      {
        "id": "w21-g3",
        "before": "What",
        "after": "this? — It is a robot.",
        "options": [
          "am",
          "is",
          "are"
        ],
        "answer": "is",
        "translationTr": "Bu nedir? — Bu bir robot.",
        "explanationTr": "Tekil sorularda \"is\" kullanılır."
      },
      {
        "id": "w21-g4",
        "before": "It is an",
        "after": ".",
        "options": [
          "email",
          "train",
          "zebra"
        ],
        "answer": "email",
        "translationTr": "Bu bir e-posta.",
        "explanationTr": "\"an\" belirtecinden sonra sesli harfle başlayan \"email\" gelmelidir."
      },
      {
        "id": "w21-g5",
        "before": "It",
        "after": "a green wagon.",
        "options": [
          "is",
          "an",
          "what"
        ],
        "answer": "is",
        "translationTr": "Bu yeşil bir vagon.",
        "explanationTr": "Özneden sonra \"is\" fiili gelir."
      }
    ],
    "speaking": [
      {
        "id": "w21-s1",
        "speakerPromptEn": "What is this?",
        "speakerPromptTr": "Bu nedir?",
        "options": [
          "It is a pizza.",
          "I am fine.",
          "Goodbye!"
        ],
        "correctIndex": 0,
        "explanationTr": "\"What is this?\" sorusuna \"It is a...\" ile cevap verilir."
      },
      {
        "id": "w21-s2",
        "speakerPromptEn": "Is it an ambulance?",
        "speakerPromptTr": "Bu bir ambulans mı?",
        "options": [
          "Yes, it is.",
          "My name is Ali.",
          "Ten balloons."
        ],
        "correctIndex": 0,
        "explanationTr": "\"Is it...?\" sorusuna \"Yes, it is.\" veya \"No, it isn’t.\" denir."
      },
      {
        "id": "w21-s3",
        "speakerPromptEn": "Look! What is that?",
        "speakerPromptTr": "Bak! Şu nedir?",
        "options": [
          "It is a gorilla!",
          "See you tomorrow.",
          "Thank you."
        ],
        "correctIndex": 0,
        "explanationTr": "Nesne veya hayvanı tanıtmak için \"It is a gorilla!\" uygundur."
      },
      {
        "id": "w21-s4",
        "speakerPromptEn": "Do you like yoghurt?",
        "speakerPromptTr": "Yoğurt sever misin?",
        "options": [
          "Yes, I do!",
          "It is a taxi.",
          "Stand up!"
        ],
        "correctIndex": 0,
        "explanationTr": "\"Do you like...?\" sorusuna \"Yes, I do!\" yanıtı verilir."
      }
    ]
  },
  {
    "unitId": "g2-u2",
    "grade": 2,
    "unitNumber": 2,
    "title": "Friends",
    "titleTr": "Arkadaşlar",
    "grammarFocusTr": "Selamlaşma · What is your name? · How are you?",
    "vocabulary": [
      {
        "en": "hello",
        "tr": "merhaba",
        "exampleEn": "Hello, Ela!",
        "exampleTr": "Merhaba Ela!"
      },
      {
        "en": "hi",
        "tr": "selam",
        "exampleEn": "Hi! I am Mert.",
        "exampleTr": "Selam! Ben Mert."
      },
      {
        "en": "good morning",
        "tr": "günaydın",
        "exampleEn": "Good morning, teacher!",
        "exampleTr": "Günaydın öğretmenim!"
      },
      {
        "en": "good afternoon",
        "tr": "tünaydın / iyi öğlenler",
        "exampleEn": "Good afternoon, friends!",
        "exampleTr": "İyi öğlenler arkadaşlar!"
      },
      {
        "en": "good evening",
        "tr": "iyi akşamlar",
        "exampleEn": "Good evening, Dad!",
        "exampleTr": "İyi akşamlar baba!"
      },
      {
        "en": "good night",
        "tr": "iyi geceler",
        "exampleEn": "Good night, Mom!",
        "exampleTr": "İyi geceler anne!"
      },
      {
        "en": "goodbye",
        "tr": "hoşça kal",
        "exampleEn": "Goodbye, see you!",
        "exampleTr": "Hoşça kal, görüşürüz!"
      },
      {
        "en": "bye",
        "tr": "güle güle",
        "exampleEn": "Bye, Leo!",
        "exampleTr": "Güle güle Leo!"
      },
      {
        "en": "see you",
        "tr": "görüşürüz",
        "exampleEn": "See you tomorrow.",
        "exampleTr": "Yarın görüşürüz."
      },
      {
        "en": "how are you",
        "tr": "nasılsın?",
        "exampleEn": "How are you today?",
        "exampleTr": "Bugün nasılsın?"
      },
      {
        "en": "I am fine",
        "tr": "iyiyim",
        "exampleEn": "I am fine, thanks.",
        "exampleTr": "İyiyim, teşekkürler."
      },
      {
        "en": "I am great",
        "tr": "harikayım",
        "exampleEn": "I am great today!",
        "exampleTr": "Bugün harikayım!"
      },
      {
        "en": "thank you",
        "tr": "teşekkür ederim",
        "exampleEn": "Thank you very much.",
        "exampleTr": "Çok teşekkür ederim."
      },
      {
        "en": "thanks",
        "tr": "teşekkürler",
        "exampleEn": "I am okay, thanks.",
        "exampleTr": "İdare eder, teşekkürler."
      },
      {
        "en": "what is your name",
        "tr": "adın ne?",
        "exampleEn": "What is your name?",
        "exampleTr": "Senin adın ne?"
      },
      {
        "en": "my name is",
        "tr": "benim adım ...",
        "exampleEn": "My name is Defne.",
        "exampleTr": "Benim adım Defne."
      },
      {
        "en": "nice to meet you",
        "tr": "tanıştığımıza memnun oldum",
        "exampleEn": "Nice to meet you!",
        "exampleTr": "Tanıştığımıza memnun oldum!"
      },
      {
        "en": "friend",
        "tr": "arkadaş",
        "exampleEn": "You are my friend.",
        "exampleTr": "Sen benim arkadaşımsın."
      },
      {
        "en": "student",
        "tr": "öğrenci",
        "exampleEn": "I am a student.",
        "exampleTr": "Ben bir öğrenciyim."
      },
      {
        "en": "teacher",
        "tr": "öğretmen",
        "exampleEn": "She is my teacher.",
        "exampleTr": "O benim öğretmenim."
      }
    ],
    "listening": [
      {
        "id": "w22-l1",
        "audioText": "Good morning, teacher!",
        "promptTr": "Dinlediğin selamlaşma hangi vakit söylenir?",
        "options": [
          "Morning",
          "Night",
          "Evening"
        ],
        "correctIndex": 0,
        "explanationTr": "\"Good morning\" günaydın demektir ve sabah söylenir.",
        "promptEn": "When do you say?"
      },
      {
        "id": "w22-l2",
        "audioText": "My name is Maya.",
        "promptTr": "Konuşmacı ne söylüyor?",
        "options": [
          "My name is Maya.",
          "I am fine, thank you.",
          "See you tomorrow."
        ],
        "correctIndex": 0,
        "explanationTr": "\"My name is Maya\" Benim adım Maya demektir.",
        "promptEn": "What does she say?"
      },
      {
        "id": "w22-l3",
        "audioText": "I am fine, thank you.",
        "promptTr": "Dinlediğin cümle ne anlama gelir?",
        "options": [
          "What is your name?",
          "I am fine, thank you.",
          "Good night."
        ],
        "correctIndex": 1,
        "explanationTr": "\"I am fine, thank you\" İyiyim, teşekkür ederim demektir.",
        "promptEn": "What does he say?"
      },
      {
        "id": "w22-l4",
        "audioText": "Nice to meet you!",
        "promptTr": "Bu ifade ne zaman kullanılır?",
        "options": [
          "When sleeping",
          "Meeting a new person",
          "Counting numbers"
        ],
        "correctIndex": 1,
        "explanationTr": "\"Nice to meet you\" Tanıştığımıza memnun oldum anlamına gelir.",
        "promptEn": "When do you say?"
      },
      {
        "id": "w22-l5",
        "audioText": "Good night, see you tomorrow.",
        "promptTr": "Dinlediğin ifadeler hangisidir?",
        "options": [
          "Good night, see you tomorrow.",
          "Good morning, how are you?",
          "Hello, I am a student."
        ],
        "correctIndex": 0,
        "explanationTr": "\"Good night\" iyi geceler, \"see you tomorrow\" yarın görüşürüz demektir.",
        "promptEn": "What does he say?"
      }
    ],
    "reading": {
      "title": "New Friends at School",
      "textEn": "Good morning! My name is Efe. I am a student. Today I meet a new friend in class. \"Hello! What is your name?\" I ask. \"Hi! My name is Ada. How are you?\" says Ada. \"I am great, thanks! Nice to meet you!\" I say.",
      "textTr": "Günaydın! Benim adım Efe. Ben bir öğrenciyim. Bugün sınıfta yeni bir arkadaşla tanışıyorum. \"Merhaba! Adın ne?\" diye soruyorum. \"Selam! Benim adım Ada. Nasılsın?\" diyor Ada. \"Harikayım, teşekkürler! Tanıştığımıza memnun oldum!\" diyorum.",
      "questions": [
        {
          "id": "w22-r1",
          "statementEn": "Efe is a teacher.",
          "isTrue": false,
          "explanationTr": "Yanlış! Efe kendisini öğrenci (\"I am a student\") olarak tanıtıyor."
        },
        {
          "id": "w22-r2",
          "statementEn": "The new friend’s name is Ada.",
          "isTrue": true,
          "explanationTr": "Doğru! Yeni arkadaşı \"My name is Ada\" diyor."
        },
        {
          "id": "w22-r3",
          "statementEn": "They meet in the evening.",
          "isTrue": false,
          "explanationTr": "Yanlış! Metin \"Good morning!\" diyerek sabah başlıyor."
        },
        {
          "id": "w22-r4",
          "statementEn": "Efe feels great today.",
          "isTrue": true,
          "explanationTr": "Doğru! Efe \"I am great, thanks!\" diye cevap veriyor."
        }
      ]
    },
    "writing": [
      {
        "id": "w22-w1",
        "promptTr": "Adın ne?",
        "answerEn": "What is your name?",
        "words": [
          "name?",
          "is",
          "your",
          "What"
        ],
        "explanationTr": "Soru sırası: \"What is your name?\"",
        "promptEn": "Ask someone's name."
      },
      {
        "id": "w22-w2",
        "promptTr": "Benim adım Ali.",
        "answerEn": "My name is Ali.",
        "words": [
          "Ali.",
          "name",
          "is",
          "My"
        ],
        "explanationTr": "Doğru cümle: \"My name is Ali.\"",
        "promptEn": "Your name is Ali."
      },
      {
        "id": "w22-w3",
        "promptTr": "Nasılsın?",
        "answerEn": "How are you?",
        "words": [
          "you?",
          "How",
          "are"
        ],
        "explanationTr": "Hal hatır sorusu: \"How are you?\"",
        "promptEn": "Ask how someone is."
      },
      {
        "id": "w22-w4",
        "promptTr": "İyiyim, teşekkür ederim.",
        "answerEn": "I am fine, thank you.",
        "words": [
          "thank",
          "am",
          "you.",
          "fine,",
          "I"
        ],
        "explanationTr": "Cümle sırası: \"I am fine, thank you.\"",
        "promptEn": "Say you are fine."
      },
      {
        "id": "w22-w5",
        "promptTr": "Tanıştığımıza memnun oldum!",
        "answerEn": "Nice to meet you!",
        "words": [
          "you!",
          "meet",
          "Nice",
          "to"
        ],
        "explanationTr": "Kalıp ifade: \"Nice to meet you!\"",
        "promptEn": "Meet a new friend."
      }
    ],
    "grammar": [
      {
        "id": "w22-g1",
        "before": "What",
        "after": "your name?",
        "options": [
          "is",
          "am",
          "are"
        ],
        "answer": "is",
        "translationTr": "Adın ne?",
        "explanationTr": "\"your name\" tekil olduğu için \"is\" kullanılır."
      },
      {
        "id": "w22-g2",
        "before": "How",
        "after": "you?",
        "options": [
          "is",
          "are",
          "am"
        ],
        "answer": "are",
        "translationTr": "Nasılsın?",
        "explanationTr": "\"you\" öznesi ile her zaman \"are\" kullanılır."
      },
      {
        "id": "w22-g3",
        "before": "I",
        "after": "fine, thanks.",
        "options": [
          "is",
          "are",
          "am"
        ],
        "answer": "am",
        "translationTr": "İyiyim, teşekkürler.",
        "explanationTr": "\"I\" öznesi ile \"am\" kullanılır."
      },
      {
        "id": "w22-g4",
        "before": "My",
        "after": "is Zeynep.",
        "options": [
          "name",
          "friend",
          "good"
        ],
        "answer": "name",
        "translationTr": "Benim adım Zeynep.",
        "explanationTr": "İsim söylerken \"My name is...\" kalıbı kullanılır."
      },
      {
        "id": "w22-g5",
        "before": "Good",
        "after": ", see you tomorrow!",
        "options": [
          "morning",
          "night",
          "hello"
        ],
        "answer": "night",
        "translationTr": "İyi geceler, yarın görüşürüz!",
        "explanationTr": "Ayrılırken gece vakti \"Good night\" denir."
      }
    ],
    "speaking": [
      {
        "id": "w22-s1",
        "speakerPromptEn": "What is your name?",
        "speakerPromptTr": "Senin adın ne?",
        "options": [
          "My name is Emir.",
          "I am fine.",
          "Good morning!"
        ],
        "correctIndex": 0,
        "explanationTr": "Adını soran kişiye \"My name is ...\" diye cevap verilir."
      },
      {
        "id": "w22-s2",
        "speakerPromptEn": "How are you?",
        "speakerPromptTr": "Nasılsın?",
        "options": [
          "I am great, thanks!",
          "It is a book.",
          "My name is Ece."
        ],
        "correctIndex": 0,
        "explanationTr": "\"How are you?\" sorusuna \"I am fine / great, thanks!\" denir."
      },
      {
        "id": "w22-s3",
        "speakerPromptEn": "Nice to meet you!",
        "speakerPromptTr": "Tanıştığımıza memnun oldum!",
        "options": [
          "Nice to meet you, too!",
          "Good night!",
          "Open the door."
        ],
        "correctIndex": 0,
        "explanationTr": "Karşılık olarak \"Nice to meet you, too!\" (Ben de memnun oldum!) denir."
      },
      {
        "id": "w22-s4",
        "speakerPromptEn": "Goodbye, see you later!",
        "speakerPromptTr": "Hoşça kal, sonra görüşürüz!",
        "options": [
          "Bye! See you!",
          "What is this?",
          "I am seven."
        ],
        "correctIndex": 0,
        "explanationTr": "Vedalaşırken \"Bye! See you!\" denir."
      }
    ]
  },
  {
    "unitId": "g2-u3",
    "grade": 2,
    "unitNumber": 3,
    "title": "In the Classroom",
    "titleTr": "Sınıfta",
    "grammarFocusTr": "Sınıf Yönergeleri (Open / Close / Sit / Stand) · Please / Sorry",
    "vocabulary": [
      {
        "en": "classroom",
        "tr": "sınıf",
        "exampleEn": "This is my classroom.",
        "exampleTr": "Bu benim sınıfım."
      },
      {
        "en": "desk",
        "tr": "sıra",
        "exampleEn": "Clean your desk.",
        "exampleTr": "Sıranı temizle."
      },
      {
        "en": "chair",
        "tr": "sandalye",
        "exampleEn": "Sit on the chair.",
        "exampleTr": "Sandalyeye otur."
      },
      {
        "en": "board",
        "tr": "yazı tahtası",
        "exampleEn": "Look at the board.",
        "exampleTr": "Tahtaya bak."
      },
      {
        "en": "book",
        "tr": "kitap",
        "exampleEn": "Open your book.",
        "exampleTr": "Kitabını aç."
      },
      {
        "en": "notebook",
        "tr": "defter",
        "exampleEn": "Close your notebook.",
        "exampleTr": "Defterini kapat."
      },
      {
        "en": "pencil",
        "tr": "kurşun kalem",
        "exampleEn": "Take your pencil.",
        "exampleTr": "Kalemini al."
      },
      {
        "en": "pen",
        "tr": "tükenmez kalem",
        "exampleEn": "It is a blue pen.",
        "exampleTr": "Bu mavi bir tükenmez kalem."
      },
      {
        "en": "eraser",
        "tr": "silgi",
        "exampleEn": "Give me the eraser.",
        "exampleTr": "Bana silgiyi ver."
      },
      {
        "en": "ruler",
        "tr": "cetvel",
        "exampleEn": "Point to the ruler.",
        "exampleTr": "Cetveli işaret et."
      },
      {
        "en": "school bag",
        "tr": "okul çantası",
        "exampleEn": "Put it in your school bag.",
        "exampleTr": "Okul çantana koy."
      },
      {
        "en": "door",
        "tr": "kapı",
        "exampleEn": "Close the door, please.",
        "exampleTr": "Lütfen kapıyı kapat."
      },
      {
        "en": "window",
        "tr": "pencere",
        "exampleEn": "Open the window.",
        "exampleTr": "Pencereyi aç."
      },
      {
        "en": "open",
        "tr": "açmak",
        "exampleEn": "Open your bag.",
        "exampleTr": "Çantanı aç."
      },
      {
        "en": "close",
        "tr": "kapatmak",
        "exampleEn": "Close the book.",
        "exampleTr": "Kitabı kapat."
      },
      {
        "en": "sit down",
        "tr": "oturmak",
        "exampleEn": "Sit down, please.",
        "exampleTr": "Lütfen otur."
      },
      {
        "en": "stand up",
        "tr": "ayağa kalkmak",
        "exampleEn": "Stand up, children!",
        "exampleTr": "Ayağa kalkın çocuklar!"
      },
      {
        "en": "turn left",
        "tr": "sola dönmek",
        "exampleEn": "Turn left now.",
        "exampleTr": "Şimdi sola dön."
      },
      {
        "en": "turn right",
        "tr": "sağa dönmek",
        "exampleEn": "Turn right at the door.",
        "exampleTr": "Kapıdan sağa dön."
      },
      {
        "en": "cut",
        "tr": "kesmek",
        "exampleEn": "Cut the paper.",
        "exampleTr": "Kağıdı kes."
      },
      {
        "en": "draw",
        "tr": "çizmek",
        "exampleEn": "Draw a star.",
        "exampleTr": "Bir yıldız çiz."
      },
      {
        "en": "paint",
        "tr": "boyamak (fırça ile)",
        "exampleEn": "Paint the flower.",
        "exampleTr": "Çiçeği boya."
      },
      {
        "en": "color",
        "tr": "renklendirmek / boyamak",
        "exampleEn": "Color it blue.",
        "exampleTr": "Maviye boya."
      },
      {
        "en": "sorry",
        "tr": "üzgünüm / özür dilerim",
        "exampleEn": "I am sorry!",
        "exampleTr": "Özür dilerim!"
      },
      {
        "en": "excuse me",
        "tr": "affedersiniz",
        "exampleEn": "Excuse me, teacher.",
        "exampleTr": "Affedersiniz öğretmenim."
      },
      {
        "en": "you are welcome",
        "tr": "rica ederim",
        "exampleEn": "You are welcome!",
        "exampleTr": "Rica ederim!"
      }
    ],
    "listening": [
      {
        "id": "w23-l1",
        "audioText": "Open the window, please.",
        "promptTr": "Öğretmen ne yapılmasını istiyor?",
        "options": [
          "Open the window",
          "Close the door",
          "Look at the board"
        ],
        "correctIndex": 0,
        "explanationTr": "\"Open the window\" pencereyi aç demektir.",
        "promptEn": "What does she say?"
      },
      {
        "id": "w23-l2",
        "audioText": "Stand up and turn right.",
        "promptTr": "Dinlediğin yönerge nedir?",
        "options": [
          "Sit and turn left",
          "Stand up and turn right",
          "Open book and draw"
        ],
        "correctIndex": 1,
        "explanationTr": "\"Stand up\" ayağa kalk, \"turn right\" sağa dön demektir.",
        "promptEn": "What do you do?"
      },
      {
        "id": "w23-l3",
        "audioText": "Draw a balloon and color it red.",
        "promptTr": "Dinlediğin etkinlikte ne yapılacak?",
        "options": [
          "Draw and color a balloon",
          "Cut the paper",
          "Close the bag"
        ],
        "correctIndex": 0,
        "explanationTr": "\"Draw a balloon\" balon çiz, \"color it red\" kırmızıya boya demektir.",
        "promptEn": "What do you do?"
      },
      {
        "id": "w23-l4",
        "audioText": "Close your notebook, please.",
        "promptTr": "Hangi eşyanın kapatılması isteniyor?",
        "options": [
          "School bag",
          "Notebook",
          "Door"
        ],
        "correctIndex": 1,
        "explanationTr": "\"notebook\" defter demektir.",
        "promptEn": "What do you close?"
      },
      {
        "id": "w23-l5",
        "audioText": "Point to the eraser.",
        "promptTr": "Neyi işaret etmen isteniyor?",
        "options": [
          "The eraser",
          "The ruler",
          "The chair"
        ],
        "correctIndex": 0,
        "explanationTr": "\"eraser\" silgi anlamına gelir.",
        "promptEn": "Point to what?"
      }
    ],
    "reading": {
      "title": "Art Lesson in Class",
      "textEn": "Hello! Today we are in our classroom. Our teacher says, \"Sit down, please! Open your school bags and take your pencil, ruler, and paper.\" I draw a big flower and color it yellow. My friend Pelin cuts a paper star. Then we clean our desks.",
      "textTr": "Merhaba! Bugün sınıfımızdayız. Öğretmenimiz \"Lütfen oturun! Okul çantalarınızı açın ve kaleminizi, cetvelinizi ve kağıdınızı alın\" diyor. Ben büyük bir çiçek çiziyorum ve sarıya boyuyorum. Arkadaşım Pelin kağıttan bir yıldız kesiyor. Sonra sıralarımızı temizliyoruz.",
      "questions": [
        {
          "id": "w23-r1",
          "statementEn": "The teacher says \"Stand up!\" first.",
          "isTrue": false,
          "explanationTr": "Yanlış! Öğretmen önce \"Sit down, please!\" (Lütfen oturun) diyor."
        },
        {
          "id": "w23-r2",
          "statementEn": "The students take their pencil, ruler, and paper.",
          "isTrue": true,
          "explanationTr": "Doğru! Kalem, cetvel ve kağıtlarını alıyorlar."
        },
        {
          "id": "w23-r3",
          "statementEn": "Pelin draws a red flower.",
          "isTrue": false,
          "explanationTr": "Yanlış! Pelin kağıttan yıldız kesiyor, anlatıcı sarı çiçek çiziyor."
        },
        {
          "id": "w23-r4",
          "statementEn": "They clean their desks at the end.",
          "isTrue": true,
          "explanationTr": "Doğru! Son cümlede sıralarını temizledikleri yazıyor."
        }
      ]
    },
    "writing": [
      {
        "id": "w23-w1",
        "promptTr": "Lütfen kitabını aç.",
        "answerEn": "Open your book, please.",
        "words": [
          "book,",
          "please.",
          "Open",
          "your"
        ],
        "explanationTr": "Doğru sıra: \"Open your book, please.\"",
        "promptEn": "Ask: open book."
      },
      {
        "id": "w23-w2",
        "promptTr": "Kapıyı kapat.",
        "answerEn": "Close the door.",
        "words": [
          "door.",
          "Close",
          "the"
        ],
        "explanationTr": "Emir cümlesi fiille başlar: \"Close the door.\"",
        "promptEn": "Say: close door."
      },
      {
        "id": "w23-w3",
        "promptTr": "Lütfen otur.",
        "answerEn": "Sit down, please.",
        "words": [
          "please.",
          "down,",
          "Sit"
        ],
        "explanationTr": "Doğru sıra: \"Sit down, please.\"",
        "promptEn": "Ask: sit down."
      },
      {
        "id": "w23-w4",
        "promptTr": "Tahtaya bak.",
        "answerEn": "Look at the board.",
        "words": [
          "board.",
          "at",
          "Look",
          "the"
        ],
        "explanationTr": "Doğru sıra: \"Look at the board.\"",
        "promptEn": "Say: look board."
      },
      {
        "id": "w23-w5",
        "promptTr": "Bir yıldız çiz.",
        "answerEn": "Draw a star.",
        "words": [
          "star.",
          "Draw",
          "a"
        ],
        "explanationTr": "Doğru sıra: \"Draw a star.\"",
        "promptEn": "Say: draw star."
      }
    ],
    "grammar": [
      {
        "id": "w23-g1",
        "before": "",
        "after": "the window, please.",
        "options": [
          "Open",
          "Stand",
          "Sit"
        ],
        "answer": "Open",
        "translationTr": "Lütfen pencereyi aç.",
        "explanationTr": "Pencere için \"Open\" (aç) fiili kullanılır."
      },
      {
        "id": "w23-g2",
        "before": "Stand",
        "after": ", children!",
        "options": [
          "down",
          "up",
          "left"
        ],
        "answer": "up",
        "translationTr": "Ayağa kalkın çocuklar!",
        "explanationTr": "\"Stand up\" ayağa kalkmak demektir."
      },
      {
        "id": "w23-g3",
        "before": "Turn",
        "after": "at the door.",
        "options": [
          "right",
          "cut",
          "open"
        ],
        "answer": "right",
        "translationTr": "Kapıdan sağa dön.",
        "explanationTr": "Yön bildirirken \"turn right\" veya \"turn left\" kullanılır."
      },
      {
        "id": "w23-g4",
        "before": "I am",
        "after": ", teacher!",
        "options": [
          "sorry",
          "welcome",
          "draw"
        ],
        "answer": "sorry",
        "translationTr": "Özür dilerim öğretmenim!",
        "explanationTr": "Özür dilerken \"I am sorry\" kalıbı kullanılır."
      },
      {
        "id": "w23-g5",
        "before": "You",
        "after": "welcome!",
        "options": [
          "is",
          "am",
          "are"
        ],
        "answer": "are",
        "translationTr": "Rica ederim!",
        "explanationTr": "\"You\" öznesi ile \"are\" kullanılır."
      }
    ],
    "speaking": [
      {
        "id": "w23-s1",
        "speakerPromptEn": "Thank you very much!",
        "speakerPromptTr": "Çok teşekkür ederim!",
        "options": [
          "You are welcome!",
          "I am sorry!",
          "Turn left!"
        ],
        "correctIndex": 0,
        "explanationTr": "Teşekküre \"You are welcome!\" (Rica ederim!) ile karşılık verilir."
      },
      {
        "id": "w23-s2",
        "speakerPromptEn": "Excuse me, open the door, please.",
        "speakerPromptTr": "Affedersiniz, kapıyı açar mısınız lütfen?",
        "options": [
          "Sure, here you are!",
          "I am nine.",
          "Good night!"
        ],
        "correctIndex": 0,
        "explanationTr": "Kibar isteğe \"Sure!\" (Tabii!) şeklinde yanıt verilir."
      },
      {
        "id": "w23-s3",
        "speakerPromptEn": "Oops! I am sorry!",
        "speakerPromptTr": "Afedersin! Özür dilerim!",
        "options": [
          "That is okay!",
          "Stand up!",
          "Cut the paper!"
        ],
        "correctIndex": 0,
        "explanationTr": "Özür dileyen birine \"That is okay!\" (Sorun değil!) denir."
      },
      {
        "id": "w23-s4",
        "speakerPromptEn": "What is in your school bag?",
        "speakerPromptTr": "Okul çantanda ne var?",
        "options": [
          "Two books and a pencil.",
          "My name is Ali.",
          "Close the window."
        ],
        "correctIndex": 0,
        "explanationTr": "Çantadaki okul eşyalarını saymak uygundur."
      }
    ]
  },
  {
    "unitId": "g2-u4",
    "grade": 2,
    "unitNumber": 4,
    "title": "Numbers",
    "titleTr": "Sayılar",
    "grammarFocusTr": "1–10 Sayılar · How old are you? · How many...?",
    "vocabulary": [
      {
        "en": "zero",
        "tr": "sıfır (0)",
        "exampleEn": "Zero plus two is two.",
        "exampleTr": "Sıfır artı iki eşittir iki."
      },
      {
        "en": "one",
        "tr": "bir (1)",
        "exampleEn": "I have one pencil.",
        "exampleTr": "Bir tane kalemim var."
      },
      {
        "en": "two",
        "tr": "iki (2)",
        "exampleEn": "Two red apples.",
        "exampleTr": "İki kırmızı elma."
      },
      {
        "en": "three",
        "tr": "üç (3)",
        "exampleEn": "Three blue books.",
        "exampleTr": "Üç mavi kitap."
      },
      {
        "en": "four",
        "tr": "dört (4)",
        "exampleEn": "I see four balloons.",
        "exampleTr": "Dört balon görüyorum."
      },
      {
        "en": "five",
        "tr": "beş (5)",
        "exampleEn": "Give me five!",
        "exampleTr": "Çak bir beşlik!"
      },
      {
        "en": "six",
        "tr": "altı (6)",
        "exampleEn": "Six yellow stars.",
        "exampleTr": "Altı sarı yıldız."
      },
      {
        "en": "seven",
        "tr": "yedi (7)",
        "exampleEn": "I am seven years old.",
        "exampleTr": "Ben yedi yaşındayım."
      },
      {
        "en": "eight",
        "tr": "sekiz (8)",
        "exampleEn": "Count eight rulers.",
        "exampleTr": "Sekiz cetvel say."
      },
      {
        "en": "nine",
        "tr": "dokuz (9)",
        "exampleEn": "My sister is nine.",
        "exampleTr": "Kız kardeşim dokuz yaşında."
      },
      {
        "en": "ten",
        "tr": "on (10)",
        "exampleEn": "Ten colorful balls.",
        "exampleTr": "On renkli top."
      },
      {
        "en": "number",
        "tr": "sayı / numara",
        "exampleEn": "What is the number?",
        "exampleTr": "Sayı kaç?"
      },
      {
        "en": "how old are you",
        "tr": "kaç yaşındasın?",
        "exampleEn": "How old are you, Can?",
        "exampleTr": "Kaç yaşındasın Can?"
      },
      {
        "en": "years old",
        "tr": "yaşında",
        "exampleEn": "I am eight years old.",
        "exampleTr": "Ben sekiz yaşındayım."
      },
      {
        "en": "how many",
        "tr": "kaç tane?",
        "exampleEn": "How many books are there?",
        "exampleTr": "Kaç tane kitap var?"
      },
      {
        "en": "count",
        "tr": "saymak",
        "exampleEn": "Count from one to ten.",
        "exampleTr": "Birden ona kadar say."
      },
      {
        "en": "boy",
        "tr": "erkek çocuk",
        "exampleEn": "There is one boy.",
        "exampleTr": "Bir erkek çocuk var."
      },
      {
        "en": "girl",
        "tr": "kız çocuk",
        "exampleEn": "I see two girls.",
        "exampleTr": "İki kız çocuk görüyorum."
      },
      {
        "en": "candle",
        "tr": "mum",
        "exampleEn": "Eight candles on the cake!",
        "exampleTr": "Pastada sekiz mum!"
      },
      {
        "en": "birthday",
        "tr": "doğum günü",
        "exampleEn": "Happy birthday to you!",
        "exampleTr": "Doğum günün kutlu olsun!"
      }
    ],
    "listening": [
      {
        "id": "w24-l1",
        "audioText": "I am eight years old.",
        "promptTr": "Konuşmacı kaç yaşında olduğunu söylüyor?",
        "options": [
          "7",
          "8",
          "9"
        ],
        "correctIndex": 1,
        "explanationTr": "\"eight\" sekiz anlamına gelir.",
        "promptEn": "How old is he?"
      },
      {
        "id": "w24-l2",
        "audioText": "There are six yellow balloons.",
        "promptTr": "Kaç tane balon var?",
        "options": [
          "6",
          "5",
          "10"
        ],
        "correctIndex": 0,
        "explanationTr": "\"six\" altı demektir.",
        "promptEn": "How many balloons?"
      },
      {
        "id": "w24-l3",
        "audioText": "Count from one to five.",
        "promptTr": "Kaça kadar sayman isteniyor?",
        "options": [
          "4",
          "5",
          "7"
        ],
        "correctIndex": 1,
        "explanationTr": "\"five\" beş demektir.",
        "promptEn": "What number is it?"
      },
      {
        "id": "w24-l4",
        "audioText": "I have three erasers and two pens.",
        "promptTr": "Konuşmacının kaç silgisi var?",
        "options": [
          "2",
          "3",
          "4"
        ],
        "correctIndex": 1,
        "explanationTr": "\"three erasers\" üç silgi demektir.",
        "promptEn": "How many erasers?"
      },
      {
        "id": "w24-l5",
        "audioText": "Happy birthday! Nine candles!",
        "promptTr": "Pastada kaç mum var?",
        "options": [
          "9",
          "8",
          "10"
        ],
        "correctIndex": 0,
        "explanationTr": "\"nine candles\" dokuz mum anlamına gelir.",
        "promptEn": "How many candles?"
      }
    ],
    "reading": {
      "title": "Ece’s Birthday Party",
      "textEn": "Today is Ece’s birthday! She is eight years old now. Look at the big cake: there are eight candles on it! Four girls and three boys are at the party. They count ten balloons together: one, two, three, four, five, six, seven, eight, nine, ten!",
      "textTr": "Bugün Ece’nin doğum günü! O artık sekiz yaşında. Büyük pastaya bak: üzerinde sekiz mum var! Partide dört kız ve üç erkek çocuk var. Birlikte on balonu sayıyorlar: bir, iki, üç, dört, beş, altı, yedi, sekiz, dokuz, on!",
      "questions": [
        {
          "id": "w24-r1",
          "statementEn": "Ece is nine years old today.",
          "isTrue": false,
          "explanationTr": "Yanlış! Ece sekiz (\"eight\") yaşında."
        },
        {
          "id": "w24-r2",
          "statementEn": "There are eight candles on the cake.",
          "isTrue": true,
          "explanationTr": "Doğru! Pastada sekiz mum var."
        },
        {
          "id": "w24-r3",
          "statementEn": "There are five boys at the party.",
          "isTrue": false,
          "explanationTr": "Yanlış! Partide üç (\"three\") erkek ve dört kız var."
        },
        {
          "id": "w24-r4",
          "statementEn": "They count ten balloons together.",
          "isTrue": true,
          "explanationTr": "Doğru! On balonu birlikte sayıyorlar."
        }
      ]
    },
    "writing": [
      {
        "id": "w24-w1",
        "promptTr": "Kaç yaşındasın?",
        "answerEn": "How old are you?",
        "words": [
          "you?",
          "old",
          "How",
          "are"
        ],
        "explanationTr": "Yaş sorma kalıbı: \"How old are you?\"",
        "promptEn": "Ask your age."
      },
      {
        "id": "w24-w2",
        "promptTr": "Ben yedi yaşındayım.",
        "answerEn": "I am seven years old.",
        "words": [
          "old.",
          "seven",
          "I",
          "years",
          "am"
        ],
        "explanationTr": "Doğru sıra: \"I am seven years old.\"",
        "promptEn": "Write your age."
      },
      {
        "id": "w24-w3",
        "promptTr": "Kaç tane kalem?",
        "answerEn": "How many pencils?",
        "words": [
          "pencils?",
          "many",
          "How"
        ],
        "explanationTr": "Adet sorma: \"How many pencils?\"",
        "promptEn": "Ask about pencils."
      },
      {
        "id": "w24-w4",
        "promptTr": "Dört tane kitap var.",
        "answerEn": "There are four books.",
        "words": [
          "books.",
          "are",
          "four",
          "There"
        ],
        "explanationTr": "Çoğul varlıklar için: \"There are four books.\"",
        "promptEn": "Count the books."
      },
      {
        "id": "w24-w5",
        "promptTr": "Doğum günün kutlu olsun!",
        "answerEn": "Happy birthday to you!",
        "words": [
          "you!",
          "birthday",
          "Happy",
          "to"
        ],
        "explanationTr": "Kutlama cümlesi: \"Happy birthday to you!\"",
        "promptEn": "Say happy birthday."
      }
    ],
    "grammar": [
      {
        "id": "w24-g1",
        "before": "How",
        "after": "are you? — I am eight.",
        "options": [
          "old",
          "many",
          "name"
        ],
        "answer": "old",
        "translationTr": "Kaç yaşındasın? — Sekiz yaşındayım.",
        "explanationTr": "Yaş sorarken \"How old\" kalıbı kullanılır."
      },
      {
        "id": "w24-g2",
        "before": "How",
        "after": "desks are there? — Ten.",
        "options": [
          "old",
          "many",
          "is"
        ],
        "answer": "many",
        "translationTr": "Kaç tane sıra var? — On.",
        "explanationTr": "Sayı sorarken \"How many\" kullanılır."
      },
      {
        "id": "w24-g3",
        "before": "I am nine",
        "after": "old.",
        "options": [
          "year",
          "years",
          "numbers"
        ],
        "answer": "years",
        "translationTr": "Ben dokuz yaşındayım.",
        "explanationTr": "Birden büyük yaşlarda çoğul olarak \"years old\" yazılır."
      },
      {
        "id": "w24-g4",
        "before": "There",
        "after": "five candles on the cake.",
        "options": [
          "is",
          "am",
          "are"
        ],
        "answer": "are",
        "translationTr": "Pastada beş mum var.",
        "explanationTr": "Çoğul sayılarla \"There are\" kullanılır."
      },
      {
        "id": "w24-g5",
        "before": "There",
        "after": "one eraser on the desk.",
        "options": [
          "is",
          "are",
          "am"
        ],
        "answer": "is",
        "translationTr": "Sırada bir silgi var.",
        "explanationTr": "Tek bir nesne için \"There is\" kullanılır."
      }
    ],
    "speaking": [
      {
        "id": "w24-s1",
        "speakerPromptEn": "How old are you?",
        "speakerPromptTr": "Kaç yaşındasın?",
        "options": [
          "I am eight years old.",
          "My name is Ece.",
          "It is a ruler."
        ],
        "correctIndex": 0,
        "explanationTr": "Yaş sorusuna \"I am ... years old.\" ile cevap verilir."
      },
      {
        "id": "w24-s2",
        "speakerPromptEn": "How many balloons are there?",
        "speakerPromptTr": "Orada kaç tane balon var?",
        "options": [
          "Six balloons!",
          "I am fine!",
          "Close the door!"
        ],
        "correctIndex": 0,
        "explanationTr": "Sayı sorusuna adet söyleyerek cevap verilir."
      },
      {
        "id": "w24-s3",
        "speakerPromptEn": "Happy birthday, Mert!",
        "speakerPromptTr": "Doğum günün kutlu olsun Mert!",
        "options": [
          "Thank you so much!",
          "Sit down, please.",
          "It is a zebra."
        ],
        "correctIndex": 0,
        "explanationTr": "Kutlamaya \"Thank you so much!\" ile karşılık verilir."
      },
      {
        "id": "w24-s4",
        "speakerPromptEn": "Can you count to ten?",
        "speakerPromptTr": "Ona kadar sayabilir misin?",
        "options": [
          "Yes! One, two, three...",
          "Good morning!",
          "Turn left!"
        ],
        "correctIndex": 0,
        "explanationTr": "Sayarak yanıtlamak uygundur."
      }
    ]
  },
  {
    "unitId": "g2-u5",
    "grade": 2,
    "unitNumber": 5,
    "title": "Colors",
    "titleTr": "Renkler",
    "grammarFocusTr": "What color is it? · I like / I don’t like",
    "vocabulary": [
      {
        "en": "red",
        "tr": "kırmızı",
        "exampleEn": "The apple is red.",
        "exampleTr": "Elma kırmızıdır."
      },
      {
        "en": "blue",
        "tr": "mavi",
        "exampleEn": "The sky is blue.",
        "exampleTr": "Gökyüzü mavidir."
      },
      {
        "en": "yellow",
        "tr": "sarı",
        "exampleEn": "I like yellow.",
        "exampleTr": "Sarıyı severim."
      },
      {
        "en": "green",
        "tr": "yeşil",
        "exampleEn": "The grass is green.",
        "exampleTr": "Çimen yeşildir."
      },
      {
        "en": "orange",
        "tr": "turuncu",
        "exampleEn": "It is an orange balloon.",
        "exampleTr": "Bu turuncu bir balon."
      },
      {
        "en": "pink",
        "tr": "pembe",
        "exampleEn": "My bag is pink.",
        "exampleTr": "Çantam pembe."
      },
      {
        "en": "purple",
        "tr": "mor",
        "exampleEn": "A purple flower.",
        "exampleTr": "Mor bir çiçek."
      },
      {
        "en": "brown",
        "tr": "kahverengi",
        "exampleEn": "The desk is brown.",
        "exampleTr": "Sıra kahverengidir."
      },
      {
        "en": "black",
        "tr": "siyah",
        "exampleEn": "It is a black cat.",
        "exampleTr": "Bu siyah bir kedi."
      },
      {
        "en": "white",
        "tr": "beyaz",
        "exampleEn": "Snow is white.",
        "exampleTr": "Kar beyazdır."
      },
      {
        "en": "gray",
        "tr": "gri",
        "exampleEn": "A gray elephant.",
        "exampleTr": "Gri bir fil."
      },
      {
        "en": "color",
        "tr": "renk / boyamak",
        "exampleEn": "What color is it?",
        "exampleTr": "O ne renk?"
      },
      {
        "en": "rainbow",
        "tr": "gökkuşağı",
        "exampleEn": "Look at the rainbow!",
        "exampleTr": "Gökkuşağına bak!"
      },
      {
        "en": "sky",
        "tr": "gökyüzü",
        "exampleEn": "The sky is blue.",
        "exampleTr": "Gökyüzü mavidir."
      },
      {
        "en": "sun",
        "tr": "güneş",
        "exampleEn": "The sun is yellow.",
        "exampleTr": "Güneş sarıdır."
      },
      {
        "en": "grass",
        "tr": "çimen",
        "exampleEn": "Green grass in the park.",
        "exampleTr": "Parkta yeşil çimen."
      },
      {
        "en": "like",
        "tr": "sevmek",
        "exampleEn": "I like blue and green.",
        "exampleTr": "Mavi ve yeşili severim."
      },
      {
        "en": "favorite",
        "tr": "en sevilen / favori",
        "exampleEn": "Pink is my favorite color.",
        "exampleTr": "Pembe en sevdiğim renktir."
      }
    ],
    "listening": [
      {
        "id": "w25-l1",
        "audioText": "The sun is yellow and the sky is blue.",
        "promptTr": "Güneş hangi renktir?",
        "options": [
          "Yellow",
          "Purple",
          "Gray"
        ],
        "correctIndex": 0,
        "explanationTr": "\"yellow\" sarı demektir.",
        "promptEn": "What color is this?"
      },
      {
        "id": "w25-l2",
        "audioText": "I like purple and pink.",
        "promptTr": "Konuşmacı hangi renkleri seviyor?",
        "options": [
          "Black and white",
          "Purple and pink",
          "Brown and green"
        ],
        "correctIndex": 1,
        "explanationTr": "\"purple\" mor, \"pink\" pembe demektir.",
        "promptEn": "What does he like?"
      },
      {
        "id": "w25-l3",
        "audioText": "It is a black and white zebra.",
        "promptTr": "Zebra hangi renklerdedir?",
        "options": [
          "Black and white",
          "Orange and red",
          "Blue and yellow"
        ],
        "correctIndex": 0,
        "explanationTr": "\"black and white\" siyah ve beyaz demektir.",
        "promptEn": "What color is it?"
      },
      {
        "id": "w25-l4",
        "audioText": "Color the grass green.",
        "promptTr": "Çimen hangi renge boyanacak?",
        "options": [
          "Green",
          "Orange",
          "Gray"
        ],
        "correctIndex": 0,
        "explanationTr": "\"green\" yeşil anlamına gelir.",
        "promptEn": "What color is this?"
      },
      {
        "id": "w25-l5",
        "audioText": "My school bag is orange.",
        "promptTr": "Okul çantası ne renktir?",
        "options": [
          "Blue",
          "Orange",
          "Brown"
        ],
        "correctIndex": 1,
        "explanationTr": "\"orange\" turuncu demektir.",
        "promptEn": "What color is it?"
      }
    ],
    "reading": {
      "title": "Colors of the Rainbow",
      "textEn": "Look outside! After the rain, there is a big rainbow in the blue sky. It has red, orange, yellow, green, blue, and purple! My friend Arda says, \"I like green and blue.\" My favorite color is pink, and I don’t like gray.",
      "textTr": "Dışarı bak! Yağmurdan sonra mavi gökyüzünde büyük bir gökkuşağı var. Kırmızı, turuncu, sarı, yeşil, mavi ve mor renkleri var! Arkadaşım Arda \"Yeşil ve maviyi severim\" diyor. Benim en sevdiğim renk pembe ve griyi sevmem.",
      "questions": [
        {
          "id": "w25-r1",
          "statementEn": "There is a rainbow in the sky.",
          "isTrue": true,
          "explanationTr": "Doğru! Mavi gökyüzünde büyük bir gökkuşağı var."
        },
        {
          "id": "w25-r2",
          "statementEn": "Arda likes pink and gray.",
          "isTrue": false,
          "explanationTr": "Yanlış! Arda yeşil ve maviyi seviyor."
        },
        {
          "id": "w25-r3",
          "statementEn": "The rainbow has red, yellow, and purple.",
          "isTrue": true,
          "explanationTr": "Doğru! Gökkuşağında kırmızı, sarı ve mor bulunuyor."
        },
        {
          "id": "w25-r4",
          "statementEn": "The writer loves gray.",
          "isTrue": false,
          "explanationTr": "Yanlış! Yazar \"I don’t like gray\" (Griyi sevmem) diyor."
        }
      ]
    },
    "writing": [
      {
        "id": "w25-w1",
        "promptTr": "O ne renk?",
        "answerEn": "What color is it?",
        "words": [
          "it?",
          "color",
          "is",
          "What"
        ],
        "explanationTr": "Renk sorusu: \"What color is it?\"",
        "promptEn": "Ask about a color."
      },
      {
        "id": "w25-w2",
        "promptTr": "Maviyi severim.",
        "answerEn": "I like blue.",
        "words": [
          "blue.",
          "I",
          "like"
        ],
        "explanationTr": "Doğru sıra: \"I like blue.\"",
        "promptEn": "Color I like."
      },
      {
        "id": "w25-w3",
        "promptTr": "Siyahı sevmem.",
        "answerEn": "I don’t like black.",
        "words": [
          "black.",
          "like",
          "I",
          "don’t"
        ],
        "explanationTr": "Olumsuz cümle: \"I don’t like black.\"",
        "promptEn": "Color I don't like."
      },
      {
        "id": "w25-w4",
        "promptTr": "Güneş sarıdır.",
        "answerEn": "The sun is yellow.",
        "words": [
          "yellow.",
          "is",
          "sun",
          "The"
        ],
        "explanationTr": "Doğru sıra: \"The sun is yellow.\"",
        "promptEn": "Write about the sun."
      },
      {
        "id": "w25-w5",
        "promptTr": "Bu yeşil bir kurbağa.",
        "answerEn": "It is a green frog.",
        "words": [
          "frog.",
          "green",
          "is",
          "It",
          "a"
        ],
        "explanationTr": "Renk isimden önce gelir: \"green frog\".",
        "promptEn": "Name the frog color."
      }
    ],
    "grammar": [
      {
        "id": "w25-g1",
        "before": "What",
        "after": "is your bag? — It is red.",
        "options": [
          "color",
          "old",
          "many"
        ],
        "answer": "color",
        "translationTr": "Çantan ne renk? — Kırmızı.",
        "explanationTr": "Renk sorarken \"What color\" kalıbı kullanılır."
      },
      {
        "id": "w25-g2",
        "before": "I",
        "after": "yellow and pink.",
        "options": [
          "like",
          "likes",
          "is"
        ],
        "answer": "like",
        "translationTr": "Sarı ve pembeyi severim.",
        "explanationTr": "\"I\" öznesi ile \"like\" kullanılır."
      },
      {
        "id": "w25-g3",
        "before": "I",
        "after": "like brown.",
        "options": [
          "don’t",
          "am not",
          "isn’t"
        ],
        "answer": "don’t",
        "translationTr": "Kahverengiyi sevmem.",
        "explanationTr": "Geniş zamanda olumsuz yaparken \"don’t like\" denir."
      },
      {
        "id": "w25-g4",
        "before": "It is",
        "after": "orange pencil.",
        "options": [
          "a",
          "an",
          "are"
        ],
        "answer": "an",
        "translationTr": "Bu turuncu bir kalem.",
        "explanationTr": "\"orange\" sesli harfle (o) başladığı için \"an\" gelir."
      },
      {
        "id": "w25-g5",
        "before": "The grass",
        "after": "green.",
        "options": [
          "is",
          "are",
          "am"
        ],
        "answer": "is",
        "translationTr": "Çimen yeşildir.",
        "explanationTr": "\"The grass\" tekil olduğu için \"is\" kullanılır."
      }
    ],
    "speaking": [
      {
        "id": "w25-s1",
        "speakerPromptEn": "What color is the lemon?",
        "speakerPromptTr": "Limon ne renk?",
        "options": [
          "It is yellow.",
          "I am seven.",
          "Stand up!"
        ],
        "correctIndex": 0,
        "explanationTr": "\"What color...?\" sorusuna \"It is + renk\" ile cevap verilir."
      },
      {
        "id": "w25-s2",
        "speakerPromptEn": "What is your favorite color?",
        "speakerPromptTr": "En sevdiğin renk nedir?",
        "options": [
          "I like green!",
          "My name is Efe.",
          "Open the book."
        ],
        "correctIndex": 0,
        "explanationTr": "Sevilen rengi belirtmek için \"I like green!\" uygundur."
      },
      {
        "id": "w25-s3",
        "speakerPromptEn": "Do you like purple?",
        "speakerPromptTr": "Moru sever misin?",
        "options": [
          "Yes, I do!",
          "It is a desk.",
          "Good night!"
        ],
        "correctIndex": 0,
        "explanationTr": "\"Do you like...?\" sorusuna \"Yes, I do!\" veya \"No, I don’t.\" denir."
      },
      {
        "id": "w25-s4",
        "speakerPromptEn": "Look! How many colors are in the rainbow?",
        "speakerPromptTr": "Bak! Gökkuşağında kaç renk var?",
        "options": [
          "Seven bright colors!",
          "I am fine, thanks.",
          "Nice to meet you."
        ],
        "correctIndex": 0,
        "explanationTr": "Sayı ve renk bilgisini paylaşmak uygundur."
      }
    ]
  },
  {
    "unitId": "g2-u6",
    "grade": 2,
    "unitNumber": 6,
    "title": "At the Playground",
    "titleTr": "Oyun Parkında",
    "grammarFocusTr": "Do you ...? · Let’s ... (Hadi ...)",
    "vocabulary": [
      {
        "en": "playground",
        "tr": "oyun parkı",
        "exampleEn": "Let’s go to the playground.",
        "exampleTr": "Hadi oyun parkına gidelim."
      },
      {
        "en": "swing",
        "tr": "salıncak / sallanmak",
        "exampleEn": "I like the swing.",
        "exampleTr": "Salıncağı severim."
      },
      {
        "en": "slide",
        "tr": "kaydırak / kaymak",
        "exampleEn": "Slide down happily!",
        "exampleTr": "Mutlulukla aşağı kay!"
      },
      {
        "en": "seesaw",
        "tr": "tahterevalli",
        "exampleEn": "Play on the seesaw.",
        "exampleTr": "Tahterevallide oyna."
      },
      {
        "en": "skip rope",
        "tr": "ip atlamak",
        "exampleEn": "Let’s skip rope!",
        "exampleTr": "Hadi ip atlayalım!"
      },
      {
        "en": "run",
        "tr": "koşmak",
        "exampleEn": "Run in the park.",
        "exampleTr": "Parkta koş."
      },
      {
        "en": "walk",
        "tr": "yürümek",
        "exampleEn": "Walk slowly, please.",
        "exampleTr": "Lütfen yavaş yürü."
      },
      {
        "en": "jump",
        "tr": "zıplamak",
        "exampleEn": "Jump high!",
        "exampleTr": "Yükseğe zıpla!"
      },
      {
        "en": "dance",
        "tr": "dans etmek",
        "exampleEn": "Let’s dance together.",
        "exampleTr": "Hadi birlikte dans edelim."
      },
      {
        "en": "sing",
        "tr": "şarkı söylemek",
        "exampleEn": "Sing a happy song.",
        "exampleTr": "Mutlu bir şarkı söyle."
      },
      {
        "en": "play football",
        "tr": "futbol oynamak",
        "exampleEn": "Let’s play football!",
        "exampleTr": "Hadi futbol oynayalım!"
      },
      {
        "en": "play basketball",
        "tr": "basketbol oynamak",
        "exampleEn": "Do you play basketball?",
        "exampleTr": "Basketbol oynar mısın?"
      },
      {
        "en": "play chess",
        "tr": "satranç oynamak",
        "exampleEn": "We play chess.",
        "exampleTr": "Biz satranç oynarız."
      },
      {
        "en": "hide and seek",
        "tr": "saklambaç",
        "exampleEn": "Let’s play hide and seek!",
        "exampleTr": "Hadi saklambaç oynayalım!"
      },
      {
        "en": "ride a bike",
        "tr": "bisiklete binmek",
        "exampleEn": "I ride a bike.",
        "exampleTr": "Bisiklete binerim."
      },
      {
        "en": "let’s",
        "tr": "hadi ...",
        "exampleEn": "Let’s play a game!",
        "exampleTr": "Hadi bir oyun oynayalım!"
      },
      {
        "en": "fun",
        "tr": "eğlence / eğlenceli",
        "exampleEn": "The park is fun!",
        "exampleTr": "Park çok eğlenceli!"
      }
    ],
    "listening": [
      {
        "id": "w26-l1",
        "audioText": "Let’s play hide and seek!",
        "promptTr": "Hangi oyunu oynamayı öneriyor?",
        "options": [
          "Hide and seek",
          "Chess",
          "Football"
        ],
        "correctIndex": 0,
        "explanationTr": "\"hide and seek\" saklambaç demektir.",
        "promptEn": "What game is this?"
      },
      {
        "id": "w26-l2",
        "audioText": "Do you skip rope at the park?",
        "promptTr": "Hangi eylem soruluyor?",
        "options": [
          "Skip rope",
          "Ride a bike",
          "Sing a song"
        ],
        "correctIndex": 0,
        "explanationTr": "\"skip rope\" ip atlamak demektir.",
        "promptEn": "What action is this?"
      },
      {
        "id": "w26-l3",
        "audioText": "Let’s dance and sing a song!",
        "promptTr": "Dinlediğin cümlede hangi iki eylem var?",
        "options": [
          "Run and walk",
          "Dance and sing a song",
          "Jump and slide"
        ],
        "correctIndex": 1,
        "explanationTr": "\"dance\" dans etmek, \"sing a song\" şarkı söylemek demektir.",
        "promptEn": "What actions are these?"
      },
      {
        "id": "w26-l4",
        "audioText": "I ride a bike in the playground.",
        "promptTr": "Konuşmacı parkta ne yapıyor?",
        "options": [
          "Ride a bike",
          "Use the swing",
          "Play basketball"
        ],
        "correctIndex": 0,
        "explanationTr": "\"ride a bike\" bisiklete binmek demektir.",
        "promptEn": "What does he do?"
      },
      {
        "id": "w26-l5",
        "audioText": "Yes! Let’s play on the seesaw.",
        "promptTr": "Nerede oynamak istiyorlar?",
        "options": [
          "On the slide",
          "On the seesaw",
          "On the swing"
        ],
        "correctIndex": 1,
        "explanationTr": "\"seesaw\" tahterevalli anlamına gelir.",
        "promptEn": "Where do they play?"
      }
    ],
    "reading": {
      "title": "Saturday at the Playground",
      "textEn": "It is a sunny day! Ali and Selin are at the playground. \"Do you play football?\" asks Ali. \"No, I don’t. Let’s skip rope!\" says Selin. They skip rope and jump on the grass. Then they swing and slide. They run and laugh all afternoon!",
      "textTr": "Güneşli bir gün! Ali ve Selin oyun parkında. \"Futbol oynar mısın?\" diye soruyor Ali. \"Hayır, oynamam. Hadi ip atlayalım!\" diyor Selin. Çimenlerde ip atlayıp zıplıyorlar. Sonra salıncakta sallanıp kaydıraktan kayıyorlar. Bütün öğleden sonra koşup gülüyorlar!",
      "questions": [
        {
          "id": "w26-r1",
          "statementEn": "Ali and Selin are in the classroom.",
          "isTrue": false,
          "explanationTr": "Yanlış! Onlar oyun parkındalar (\"at the playground\")."
        },
        {
          "id": "w26-r2",
          "statementEn": "Selin plays football with Ali.",
          "isTrue": false,
          "explanationTr": "Yanlış! Selin \"No, I don’t\" diyerek ip atlamayı öneriyor."
        },
        {
          "id": "w26-r3",
          "statementEn": "They swing and slide in the park.",
          "isTrue": true,
          "explanationTr": "Doğru! Metinde salıncakta sallanıp kaydıkları yazıyor."
        },
        {
          "id": "w26-r4",
          "statementEn": "It is a sunny day.",
          "isTrue": true,
          "explanationTr": "Doğru! İlk cümlede \"It is a sunny day!\" deniyor."
        }
      ]
    },
    "writing": [
      {
        "id": "w26-w1",
        "promptTr": "Hadi futbol oynayalım!",
        "answerEn": "Let’s play football!",
        "words": [
          "football!",
          "play",
          "Let’s"
        ],
        "explanationTr": "Öneri cümlesi \"Let’s\" ile başlar.",
        "promptEn": "Play a game."
      },
      {
        "id": "w26-w2",
        "promptTr": "İp atlar mısın?",
        "answerEn": "Do you skip rope?",
        "words": [
          "rope?",
          "skip",
          "Do",
          "you"
        ],
        "explanationTr": "Soru sırası: \"Do you skip rope?\"",
        "promptEn": "Ask: skip rope?"
      },
      {
        "id": "w26-w3",
        "promptTr": "Hadi dans edelim!",
        "answerEn": "Let’s dance!",
        "words": [
          "dance!",
          "Let’s"
        ],
        "explanationTr": "Kalıp öneri: \"Let’s dance!\"",
        "promptEn": "Dance together!"
      },
      {
        "id": "w26-w4",
        "promptTr": "Bisiklete binerim.",
        "answerEn": "I ride a bike.",
        "words": [
          "bike.",
          "a",
          "ride",
          "I"
        ],
        "explanationTr": "Doğru sıra: \"I ride a bike.\"",
        "promptEn": "Ride a bike."
      },
      {
        "id": "w26-w5",
        "promptTr": "Hadi saklambaç oynayalım!",
        "answerEn": "Let’s play hide and seek!",
        "words": [
          "seek!",
          "hide",
          "Let’s",
          "and",
          "play"
        ],
        "explanationTr": "Doğru sıra: \"Let’s play hide and seek!\"",
        "promptEn": "Play hide and seek."
      }
    ],
    "grammar": [
      {
        "id": "w26-g1",
        "before": "",
        "after": "play chess together!",
        "options": [
          "Let’s",
          "Do",
          "What"
        ],
        "answer": "Let’s",
        "translationTr": "Hadi birlikte satranç oynayalım!",
        "explanationTr": "\"Hadi yapalım\" derken \"Let’s\" kullanılır."
      },
      {
        "id": "w26-g2",
        "before": "",
        "after": "you ride a bike?",
        "options": [
          "Do",
          "Let’s",
          "Am"
        ],
        "answer": "Do",
        "translationTr": "Bisiklete biner misin?",
        "explanationTr": "\"you\" ile soru sorarken başa \"Do\" gelir."
      },
      {
        "id": "w26-g3",
        "before": "Do you play basketball? — No, I",
        "after": ".",
        "options": [
          "don’t",
          "do",
          "am"
        ],
        "answer": "don’t",
        "translationTr": "Basketbol oynar mısın? — Hayır, oynamam.",
        "explanationTr": "Olumsuz kısa cevapta \"No, I don’t.\" denir."
      },
      {
        "id": "w26-g4",
        "before": "Let’s",
        "after": "rope in the garden.",
        "options": [
          "skip",
          "play",
          "ride"
        ],
        "answer": "skip",
        "translationTr": "Hadi bahçede ip atlayalım.",
        "explanationTr": "İp atlamak için \"skip rope\" fiili kullanılır."
      },
      {
        "id": "w26-g5",
        "before": "I",
        "after": "a song every day.",
        "options": [
          "sing",
          "ride",
          "slide"
        ],
        "answer": "sing",
        "translationTr": "Her gün bir şarkı söylerim.",
        "explanationTr": "Şarkı söylemek \"sing a song\" demektir."
      }
    ],
    "speaking": [
      {
        "id": "w26-s1",
        "speakerPromptEn": "Let’s play hide and seek!",
        "speakerPromptTr": "Hadi saklambaç oynayalım!",
        "options": [
          "Yes, great idea!",
          "I am seven years old.",
          "It is a pencil."
        ],
        "correctIndex": 0,
        "explanationTr": "Daveti kabul ederken \"Yes, great idea!\" (Harika fikir!) denir."
      },
      {
        "id": "w26-s2",
        "speakerPromptEn": "Do you play chess?",
        "speakerPromptTr": "Satranç oynar mısın?",
        "options": [
          "Yes, I do!",
          "Good evening!",
          "Color it blue."
        ],
        "correctIndex": 0,
        "explanationTr": "\"Do you...?\" sorusuna \"Yes, I do!\" yanıtı uygundur."
      },
      {
        "id": "w26-s3",
        "speakerPromptEn": "Where are the children?",
        "speakerPromptTr": "Çocuklar nerede?",
        "options": [
          "At the playground!",
          "Ten yellow stars.",
          "I am fine."
        ],
        "correctIndex": 0,
        "explanationTr": "Yer sorusuna \"At the playground!\" demek uygundur."
      },
      {
        "id": "w26-s4",
        "speakerPromptEn": "Let’s swing!",
        "speakerPromptTr": "Hadi sallanalım!",
        "options": [
          "Okay, let’s go!",
          "My name is Can.",
          "Open the book."
        ],
        "correctIndex": 0,
        "explanationTr": "Teklife \"Okay, let’s go!\" (Tamam, hadi gidelim!) ile karşılık verilir."
      }
    ]
  },
  {
    "unitId": "g2-u7",
    "grade": 2,
    "unitNumber": 7,
    "title": "Body Parts",
    "titleTr": "Vücudumuz",
    "grammarFocusTr": "Touch / Show / Point to your ... · This is my ...",
    "vocabulary": [
      {
        "en": "head",
        "tr": "baş / kafa",
        "exampleEn": "Touch your head.",
        "exampleTr": "Başına dokun."
      },
      {
        "en": "hair",
        "tr": "saç",
        "exampleEn": "I have brown hair.",
        "exampleTr": "Kahverengi saçım var."
      },
      {
        "en": "face",
        "tr": "yüz",
        "exampleEn": "Wash your face.",
        "exampleTr": "Yüzünü yıka."
      },
      {
        "en": "eye",
        "tr": "göz",
        "exampleEn": "Close your eyes.",
        "exampleTr": "Gözlerini kapat."
      },
      {
        "en": "ear",
        "tr": "kulak",
        "exampleEn": "Two small ears.",
        "exampleTr": "İki küçük kulak."
      },
      {
        "en": "nose",
        "tr": "burun",
        "exampleEn": "Point to your nose.",
        "exampleTr": "Burnunu göster."
      },
      {
        "en": "mouth",
        "tr": "ağız",
        "exampleEn": "Open your mouth.",
        "exampleTr": "Ağzını aç."
      },
      {
        "en": "tooth",
        "tr": "diş (çoğul: teeth)",
        "exampleEn": "Brush your teeth.",
        "exampleTr": "Dişlerini fırçala."
      },
      {
        "en": "hand",
        "tr": "el",
        "exampleEn": "Raise your hand.",
        "exampleTr": "Elini kaldır."
      },
      {
        "en": "finger",
        "tr": "el parmağı",
        "exampleEn": "I have ten fingers.",
        "exampleTr": "On parmağım var."
      },
      {
        "en": "arm",
        "tr": "kol",
        "exampleEn": "Two strong arms.",
        "exampleTr": "İki güçlü kol."
      },
      {
        "en": "leg",
        "tr": "bacak",
        "exampleEn": "Long legs.",
        "exampleTr": "Uzun bacaklar."
      },
      {
        "en": "foot",
        "tr": "ayak (çoğul: feet)",
        "exampleEn": "Stomp your feet.",
        "exampleTr": "Ayaklarını yere vur."
      },
      {
        "en": "knee",
        "tr": "diz",
        "exampleEn": "Touch your knees.",
        "exampleTr": "Dizlerine dokun."
      },
      {
        "en": "shoulder",
        "tr": "omuz",
        "exampleEn": "Head and shoulders.",
        "exampleTr": "Baş ve omuzlar."
      },
      {
        "en": "touch",
        "tr": "dokunmak",
        "exampleEn": "Touch your ears.",
        "exampleTr": "Kulaklarına dokun."
      },
      {
        "en": "show",
        "tr": "göstermek",
        "exampleEn": "Show me your hands.",
        "exampleTr": "Bana ellerini göster."
      },
      {
        "en": "point to",
        "tr": "işaret etmek",
        "exampleEn": "Point to your face.",
        "exampleTr": "Yüzünü işaret et."
      },
      {
        "en": "wash",
        "tr": "yıkamak",
        "exampleEn": "Wash your hands.",
        "exampleTr": "Ellerini yıka."
      }
    ],
    "listening": [
      {
        "id": "w27-l1",
        "audioText": "Touch your nose, please.",
        "promptTr": "Nereye dokunman isteniyor?",
        "options": [
          "Your nose",
          "Your ear",
          "Your knee"
        ],
        "correctIndex": 0,
        "explanationTr": "\"nose\" burun demektir.",
        "promptEn": "What do you touch?"
      },
      {
        "id": "w27-l2",
        "audioText": "Show me your ten fingers!",
        "promptTr": "Neyi göstermen isteniyor?",
        "options": [
          "Your feet",
          "Ten fingers",
          "Your hair"
        ],
        "correctIndex": 1,
        "explanationTr": "\"ten fingers\" on parmak demektir.",
        "promptEn": "What do you show?"
      },
      {
        "id": "w27-l3",
        "audioText": "Close your eyes and count to five.",
        "promptTr": "Neyi kapatman isteniyor?",
        "options": [
          "Your mouth",
          "Your eyes",
          "Your book"
        ],
        "correctIndex": 1,
        "explanationTr": "\"eyes\" gözler anlamına gelir.",
        "promptEn": "What do you close?"
      },
      {
        "id": "w27-l4",
        "audioText": "Wash your hands and face.",
        "promptTr": "Dinlediğin cümle ne söylüyor?",
        "options": [
          "Wash hands and face",
          "Brush your hair",
          "Touch your feet"
        ],
        "correctIndex": 0,
        "explanationTr": "\"Wash your hands and face\" ellerini ve yüzünü yıka demektir.",
        "promptEn": "What does he say?"
      },
      {
        "id": "w27-l5",
        "audioText": "Point to your knees and shoulders.",
        "promptTr": "Hangi iki vücut bölümü söyleniyor?",
        "options": [
          "Knees and shoulders",
          "Eyes and teeth",
          "Arms and legs"
        ],
        "correctIndex": 0,
        "explanationTr": "\"knees\" dizler, \"shoulders\" omuzlar demektir.",
        "promptEn": "Which body parts?"
      }
    ],
    "reading": {
      "title": "My Funny Robot",
      "textEn": "Look! This is my toy robot, Bip. Bip has a square head and two blue eyes. It has one red nose and a big mouth. Look at its hands: it has four fingers on each hand! Bip has two long arms and two short legs. I love my robot!",
      "textTr": "Bak! Bu benim oyuncak robotum Bip. Bip’in kare bir kafası ve iki mavi gözü var. Bir kırmızı burnu ve büyük bir ağzı var. Ellerine bak: her elinde dört parmağı var! Bip’in iki uzun kolu ve iki kısa bacağı var. Robotumu çok seviyorum!",
      "questions": [
        {
          "id": "w27-r1",
          "statementEn": "Bip has two green eyes.",
          "isTrue": false,
          "explanationTr": "Yanlış! Bip’in iki mavi gözü (\"two blue eyes\") var."
        },
        {
          "id": "w27-r2",
          "statementEn": "Bip has one red nose.",
          "isTrue": true,
          "explanationTr": "Doğru! Bir kırmızı burnu var."
        },
        {
          "id": "w27-r3",
          "statementEn": "Bip has five fingers on each hand.",
          "isTrue": false,
          "explanationTr": "Yanlış! Her elinde dört (\"four\") parmağı var."
        },
        {
          "id": "w27-r4",
          "statementEn": "Bip has two long arms.",
          "isTrue": true,
          "explanationTr": "Doğru! İki uzun kolu var."
        }
      ]
    },
    "writing": [
      {
        "id": "w27-w1",
        "promptTr": "Burnuna dokun.",
        "answerEn": "Touch your nose.",
        "words": [
          "nose.",
          "your",
          "Touch"
        ],
        "explanationTr": "Doğru sıra: \"Touch your nose.\"",
        "promptEn": "Write about your nose."
      },
      {
        "id": "w27-w2",
        "promptTr": "Bana ellerini göster.",
        "answerEn": "Show me your hands.",
        "words": [
          "hands.",
          "Show",
          "your",
          "me"
        ],
        "explanationTr": "Doğru sıra: \"Show me your hands.\"",
        "promptEn": "Show hands, please."
      },
      {
        "id": "w27-w3",
        "promptTr": "Bu benim yüzüm.",
        "answerEn": "This is my face.",
        "words": [
          "face.",
          "is",
          "my",
          "This"
        ],
        "explanationTr": "Doğru sıra: \"This is my face.\"",
        "promptEn": "Name your face."
      },
      {
        "id": "w27-w4",
        "promptTr": "Bunlar benim gözlerim.",
        "answerEn": "These are my eyes.",
        "words": [
          "eyes.",
          "my",
          "are",
          "These"
        ],
        "explanationTr": "Çoğul uzuvlar için \"These are...\" kullanılır.",
        "promptEn": "Name your eyes."
      },
      {
        "id": "w27-w5",
        "promptTr": "Ellerini yıka.",
        "answerEn": "Wash your hands.",
        "words": [
          "hands.",
          "your",
          "Wash"
        ],
        "explanationTr": "Doğru sıra: \"Wash your hands.\"",
        "promptEn": "Write about washing."
      }
    ],
    "grammar": [
      {
        "id": "w27-g1",
        "before": "This",
        "after": "my head.",
        "options": [
          "is",
          "are",
          "am"
        ],
        "answer": "is",
        "translationTr": "Bu benim başım.",
        "explanationTr": "Tekil uzuvlarda \"This is\" kullanılır."
      },
      {
        "id": "w27-g2",
        "before": "These",
        "after": "my ears.",
        "options": [
          "is",
          "are",
          "am"
        ],
        "answer": "are",
        "translationTr": "Bunlar benim kulaklarım.",
        "explanationTr": "Çoğul uzuvlarda \"These are\" kullanılır."
      },
      {
        "id": "w27-g3",
        "before": "",
        "after": "to your mouth!",
        "options": [
          "Point",
          "Touch",
          "Wash"
        ],
        "answer": "Point",
        "translationTr": "Ağzını işaret et!",
        "explanationTr": "\"to\" edatı \"Point to\" kalıbıyla kullanılır."
      },
      {
        "id": "w27-g4",
        "before": "I have two",
        "after": ".",
        "options": [
          "nose",
          "eyes",
          "head"
        ],
        "answer": "eyes",
        "translationTr": "İki tane gözüm var.",
        "explanationTr": "Sayı 2 olduğu için çoğul olan \"eyes\" gelir."
      },
      {
        "id": "w27-g5",
        "before": "Show",
        "after": "your hands!",
        "options": [
          "me",
          "I",
          "my"
        ],
        "answer": "me",
        "translationTr": "Bana ellerini göster!",
        "explanationTr": "Fiilden sonra \"bana\" anlamında \"me\" kullanılır."
      }
    ],
    "speaking": [
      {
        "id": "w27-s1",
        "speakerPromptEn": "Touch your ears!",
        "speakerPromptTr": "Kulaklarına dokun!",
        "options": [
          "Look! These are my ears.",
          "I am nine.",
          "Good night!"
        ],
        "correctIndex": 0,
        "explanationTr": "Kulakları gösterirken \"These are my ears.\" demek uygundur."
      },
      {
        "id": "w27-s2",
        "speakerPromptEn": "What is this?",
        "speakerPromptTr": "Bu nedir?",
        "options": [
          "This is my nose.",
          "Let’s play football.",
          "Yes, please."
        ],
        "correctIndex": 0,
        "explanationTr": "Vücut bölümünü tanıtırken \"This is my nose.\" denir."
      },
      {
        "id": "w27-s3",
        "speakerPromptEn": "How many fingers do you have?",
        "speakerPromptTr": "Kaç parmağın var?",
        "options": [
          "I have ten fingers.",
          "It is blue.",
          "Turn left!"
        ],
        "correctIndex": 0,
        "explanationTr": "Parmak sayısını söylemek uygundur."
      },
      {
        "id": "w27-s4",
        "speakerPromptEn": "Show me your knees!",
        "speakerPromptTr": "Bana dizlerini göster!",
        "options": [
          "Here are my knees!",
          "My name is Ali.",
          "I like bananas."
        ],
        "correctIndex": 0,
        "explanationTr": "Gösterirken \"Here are my knees!\" denir."
      }
    ]
  },
  {
    "unitId": "g2-u8",
    "grade": 2,
    "unitNumber": 8,
    "title": "Pets",
    "titleTr": "Evcil Hayvanlar",
    "grammarFocusTr": "Where is the cat? · in / on / under",
    "vocabulary": [
      {
        "en": "pet",
        "tr": "evcil hayvan",
        "exampleEn": "I have a cute pet.",
        "exampleTr": "Sevimli bir evcil hayvanım var."
      },
      {
        "en": "cat",
        "tr": "kedi",
        "exampleEn": "The cat is on the sofa.",
        "exampleTr": "Kedi kanepenin üzerinde."
      },
      {
        "en": "dog",
        "tr": "köpek",
        "exampleEn": "A happy brown dog.",
        "exampleTr": "Mutlu kahverengi bir köpek."
      },
      {
        "en": "bird",
        "tr": "kuş",
        "exampleEn": "The bird is in the tree.",
        "exampleTr": "Kuş ağacın içinde."
      },
      {
        "en": "fish",
        "tr": "balık",
        "exampleEn": "Three orange fish.",
        "exampleTr": "Üç turuncu balık."
      },
      {
        "en": "rabbit",
        "tr": "tavşan",
        "exampleEn": "The rabbit is under the table.",
        "exampleTr": "Tavşan masanın altında."
      },
      {
        "en": "turtle",
        "tr": "kaplumbağa",
        "exampleEn": "The turtle is slow.",
        "exampleTr": "Kaplumbağa yavaştır."
      },
      {
        "en": "frog",
        "tr": "kurbağa",
        "exampleEn": "A green frog can jump.",
        "exampleTr": "Yeşil kurbağa zıplayabilir."
      },
      {
        "en": "parrot",
        "tr": "papağan",
        "exampleEn": "The parrot can talk.",
        "exampleTr": "Papağan konuşabilir."
      },
      {
        "en": "mouse",
        "tr": "fare",
        "exampleEn": "A small white mouse.",
        "exampleTr": "Küçük beyaz bir fare."
      },
      {
        "en": "in",
        "tr": "içinde",
        "exampleEn": "The cat is in the basket.",
        "exampleTr": "Kedi sepetin içinde."
      },
      {
        "en": "on",
        "tr": "üzerinde",
        "exampleEn": "The bird is on the box.",
        "exampleTr": "Kuş kutunun üzerinde."
      },
      {
        "en": "under",
        "tr": "altında",
        "exampleEn": "The dog is under the bed.",
        "exampleTr": "Köpek yatağın altında."
      },
      {
        "en": "basket",
        "tr": "sepet",
        "exampleEn": "Sleep in the basket.",
        "exampleTr": "Sepetin içinde uyu."
      },
      {
        "en": "box",
        "tr": "kutu",
        "exampleEn": "Look inside the box.",
        "exampleTr": "Kutunun içine bak."
      },
      {
        "en": "tree",
        "tr": "ağaç",
        "exampleEn": "A bird on the tree.",
        "exampleTr": "Ağacın üstünde bir kuş."
      },
      {
        "en": "where",
        "tr": "nerede?",
        "exampleEn": "Where is the rabbit?",
        "exampleTr": "Tavşan nerede?"
      }
    ],
    "listening": [
      {
        "id": "w28-l1",
        "audioText": "The cat is in the basket.",
        "promptTr": "Kedi nerededir?",
        "options": [
          "In the basket",
          "Under the basket",
          "On the table"
        ],
        "correctIndex": 0,
        "explanationTr": "\"in the basket\" sepetin içinde demektir.",
        "promptEn": "Where is the cat?"
      },
      {
        "id": "w28-l2",
        "audioText": "The dog is under the table.",
        "promptTr": "Köpek nerede?",
        "options": [
          "On the table",
          "Under the table",
          "In the box"
        ],
        "correctIndex": 1,
        "explanationTr": "\"under the table\" masanın altında demektir.",
        "promptEn": "Where is the dog?"
      },
      {
        "id": "w28-l3",
        "audioText": "Look! Two birds are on the tree.",
        "promptTr": "Ağaçta hangi hayvan var?",
        "options": [
          "Frog",
          "Bird",
          "Turtle"
        ],
        "correctIndex": 1,
        "explanationTr": "\"birds\" kuşlar anlamına gelir.",
        "promptEn": "What animal is this?"
      },
      {
        "id": "w28-l4",
        "audioText": "I have a green turtle and a rabbit.",
        "promptTr": "Konuşmacının hangi hayvanları var?",
        "options": [
          "Turtle and rabbit",
          "Cat and fish",
          "Parrot and mouse"
        ],
        "correctIndex": 0,
        "explanationTr": "\"turtle\" kaplumbağa, \"rabbit\" tavşan demektir.",
        "promptEn": "What pets are there?"
      },
      {
        "id": "w28-l5",
        "audioText": "Where is the parrot? It is on the chair.",
        "promptTr": "Papağan nerede?",
        "options": [
          "On the chair",
          "Under the bed",
          "In the basket"
        ],
        "correctIndex": 0,
        "explanationTr": "\"on the chair\" sandalyenin üzerinde demektir.",
        "promptEn": "Where is the parrot?"
      }
    ],
    "reading": {
      "title": "Where Are My Pets?",
      "textEn": "Welcome to my room! I have four lovely pets. My orange cat is in the blue basket. Look under the desk: my little white rabbit is sleeping there! My green parrot is on the chair, and my yellow fish is in the bowl. I love my pets!",
      "textTr": "Odama hoş geldin! Dört tane sevimli evcil hayvanım var. Turuncu kedim mavi sepetin içinde. Sıranın altına bak: küçük beyaz tavşanım orada uyuyor! Yeşil papağanım sandalyenin üzerinde ve sarı balığım fanusun içinde. Evcil hayvanlarımı çok seviyorum!",
      "questions": [
        {
          "id": "w28-r1",
          "statementEn": "The orange cat is under the basket.",
          "isTrue": false,
          "explanationTr": "Yanlış! Kedi mavi sepetin içinde (\"in the blue basket\")."
        },
        {
          "id": "w28-r2",
          "statementEn": "The white rabbit is under the desk.",
          "isTrue": true,
          "explanationTr": "Doğru! Beyaz tavşan sıranın altında uyuyor."
        },
        {
          "id": "w28-r3",
          "statementEn": "The parrot is on the chair.",
          "isTrue": true,
          "explanationTr": "Doğru! Yeşil papağan sandalyenin üzerinde."
        },
        {
          "id": "w28-r4",
          "statementEn": "The writer has two dogs.",
          "isTrue": false,
          "explanationTr": "Yanlış! Metinde köpekten bahsedilmiyor."
        }
      ]
    },
    "writing": [
      {
        "id": "w28-w1",
        "promptTr": "Kedi nerede?",
        "answerEn": "Where is the cat?",
        "words": [
          "cat?",
          "Where",
          "the",
          "is"
        ],
        "explanationTr": "Yer sorusu: \"Where is the cat?\"",
        "promptEn": "Find the cat."
      },
      {
        "id": "w28-w2",
        "promptTr": "Köpek kutunun içinde.",
        "answerEn": "The dog is in the box.",
        "words": [
          "box.",
          "in",
          "dog",
          "the",
          "is",
          "The"
        ],
        "explanationTr": "Doğru sıra: \"The dog is in the box.\"",
        "promptEn": "Write about the dog."
      },
      {
        "id": "w28-w3",
        "promptTr": "Tavşan masanın altında.",
        "answerEn": "The rabbit is under the table.",
        "words": [
          "table.",
          "under",
          "The",
          "the",
          "is",
          "rabbit"
        ],
        "explanationTr": "Doğru sıra: \"The rabbit is under the table.\"",
        "promptEn": "Write about the rabbit."
      },
      {
        "id": "w28-w4",
        "promptTr": "Kuş ağacın üzerinde.",
        "answerEn": "The bird is on the tree.",
        "words": [
          "tree.",
          "on",
          "bird",
          "the",
          "is",
          "The"
        ],
        "explanationTr": "Doğru sıra: \"The bird is on the tree.\"",
        "promptEn": "Write about the bird."
      },
      {
        "id": "w28-w5",
        "promptTr": "İki kaplumbağam var.",
        "answerEn": "I have two turtles.",
        "words": [
          "turtles.",
          "two",
          "have",
          "I"
        ],
        "explanationTr": "Doğru sıra: \"I have two turtles.\"",
        "promptEn": "Write about your turtles."
      }
    ],
    "grammar": [
      {
        "id": "w28-g1",
        "before": "",
        "after": "is the frog? — It is on the leaf.",
        "options": [
          "Where",
          "Who",
          "What"
        ],
        "answer": "Where",
        "translationTr": "Kurbağa nerede? — Yaprağın üzerinde.",
        "explanationTr": "Yer sorarken \"Where\" (Nerede) kullanılır."
      },
      {
        "id": "w28-g2",
        "before": "The fish is",
        "after": "the water.",
        "options": [
          "in",
          "on",
          "under"
        ],
        "answer": "in",
        "translationTr": "Balık suyun içinde.",
        "explanationTr": "\"içinde\" anlamında \"in\" edatı kullanılır."
      },
      {
        "id": "w28-g3",
        "before": "The cat is sleeping",
        "after": "the bed.",
        "options": [
          "under",
          "hello",
          "many"
        ],
        "answer": "under",
        "translationTr": "Kedi yatağın altında uyuyor.",
        "explanationTr": "\"altında\" demek için \"under\" kullanılır."
      },
      {
        "id": "w28-g4",
        "before": "The book is",
        "after": "the desk.",
        "options": [
          "on",
          "an",
          "am"
        ],
        "answer": "on",
        "translationTr": "Kitap sıranın üzerinde.",
        "explanationTr": "Üst yüzeyde olma durumu \"on\" ile ifade edilir."
      },
      {
        "id": "w28-g5",
        "before": "How many",
        "after": "are there?",
        "options": [
          "rabbits",
          "rabbit",
          "a rabbit"
        ],
        "answer": "rabbits",
        "translationTr": "Kaç tane tavşan var?",
        "explanationTr": "\"How many\" sonrasında çoğul isim (-s) gelir."
      }
    ],
    "speaking": [
      {
        "id": "w28-s1",
        "speakerPromptEn": "Where is the rabbit?",
        "speakerPromptTr": "Tavşan nerede?",
        "options": [
          "It is under the chair.",
          "I am eight.",
          "Yes, I do."
        ],
        "correctIndex": 0,
        "explanationTr": "Yer sorusuna \"in / on / under\" ile cevap verilir."
      },
      {
        "id": "w28-s2",
        "speakerPromptEn": "Do you have a pet?",
        "speakerPromptTr": "Evcil hayvanın var mı?",
        "options": [
          "Yes! I have a cute cat.",
          "Open your book.",
          "Good afternoon!"
        ],
        "correctIndex": 0,
        "explanationTr": "\"Yes! I have a...\" yanıtı uygundur."
      },
      {
        "id": "w28-s3",
        "speakerPromptEn": "Is the dog in the basket?",
        "speakerPromptTr": "Köpek sepetin içinde mi?",
        "options": [
          "No, it is on the sofa.",
          "My name is Mert.",
          "Ten oranges."
        ],
        "correctIndex": 0,
        "explanationTr": "Hayvanın yerini düzeltmek uygundur."
      },
      {
        "id": "w28-s4",
        "speakerPromptEn": "Look! What is that?",
        "speakerPromptTr": "Bak! O nedir?",
        "options": [
          "It is a green turtle!",
          "Sit down, please.",
          "See you tomorrow."
        ],
        "correctIndex": 0,
        "explanationTr": "Hayvanı tanıtmak uygundur."
      }
    ]
  },
  {
    "unitId": "g2-u9",
    "grade": 2,
    "unitNumber": 9,
    "title": "Fruits",
    "titleTr": "Meyveler",
    "grammarFocusTr": "I like / I don’t like · Give me ..., please.",
    "vocabulary": [
      {
        "en": "apple",
        "tr": "elma",
        "exampleEn": "I like red apples.",
        "exampleTr": "Kırmızı elmaları severim."
      },
      {
        "en": "banana",
        "tr": "muz",
        "exampleEn": "Eat a yellow banana.",
        "exampleTr": "Sarı bir muz ye."
      },
      {
        "en": "orange",
        "tr": "portakal",
        "exampleEn": "Give me an orange, please.",
        "exampleTr": "Bana bir portakal ver lütfen."
      },
      {
        "en": "lemon",
        "tr": "limon",
        "exampleEn": "The lemon is sour.",
        "exampleTr": "Limon ekşidir."
      },
      {
        "en": "strawberry",
        "tr": "çilek",
        "exampleEn": "Strawberries are sweet.",
        "exampleTr": "Çilekler tatlıdır."
      },
      {
        "en": "cherry",
        "tr": "kiraz",
        "exampleEn": "Two red cherries.",
        "exampleTr": "İki kırmızı kiraz."
      },
      {
        "en": "grape",
        "tr": "üzüm",
        "exampleEn": "I love green grapes.",
        "exampleTr": "Yeşil üzümü çok severim."
      },
      {
        "en": "peach",
        "tr": "şeftali",
        "exampleEn": "The peach is soft.",
        "exampleTr": "Şeftali yumuşaktır."
      },
      {
        "en": "pear",
        "tr": "armut",
        "exampleEn": "It is a green pear.",
        "exampleTr": "Bu yeşil bir armut."
      },
      {
        "en": "plum",
        "tr": "erik",
        "exampleEn": "I like green plums.",
        "exampleTr": "Yeşil eriği severim."
      },
      {
        "en": "watermelon",
        "tr": "karpuz",
        "exampleEn": "Cut the watermelon.",
        "exampleTr": "Karpuzu kes."
      },
      {
        "en": "melon",
        "tr": "kavun",
        "exampleEn": "The melon is sweet.",
        "exampleTr": "Kavun tatlıdır."
      },
      {
        "en": "apricot",
        "tr": "kayısı",
        "exampleEn": "Three orange apricots.",
        "exampleTr": "Üç turuncu kayısı."
      },
      {
        "en": "grapefruit",
        "tr": "greyfurt",
        "exampleEn": "I don’t like grapefruit.",
        "exampleTr": "Greyfurtu sevmem."
      },
      {
        "en": "fruit",
        "tr": "meyve",
        "exampleEn": "Eat fresh fruit.",
        "exampleTr": "Taze meyve ye."
      },
      {
        "en": "eat",
        "tr": "yemek",
        "exampleEn": "Let’s eat some fruit.",
        "exampleTr": "Hadi biraz meyve yiyelim."
      },
      {
        "en": "give",
        "tr": "vermek",
        "exampleEn": "Give me a banana.",
        "exampleTr": "Bana bir muz ver."
      },
      {
        "en": "yummy",
        "tr": "nefis / çok lezzetli",
        "exampleEn": "Strawberries are yummy!",
        "exampleTr": "Çilekler nefis!"
      }
    ],
    "listening": [
      {
        "id": "w29-l1",
        "audioText": "I like strawberries and bananas.",
        "promptTr": "Konuşmacı hangi meyveleri seviyor?",
        "options": [
          "Strawberries and bananas",
          "Pears and plums",
          "Lemons and grapes"
        ],
        "correctIndex": 0,
        "explanationTr": "\"strawberries\" çilekler, \"bananas\" muzlar demektir.",
        "promptEn": "What fruit? Yes!"
      },
      {
        "id": "w29-l2",
        "audioText": "Give me the watermelon, please.",
        "promptTr": "Hangi meyveyi istiyor?",
        "options": [
          "Melon",
          "Watermelon",
          "Peach"
        ],
        "correctIndex": 1,
        "explanationTr": "\"watermelon\" karpuz anlamına gelir.",
        "promptEn": "What does he want?"
      },
      {
        "id": "w29-l3",
        "audioText": "I don’t like grapefruit.",
        "promptTr": "Sevilmeyen meyve hangisidir?",
        "options": [
          "Grapefruit",
          "Cherry",
          "Apricot"
        ],
        "correctIndex": 0,
        "explanationTr": "\"grapefruit\" greyfurt demektir.",
        "promptEn": "What fruit? No!"
      },
      {
        "id": "w29-l4",
        "audioText": "Cut the peach and eat it!",
        "promptTr": "Hangi meyveyi kesip yemesini söylüyor?",
        "options": [
          "Peach",
          "Apple",
          "Orange"
        ],
        "correctIndex": 0,
        "explanationTr": "\"peach\" şeftali anlamına gelir.",
        "promptEn": "Cut what fruit?"
      },
      {
        "id": "w29-l5",
        "audioText": "Green grapes are yummy!",
        "promptTr": "Nefis olan meyve hangisidir?",
        "options": [
          "Green grapes",
          "Red cherries",
          "Yellow lemons"
        ],
        "correctIndex": 0,
        "explanationTr": "\"green grapes\" yeşil üzümler demektir.",
        "promptEn": "What fruit is yummy?"
      }
    ],
    "reading": {
      "title": "The Fruit Basket",
      "textEn": "Look at Grandma’s big fruit basket! There are red apples, yellow bananas, and sweet strawberries. \"I like melons and peaches!\" says Kaan. His sister Ela says, \"I like grapes and cherries, but I don’t like lemons.\" Fresh fruits are yummy and healthy!",
      "textTr": "Büyükannenin büyük meyve sepetine bak! Kırmızı elmalar, sarı muzlar ve tatlı çilekler var. \"Kavun ve şeftaliyi severim!\" diyor Kaan. Kız kardeşi Ela \"Üzüm ve kirazı severim ama limonu sevmem\" diyor. Taze meyveler nefis ve sağlıklıdır!",
      "questions": [
        {
          "id": "w29-r1",
          "statementEn": "There are apples, bananas, and strawberries in the basket.",
          "isTrue": true,
          "explanationTr": "Doğru! Sepette elma, muz ve çilekler var."
        },
        {
          "id": "w29-r2",
          "statementEn": "Kaan likes lemons and grapefruits.",
          "isTrue": false,
          "explanationTr": "Yanlış! Kaan kavun ve şeftaliyi (\"melons and peaches\") seviyor."
        },
        {
          "id": "w29-r3",
          "statementEn": "Ela doesn’t like lemons.",
          "isTrue": true,
          "explanationTr": "Doğru! Ela \"I don’t like lemons\" diyor."
        },
        {
          "id": "w29-r4",
          "statementEn": "Fresh fruits are unhealthy.",
          "isTrue": false,
          "explanationTr": "Yanlış! Son cümlede sağlıklı (\"healthy\") oldukları yazıyor."
        }
      ]
    },
    "writing": [
      {
        "id": "w29-w1",
        "promptTr": "Çileği severim.",
        "answerEn": "I like strawberries.",
        "words": [
          "strawberries.",
          "like",
          "I"
        ],
        "explanationTr": "Doğru sıra: \"I like strawberries.\"",
        "promptEn": "Fruit I like."
      },
      {
        "id": "w29-w2",
        "promptTr": "Limonu sevmem.",
        "answerEn": "I don’t like lemons.",
        "words": [
          "lemons.",
          "I",
          "like",
          "don’t"
        ],
        "explanationTr": "Olumsuz yapı: \"I don’t like lemons.\"",
        "promptEn": "Fruit I don't like."
      },
      {
        "id": "w29-w3",
        "promptTr": "Bana bir muz ver lütfen.",
        "answerEn": "Give me a banana, please.",
        "words": [
          "banana,",
          "Give",
          "please.",
          "a",
          "me"
        ],
        "explanationTr": "Doğru sıra: \"Give me a banana, please.\"",
        "promptEn": "Ask for a banana."
      },
      {
        "id": "w29-w4",
        "promptTr": "Elmayı kes.",
        "answerEn": "Cut the apple.",
        "words": [
          "apple.",
          "the",
          "Cut"
        ],
        "explanationTr": "Doğru sıra: \"Cut the apple.\"",
        "promptEn": "Cut a fruit."
      },
      {
        "id": "w29-w5",
        "promptTr": "Karpuz nefis!",
        "answerEn": "Watermelon is yummy!",
        "words": [
          "yummy!",
          "Watermelon",
          "is"
        ],
        "explanationTr": "Doğru sıra: \"Watermelon is yummy!\"",
        "promptEn": "Say it is yummy."
      }
    ],
    "grammar": [
      {
        "id": "w29-g1",
        "before": "Give",
        "after": "the orange, please.",
        "options": [
          "me",
          "I",
          "my"
        ],
        "answer": "me",
        "translationTr": "Lütfen bana portakalı ver.",
        "explanationTr": "\"Bana ver\" demek için \"Give me\" kalıbı kullanılır."
      },
      {
        "id": "w29-g2",
        "before": "I",
        "after": "peaches and plums.",
        "options": [
          "like",
          "am",
          "is"
        ],
        "answer": "like",
        "translationTr": "Şeftali ve erikleri severim.",
        "explanationTr": "Sevdiğimiz meyvelerde \"I like\" denir."
      },
      {
        "id": "w29-g3",
        "before": "It is",
        "after": "apricot.",
        "options": [
          "a",
          "an",
          "are"
        ],
        "answer": "an",
        "translationTr": "Bu bir kayısı.",
        "explanationTr": "\"apricot\" sesli harfle (a) başladığı için \"an\" gelir."
      },
      {
        "id": "w29-g4",
        "before": "",
        "after": "you like cherries?",
        "options": [
          "Do",
          "Are",
          "Is"
        ],
        "answer": "Do",
        "translationTr": "Kiraz sever misin?",
        "explanationTr": "\"you like\" ile soru sorarken başa \"Do\" gelir."
      },
      {
        "id": "w29-g5",
        "before": "Touch",
        "after": "watermelon!",
        "options": [
          "the",
          "an",
          "am"
        ],
        "answer": "the",
        "translationTr": "Karpuza dokun!",
        "explanationTr": "Belirli bir nesneyi işaret ederken \"the\" kullanılır."
      }
    ],
    "speaking": [
      {
        "id": "w29-s1",
        "speakerPromptEn": "Do you like bananas?",
        "speakerPromptTr": "Muz sever misin?",
        "options": [
          "Yes, I do! Yummy!",
          "It is under the desk.",
          "Stand up!"
        ],
        "correctIndex": 0,
        "explanationTr": "\"Yes, I do! Yummy!\" demek uygundur."
      },
      {
        "id": "w29-s2",
        "speakerPromptEn": "Give me two apples, please.",
        "speakerPromptTr": "Bana iki elma ver lütfen.",
        "options": [
          "Here you are!",
          "I am eight.",
          "Good night!"
        ],
        "correctIndex": 0,
        "explanationTr": "Bir şey uzatırken \"Here you are!\" (Buyurun!) denir."
      },
      {
        "id": "w29-s3",
        "speakerPromptEn": "What is your favorite fruit?",
        "speakerPromptTr": "En sevdiğin meyve nedir?",
        "options": [
          "I love watermelon!",
          "My name is Ada.",
          "Turn right!"
        ],
        "correctIndex": 0,
        "explanationTr": "Meyve ismi söyleyerek yanıt verilir."
      },
      {
        "id": "w29-s4",
        "speakerPromptEn": "Eat your orange!",
        "speakerPromptTr": "Portakalını ye!",
        "options": [
          "Thank you! It is sweet.",
          "Where is the cat?",
          "I have ten fingers."
        ],
        "correctIndex": 0,
        "explanationTr": "Teşekkür edip tadını söylemek uygundur."
      }
    ]
  },
  {
    "unitId": "g2-u10",
    "grade": 2,
    "unitNumber": 10,
    "title": "Animals",
    "titleTr": "Hayvanlar",
    "grammarFocusTr": "Hayvanlar ve Yetenekler (I can / It can / can’t)",
    "vocabulary": [
      {
        "en": "animal",
        "tr": "hayvan",
        "exampleEn": "I love wild animals.",
        "exampleTr": "Vahşi hayvanları severim."
      },
      {
        "en": "lion",
        "tr": "aslan",
        "exampleEn": "The lion can run fast.",
        "exampleTr": "Aslan hızlı koşabilir."
      },
      {
        "en": "tiger",
        "tr": "kaplan",
        "exampleEn": "Look at the orange tiger.",
        "exampleTr": "Turuncu kaplana bak."
      },
      {
        "en": "elephant",
        "tr": "fil",
        "exampleEn": "The elephant is big.",
        "exampleTr": "Fil büyüktür."
      },
      {
        "en": "giraffe",
        "tr": "zürafa",
        "exampleEn": "A tall giraffe.",
        "exampleTr": "Uzun bir zürafa."
      },
      {
        "en": "monkey",
        "tr": "maymun",
        "exampleEn": "The monkey can climb trees.",
        "exampleTr": "Maymun ağaçlara tırmanabilir."
      },
      {
        "en": "bear",
        "tr": "ayı",
        "exampleEn": "A big brown bear.",
        "exampleTr": "Büyük kahverengi bir ayı."
      },
      {
        "en": "snake",
        "tr": "yılan",
        "exampleEn": "The snake is long.",
        "exampleTr": "Yılan uzundur."
      },
      {
        "en": "duck",
        "tr": "ördek",
        "exampleEn": "The duck can swim.",
        "exampleTr": "Ördek yüzebilir."
      },
      {
        "en": "cow",
        "tr": "inek",
        "exampleEn": "The cow gives milk.",
        "exampleTr": "İnek süt verir."
      },
      {
        "en": "horse",
        "tr": "at",
        "exampleEn": "The horse can run.",
        "exampleTr": "At koşabilir."
      },
      {
        "en": "chicken",
        "tr": "tavuk",
        "exampleEn": "Two white chickens.",
        "exampleTr": "İki beyaz tavuk."
      },
      {
        "en": "sheep",
        "tr": "koyun",
        "exampleEn": "A fluffy white sheep.",
        "exampleTr": "Yumuşacık beyaz bir koyun."
      },
      {
        "en": "donkey",
        "tr": "eşek",
        "exampleEn": "The donkey is gray.",
        "exampleTr": "Eşek gridir."
      },
      {
        "en": "spider",
        "tr": "örümcek",
        "exampleEn": "A small black spider.",
        "exampleTr": "Küçük siyah bir örümcek."
      },
      {
        "en": "fly",
        "tr": "uçmak",
        "exampleEn": "Birds can fly.",
        "exampleTr": "Kuşlar uçabilir."
      },
      {
        "en": "swim",
        "tr": "yüzmek",
        "exampleEn": "Fish can swim.",
        "exampleTr": "Balıklar yüzebilir."
      },
      {
        "en": "climb",
        "tr": "tırmanmak",
        "exampleEn": "I can climb a tree.",
        "exampleTr": "Ağaca tırmanabilirim."
      },
      {
        "en": "can",
        "tr": "-ebilmek / yapabilmek",
        "exampleEn": "I can jump high!",
        "exampleTr": "Yükseğe zıplayabilirim!"
      },
      {
        "en": "can’t",
        "tr": "-ememek / yapamamak",
        "exampleEn": "Elephants can’t fly.",
        "exampleTr": "Filler uçamaz."
      }
    ],
    "listening": [
      {
        "id": "w210-l1",
        "audioText": "The monkey can climb trees.",
        "promptTr": "Maymun ne yapabilir?",
        "options": [
          "It can climb trees",
          "It can swim",
          "It can fly"
        ],
        "correctIndex": 0,
        "explanationTr": "\"climb trees\" ağaçlara tırmanmak demektir.",
        "promptEn": "What can it do?"
      },
      {
        "id": "w210-l2",
        "audioText": "Ducks can swim, but they can’t climb.",
        "promptTr": "Ördekler ne yapabilir?",
        "options": [
          "They can swim",
          "They can climb",
          "They can talk"
        ],
        "correctIndex": 0,
        "explanationTr": "\"swim\" yüzmek anlamına gelir.",
        "promptEn": "What can ducks do?"
      },
      {
        "id": "w210-l3",
        "audioText": "Look at the big gray elephant!",
        "promptTr": "Hangi hayvandan bahsediliyor?",
        "options": [
          "Giraffe",
          "Elephant",
          "Lion"
        ],
        "correctIndex": 1,
        "explanationTr": "\"elephant\" fil demektir.",
        "promptEn": "What animal is it?"
      },
      {
        "id": "w210-l4",
        "audioText": "Horses and lions can run fast.",
        "promptTr": "Atlar ve aslanlar ne yapabilir?",
        "options": [
          "Run fast",
          "Fly",
          "Swim"
        ],
        "correctIndex": 0,
        "explanationTr": "\"run fast\" hızlı koşmak demektir.",
        "promptEn": "What can they do?"
      },
      {
        "id": "w210-l5",
        "audioText": "Are there three cows and two sheep?",
        "promptTr": "Sürüde kaç koyun var?",
        "options": [
          "Two",
          "Three",
          "Four"
        ],
        "correctIndex": 0,
        "explanationTr": "\"two sheep\" iki koyun demektir.",
        "promptEn": "How many sheep?"
      }
    ],
    "reading": {
      "title": "At the Animal Park",
      "textEn": "Today our class visits the animal park! Look at the tall giraffe—it can eat leaves from high trees. The monkey can climb and jump, but it can’t swim like a duck. Look at the big elephant: it is gray and strong, and it can’t fly! Animals are amazing!",
      "textTr": "Bugün sınıfımız hayvan parkını ziyaret ediyor! Uzun zürafaya bak; yüksek ağaçlardan yaprak yiyebilir. Maymun tırmanabilir ve zıplayabilir ama ördek gibi yüzemez. Büyük file bak: gri ve güçlü ama uçamaz! Hayvanlar harika!",
      "questions": [
        {
          "id": "w210-r1",
          "statementEn": "The giraffe is very short.",
          "isTrue": false,
          "explanationTr": "Yanlış! Zürafanın uzun (\"tall giraffe\") olduğu yazıyor."
        },
        {
          "id": "w210-r2",
          "statementEn": "The monkey can climb and jump.",
          "isTrue": true,
          "explanationTr": "Doğru! Maymun tırmanabilir ve zıplayabilir."
        },
        {
          "id": "w210-r3",
          "statementEn": "The elephant can fly in the sky.",
          "isTrue": false,
          "explanationTr": "Yanlış! Filin uçamadığı (\"can’t fly\") belirtiliyor."
        },
        {
          "id": "w210-r4",
          "statementEn": "A duck can swim.",
          "isTrue": true,
          "explanationTr": "Doğru! Ördek yüzebilir."
        }
      ]
    },
    "writing": [
      {
        "id": "w210-w1",
        "promptTr": "Kuşlar uçabilir.",
        "answerEn": "Birds can fly.",
        "words": [
          "fly.",
          "Birds",
          "can"
        ],
        "explanationTr": "Doğru sıra: \"Birds can fly.\"",
        "promptEn": "Write what birds do."
      },
      {
        "id": "w210-w2",
        "promptTr": "Filler uçamaz.",
        "answerEn": "Elephants can’t fly.",
        "words": [
          "fly.",
          "can’t",
          "Elephants"
        ],
        "explanationTr": "Doğru sıra: \"Elephants can’t fly.\"",
        "promptEn": "Can elephants fly?"
      },
      {
        "id": "w210-w3",
        "promptTr": "Ördek yüzebilir.",
        "answerEn": "A duck can swim.",
        "words": [
          "swim.",
          "duck",
          "A",
          "can"
        ],
        "explanationTr": "Doğru sıra: \"A duck can swim.\"",
        "promptEn": "Write what ducks do."
      },
      {
        "id": "w210-w4",
        "promptTr": "Maymun tırmanabilir mi?",
        "answerEn": "Can a monkey climb?",
        "words": [
          "climb?",
          "monkey",
          "Can",
          "a"
        ],
        "explanationTr": "Soru kelimesi \"Can\" başta gelir.",
        "promptEn": "Ask if monkeys climb."
      },
      {
        "id": "w210-w5",
        "promptTr": "Aslan hızlı koşabilir.",
        "answerEn": "The lion can run fast.",
        "words": [
          "fast.",
          "run",
          "lion",
          "The",
          "can"
        ],
        "explanationTr": "Doğru sıra: \"The lion can run fast.\"",
        "promptEn": "Write about fast lions."
      }
    ],
    "grammar": [
      {
        "id": "w210-g1",
        "before": "A bird",
        "after": "fly.",
        "options": [
          "can",
          "am",
          "is"
        ],
        "answer": "can",
        "translationTr": "Bir kuş uçabilir.",
        "explanationTr": "Yetenek bildirirken \"can\" kullanılır."
      },
      {
        "id": "w210-g2",
        "before": "A snake",
        "after": "walk because it has no legs.",
        "options": [
          "can’t",
          "can",
          "don’t"
        ],
        "answer": "can’t",
        "translationTr": "Yılan yürüyemez çünkü bacağı yoktur.",
        "explanationTr": "Yapamadığımız şeyler için \"can’t\" kullanılır."
      },
      {
        "id": "w210-g3",
        "before": "",
        "after": "horses run fast? — Yes, they can.",
        "options": [
          "Can",
          "Do",
          "Are"
        ],
        "answer": "Can",
        "translationTr": "Atlar hızlı koşabilir mi? — Evet, koşabilir.",
        "explanationTr": "Yetenek sorusu \"Can\" ile sorulur."
      },
      {
        "id": "w210-g4",
        "before": "It is",
        "after": "elephant.",
        "options": [
          "a",
          "an",
          "are"
        ],
        "answer": "an",
        "translationTr": "Bu bir fil.",
        "explanationTr": "\"elephant\" sesli harfle başladığı için \"an\" gelir."
      },
      {
        "id": "w210-g5",
        "before": "Monkeys can",
        "after": "trees.",
        "options": [
          "climb",
          "swim",
          "fly"
        ],
        "answer": "climb",
        "translationTr": "Maymunlar ağaçlara tırmanabilir.",
        "explanationTr": "Ağaçla uyumlu fiil \"climb\" (tırmanmak) olur."
      }
    ],
    "speaking": [
      {
        "id": "w210-s1",
        "speakerPromptEn": "Can a frog jump?",
        "speakerPromptTr": "Kurbağa zıplayabilir mi?",
        "options": [
          "Yes, it can!",
          "No, I am nine.",
          "It is a desk."
        ],
        "correctIndex": 0,
        "explanationTr": "\"Can it...?\" sorusuna \"Yes, it can!\" diye cevap verilir."
      },
      {
        "id": "w210-s2",
        "speakerPromptEn": "Can you fly like a bird?",
        "speakerPromptTr": "Kuş gibi uçabilir misin?",
        "options": [
          "No, I can’t!",
          "Yes, it is red.",
          "Goodbye!"
        ],
        "correctIndex": 0,
        "explanationTr": "\"Can you...?\" sorusuna \"No, I can’t!\" demek uygundur."
      },
      {
        "id": "w210-s3",
        "speakerPromptEn": "What is your favorite animal?",
        "speakerPromptTr": "En sevdiğin hayvan hangisi?",
        "options": [
          "I love tigers and horses!",
          "I like apples.",
          "Open your notebook."
        ],
        "correctIndex": 0,
        "explanationTr": "Hayvan adı söyleyerek cevap verilir."
      },
      {
        "id": "w210-s4",
        "speakerPromptEn": "Look! What can a duck do?",
        "speakerPromptTr": "Bak! Ördek ne yapabilir?",
        "options": [
          "It can swim!",
          "It is under the table.",
          "Thank you!"
        ],
        "correctIndex": 0,
        "explanationTr": "Ördeğin yapabildiği eylemi söylemek uygundur."
      }
    ]
  }
];
