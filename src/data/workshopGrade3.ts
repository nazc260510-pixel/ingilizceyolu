import type { WorkshopUnitContent } from '@/src/types/workshop';

export const WORKSHOP_GRADE_3: WorkshopUnitContent[] = [
  {
    "unitId": "g3-u1",
    "grade": 3,
    "unitNumber": 1,
    "title": "Greeting",
    "titleTr": "Selamlaşma",
    "grammarFocusTr": "Selamlaşmalar · Sayılar 11–20 · Spell your name",
    "vocabulary": [
      {
        "en": "hello",
        "tr": "merhaba",
        "exampleEn": "Hello! I am Ada.",
        "exampleTr": "Merhaba! Ben Ada."
      },
      {
        "en": "good morning",
        "tr": "günaydın",
        "exampleEn": "Good morning, class!",
        "exampleTr": "Günaydın sınıf!"
      },
      {
        "en": "good afternoon",
        "tr": "tünaydın / iyi öğlenler",
        "exampleEn": "Good afternoon, teacher.",
        "exampleTr": "İyi öğlenler öğretmenim."
      },
      {
        "en": "good evening",
        "tr": "iyi akşamlar",
        "exampleEn": "Good evening, Mom.",
        "exampleTr": "İyi akşamlar anne."
      },
      {
        "en": "good night",
        "tr": "iyi geceler",
        "exampleEn": "Good night! Sleep well.",
        "exampleTr": "İyi geceler! İyi uykular."
      },
      {
        "en": "take care",
        "tr": "kendine iyi bak",
        "exampleEn": "Goodbye, take care!",
        "exampleTr": "Hoşça kal, kendine iyi bak!"
      },
      {
        "en": "see you soon",
        "tr": "yakında görüşürüz",
        "exampleEn": "Bye! See you soon!",
        "exampleTr": "Güle güle! Yakında görüşürüz!"
      },
      {
        "en": "have a nice day",
        "tr": "iyi günler dilerim",
        "exampleEn": "Thank you, have a nice day!",
        "exampleTr": "Teşekkürler, iyi günler!"
      },
      {
        "en": "eleven",
        "tr": "on bir (11)",
        "exampleEn": "I have eleven books.",
        "exampleTr": "On bir kitabım var."
      },
      {
        "en": "twelve",
        "tr": "on iki (12)",
        "exampleEn": "Twelve yellow stars.",
        "exampleTr": "On iki sarı yıldız."
      },
      {
        "en": "thirteen",
        "tr": "on üç (13)",
        "exampleEn": "Thirteen pencils in my bag.",
        "exampleTr": "Çantamda on üç kalem."
      },
      {
        "en": "fourteen",
        "tr": "on dört (14)",
        "exampleEn": "Count to fourteen.",
        "exampleTr": "On dörde kadar say."
      },
      {
        "en": "fifteen",
        "tr": "on beş (15)",
        "exampleEn": "Fifteen students in class.",
        "exampleTr": "Sınıfta on beş öğrenci."
      },
      {
        "en": "sixteen",
        "tr": "on altı (16)",
        "exampleEn": "Sixteen red balloons.",
        "exampleTr": "On altı kırmızı balon."
      },
      {
        "en": "seventeen",
        "tr": "on yedi (17)",
        "exampleEn": "Number seventeen.",
        "exampleTr": "On yedi numara."
      },
      {
        "en": "eighteen",
        "tr": "on sekiz (18)",
        "exampleEn": "Eighteen apples.",
        "exampleTr": "On sekiz elma."
      },
      {
        "en": "nineteen",
        "tr": "on dokuz (19)",
        "exampleEn": "Nineteen blue chairs.",
        "exampleTr": "On dokuz mavi sandalye."
      },
      {
        "en": "twenty",
        "tr": "yirmi (20)",
        "exampleEn": "There are twenty desks.",
        "exampleTr": "Yirmi tane sıra var."
      },
      {
        "en": "spell",
        "tr": "harf harf kodlamak",
        "exampleEn": "Spell your name, please.",
        "exampleTr": "Lütfen adını kodla."
      },
      {
        "en": "alphabet",
        "tr": "alfabe",
        "exampleEn": "Sing the English alphabet.",
        "exampleTr": "İngilizce alfabeyi söyle."
      }
    ],
    "listening": [
      {
        "id": "w31-l1",
        "audioText": "There are eighteen students in my class.",
        "promptTr": "Sınıfta kaç öğrenci var?",
        "options": [
          "16",
          "18",
          "20"
        ],
        "correctIndex": 1,
        "explanationTr": "\"eighteen\" on sekiz (18) demektir.",
        "promptEn": "How many students?"
      },
      {
        "id": "w31-l2",
        "audioText": "Good afternoon! Have a nice day.",
        "promptTr": "Konuşmacı hangi dilekte bulunuyor?",
        "options": [
          "Good evening",
          "Have a nice day",
          "Good night"
        ],
        "correctIndex": 1,
        "explanationTr": "\"Have a nice day\" İyi günler dilerim demektir.",
        "promptEn": "What wish is this?"
      },
      {
        "id": "w31-l3",
        "audioText": "Spell your name, please. K-A-A-N.",
        "promptTr": "Öğretmen ne yapılmasını istiyor?",
        "options": [
          "Spell your name",
          "Count the desks",
          "Open the window"
        ],
        "correctIndex": 0,
        "explanationTr": "\"Spell your name\" adını harf harf söyle/kodla demektir.",
        "promptEn": "What does he want?"
      },
      {
        "id": "w31-l4",
        "audioText": "Twelve plus three is fifteen.",
        "promptTr": "İşlemin sonucu kaç olarak söyleniyor?",
        "options": [
          "13",
          "14",
          "15"
        ],
        "correctIndex": 2,
        "explanationTr": "\"fifteen\" on beş (15) demektir.",
        "promptEn": "What is the result?"
      },
      {
        "id": "w31-l5",
        "audioText": "Goodbye, take care! See you soon!",
        "promptTr": "Bu ifadeler ne zaman kullanılır?",
        "options": [
          "Saying goodbye",
          "Meeting people",
          "Sleeping"
        ],
        "correctIndex": 0,
        "explanationTr": "\"Goodbye\", \"take care\" ve \"see you soon\" vedalaşma ifadeleridir.",
        "promptEn": "When do we say this?"
      }
    ],
    "reading": {
      "title": "Welcome Back to School!",
      "textEn": "Good morning! My name is Defne. Today is the first day of Grade 3! Look at our classroom: there are twenty desks and nineteen chairs. We have twelve boys and eight girls—twenty students in total! Our teacher smiles and says, \"Nice to meet you all! Have a great day!\"",
      "textTr": "Günaydın! Benim adım Defne. Bugün 3. sınıfın ilk günü! Sınıfımıza bak: yirmi sıra ve on dokuz sandalye var. On iki erkek ve sekiz kız öğrenci var, toplam yirmi öğrenci! Öğretmenimiz gülümsüyor ve \"Hepinizle tanıştığıma memnun oldum! Harika bir gün geçirin!\" diyor.",
      "questions": [
        {
          "id": "w31-r1",
          "statementEn": "Defne is in Grade 3.",
          "isTrue": true,
          "explanationTr": "Doğru! Metinde 3. sınıfın ilk günü olduğu yazıyor."
        },
        {
          "id": "w31-r2",
          "statementEn": "There are fifteen desks in the classroom.",
          "isTrue": false,
          "explanationTr": "Yanlış! Sınıfta yirmi (\"twenty\") sıra var."
        },
        {
          "id": "w31-r3",
          "statementEn": "There are twelve boys and eight girls.",
          "isTrue": true,
          "explanationTr": "Doğru! 12 erkek ve 8 kız öğrenci var."
        },
        {
          "id": "w31-r4",
          "statementEn": "The teacher says \"Good night!\"",
          "isTrue": false,
          "explanationTr": "Yanlış! Öğretmen \"Have a great day!\" diyor."
        }
      ]
    },
    "writing": [
      {
        "id": "w31-w1",
        "promptTr": "Adını kodla lütfen.",
        "answerEn": "Spell your name, please.",
        "words": [
          "name,",
          "Spell",
          "please.",
          "your"
        ],
        "explanationTr": "Doğru sıra: \"Spell your name, please.\"",
        "promptEn": "Ask to spell a name."
      },
      {
        "id": "w31-w2",
        "promptTr": "Kendine iyi bak!",
        "answerEn": "Take care!",
        "words": [
          "care!",
          "Take"
        ],
        "explanationTr": "Kalıp ifade: \"Take care!\"",
        "promptEn": "Make a goodbye wish."
      },
      {
        "id": "w31-w3",
        "promptTr": "Yirmi öğrenci var.",
        "answerEn": "There are twenty students.",
        "words": [
          "students.",
          "twenty",
          "are",
          "There"
        ],
        "explanationTr": "Doğru sıra: \"There are twenty students.\"",
        "promptEn": "Write about twenty students."
      },
      {
        "id": "w31-w4",
        "promptTr": "Yakında görüşürüz!",
        "answerEn": "See you soon!",
        "words": [
          "soon!",
          "See",
          "you"
        ],
        "explanationTr": "Doğru sıra: \"See you soon!\"",
        "promptEn": "Say see you soon."
      },
      {
        "id": "w31-w5",
        "promptTr": "İyi günler dilerim!",
        "answerEn": "Have a nice day!",
        "words": [
          "day!",
          "a",
          "Have",
          "nice"
        ],
        "explanationTr": "Doğru sıra: \"Have a nice day!\"",
        "promptEn": "Wish a nice day."
      }
    ],
    "grammar": [
      {
        "id": "w31-g1",
        "before": "How",
        "after": "you spell your name?",
        "options": [
          "do",
          "is",
          "are"
        ],
        "answer": "do",
        "translationTr": "Adını nasıl kodlarsın?",
        "explanationTr": "\"you\" öznesi ile geniş zaman sorusu \"How do you...\" olur."
      },
      {
        "id": "w31-g2",
        "before": "There",
        "after": "fourteen pencils in my box.",
        "options": [
          "is",
          "are",
          "am"
        ],
        "answer": "are",
        "translationTr": "Kutumda on dört kalem var.",
        "explanationTr": "Çoğul sayılarla \"There are\" kullanılır."
      },
      {
        "id": "w31-g3",
        "before": "Ten plus three is",
        "after": ".",
        "options": [
          "thirteen",
          "thirty",
          "twelve"
        ],
        "answer": "thirteen",
        "translationTr": "On artı üç eşittir on üç.",
        "explanationTr": "10 + 3 = 13 (thirteen)."
      },
      {
        "id": "w31-g4",
        "before": "Nice",
        "after": "meet you!",
        "options": [
          "to",
          "at",
          "on"
        ],
        "answer": "to",
        "translationTr": "Tanıştığımıza memnun oldum!",
        "explanationTr": "\"Nice to meet you\" kalıbında \"to\" kullanılır."
      },
      {
        "id": "w31-g5",
        "before": "I",
        "after": "nine years old.",
        "options": [
          "am",
          "is",
          "are"
        ],
        "answer": "am",
        "translationTr": "Dokuz yaşındayım.",
        "explanationTr": "\"I\" öznesi ile \"am\" kullanılır."
      }
    ],
    "speaking": [
      {
        "id": "w31-s1",
        "speakerPromptEn": "How do you spell your name?",
        "speakerPromptTr": "Adını nasıl kodlarsın?",
        "options": [
          "E-M-I-R.",
          "I am ten.",
          "Good morning!"
        ],
        "correctIndex": 0,
        "explanationTr": "Adı harf harf kodlayarak cevap verilir."
      },
      {
        "id": "w31-s2",
        "speakerPromptEn": "Have a nice weekend!",
        "speakerPromptTr": "İyi hafta sonları!",
        "options": [
          "Thank you, you too!",
          "It is twelve.",
          "Touch your nose."
        ],
        "correctIndex": 0,
        "explanationTr": "İyi dileğe \"Thank you, you too!\" (Teşekkürler, sana da!) denir."
      },
      {
        "id": "w31-s3",
        "speakerPromptEn": "How are you doing today?",
        "speakerPromptTr": "Bugün nasılsın?",
        "options": [
          "I’m doing great, thanks!",
          "Spell \"desk\".",
          "Under the chair."
        ],
        "correctIndex": 0,
        "explanationTr": "Hal hatır sorusuna \"I’m doing great, thanks!\" uygundur."
      },
      {
        "id": "w31-s4",
        "speakerPromptEn": "Goodbye, see you tomorrow!",
        "speakerPromptTr": "Hoşça kal, yarın görüşürüz!",
        "options": [
          "See you! Take care!",
          "My name is Ada.",
          "Twenty books."
        ],
        "correctIndex": 0,
        "explanationTr": "Vedalaşma karşılığı \"See you! Take care!\" olur."
      }
    ]
  },
  {
    "unitId": "g3-u2",
    "grade": 3,
    "unitNumber": 2,
    "title": "My Family",
    "titleTr": "Ailem",
    "grammarFocusTr": "Who is she / he? · This is my ... (Aile Bireyleri)",
    "vocabulary": [
      {
        "en": "family",
        "tr": "aile",
        "exampleEn": "I love my family.",
        "exampleTr": "Ailemi seviyorum."
      },
      {
        "en": "mother",
        "tr": "anne",
        "exampleEn": "She is my mother.",
        "exampleTr": "O benim annem."
      },
      {
        "en": "father",
        "tr": "baba",
        "exampleEn": "He is my father.",
        "exampleTr": "O benim babam."
      },
      {
        "en": "sister",
        "tr": "kız kardeş / abla",
        "exampleEn": "My sister is twelve.",
        "exampleTr": "Ablam on iki yaşında."
      },
      {
        "en": "brother",
        "tr": "erkek kardeş / ağabey",
        "exampleEn": "This is my brother.",
        "exampleTr": "Bu benim erkek kardeşim."
      },
      {
        "en": "grandmother",
        "tr": "büyükanne / nine",
        "exampleEn": "My grandmother is kind.",
        "exampleTr": "Büyükannem çok nazik."
      },
      {
        "en": "grandfather",
        "tr": "büyükbaba / dede",
        "exampleEn": "He is my grandfather.",
        "exampleTr": "O benim dedem."
      },
      {
        "en": "aunt",
        "tr": "teyze / hala / yenge",
        "exampleEn": "Aunt Leyla is a teacher.",
        "exampleTr": "Teyzem Leyla bir öğretmen."
      },
      {
        "en": "uncle",
        "tr": "amca / dayı / enişte",
        "exampleEn": "My uncle has a red car.",
        "exampleTr": "Amcamın kırmızı arabası var."
      },
      {
        "en": "cousin",
        "tr": "kuzen",
        "exampleEn": "Ali is my cousin.",
        "exampleTr": "Ali benim kuzenim."
      },
      {
        "en": "baby",
        "tr": "bebek",
        "exampleEn": "Look at my baby sister!",
        "exampleTr": "Bebek kız kardeşime bak!"
      },
      {
        "en": "son",
        "tr": "erkek evlat / oğul",
        "exampleEn": "He is their son.",
        "exampleTr": "O onların oğlu."
      },
      {
        "en": "daughter",
        "tr": "kız evlat",
        "exampleEn": "She is their daughter.",
        "exampleTr": "O onların kızı."
      },
      {
        "en": "parents",
        "tr": "ebeveynler (anne-baba)",
        "exampleEn": "My parents are at home.",
        "exampleTr": "Anne babam evde."
      },
      {
        "en": "who",
        "tr": "kim?",
        "exampleEn": "Who is that boy?",
        "exampleTr": "Şu çocuk kim?"
      }
    ],
    "listening": [
      {
        "id": "w32-l1",
        "audioText": "Who is she? She is my grandmother.",
        "promptTr": "Fotoğraftaki kişi kimdir?",
        "options": [
          "Grandmother",
          "Aunt",
          "Sister"
        ],
        "correctIndex": 0,
        "explanationTr": "\"grandmother\" büyükanne demektir.",
        "promptEn": "Who is this?"
      },
      {
        "id": "w32-l2",
        "audioText": "This is my uncle. He is very funny.",
        "promptTr": "Tanıtılan kişi kimdir?",
        "options": [
          "Uncle",
          "Cousin",
          "Father"
        ],
        "correctIndex": 0,
        "explanationTr": "\"uncle\" amca veya dayı anlamına gelir.",
        "promptEn": "Who is this person?"
      },
      {
        "id": "w32-l3",
        "audioText": "My cousin Kerem is eleven years old.",
        "promptTr": "Kerem kimin nesidir?",
        "options": [
          "Brother",
          "Cousin",
          "Grandfather"
        ],
        "correctIndex": 1,
        "explanationTr": "\"cousin\" kuzen demektir.",
        "promptEn": "Who is Kerem?"
      },
      {
        "id": "w32-l4",
        "audioText": "Here are my parents: my mom and my dad.",
        "promptTr": "\"parents\" kelimesi kimleri ifade eder?",
        "options": [
          "Mom and dad",
          "Brothers",
          "Grandparents"
        ],
        "correctIndex": 0,
        "explanationTr": "\"parents\" anne ve baba demektir.",
        "promptEn": "Who are parents?"
      },
      {
        "id": "w32-l5",
        "audioText": "She is my baby sister, Maya.",
        "promptTr": "Maya kimdir?",
        "options": [
          "Baby sister",
          "Mother",
          "Aunt"
        ],
        "correctIndex": 0,
        "explanationTr": "\"baby sister\" bebek kız kardeş demektir.",
        "promptEn": "Who is Maya?"
      }
    ],
    "reading": {
      "title": "My Family Album",
      "textEn": "Hello! Look at my family photo album. This is my father, Murat, and this is my mother, Ayşe. Here is my grandfather—he is seventy years old! Next to him is my aunt, Deniz, and my cousin, Mert. We are a big and happy family!",
      "textTr": "Merhaba! Aile fotoğraf albümüme bak. Bu babam Murat ve bu annem Ayşe. İşte dedem; yetmiş yaşında! Onun yanında teyzem Deniz ve kuzenim Mert var. Biz büyük ve mutlu bir aileyiz!",
      "questions": [
        {
          "id": "w32-r1",
          "statementEn": "Murat is the writer’s father.",
          "isTrue": true,
          "explanationTr": "Doğru! \"This is my father, Murat\" diyor."
        },
        {
          "id": "w32-r2",
          "statementEn": "Deniz is the writer’s grandmother.",
          "isTrue": false,
          "explanationTr": "Yanlış! Deniz teyzesi/halasıdır (\"my aunt, Deniz\")."
        },
        {
          "id": "w32-r3",
          "statementEn": "Mert is the writer’s cousin.",
          "isTrue": true,
          "explanationTr": "Doğru! \"my cousin, Mert\" yazıyor."
        },
        {
          "id": "w32-r4",
          "statementEn": "They are a sad family.",
          "isTrue": false,
          "explanationTr": "Yanlış! Büyük ve mutlu bir aile olduklarını (\"happy family\") söylüyor."
        }
      ]
    },
    "writing": [
      {
        "id": "w32-w1",
        "promptTr": "O (erkek) kimdir?",
        "answerEn": "Who is he?",
        "words": [
          "he?",
          "is",
          "Who"
        ],
        "explanationTr": "Erkekler için \"Who is he?\" sorusu sorulur.",
        "promptEn": "Ask who he is."
      },
      {
        "id": "w32-w2",
        "promptTr": "O benim annem.",
        "answerEn": "She is my mother.",
        "words": [
          "mother.",
          "is",
          "my",
          "She"
        ],
        "explanationTr": "Kadınlar için \"She\" zamiri kullanılır.",
        "promptEn": "Make a sentence about mother."
      },
      {
        "id": "w32-w3",
        "promptTr": "Bu benim dedem.",
        "answerEn": "This is my grandfather.",
        "words": [
          "grandfather.",
          "is",
          "This",
          "my"
        ],
        "explanationTr": "Doğru sıra: \"This is my grandfather.\"",
        "promptEn": "Write about grandfather."
      },
      {
        "id": "w32-w4",
        "promptTr": "Ailemi çok seviyorum.",
        "answerEn": "I love my family.",
        "words": [
          "family.",
          "love",
          "I",
          "my"
        ],
        "explanationTr": "Doğru sıra: \"I love my family.\"",
        "promptEn": "Express love for family."
      },
      {
        "id": "w32-w5",
        "promptTr": "O (kız) benim kuzenim.",
        "answerEn": "She is my cousin.",
        "words": [
          "cousin.",
          "my",
          "She",
          "is"
        ],
        "explanationTr": "Doğru sıra: \"She is my cousin.\"",
        "promptEn": "Make a sentence about a cousin."
      }
    ],
    "grammar": [
      {
        "id": "w32-g1",
        "before": "",
        "after": "is she? — She is my aunt.",
        "options": [
          "Who",
          "What",
          "Where"
        ],
        "answer": "Who",
        "translationTr": "O kim? — O benim teyzem.",
        "explanationTr": "Kişi sorarken \"Who\" (Kim) kullanılır."
      },
      {
        "id": "w32-g2",
        "before": "This is my brother.",
        "after": "is eight.",
        "options": [
          "He",
          "She",
          "It"
        ],
        "answer": "He",
        "translationTr": "Bu benim erkek kardeşim. O sekiz yaşında.",
        "explanationTr": "Erkek kardeş için \"He\" zamiri kullanılır."
      },
      {
        "id": "w32-g3",
        "before": "Who is that girl? —",
        "after": "is my sister.",
        "options": [
          "She",
          "He",
          "They"
        ],
        "answer": "She",
        "translationTr": "Şu kız kim? — O benim kız kardeşim.",
        "explanationTr": "Kız/kadınlar için \"She\" kullanılır."
      },
      {
        "id": "w32-g4",
        "before": "My",
        "after": "are my mom and dad.",
        "options": [
          "parents",
          "cousin",
          "uncle"
        ],
        "answer": "parents",
        "translationTr": "Ebeveynlerim annem ve babamdır.",
        "explanationTr": "Anne-baba çoğul olarak \"parents\" olur."
      },
      {
        "id": "w32-g5",
        "before": "This is",
        "after": "family photo.",
        "options": [
          "my",
          "I",
          "me"
        ],
        "answer": "my",
        "translationTr": "Bu benim aile fotoğrafım.",
        "explanationTr": "\"benim\" anlamında iyelik sıfatı \"my\" kullanılır."
      }
    ],
    "speaking": [
      {
        "id": "w32-s1",
        "speakerPromptEn": "Who is he?",
        "speakerPromptTr": "O kim?",
        "options": [
          "He is my grandfather.",
          "It is a pencil.",
          "I am nine."
        ],
        "correctIndex": 0,
        "explanationTr": "\"Who is he?\" sorusuna \"He is my ...\" diye yanıt verilir."
      },
      {
        "id": "w32-s2",
        "speakerPromptEn": "Is she your sister?",
        "speakerPromptTr": "O senin kız kardeşin mi?",
        "options": [
          "No, she is my cousin.",
          "Yes, it is yellow.",
          "Sit down!"
        ],
        "correctIndex": 0,
        "explanationTr": "Kişiyi doğrulamak veya düzeltmek için \"No, she is my cousin.\" uygundur."
      },
      {
        "id": "w32-s3",
        "speakerPromptEn": "How old is your brother?",
        "speakerPromptTr": "Erkek kardeşin kaç yaşında?",
        "options": [
          "He is five years old.",
          "She is my mother.",
          "Good afternoon!"
        ],
        "correctIndex": 0,
        "explanationTr": "Erkek kardeş için \"He is ...\" ile yaş söylenir."
      },
      {
        "id": "w32-s4",
        "speakerPromptEn": "Look! Who is that baby?",
        "speakerPromptTr": "Bak! Şu bebek kim?",
        "options": [
          "That is my baby sister!",
          "I like apples.",
          "Open the door."
        ],
        "correctIndex": 0,
        "explanationTr": "Bebeği aile üyesi olarak tanıtmak uygundur."
      }
    ]
  },
  {
    "unitId": "g3-u3",
    "grade": 3,
    "unitNumber": 3,
    "title": "People I Love",
    "titleTr": "Sevdiğim İnsanlar",
    "grammarFocusTr": "Fiziksel Sıfatlar · Yetenekler (can / can’t)",
    "vocabulary": [
      {
        "en": "tall",
        "tr": "uzun boylu",
        "exampleEn": "My father is tall.",
        "exampleTr": "Babam uzun boyludur."
      },
      {
        "en": "short",
        "tr": "kısa boylu",
        "exampleEn": "My little brother is short.",
        "exampleTr": "Küçük kardeşim kısa boylu."
      },
      {
        "en": "slim",
        "tr": "ince / zayıf",
        "exampleEn": "She is tall and slim.",
        "exampleTr": "O uzun ve zayıftır."
      },
      {
        "en": "fat",
        "tr": "şişman / kilolu",
        "exampleEn": "A fat orange cat.",
        "exampleTr": "Şişman turuncu bir kedi."
      },
      {
        "en": "strong",
        "tr": "güçlü",
        "exampleEn": "Superheroes are strong.",
        "exampleTr": "Süper kahramanlar güçlüdür."
      },
      {
        "en": "weak",
        "tr": "güçsüz / zayıf",
        "exampleEn": "He is not weak.",
        "exampleTr": "O güçsüz değil."
      },
      {
        "en": "young",
        "tr": "genç",
        "exampleEn": "My aunt is young.",
        "exampleTr": "Teyzem gençtir."
      },
      {
        "en": "old",
        "tr": "yaşlı",
        "exampleEn": "My grandpa is old.",
        "exampleTr": "Dedem yaşlıdır."
      },
      {
        "en": "fast",
        "tr": "hızlı",
        "exampleEn": "Ali can run fast.",
        "exampleTr": "Ali hızlı koşabilir."
      },
      {
        "en": "slow",
        "tr": "yavaş",
        "exampleEn": "The turtle is slow.",
        "exampleTr": "Kaplumbağa yavaştır."
      },
      {
        "en": "big",
        "tr": "büyük",
        "exampleEn": "A big blue ball.",
        "exampleTr": "Büyük mavi bir top."
      },
      {
        "en": "small",
        "tr": "küçük",
        "exampleEn": "A small puppy.",
        "exampleTr": "Küçük bir yavru köpek."
      },
      {
        "en": "play the guitar",
        "tr": "gitar çalmak",
        "exampleEn": "She can play the guitar.",
        "exampleTr": "O gitar çalabilir."
      },
      {
        "en": "play the piano",
        "tr": "piyano çalmak",
        "exampleEn": "Can you play the piano?",
        "exampleTr": "Piyano çalabilir misin?"
      },
      {
        "en": "cook",
        "tr": "yemek pişirmek",
        "exampleEn": "My dad can cook well.",
        "exampleTr": "Babam güzel yemek pişirebilir."
      },
      {
        "en": "dive",
        "tr": "dalmak",
        "exampleEn": "He can dive and swim.",
        "exampleTr": "O dalabilir ve yüzebilir."
      }
    ],
    "listening": [
      {
        "id": "w33-l1",
        "audioText": "My uncle is tall and strong.",
        "promptTr": "Amcası nasıl tarif ediliyor?",
        "options": [
          "Tall and strong",
          "Short and old",
          "Young and slow"
        ],
        "correctIndex": 0,
        "explanationTr": "\"tall\" uzun, \"strong\" güçlü demektir.",
        "promptEn": "How is the uncle?"
      },
      {
        "id": "w33-l2",
        "audioText": "She can play the piano very well.",
        "promptTr": "Dinlediğin kişi ne yapabiliyor?",
        "options": [
          "Play the guitar",
          "Play the piano",
          "Cook food"
        ],
        "correctIndex": 1,
        "explanationTr": "\"play the piano\" piyano çalmak demektir.",
        "promptEn": "What can she do?"
      },
      {
        "id": "w33-l3",
        "audioText": "My grandpa is old, but he can run fast.",
        "promptTr": "Dedesi ne yapabiliyor?",
        "options": [
          "Run fast",
          "Fly high",
          "Play guitar"
        ],
        "correctIndex": 0,
        "explanationTr": "\"run fast\" hızlı koşmak demektir.",
        "promptEn": "What can grandpa do?"
      },
      {
        "id": "w33-l4",
        "audioText": "Is she slim? Yes, she is young and slim.",
        "promptTr": "Kız nasıl biridir?",
        "options": [
          "Young and slim",
          "Old and short",
          "Strong and fat"
        ],
        "correctIndex": 0,
        "explanationTr": "\"young and slim\" genç ve ince/zayıf demektir.",
        "promptEn": "What is she like?"
      },
      {
        "id": "w33-l5",
        "audioText": "I can swim, but I can’t dive.",
        "promptTr": "Konuşmacı ne yapamıyor?",
        "options": [
          "Swim",
          "Dive",
          "Run"
        ],
        "correctIndex": 1,
        "explanationTr": "\"can’t dive\" dalamam demektir.",
        "promptEn": "What can't he do?"
      }
    ],
    "reading": {
      "title": "My Super Friends",
      "textEn": "I love my friends! Look at Cem: he is tall and strong. He can play basketball and run very fast. My best friend Eda is short and slim. She can’t play basketball, but she can play the guitar and sing English songs! Everyone has a special talent!",
      "textTr": "Arkadaşlarımı seviyorum! Cem’e bak: uzun ve güçlü. Basketbol oynayabilir ve çok hızlı koşabilir. En iyi arkadaşım Eda kısa ve zayıf. Basketbol oynayamaz ama gitar çalabilir ve İngilizce şarkılar söyleyebilir! Herkesin özel bir yeteneği vardır!",
      "questions": [
        {
          "id": "w33-r1",
          "statementEn": "Cem is short and weak.",
          "isTrue": false,
          "explanationTr": "Yanlış! Cem uzun ve güçlüdür (\"tall and strong\")."
        },
        {
          "id": "w33-r2",
          "statementEn": "Cem can run very fast.",
          "isTrue": true,
          "explanationTr": "Doğru! Cem çok hızlı koşabilir."
        },
        {
          "id": "w33-r3",
          "statementEn": "Eda can play basketball.",
          "isTrue": false,
          "explanationTr": "Yanlış! Metinde Eda’nın basketbol oynayamadığı (\"can’t play basketball\") yazıyor."
        },
        {
          "id": "w33-r4",
          "statementEn": "Eda can play the guitar.",
          "isTrue": true,
          "explanationTr": "Doğru! Eda gitar çalabiliyor ve şarkı söyleyebiliyor."
        }
      ]
    },
    "writing": [
      {
        "id": "w33-w1",
        "promptTr": "Babam uzun boyludur.",
        "answerEn": "My father is tall.",
        "words": [
          "tall.",
          "is",
          "father",
          "My"
        ],
        "explanationTr": "Doğru sıra: \"My father is tall.\"",
        "promptEn": "Describe a tall father."
      },
      {
        "id": "w33-w2",
        "promptTr": "O (kız) gitar çalabilir.",
        "answerEn": "She can play the guitar.",
        "words": [
          "guitar.",
          "play",
          "She",
          "the",
          "can"
        ],
        "explanationTr": "Doğru sıra: \"She can play the guitar.\"",
        "promptEn": "Write what she can play."
      },
      {
        "id": "w33-w3",
        "promptTr": "O (erkek) yüzebilir mi?",
        "answerEn": "Can he swim?",
        "words": [
          "swim?",
          "Can",
          "he"
        ],
        "explanationTr": "Yetenek sorusu: \"Can he swim?\"",
        "promptEn": "Ask if he can swim."
      },
      {
        "id": "w33-w4",
        "promptTr": "Ben hızlı koşamam.",
        "answerEn": "I can’t run fast.",
        "words": [
          "fast.",
          "run",
          "I",
          "can’t"
        ],
        "explanationTr": "Doğru sıra: \"I can’t run fast.\"",
        "promptEn": "Write about not running fast."
      },
      {
        "id": "w33-w5",
        "promptTr": "Kız kardeşim genç ve zayıftır.",
        "answerEn": "My sister is young and slim.",
        "words": [
          "slim.",
          "and",
          "sister",
          "young",
          "is",
          "My"
        ],
        "explanationTr": "Doğru sıra: \"My sister is young and slim.\"",
        "promptEn": "Describe a sister."
      }
    ],
    "grammar": [
      {
        "id": "w33-g1",
        "before": "My brother is very",
        "after": ". He can lift big boxes.",
        "options": [
          "strong",
          "weak",
          "slow"
        ],
        "answer": "strong",
        "translationTr": "Kardeşim çok güçlü. Büyük kutuları kaldırabilir.",
        "explanationTr": "Kutu kaldırabildiği için \"strong\" (güçlü) uygundur."
      },
      {
        "id": "w33-g2",
        "before": "Can your mom cook? — Yes, she",
        "after": ".",
        "options": [
          "can",
          "is",
          "do"
        ],
        "answer": "can",
        "translationTr": "Annen yemek pişirebilir mi? — Evet, pişirebilir.",
        "explanationTr": "\"Can\" ile sorulan soruya \"can\" ile kısa yanıt verilir."
      },
      {
        "id": "w33-g3",
        "before": "Is he old?",
        "after": ", he is young.",
        "options": [
          "No",
          "Yes",
          "Can"
        ],
        "answer": "No",
        "translationTr": "O yaşlı mı? Hayır, o genç.",
        "explanationTr": "\"old\" (yaşlı) ve \"young\" (genç) zıt anlamlıdır."
      },
      {
        "id": "w33-g4",
        "before": "They",
        "after": "play the piano well.",
        "options": [
          "can",
          "are",
          "is"
        ],
        "answer": "can",
        "translationTr": "Onlar güzel piyano çalabilir.",
        "explanationTr": "Yetenek belirtirken fiilden önce \"can\" kullanılır."
      },
      {
        "id": "w33-g5",
        "before": "She is short,",
        "after": "she can jump high!",
        "options": [
          "but",
          "is",
          "am"
        ],
        "answer": "but",
        "translationTr": "O kısa ama yükseğe zıplayabilir!",
        "explanationTr": "Zıtlık bağlarken \"but\" (ama) kullanılır."
      }
    ],
    "speaking": [
      {
        "id": "w33-s1",
        "speakerPromptEn": "Can you play the piano?",
        "speakerPromptTr": "Piyano çalabilir misin?",
        "options": [
          "Yes, I can!",
          "He is my uncle.",
          "I am hungry."
        ],
        "correctIndex": 0,
        "explanationTr": "\"Can you...?\" sorusuna \"Yes, I can!\" veya \"No, I can’t.\" denir."
      },
      {
        "id": "w33-s2",
        "speakerPromptEn": "Is your grandpa young?",
        "speakerPromptTr": "Deden genç mi?",
        "options": [
          "No, he is old.",
          "It is a kite.",
          "Thank you!"
        ],
        "correctIndex": 0,
        "explanationTr": "Dedenin yaşlı olduğunu belirtmek uygundur."
      },
      {
        "id": "w33-s3",
        "speakerPromptEn": "Who can run fast in your family?",
        "speakerPromptTr": "Ailende kim hızlı koşabilir?",
        "options": [
          "My brother can run fast!",
          "It is yellow.",
          "In the kitchen."
        ],
        "correctIndex": 0,
        "explanationTr": "Yetenekli aile bireyini söylemek doğrudur."
      },
      {
        "id": "w33-s4",
        "speakerPromptEn": "Look at that superhero!",
        "speakerPromptTr": "Şu süper kahramana bak!",
        "options": [
          "Wow! He is tall and strong!",
          "Good night!",
          "Twelve books."
        ],
        "correctIndex": 0,
        "explanationTr": "Fiziksel özellik sıfatlarıyla yorum yapmak uygundur."
      }
    ]
  },
  {
    "unitId": "g3-u4",
    "grade": 3,
    "unitNumber": 4,
    "title": "Feelings",
    "titleTr": "Duygular",
    "grammarFocusTr": "How do you feel? · I feel / am ... · Let’s ...",
    "vocabulary": [
      {
        "en": "happy",
        "tr": "mutlu",
        "exampleEn": "I feel happy today.",
        "exampleTr": "Bugün mutlu hissediyorum."
      },
      {
        "en": "sad",
        "tr": "üzgün",
        "exampleEn": "Why are you sad?",
        "exampleTr": "Neden üzgünsün?"
      },
      {
        "en": "angry",
        "tr": "kızgın / sinirli",
        "exampleEn": "Don’t be angry.",
        "exampleTr": "Kızgın olma."
      },
      {
        "en": "tired",
        "tr": "yorgun",
        "exampleEn": "I am tired after school.",
        "exampleTr": "Okuldan sonra yorgunum."
      },
      {
        "en": "hungry",
        "tr": "aç",
        "exampleEn": "Are you hungry? Let’s eat!",
        "exampleTr": "Aç mısın? Hadi yiyelim!"
      },
      {
        "en": "thirsty",
        "tr": "susamış",
        "exampleEn": "I am thirsty. Drink water!",
        "exampleTr": "Susadım. Su iç!"
      },
      {
        "en": "energetic",
        "tr": "enerjik",
        "exampleEn": "I feel energetic!",
        "exampleTr": "Enerjik hissediyorum!"
      },
      {
        "en": "surprised",
        "tr": "şaşırmış",
        "exampleEn": "She is surprised!",
        "exampleTr": "O çok şaşırmış!"
      },
      {
        "en": "scared",
        "tr": "korkmuş",
        "exampleEn": "The little cat is scared.",
        "exampleTr": "Küçük kedi korkmuş."
      },
      {
        "en": "bored",
        "tr": "canı sıkılmış",
        "exampleEn": "I am bored. Let’s play!",
        "exampleTr": "Canım sıkıldı. Hadi oynayalım!"
      },
      {
        "en": "sleepy",
        "tr": "uykulu",
        "exampleEn": "He feels sleepy at night.",
        "exampleTr": "Gece uykulu hissediyor."
      },
      {
        "en": "good",
        "tr": "iyi",
        "exampleEn": "I feel good today.",
        "exampleTr": "Bugün iyi hissediyorum."
      },
      {
        "en": "bad",
        "tr": "kötü",
        "exampleEn": "I feel bad.",
        "exampleTr": "Kötü hissediyorum."
      },
      {
        "en": "great",
        "tr": "harika",
        "exampleEn": "We feel great!",
        "exampleTr": "Harika hissediyoruz!"
      },
      {
        "en": "rest",
        "tr": "dinlenmek",
        "exampleEn": "Let’s rest on the sofa.",
        "exampleTr": "Hadi kanepede dinlenelim."
      },
      {
        "en": "drink",
        "tr": "içmek",
        "exampleEn": "Let’s drink lemonade.",
        "exampleTr": "Hadi limonata içelim."
      }
    ],
    "listening": [
      {
        "id": "w34-l1",
        "audioText": "I am very hungry! Let’s eat pizza.",
        "promptTr": "Konuşmacı nasıl hissediyor?",
        "options": [
          "Hungry",
          "Thirsty",
          "Sleepy"
        ],
        "correctIndex": 0,
        "explanationTr": "\"hungry\" aç demektir.",
        "promptEn": "How does he feel?"
      },
      {
        "id": "w34-l2",
        "audioText": "I feel tired. Let’s go home and rest.",
        "promptTr": "Yorgun olduğu için ne öneriyor?",
        "options": [
          "Rest",
          "Run",
          "Sing"
        ],
        "correctIndex": 0,
        "explanationTr": "\"rest\" dinlenmek demektir.",
        "promptEn": "What does he suggest?"
      },
      {
        "id": "w34-l3",
        "audioText": "Look! She is surprised by the gift.",
        "promptTr": "Hediyeyi görünce nasıl hissediyor?",
        "options": [
          "Angry",
          "Surprised",
          "Sad"
        ],
        "correctIndex": 1,
        "explanationTr": "\"surprised\" şaşırmış demektir.",
        "promptEn": "How does she feel?"
      },
      {
        "id": "w34-l4",
        "audioText": "Are you thirsty? Let’s drink water.",
        "promptTr": "Hangi duygu soruluyor?",
        "options": [
          "Thirst",
          "Boredom",
          "Fear"
        ],
        "correctIndex": 0,
        "explanationTr": "\"thirsty\" susamış anlamına gelir.",
        "promptEn": "What feeling is this?"
      },
      {
        "id": "w34-l5",
        "audioText": "I feel energetic! Let’s dance!",
        "promptTr": "Nasıl hissettiği için dans etmek istiyor?",
        "options": [
          "Energetic",
          "Sleepy",
          "Angry"
        ],
        "correctIndex": 0,
        "explanationTr": "\"energetic\" enerjik demektir.",
        "promptEn": "Why does he dance?"
      }
    ],
    "reading": {
      "title": "A Day of Feelings",
      "textEn": "Today is a busy day! In the morning, I feel energetic and happy, so I walk to school quickly. After sports class, I am thirsty and tired. I drink cool water and eat an apple. At night, I feel sleepy and go to bed early!",
      "textTr": "Bugün yoğun bir gün! Sabah enerjik ve mutlu hissediyorum, bu yüzden okula hızlıca yürüyorum. Spor dersinden sonra susamış ve yorgun oluyorum. Serin su içiyorum ve bir elma yiyorum. Gece uykulu hissediyorum ve erken yatıyorum!",
      "questions": [
        {
          "id": "w34-r1",
          "statementEn": "In the morning, the writer feels energetic and happy.",
          "isTrue": true,
          "explanationTr": "Doğru! Sabah enerjik ve mutlu hissediyor."
        },
        {
          "id": "w34-r2",
          "statementEn": "After sports class, the writer feels angry.",
          "isTrue": false,
          "explanationTr": "Yanlış! Spor dersinden sonra susamış ve yorgun (\"thirsty and tired\") hissediyor."
        },
        {
          "id": "w34-r3",
          "statementEn": "The writer eats an apple and drinks water.",
          "isTrue": true,
          "explanationTr": "Doğru! Serin su içip elma yiyor."
        },
        {
          "id": "w34-r4",
          "statementEn": "At night, the writer feels bored.",
          "isTrue": false,
          "explanationTr": "Yanlış! Gece uykulu (\"sleepy\") hissediyor ve erken yatıyor."
        }
      ]
    },
    "writing": [
      {
        "id": "w34-w1",
        "promptTr": "Nasıl hissediyorsun?",
        "answerEn": "How do you feel?",
        "words": [
          "feel?",
          "do",
          "How",
          "you"
        ],
        "explanationTr": "Soru kalıbı: \"How do you feel?\"",
        "promptEn": "Ask how someone feels."
      },
      {
        "id": "w34-w2",
        "promptTr": "Çok mutlu hissediyorum.",
        "answerEn": "I feel very happy.",
        "words": [
          "happy.",
          "very",
          "I",
          "feel"
        ],
        "explanationTr": "Doğru sıra: \"I feel very happy.\"",
        "promptEn": "Write about feeling happy."
      },
      {
        "id": "w34-w3",
        "promptTr": "Susadım.",
        "answerEn": "I am thirsty.",
        "words": [
          "thirsty.",
          "am",
          "I"
        ],
        "explanationTr": "Doğru sıra: \"I am thirsty.\"",
        "promptEn": "Make a sentence about thirst."
      },
      {
        "id": "w34-w4",
        "promptTr": "Hadi su içelim!",
        "answerEn": "Let’s drink water!",
        "words": [
          "water!",
          "Let’s",
          "drink"
        ],
        "explanationTr": "Doğru sıra: \"Let’s drink water!\"",
        "promptEn": "Suggest drinking water."
      },
      {
        "id": "w34-w5",
        "promptTr": "Canım sıkıldı.",
        "answerEn": "I am bored.",
        "words": [
          "bored.",
          "I",
          "am"
        ],
        "explanationTr": "Doğru sıra: \"I am bored.\"",
        "promptEn": "Write about feeling bored."
      }
    ],
    "grammar": [
      {
        "id": "w34-g1",
        "before": "How",
        "after": "you feel today?",
        "options": [
          "do",
          "are",
          "is"
        ],
        "answer": "do",
        "translationTr": "Bugün nasıl hissediyorsun?",
        "explanationTr": "\"feel\" fiili varken soru \"How do you feel?\" şeklinde sorulur."
      },
      {
        "id": "w34-g2",
        "before": "Are you hungry? —",
        "after": ", I am.",
        "options": [
          "Yes",
          "No",
          "How"
        ],
        "answer": "Yes",
        "translationTr": "Aç mısın? — Evet, açım.",
        "explanationTr": "Olumlu kısa yanıt \"Yes, I am.\" olur."
      },
      {
        "id": "w34-g3",
        "before": "I am sleepy.",
        "after": "go to bed.",
        "options": [
          "Let’s",
          "Do",
          "Am"
        ],
        "answer": "Let’s",
        "translationTr": "Uykum geldi. Hadi yatalım.",
        "explanationTr": "Öneri cümlesi \"Let’s\" ile başlar."
      },
      {
        "id": "w34-g4",
        "before": "She",
        "after": "surprised and happy.",
        "options": [
          "feels",
          "feel",
          "are"
        ],
        "answer": "feels",
        "translationTr": "O şaşırmış ve mutlu hissediyor.",
        "explanationTr": "\"She\" öznesiyle geniş zamanda fiil -s alır: \"feels\"."
      },
      {
        "id": "w34-g5",
        "before": "I am tired.",
        "after": "not energetic.",
        "options": [
          "I’m",
          "He’s",
          "She’s"
        ],
        "answer": "I’m",
        "translationTr": "Yorgunum. Enerjik değilim.",
        "explanationTr": "Birinci tekil şahıs devamında \"I’m\" kullanılır."
      }
    ],
    "speaking": [
      {
        "id": "w34-s1",
        "speakerPromptEn": "How do you feel today?",
        "speakerPromptTr": "Bugün nasıl hissediyorsun?",
        "options": [
          "I feel happy and energetic!",
          "My name is Mert.",
          "Under the table."
        ],
        "correctIndex": 0,
        "explanationTr": "Duygu belirten \"I feel happy and energetic!\" cevabı uygundur."
      },
      {
        "id": "w34-s2",
        "speakerPromptEn": "I am very hungry!",
        "speakerPromptTr": "Çok açım!",
        "options": [
          "Let’s eat a sandwich!",
          "Let’s sleep!",
          "Open the window!"
        ],
        "correctIndex": 0,
        "explanationTr": "Aç olan birine yemek yemeyi önermek mantıklıdır."
      },
      {
        "id": "w34-s3",
        "speakerPromptEn": "I am bored at home.",
        "speakerPromptTr": "Evde canım sıkıldı.",
        "options": [
          "Let’s play a board game!",
          "I am thirsty.",
          "She is my aunt."
        ],
        "correctIndex": 0,
        "explanationTr": "Canı sıkılan arkadaşa oyun önermek uygundur."
      },
      {
        "id": "w34-s4",
        "speakerPromptEn": "Are you tired?",
        "speakerPromptTr": "Yorgun musun?",
        "options": [
          "Yes, I am. Let’s rest!",
          "It is a red ball.",
          "Twenty stars."
        ],
        "correctIndex": 0,
        "explanationTr": "\"Are you...?\" sorusuna \"Yes, I am.\" diye yanıt verilir."
      }
    ]
  },
  {
    "unitId": "g3-u5",
    "grade": 3,
    "unitNumber": 5,
    "title": "Toys and Games",
    "titleTr": "Oyuncaklar ve Oyunlar",
    "grammarFocusTr": "I have got / Have you got ...? · How many ...?",
    "vocabulary": [
      {
        "en": "toy",
        "tr": "oyuncak",
        "exampleEn": "Look at my toy box.",
        "exampleTr": "Oyuncak kutuma bak."
      },
      {
        "en": "teddy bear",
        "tr": "oyuncak ayı",
        "exampleEn": "A brown teddy bear.",
        "exampleTr": "Kahverengi bir oyuncak ayı."
      },
      {
        "en": "doll",
        "tr": "oyuncak bebek",
        "exampleEn": "She has got a doll.",
        "exampleTr": "Onun bir oyuncak bebeği var."
      },
      {
        "en": "ball",
        "tr": "top",
        "exampleEn": "I have got a blue ball.",
        "exampleTr": "Mavi bir topum var."
      },
      {
        "en": "kite",
        "tr": "uçurtma",
        "exampleEn": "Fly a red kite.",
        "exampleTr": "Kırmızı bir uçurtma uçur."
      },
      {
        "en": "toy train",
        "tr": "oyuncak tren",
        "exampleEn": "My toy train is long.",
        "exampleTr": "Oyuncak trenim uzun."
      },
      {
        "en": "plane",
        "tr": "uçak",
        "exampleEn": "A white toy plane.",
        "exampleTr": "Beyaz bir oyuncak uçak."
      },
      {
        "en": "car",
        "tr": "araba",
        "exampleEn": "Three fast toy cars.",
        "exampleTr": "Üç hızlı oyuncak araba."
      },
      {
        "en": "blocks",
        "tr": "oyun blokları / küpler",
        "exampleEn": "Ten colorful blocks.",
        "exampleTr": "On renkli blok."
      },
      {
        "en": "marbles",
        "tr": "misketler",
        "exampleEn": "I have got twelve marbles.",
        "exampleTr": "On iki misketim var."
      },
      {
        "en": "chess",
        "tr": "satranç",
        "exampleEn": "Let’s play chess.",
        "exampleTr": "Hadi satranç oynayalım."
      },
      {
        "en": "puzzle",
        "tr": "yapboz",
        "exampleEn": "Do a big puzzle.",
        "exampleTr": "Büyük bir yapboz yap."
      },
      {
        "en": "board game",
        "tr": "masa oyunu",
        "exampleEn": "A fun board game.",
        "exampleTr": "Eğlenceli bir masa oyunu."
      },
      {
        "en": "computer game",
        "tr": "bilgisayar oyunu",
        "exampleEn": "I like computer games.",
        "exampleTr": "Bilgisayar oyunlarını severim."
      },
      {
        "en": "playing cards",
        "tr": "oyun kartları",
        "exampleEn": "We have playing cards.",
        "exampleTr": "Oyun kartlarımız var."
      },
      {
        "en": "have got",
        "tr": "sahip olmak (var)",
        "exampleEn": "I have got a robot.",
        "exampleTr": "Bir robotum var."
      }
    ],
    "listening": [
      {
        "id": "w35-l1",
        "audioText": "I have got two kites and a teddy bear.",
        "promptTr": "Konuşmacının hangi oyuncakları var?",
        "options": [
          "Two kites and teddy bear",
          "Three cars and puzzle",
          "Marbles and ball"
        ],
        "correctIndex": 0,
        "explanationTr": "\"kites\" uçurtmalar, \"teddy bear\" oyuncak ayı demektir.",
        "promptEn": "What toys has he got?"
      },
      {
        "id": "w35-l2",
        "audioText": "Have you got any marbles?",
        "promptTr": "Soruda ne olup olmadığı soruluyor?",
        "options": [
          "Marbles",
          "Doll",
          "Chess"
        ],
        "correctIndex": 0,
        "explanationTr": "\"marbles\" misketler demektir.",
        "promptEn": "What toy is asked?"
      },
      {
        "id": "w35-l3",
        "audioText": "Look! I have got fifteen colorful blocks.",
        "promptTr": "Kaç tane oyun bloğu var?",
        "options": [
          "12",
          "15",
          "20"
        ],
        "correctIndex": 1,
        "explanationTr": "\"fifteen\" on beş (15) demektir.",
        "promptEn": "How many blocks?"
      },
      {
        "id": "w35-l4",
        "audioText": "Let’s do a puzzle together!",
        "promptTr": "Hangi oyunu oynamayı öneriyor?",
        "options": [
          "Do a puzzle",
          "Computer game",
          "Play with ball"
        ],
        "correctIndex": 0,
        "explanationTr": "\"puzzle\" yapboz demektir.",
        "promptEn": "What game to play?"
      },
      {
        "id": "w35-l5",
        "audioText": "My brother hasn’t got a toy plane.",
        "promptTr": "Erkek kardeşinin nesi yoktur?",
        "options": [
          "Toy plane",
          "Toy train",
          "Game cards"
        ],
        "correctIndex": 0,
        "explanationTr": "\"hasn’t got a toy plane\" oyuncak uçağı yok demektir.",
        "promptEn": "What toy is missing?"
      }
    ],
    "reading": {
      "title": "Kaan’s Toy Shelf",
      "textEn": "Welcome to Kaan’s playroom! He has got a big toy shelf. Look! There are five red toy cars, one green robot, and a brown teddy bear. Kaan has also got a board game and a chess set. He hasn’t got a doll, because his sister Ela has got three dolls!",
      "textTr": "Kaan’ın oyun odasına hoş geldin! Büyük bir oyuncak rafı var. Bak! Beş kırmızı oyuncak araba, bir yeşil robot ve kahverengi bir oyuncak ayı var. Kaan’ın ayrıca bir masa oyunu ve satranç takımı var. Oyuncak bebeği yok çünkü kız kardeşi Ela’nın üç oyuncak bebeği var!",
      "questions": [
        {
          "id": "w35-r1",
          "statementEn": "Kaan has got five red toy cars.",
          "isTrue": true,
          "explanationTr": "Doğru! Beş kırmızı oyuncak arabası var."
        },
        {
          "id": "w35-r2",
          "statementEn": "Kaan has got a blue robot.",
          "isTrue": false,
          "explanationTr": "Yanlış! Robotu yeşil (\"one green robot\")."
        },
        {
          "id": "w35-r3",
          "statementEn": "Kaan has got a chess set.",
          "isTrue": true,
          "explanationTr": "Doğru! Satranç takımı (\"a chess set\") var."
        },
        {
          "id": "w35-r4",
          "statementEn": "Kaan has got three dolls.",
          "isTrue": false,
          "explanationTr": "Yanlış! Üç oyuncak bebeği olan kişi kız kardeşi Ela’dır."
        }
      ]
    },
    "writing": [
      {
        "id": "w35-w1",
        "promptTr": "Bir uçurtmam var.",
        "answerEn": "I have got a kite.",
        "words": [
          "kite.",
          "got",
          "have",
          "I",
          "a"
        ],
        "explanationTr": "Sahiplik cümlesi: \"I have got a kite.\"",
        "promptEn": "Write about having a kite."
      },
      {
        "id": "w35-w2",
        "promptTr": "Oyuncak ayın var mı?",
        "answerEn": "Have you got a teddy bear?",
        "words": [
          "teddy",
          "you",
          "got",
          "Have",
          "a",
          "bear?"
        ],
        "explanationTr": "Soru sırası: \"Have you got a teddy bear?\"",
        "promptEn": "Ask about a teddy bear."
      },
      {
        "id": "w35-w3",
        "promptTr": "Kaç tane topun var?",
        "answerEn": "How many balls have you got?",
        "words": [
          "got?",
          "many",
          "have",
          "How",
          "balls",
          "you"
        ],
        "explanationTr": "Sayı sorma: \"How many balls have you got?\"",
        "promptEn": "Ask about number of balls."
      },
      {
        "id": "w35-w4",
        "promptTr": "Oyuncak arabam yok.",
        "answerEn": "I haven’t got a toy car.",
        "words": [
          "car.",
          "haven’t",
          "I",
          "toy",
          "got",
          "a"
        ],
        "explanationTr": "Olumsuz sahiplik: \"I haven’t got...\"",
        "promptEn": "Write about lacking a toy car."
      },
      {
        "id": "w35-w5",
        "promptTr": "Onun (kız) bir yapbozu var.",
        "answerEn": "She has got a puzzle.",
        "words": [
          "puzzle.",
          "has",
          "a",
          "She",
          "got"
        ],
        "explanationTr": "\"She\" ile \"has got\" kullanılır.",
        "promptEn": "Make a sentence about a puzzle."
      }
    ],
    "grammar": [
      {
        "id": "w35-g1",
        "before": "I",
        "after": "got ten marbles.",
        "options": [
          "have",
          "has",
          "am"
        ],
        "answer": "have",
        "translationTr": "On tane misketim var.",
        "explanationTr": "\"I\" öznesi ile \"have got\" kullanılır."
      },
      {
        "id": "w35-g2",
        "before": "My sister",
        "after": "got a pink doll.",
        "options": [
          "has",
          "have",
          "is"
        ],
        "answer": "has",
        "translationTr": "Kız kardeşimin pembe bir oyuncak bebeği var.",
        "explanationTr": "Tekil üçüncü şahıs (\"My sister / She\") ile \"has got\" kullanılır."
      },
      {
        "id": "w35-g3",
        "before": "",
        "after": "you got a chess set?",
        "options": [
          "Have",
          "Has",
          "Do"
        ],
        "answer": "Have",
        "translationTr": "Satranç takımın var mı?",
        "explanationTr": "\"you\" ile soru sorarken başa \"Have\" gelir."
      },
      {
        "id": "w35-g4",
        "before": "Have you got a kite? — No, I",
        "after": ".",
        "options": [
          "haven’t",
          "hasn’t",
          "don’t"
        ],
        "answer": "haven’t",
        "translationTr": "Uçurtman var mı? — Hayır, yok.",
        "explanationTr": "\"Have you got...?\" sorusuna olumsuz kısa cevap \"No, I haven’t.\" olur."
      },
      {
        "id": "w35-g5",
        "before": "How many",
        "after": "have you got?",
        "options": [
          "blocks",
          "block",
          "a block"
        ],
        "answer": "blocks",
        "translationTr": "Kaç tane bloğun var?",
        "explanationTr": "\"How many\" sonrasında çoğul isim gelir."
      }
    ],
    "speaking": [
      {
        "id": "w35-s1",
        "speakerPromptEn": "Have you got a robot?",
        "speakerPromptTr": "Robotun var mı?",
        "options": [
          "Yes, I have got a blue robot!",
          "I feel tired.",
          "She is my sister."
        ],
        "correctIndex": 0,
        "explanationTr": "Oyuncağın varlığını söylemek uygundur."
      },
      {
        "id": "w35-s2",
        "speakerPromptEn": "How many toy cars have you got?",
        "speakerPromptTr": "Kaç tane oyuncak araban var?",
        "options": [
          "I have got six cars.",
          "Good afternoon!",
          "In the bathroom."
        ],
        "correctIndex": 0,
        "explanationTr": "Sayı vererek yanıtlamak doğrudur."
      },
      {
        "id": "w35-s3",
        "speakerPromptEn": "What color is your teddy bear?",
        "speakerPromptTr": "Oyuncak ayın ne renk?",
        "options": [
          "It is brown.",
          "Yes, I do.",
          "See you soon!"
        ],
        "correctIndex": 0,
        "explanationTr": "Renk bilgisi vermek uygundur."
      },
      {
        "id": "w35-s4",
        "speakerPromptEn": "Let’s play a board game!",
        "speakerPromptTr": "Hadi masa oyunu oynayalım!",
        "options": [
          "Yes! That is fun!",
          "Who is he?",
          "I am hungry."
        ],
        "correctIndex": 0,
        "explanationTr": "Oyun teklifini kabul etmek uygundur."
      }
    ]
  },
  {
    "unitId": "g3-u6",
    "grade": 3,
    "unitNumber": 6,
    "title": "My House",
    "titleTr": "Evim",
    "grammarFocusTr": "Odalar & Eşyalar · Where is the ...? · Is it in the ...?",
    "vocabulary": [
      {
        "en": "house",
        "tr": "ev",
        "exampleEn": "This is my house.",
        "exampleTr": "Bu benim evim."
      },
      {
        "en": "room",
        "tr": "oda",
        "exampleEn": "My house has five rooms.",
        "exampleTr": "Evimde beş oda var."
      },
      {
        "en": "bedroom",
        "tr": "yatak odası",
        "exampleEn": "The bed is in the bedroom.",
        "exampleTr": "Yatak yatak odasındadır."
      },
      {
        "en": "living room",
        "tr": "oturma odası",
        "exampleEn": "We watch TV in the living room.",
        "exampleTr": "Oturma odasında TV izleriz."
      },
      {
        "en": "kitchen",
        "tr": "mutfak",
        "exampleEn": "Mom is in the kitchen.",
        "exampleTr": "Annem mutfakta."
      },
      {
        "en": "bathroom",
        "tr": "banyo",
        "exampleEn": "The soap is in the bathroom.",
        "exampleTr": "Sabun banyodadır."
      },
      {
        "en": "dining room",
        "tr": "yemek odası",
        "exampleEn": "Eat in the dining room.",
        "exampleTr": "Yemek odasında ye."
      },
      {
        "en": "garden",
        "tr": "bahçe",
        "exampleEn": "Flowers are in the garden.",
        "exampleTr": "Çiçekler bahçededir."
      },
      {
        "en": "garage",
        "tr": "garaj",
        "exampleEn": "The car is in the garage.",
        "exampleTr": "Araba garajdadır."
      },
      {
        "en": "bed",
        "tr": "yatak",
        "exampleEn": "My pillow is on the bed.",
        "exampleTr": "Yastığım yatağın üzerinde."
      },
      {
        "en": "sofa",
        "tr": "kanepe",
        "exampleEn": "Sit on the sofa.",
        "exampleTr": "Kanepeye otur."
      },
      {
        "en": "armchair",
        "tr": "koltuk",
        "exampleEn": "Grandpa sits in the armchair.",
        "exampleTr": "Dedem koltukta oturur."
      },
      {
        "en": "fridge",
        "tr": "buzdolabı",
        "exampleEn": "Milk is in the fridge.",
        "exampleTr": "Süt buzdolabındadır."
      },
      {
        "en": "cupboard",
        "tr": "mutfak dolabı",
        "exampleEn": "Cups are in the cupboard.",
        "exampleTr": "Fincanlar dolaptadır."
      },
      {
        "en": "kettle",
        "tr": "su ısıtıcısı",
        "exampleEn": "The kettle is on the table.",
        "exampleTr": "Su ısıtıcısı masanın üzerinde."
      },
      {
        "en": "mirror",
        "tr": "ayna",
        "exampleEn": "Look in the mirror.",
        "exampleTr": "Aynaya bak."
      },
      {
        "en": "shampoo",
        "tr": "şampuan",
        "exampleEn": "Shampoo is in the bathroom.",
        "exampleTr": "Şampuan banyodadır."
      },
      {
        "en": "soap",
        "tr": "sabun",
        "exampleEn": "Wash hands with soap.",
        "exampleTr": "Ellerini sabunla yıka."
      }
    ],
    "listening": [
      {
        "id": "w36-l1",
        "audioText": "The milk and apples are in the fridge.",
        "promptTr": "Süt ve elmalar nerededir?",
        "options": [
          "In the fridge",
          "In the bedroom",
          "In the garage"
        ],
        "correctIndex": 0,
        "explanationTr": "\"fridge\" buzdolabı demektir.",
        "promptEn": "Where are they?"
      },
      {
        "id": "w36-l2",
        "audioText": "Where is the sofa? It is in the living room.",
        "promptTr": "Kanepe hangi odadadır?",
        "options": [
          "In the kitchen",
          "In the living room",
          "In the bathroom"
        ],
        "correctIndex": 1,
        "explanationTr": "\"living room\" oturma odası demektir.",
        "promptEn": "Where is it?"
      },
      {
        "id": "w36-l3",
        "audioText": "The soap and shampoo are in the bathroom.",
        "promptTr": "Sabun ve şampuan nerededir?",
        "options": [
          "In the bathroom",
          "In the garden",
          "In the dining room"
        ],
        "correctIndex": 0,
        "explanationTr": "\"bathroom\" banyo anlamına gelir.",
        "promptEn": "Where is the soap?"
      },
      {
        "id": "w36-l4",
        "audioText": "Dad’s car is in the garage.",
        "promptTr": "Babanın arabası nerededir?",
        "options": [
          "In the garden",
          "In the garage",
          "In the kitchen"
        ],
        "correctIndex": 1,
        "explanationTr": "\"garage\" garaj demektir.",
        "promptEn": "Where is the car?"
      },
      {
        "id": "w36-l5",
        "audioText": "My teddy bear is on the bed in my bedroom.",
        "promptTr": "Oyuncak ayı nerededir?",
        "options": [
          "On the bed",
          "Under the sofa",
          "On the table"
        ],
        "correctIndex": 0,
        "explanationTr": "\"on the bed\" yatağın üzerinde demektir.",
        "promptEn": "Where is the bear?"
      }
    ],
    "reading": {
      "title": "A Tour of My House",
      "textEn": "Hello! Come and see my house! It is a big house with a green garden. Upstairs, there are two bedrooms and a bathroom with a big mirror. Downstairs, we have a bright living room with a red sofa and an armchair. Look in the kitchen: the kettle is on the table, and cold juice is in the fridge!",
      "textTr": "Merhaba! Gel ve evimi gör! Yeşil bahçeli büyük bir ev. Üst katta iki yatak odası ve büyük aynalı bir banyo var. Alt katta kırmızı kanepeli ve koltuklu aydınlık bir oturma odamız var. Mutfağa bak: su ısıtıcısı masanın üzerinde, soğuk meyve suyu ise buzdolabında!",
      "questions": [
        {
          "id": "w36-r1",
          "statementEn": "The house has a green garden.",
          "isTrue": true,
          "explanationTr": "Doğru! Yeşil bir bahçesi (\"green garden\") var."
        },
        {
          "id": "w36-r2",
          "statementEn": "There is a big sofa in the bathroom.",
          "isTrue": false,
          "explanationTr": "Yanlış! Banyoda büyük ayna var; kanepe oturma odasındadır."
        },
        {
          "id": "w36-r3",
          "statementEn": "The kettle is on the table in the kitchen.",
          "isTrue": true,
          "explanationTr": "Doğru! Su ısıtıcısı mutfak masasının üzerinde."
        },
        {
          "id": "w36-r4",
          "statementEn": "There are three bedrooms upstairs.",
          "isTrue": false,
          "explanationTr": "Yanlış! Üst katta iki (\"two\") yatak odası var."
        }
      ]
    },
    "writing": [
      {
        "id": "w36-w1",
        "promptTr": "Buzdolabı nerede?",
        "answerEn": "Where is the fridge?",
        "words": [
          "fridge?",
          "the",
          "is",
          "Where"
        ],
        "explanationTr": "Doğru sıra: \"Where is the fridge?\"",
        "promptEn": "Ask where the fridge is."
      },
      {
        "id": "w36-w2",
        "promptTr": "Kanepe oturma odasında.",
        "answerEn": "The sofa is in the living room.",
        "words": [
          "living",
          "is",
          "The",
          "room.",
          "in",
          "sofa",
          "the"
        ],
        "explanationTr": "Doğru sıra: \"The sofa is in the living room.\"",
        "promptEn": "Write where the sofa is."
      },
      {
        "id": "w36-w3",
        "promptTr": "Yatağın altında mı?",
        "answerEn": "Is it under the bed?",
        "words": [
          "bed?",
          "it",
          "the",
          "Is",
          "under"
        ],
        "explanationTr": "Soru sırası: \"Is it under the bed?\"",
        "promptEn": "Ask if it is down there."
      },
      {
        "id": "w36-w4",
        "promptTr": "Sabun banyodadır.",
        "answerEn": "The soap is in the bathroom.",
        "words": [
          "bathroom.",
          "is",
          "in",
          "The",
          "soap",
          "the"
        ],
        "explanationTr": "Doğru sıra: \"The soap is in the bathroom.\"",
        "promptEn": "Make a sentence about soap."
      },
      {
        "id": "w36-w5",
        "promptTr": "Büyük bir evimiz var.",
        "answerEn": "We have got a big house.",
        "words": [
          "house.",
          "have",
          "big",
          "We",
          "a",
          "got"
        ],
        "explanationTr": "Doğru sıra: \"We have got a big house.\"",
        "promptEn": "Write about your big house."
      }
    ],
    "grammar": [
      {
        "id": "w36-g1",
        "before": "Where",
        "after": "the kettle?",
        "options": [
          "is",
          "are",
          "am"
        ],
        "answer": "is",
        "translationTr": "Su ısıtıcısı nerede?",
        "explanationTr": "Tekil eşyalarla \"is\" kullanılır."
      },
      {
        "id": "w36-g2",
        "before": "The cup is",
        "after": "the table.",
        "options": [
          "on",
          "an",
          "am"
        ],
        "answer": "on",
        "translationTr": "Fincan masanın üzerinde.",
        "explanationTr": "Üstünde anlamında \"on\" kullanılır."
      },
      {
        "id": "w36-g3",
        "before": "Is the shampoo in the kitchen? — No, it",
        "after": ".",
        "options": [
          "isn’t",
          "aren’t",
          "don’t"
        ],
        "answer": "isn’t",
        "translationTr": "Şampuan mutfakta mı? — Hayır, değil.",
        "explanationTr": "\"Is it...?\" sorusuna \"No, it isn’t.\" diye cevap verilir."
      },
      {
        "id": "w36-g4",
        "before": "My car is",
        "after": "the garage.",
        "options": [
          "in",
          "on",
          "under"
        ],
        "answer": "in",
        "translationTr": "Arabam garajın içinde.",
        "explanationTr": "Kapalı mekanın içinde olmak \"in\" ile ifade edilir."
      },
      {
        "id": "w36-g5",
        "before": "It is",
        "after": "armchair.",
        "options": [
          "an",
          "a",
          "are"
        ],
        "answer": "an",
        "translationTr": "Bu bir koltuk.",
        "explanationTr": "\"armchair\" sesli harfle başladığı için \"an\" gelir."
      }
    ],
    "speaking": [
      {
        "id": "w36-s1",
        "speakerPromptEn": "Where is your mother?",
        "speakerPromptTr": "Annen nerede?",
        "options": [
          "She is in the kitchen.",
          "I have got a kite.",
          "He is tall."
        ],
        "correctIndex": 0,
        "explanationTr": "Oda adı belirterek yer söylemek uygundur."
      },
      {
        "id": "w36-s2",
        "speakerPromptEn": "Is the ball under the sofa?",
        "speakerPromptTr": "Top kanepenin altında mı?",
        "options": [
          "Yes, it is!",
          "Good morning!",
          "My name is Ali."
        ],
        "correctIndex": 0,
        "explanationTr": "Onaylamak için \"Yes, it is!\" uygundur."
      },
      {
        "id": "w36-s3",
        "speakerPromptEn": "How many rooms has your house got?",
        "speakerPromptTr": "Evinde kaç oda var?",
        "options": [
          "It has got four rooms.",
          "I am thirsty.",
          "She can swim."
        ],
        "correctIndex": 0,
        "explanationTr": "Oda sayısını söylemek doğrudur."
      },
      {
        "id": "w36-s4",
        "speakerPromptEn": "Where do you sleep?",
        "speakerPromptTr": "Nerede uyursun?",
        "options": [
          "In my bedroom!",
          "In the fridge!",
          "In the garage!"
        ],
        "correctIndex": 0,
        "explanationTr": "Uyuduğumuz yer yatak odası (\"bedroom\") olur."
      }
    ]
  },
  {
    "unitId": "g3-u7",
    "grade": 3,
    "unitNumber": 7,
    "title": "In My City",
    "titleTr": "Şehrimde",
    "grammarFocusTr": "Şehirdeki Yerler · Where is the ...? · I am at the ...",
    "vocabulary": [
      {
        "en": "city",
        "tr": "şehir",
        "exampleEn": "I live in a big city.",
        "exampleTr": "Büyük bir şehirde yaşıyorum."
      },
      {
        "en": "town",
        "tr": "kasaba / ilçe",
        "exampleEn": "Our town is quiet.",
        "exampleTr": "Kasabamız sakindir."
      },
      {
        "en": "village",
        "tr": "köy",
        "exampleEn": "Grandpa lives in a village.",
        "exampleTr": "Dedem bir köyde yaşıyor."
      },
      {
        "en": "school",
        "tr": "okul",
        "exampleEn": "Students are at school.",
        "exampleTr": "Öğrenciler okulda."
      },
      {
        "en": "hospital",
        "tr": "hastane",
        "exampleEn": "Doctors work at the hospital.",
        "exampleTr": "Doktorlar hastanede çalışır."
      },
      {
        "en": "library",
        "tr": "kütüphane",
        "exampleEn": "Read books at the library.",
        "exampleTr": "Kütüphanede kitap oku."
      },
      {
        "en": "museum",
        "tr": "müze",
        "exampleEn": "Let’s visit the museum.",
        "exampleTr": "Hadi müzeyi ziyaret edelim."
      },
      {
        "en": "bank",
        "tr": "banka",
        "exampleEn": "The bank is over there.",
        "exampleTr": "Banka şurada."
      },
      {
        "en": "cinema",
        "tr": "sinema",
        "exampleEn": "We are at the cinema.",
        "exampleTr": "Sinemadayız."
      },
      {
        "en": "zoo",
        "tr": "hayvanat bahçesi",
        "exampleEn": "See lions at the zoo.",
        "exampleTr": "Hayvanat bahçesinde aslanları gör."
      },
      {
        "en": "park",
        "tr": "park",
        "exampleEn": "Play in the park.",
        "exampleTr": "Parkta oyna."
      },
      {
        "en": "cafe",
        "tr": "kafe",
        "exampleEn": "Drink tea at the cafe.",
        "exampleTr": "Kafede çay iç."
      },
      {
        "en": "restaurant",
        "tr": "restoran",
        "exampleEn": "Eat dinner at a restaurant.",
        "exampleTr": "Restoranda akşam yemeği ye."
      },
      {
        "en": "mosque",
        "tr": "cami",
        "exampleEn": "There is a big mosque.",
        "exampleTr": "Büyük bir cami var."
      },
      {
        "en": "market",
        "tr": "market / pazar",
        "exampleEn": "Buy fruit at the market.",
        "exampleTr": "Pazardan meyve al."
      },
      {
        "en": "shopping center",
        "tr": "alışveriş merkezi",
        "exampleEn": "The shopping center is huge.",
        "exampleTr": "Alışveriş merkezi kocaman."
      },
      {
        "en": "post office",
        "tr": "postane",
        "exampleEn": "Send letters at the post office.",
        "exampleTr": "Postaneden mektup gönder."
      }
    ],
    "listening": [
      {
        "id": "w37-l1",
        "audioText": "Where is Ada? She is at the library.",
        "promptTr": "Ada nerededir?",
        "options": [
          "At the library",
          "At the cinema",
          "At the hospital"
        ],
        "correctIndex": 0,
        "explanationTr": "\"library\" kütüphane demektir.",
        "promptEn": "Where is Ada?"
      },
      {
        "id": "w37-l2",
        "audioText": "Look! The museum is over there.",
        "promptTr": "İşaret edilen yer neresidir?",
        "options": [
          "Bank",
          "Museum",
          "Post office"
        ],
        "correctIndex": 1,
        "explanationTr": "\"museum\" müze anlamına gelir.",
        "promptEn": "What place is this?"
      },
      {
        "id": "w37-l3",
        "audioText": "Let’s go to the zoo and see the elephants!",
        "promptTr": "Nereye gitmeyi öneriyor?",
        "options": [
          "To the zoo",
          "To the cafe",
          "To the school"
        ],
        "correctIndex": 0,
        "explanationTr": "\"zoo\" hayvanat bahçesi demektir.",
        "promptEn": "Where do they go?"
      },
      {
        "id": "w37-l4",
        "audioText": "My uncle lives in a green village.",
        "promptTr": "Amcası nerede yaşıyor?",
        "options": [
          "In a big city",
          "In a green village",
          "In a mall"
        ],
        "correctIndex": 1,
        "explanationTr": "\"village\" köy demektir.",
        "promptEn": "Where does he live?"
      },
      {
        "id": "w37-l5",
        "audioText": "Excuse me, where is the hospital?",
        "promptTr": "Konuşmacı hangi binayı soruyor?",
        "options": [
          "Hospital",
          "Restaurant",
          "Park"
        ],
        "correctIndex": 0,
        "explanationTr": "\"hospital\" hastane anlamına gelir.",
        "promptEn": "What building is this?"
      }
    ],
    "reading": {
      "title": "Sunday in My City",
      "textEn": "Welcome to my city! On Sunday morning, my family and I walk downtown. First, we buy fresh apples and oranges at the market. Next, we visit the city museum and look at old toys! In the afternoon, my dad drinks coffee at a cafe while my sister and I read books at the library.",
      "textTr": "Şehrime hoş geldin! Pazar sabahı ailemle şehir merkezinde yürüyoruz. Önce marketten taze elma ve portakal alıyoruz. Sonra şehir müzesini ziyaret edip eski oyuncaklara bakıyoruz! Öğleden sonra babam kafede kahve içerken kız kardeşim ve ben kütüphanede kitap okuyoruz.",
      "questions": [
        {
          "id": "w37-r1",
          "statementEn": "They buy fresh fruit at the market.",
          "isTrue": true,
          "explanationTr": "Doğru! Marketten taze elma ve portakal alıyorlar."
        },
        {
          "id": "w37-r2",
          "statementEn": "They see wild lions at the museum.",
          "isTrue": false,
          "explanationTr": "Yanlış! Müzede eski oyuncaklara (\"old toys\") bakıyorlar."
        },
        {
          "id": "w37-r3",
          "statementEn": "Dad drinks coffee at a cafe.",
          "isTrue": true,
          "explanationTr": "Doğru! Baba kafede kahve içiyor."
        },
        {
          "id": "w37-r4",
          "statementEn": "The children read books at the bank.",
          "isTrue": false,
          "explanationTr": "Yanlış! Kitapları kütüphanede (\"at the library\") okuyorlar."
        }
      ]
    },
    "writing": [
      {
        "id": "w37-w1",
        "promptTr": "Müze nerede?",
        "answerEn": "Where is the museum?",
        "words": [
          "museum?",
          "Where",
          "the",
          "is"
        ],
        "explanationTr": "Yer sorma: \"Where is the museum?\"",
        "promptEn": "Ask where the museum is."
      },
      {
        "id": "w37-w2",
        "promptTr": "Ben kütüphanedeyim.",
        "answerEn": "I am at the library.",
        "words": [
          "library.",
          "at",
          "I",
          "the",
          "am"
        ],
        "explanationTr": "Mekanda bulunma: \"I am at the library.\"",
        "promptEn": "Make a sentence about the library."
      },
      {
        "id": "w37-w3",
        "promptTr": "Şu anda sinemadayız.",
        "answerEn": "We are at the cinema now.",
        "words": [
          "now.",
          "cinema",
          "We",
          "the",
          "at",
          "are"
        ],
        "explanationTr": "Doğru sıra: \"We are at the cinema now.\"",
        "promptEn": "Write about the cinema now."
      },
      {
        "id": "w37-w4",
        "promptTr": "Park şurada.",
        "answerEn": "The park is over there.",
        "words": [
          "there.",
          "park",
          "is",
          "over",
          "The"
        ],
        "explanationTr": "Doğru sıra: \"The park is over there.\"",
        "promptEn": "Say where the park is."
      },
      {
        "id": "w37-w5",
        "promptTr": "Küçük bir kasabada yaşıyorum.",
        "answerEn": "I live in a small town.",
        "words": [
          "town.",
          "a",
          "live",
          "small",
          "in",
          "I"
        ],
        "explanationTr": "Doğru sıra: \"I live in a small town.\"",
        "promptEn": "Write about your small town."
      }
    ],
    "grammar": [
      {
        "id": "w37-g1",
        "before": "Where is Ali? — He is",
        "after": "school.",
        "options": [
          "at",
          "on",
          "under"
        ],
        "answer": "at",
        "translationTr": "Ali nerede? — O okulda.",
        "explanationTr": "Okul, hastane, kütüphane gibi yerlerde \"at\" edatı kullanılır."
      },
      {
        "id": "w37-g2",
        "before": "I’m sorry, I",
        "after": "know where the bank is.",
        "options": [
          "don’t",
          "am not",
          "isn’t"
        ],
        "answer": "don’t",
        "translationTr": "Üzgünüm, bankanın nerede olduğunu bilmiyorum.",
        "explanationTr": "\"know\" fiili ile olumsuzda \"don’t know\" kullanılır."
      },
      {
        "id": "w37-g3",
        "before": "There",
        "after": "a zoo in our city.",
        "options": [
          "is",
          "are",
          "am"
        ],
        "answer": "is",
        "translationTr": "Şehrimizde bir hayvanat bahçesi var.",
        "explanationTr": "Tekil yer için \"There is\" kullanılır."
      },
      {
        "id": "w37-g4",
        "before": "",
        "after": "is the hospital? — Over there.",
        "options": [
          "Where",
          "Who",
          "How"
        ],
        "answer": "Where",
        "translationTr": "Hastane nerede? — Şurada.",
        "explanationTr": "Yer sorarken \"Where\" kullanılır."
      },
      {
        "id": "w37-g5",
        "before": "Let’s go",
        "after": "the shopping center!",
        "options": [
          "to",
          "in",
          "on"
        ],
        "answer": "to",
        "translationTr": "Hadi alışveriş merkezine gidelim!",
        "explanationTr": "Bir yere gitmek \"go to\" kalıbıyla söylenir."
      }
    ],
    "speaking": [
      {
        "id": "w37-s1",
        "speakerPromptEn": "Excuse me, where is the post office?",
        "speakerPromptTr": "Affedersiniz, postane nerede?",
        "options": [
          "Look! It is over there.",
          "I am hungry.",
          "He has got a kite."
        ],
        "correctIndex": 0,
        "explanationTr": "Yer gösterirken \"It is over there.\" denir."
      },
      {
        "id": "w37-s2",
        "speakerPromptEn": "Where are you right now?",
        "speakerPromptTr": "Şu anda neredesin?",
        "options": [
          "I am at the zoo!",
          "I am nine.",
          "She is slim."
        ],
        "correctIndex": 0,
        "explanationTr": "Bulunduğumuz yeri \"I am at the ...\" ile söyleriz."
      },
      {
        "id": "w37-s3",
        "speakerPromptEn": "Are you at the cafe?",
        "speakerPromptTr": "Kafede misin?",
        "options": [
          "No, I am at the restaurant.",
          "Yes, it is yellow.",
          "Touch your head."
        ],
        "correctIndex": 0,
        "explanationTr": "Bulunduğu yeri düzelterek cevap vermek uygundur."
      },
      {
        "id": "w37-s4",
        "speakerPromptEn": "Where can we watch a film?",
        "speakerPromptTr": "Nerede film izleyebiliriz?",
        "options": [
          "At the cinema!",
          "In the fridge!",
          "At the hospital!"
        ],
        "correctIndex": 0,
        "explanationTr": "Film izlenen yer sinemadır (\"At the cinema!\")."
      }
    ]
  },
  {
    "unitId": "g3-u8",
    "grade": 3,
    "unitNumber": 8,
    "title": "Transportation",
    "titleTr": "Ulaşım",
    "grammarFocusTr": "How can I get to ...? · You can go by ... / on foot",
    "vocabulary": [
      {
        "en": "car",
        "tr": "araba",
        "exampleEn": "Go by car.",
        "exampleTr": "Araba ile git."
      },
      {
        "en": "bus",
        "tr": "otobüs",
        "exampleEn": "Take the city bus.",
        "exampleTr": "Şehir otobüsüne bin."
      },
      {
        "en": "train",
        "tr": "tren",
        "exampleEn": "The train is fast.",
        "exampleTr": "Tren hızlıdır."
      },
      {
        "en": "plane",
        "tr": "uçak",
        "exampleEn": "The plane flies high.",
        "exampleTr": "Uçak yüksekten uçar."
      },
      {
        "en": "ship",
        "tr": "gemi",
        "exampleEn": "A big white ship.",
        "exampleTr": "Büyük beyaz bir gemi."
      },
      {
        "en": "boat",
        "tr": "tekne / kayık",
        "exampleEn": "Sail in a boat.",
        "exampleTr": "Tekneyle açıl."
      },
      {
        "en": "bike",
        "tr": "bisiklet",
        "exampleEn": "I go to the park by bike.",
        "exampleTr": "Parka bisikletle giderim."
      },
      {
        "en": "motorcycle",
        "tr": "motosiklet",
        "exampleEn": "Look at the black motorcycle.",
        "exampleTr": "Siyah motosiklete bak."
      },
      {
        "en": "helicopter",
        "tr": "helikopter",
        "exampleEn": "The helicopter is in the sky.",
        "exampleTr": "Helikopter gökyüzünde."
      },
      {
        "en": "truck",
        "tr": "kamyon",
        "exampleEn": "A big red truck.",
        "exampleTr": "Büyük kırmızı bir kamyon."
      },
      {
        "en": "scooter",
        "tr": "skuter",
        "exampleEn": "Ride a scooter.",
        "exampleTr": "Skuter sür."
      },
      {
        "en": "on foot",
        "tr": "yürüyerek / yaya",
        "exampleEn": "I go to school on foot.",
        "exampleTr": "Okula yürüyerek giderim."
      },
      {
        "en": "airport",
        "tr": "havaalanı",
        "exampleEn": "Planes are at the airport.",
        "exampleTr": "Uçaklar havaalanındadır."
      },
      {
        "en": "bus station",
        "tr": "otogar / otobüs terminali",
        "exampleEn": "Wait at the bus station.",
        "exampleTr": "Otobüs terminalinde bekle."
      },
      {
        "en": "train station",
        "tr": "tren garı",
        "exampleEn": "Go to the train station.",
        "exampleTr": "Tren garına git."
      },
      {
        "en": "harbour",
        "tr": "liman",
        "exampleEn": "Ships are at the harbour.",
        "exampleTr": "Gemiler limandadır."
      }
    ],
    "listening": [
      {
        "id": "w38-l1",
        "audioText": "You can go to Izmir by plane.",
        "promptTr": "İzmir’e nasıl gidilebilir?",
        "options": [
          "By plane",
          "By ship",
          "On foot"
        ],
        "correctIndex": 0,
        "explanationTr": "\"by plane\" uçakla demektir.",
        "promptEn": "How do you go?"
      },
      {
        "id": "w38-l2",
        "audioText": "Where is the ship? It is at the harbour.",
        "promptTr": "Gemi nerededir?",
        "options": [
          "At the airport",
          "At the harbour",
          "At the station"
        ],
        "correctIndex": 1,
        "explanationTr": "\"harbour\" liman demektir.",
        "promptEn": "Where is the ship?"
      },
      {
        "id": "w38-l3",
        "audioText": "I go to school on foot every morning.",
        "promptTr": "Konuşmacı okula nasıl gidiyor?",
        "options": [
          "By bus",
          "On foot",
          "By bike"
        ],
        "correctIndex": 1,
        "explanationTr": "\"on foot\" yürüyerek anlamına gelir.",
        "promptEn": "How does he go?"
      },
      {
        "id": "w38-l4",
        "audioText": "Look up! There is a helicopter in the sky.",
        "promptTr": "Gökyüzünde hangi araç var?",
        "options": [
          "Helicopter",
          "Truck",
          "Boat"
        ],
        "correctIndex": 0,
        "explanationTr": "\"helicopter\" helikopter demektir.",
        "promptEn": "What is up there?"
      },
      {
        "id": "w38-l5",
        "audioText": "How can I get to the museum? Take the bus.",
        "promptTr": "Müzeye gitmek için ne öneriliyor?",
        "options": [
          "Take the bus",
          "Take the ship",
          "Ride a motorbike"
        ],
        "correctIndex": 0,
        "explanationTr": "\"Take the bus\" otobüse bin demektir.",
        "promptEn": "How can you go?"
      }
    ],
    "reading": {
      "title": "How Do We Travel?",
      "textEn": "People travel in many ways! My school is near my house, so I go there on foot. My father goes to work by car, and my aunt takes the subway. For holidays, we go to the airport and fly by plane! In the sea, big ships wait at the harbour.",
      "textTr": "İnsanlar pek çok yolla seyahat eder! Okulum evime yakın, bu yüzden oraya yürüyerek gidiyorum. Babam işe arabayla gidiyor, teyzem ise metroya biniyor. Tatillerde havaalanına gidip uçakla uçuyoruz! Denizde ise büyük gemiler limanda bekliyor.",
      "questions": [
        {
          "id": "w38-r1",
          "statementEn": "The writer goes to school by helicopter.",
          "isTrue": false,
          "explanationTr": "Yanlış! Okula yürüyerek (\"on foot\") gidiyor."
        },
        {
          "id": "w38-r2",
          "statementEn": "The writer’s father goes to work by car.",
          "isTrue": true,
          "explanationTr": "Doğru! Babası işe arabayla gidiyor."
        },
        {
          "id": "w38-r3",
          "statementEn": "They fly by plane for holidays.",
          "isTrue": true,
          "explanationTr": "Doğru! Tatillerde uçakla uçuyorlar."
        },
        {
          "id": "w38-r4",
          "statementEn": "Big ships wait at the train station.",
          "isTrue": false,
          "explanationTr": "Yanlış! Büyük gemiler limanda (\"at the harbour\") bekliyor."
        }
      ]
    },
    "writing": [
      {
        "id": "w38-w1",
        "promptTr": "Parka nasıl gidebilirim?",
        "answerEn": "How can I get to the park?",
        "words": [
          "get",
          "the",
          "How",
          "park?",
          "can",
          "I",
          "to"
        ],
        "explanationTr": "Yol sorma kalıbı: \"How can I get to the park?\"",
        "promptEn": "Ask how to reach the park."
      },
      {
        "id": "w38-w2",
        "promptTr": "Otobüsle gidebilirsin.",
        "answerEn": "You can go by bus.",
        "words": [
          "bus.",
          "can",
          "You",
          "by",
          "go"
        ],
        "explanationTr": "Araçla gitmek \"by + araç\" ile söylenir.",
        "promptEn": "Write how to travel by bus."
      },
      {
        "id": "w38-w3",
        "promptTr": "Okula yürüyerek giderim.",
        "answerEn": "I go to school on foot.",
        "words": [
          "foot.",
          "school",
          "to",
          "on",
          "go",
          "I"
        ],
        "explanationTr": "Doğru sıra: \"I go to school on foot.\"",
        "promptEn": "Make a sentence about school walk."
      },
      {
        "id": "w38-w4",
        "promptTr": "Uçak havaalanında.",
        "answerEn": "The plane is at the airport.",
        "words": [
          "airport.",
          "at",
          "The",
          "plane",
          "the",
          "is"
        ],
        "explanationTr": "Doğru sıra: \"The plane is at the airport.\"",
        "promptEn": "Write where the plane is."
      },
      {
        "id": "w38-w5",
        "promptTr": "Gemi denizdedir.",
        "answerEn": "The ship is on the sea.",
        "words": [
          "sea.",
          "is",
          "on",
          "The",
          "ship",
          "the"
        ],
        "explanationTr": "Doğru sıra: \"The ship is on the sea.\"",
        "promptEn": "Make a sentence about the sea ship."
      }
    ],
    "grammar": [
      {
        "id": "w38-g1",
        "before": "I go to Ankara",
        "after": "train.",
        "options": [
          "by",
          "on",
          "at"
        ],
        "answer": "by",
        "translationTr": "Ankara’ya trenle giderim.",
        "explanationTr": "Ulaşım araçlarının önüne \"by\" edatı gelir."
      },
      {
        "id": "w38-g2",
        "before": "She goes to the market",
        "after": "foot.",
        "options": [
          "on",
          "by",
          "in"
        ],
        "answer": "on",
        "translationTr": "O pazara yürüyerek gider.",
        "explanationTr": "\"yürüyerek\" ifadesi istisna olarak \"on foot\" şeklindedir."
      },
      {
        "id": "w38-g3",
        "before": "How can I",
        "after": "to the library?",
        "options": [
          "get",
          "by",
          "on"
        ],
        "answer": "get",
        "translationTr": "Kütüphaneye nasıl ulaşabilirim?",
        "explanationTr": "\"get to\" bir yere ulaşmak/gitmek kalıbıdır."
      },
      {
        "id": "w38-g4",
        "before": "A ship is at the",
        "after": ".",
        "options": [
          "harbour",
          "airport",
          "school"
        ],
        "answer": "harbour",
        "translationTr": "Bir gemi limandadır.",
        "explanationTr": "Gemilerin bulunduğu yer \"harbour\" (liman) olur."
      },
      {
        "id": "w38-g5",
        "before": "You can",
        "after": "the blue bus.",
        "options": [
          "take",
          "fly",
          "sail"
        ],
        "answer": "take",
        "translationTr": "Mavi otobüse binebilirsin.",
        "explanationTr": "Otobüs/trene binmek için \"take\" fiili kullanılır."
      }
    ],
    "speaking": [
      {
        "id": "w38-s1",
        "speakerPromptEn": "How can I get to the city museum?",
        "speakerPromptTr": "Şehir müzesine nasıl gidebilirim?",
        "options": [
          "You can go by bus or bike.",
          "I feel happy.",
          "She is my sister."
        ],
        "correctIndex": 0,
        "explanationTr": "Ulaşım aracı önererek yanıt verilir."
      },
      {
        "id": "w38-s2",
        "speakerPromptEn": "Where is the train?",
        "speakerPromptTr": "Tren nerede?",
        "options": [
          "It is at the train station.",
          "In the fridge.",
          "On the sofa."
        ],
        "correctIndex": 0,
        "explanationTr": "Tren garında (\"at the train station\") olduğu söylenir."
      },
      {
        "id": "w38-s3",
        "speakerPromptEn": "How do you go to school?",
        "speakerPromptTr": "Okula nasıl gidersin?",
        "options": [
          "I go on foot!",
          "I am nine years old.",
          "Ten balloons."
        ],
        "correctIndex": 0,
        "explanationTr": "\"on foot\" veya \"by bus\" ile cevap verilir."
      },
      {
        "id": "w38-s4",
        "speakerPromptEn": "Can a boat fly in the sky?",
        "speakerPromptTr": "Tekne gökyüzünde uçabilir mi?",
        "options": [
          "No, it can’t!",
          "Yes, it is a lemon.",
          "Good night!"
        ],
        "correctIndex": 0,
        "explanationTr": "Tekne suda yüzer, uçamaz: \"No, it can’t!\"."
      }
    ]
  },
  {
    "unitId": "g3-u9",
    "grade": 3,
    "unitNumber": 9,
    "title": "Weather",
    "titleTr": "Hava Durumu",
    "grammarFocusTr": "How is the weather? · It is sunny / rainy / snowy / windy",
    "vocabulary": [
      {
        "en": "weather",
        "tr": "hava durumu",
        "exampleEn": "How is the weather today?",
        "exampleTr": "Bugün hava nasıl?"
      },
      {
        "en": "sunny",
        "tr": "güneşli",
        "exampleEn": "It is sunny and warm.",
        "exampleTr": "Hava güneşli ve ılık."
      },
      {
        "en": "rainy",
        "tr": "yağmurlu",
        "exampleEn": "Take your umbrella, it is rainy.",
        "exampleTr": "Şemsiyeni al, hava yağmurlu."
      },
      {
        "en": "cloudy",
        "tr": "bulutlu",
        "exampleEn": "The sky is cloudy.",
        "exampleTr": "Gökyüzü bulutlu."
      },
      {
        "en": "windy",
        "tr": "rüzgarlı",
        "exampleEn": "Fly a kite! It is windy.",
        "exampleTr": "Uçurtma uçur! Hava rüzgarlı."
      },
      {
        "en": "snowy",
        "tr": "karlı",
        "exampleEn": "It is snowy in winter.",
        "exampleTr": "Kışın hava karlıdır."
      },
      {
        "en": "stormy",
        "tr": "fırtınalı",
        "exampleEn": "Stay home, it is stormy.",
        "exampleTr": "Evde kal, hava fırtınalı."
      },
      {
        "en": "foggy",
        "tr": "sisli",
        "exampleEn": "Drive carefully, it is foggy.",
        "exampleTr": "Dikkatli sür, hava sisli."
      },
      {
        "en": "hot",
        "tr": "sıcak",
        "exampleEn": "August is very hot.",
        "exampleTr": "Ağustos çok sıcaktır."
      },
      {
        "en": "warm",
        "tr": "ılık",
        "exampleEn": "Spring is warm and nice.",
        "exampleTr": "İlkbahar ılık ve güzeldir."
      },
      {
        "en": "cool",
        "tr": "serin",
        "exampleEn": "Autumn evenings are cool.",
        "exampleTr": "Sonbahar akşamları serindir."
      },
      {
        "en": "cold",
        "tr": "soğuk",
        "exampleEn": "It is cold and snowy.",
        "exampleTr": "Hava soğuk ve karlı."
      },
      {
        "en": "freezing",
        "tr": "dondurucu soğuk",
        "exampleEn": "Wear a coat, it is freezing!",
        "exampleTr": "Mont giy, hava dondurucu!"
      },
      {
        "en": "wet",
        "tr": "ıslak / yağışlı",
        "exampleEn": "My shoes are wet.",
        "exampleTr": "Ayakkabılarım ıslak."
      },
      {
        "en": "umbrella",
        "tr": "şemsiye",
        "exampleEn": "Open your blue umbrella.",
        "exampleTr": "Mavi şemsiyeni aç."
      }
    ],
    "listening": [
      {
        "id": "w39-l1",
        "audioText": "How is the weather in Izmir? It is sunny and hot.",
        "promptTr": "İzmir’de hava nasıldır?",
        "options": [
          "Sunny and hot",
          "Snowy and cold",
          "Foggy and windy"
        ],
        "correctIndex": 0,
        "explanationTr": "\"sunny and hot\" güneşli ve sıcak demektir.",
        "promptEn": "How is the weather?"
      },
      {
        "id": "w39-l2",
        "audioText": "It is rainy today. Don’t forget your umbrella!",
        "promptTr": "Hava nasıl olduğu için şemsiye alması söyleniyor?",
        "options": [
          "Rainy",
          "Sunny",
          "Hot"
        ],
        "correctIndex": 0,
        "explanationTr": "\"rainy\" yağmurlu demektir.",
        "promptEn": "Why use an umbrella?"
      },
      {
        "id": "w39-l3",
        "audioText": "Look at the white snow! It is freezing and snowy.",
        "promptTr": "Hava durumu nasıl tarif ediliyor?",
        "options": [
          "Freezing and snowy",
          "Warm and cloudy",
          "Cool and windy"
        ],
        "correctIndex": 0,
        "explanationTr": "\"freezing and snowy\" dondurucu ve karlı demektir.",
        "promptEn": "How is the day?"
      },
      {
        "id": "w39-l4",
        "audioText": "It is windy! Let’s fly our kites.",
        "promptTr": "Hava nasıl olduğu için uçurtma uçurmak istiyorlar?",
        "options": [
          "Fly kites",
          "Swim outside",
          "Make a snowman"
        ],
        "correctIndex": 0,
        "explanationTr": "\"windy\" rüzgarlı demektir.",
        "promptEn": "What can they do?"
      },
      {
        "id": "w39-l5",
        "audioText": "In autumn, the weather is cool and cloudy.",
        "promptTr": "Sonbaharda hava nasıldır?",
        "options": [
          "Cool and cloudy",
          "Hot and sunny",
          "Snowy and stormy"
        ],
        "correctIndex": 0,
        "explanationTr": "\"cool and cloudy\" serin ve bulutlu anlamına gelir.",
        "promptEn": "How is autumn weather?"
      }
    ],
    "reading": {
      "title": "Weather Around Turkey",
      "textEn": "Let’s check the weather across Turkey today! In Antalya, it is sunny and hot, so people wear sunglasses and hats. In Rize, it is rainy and wet—everyone carries an umbrella! In Kars, it is snowy and freezing, so children make a big snowman!",
      "textTr": "Bugün Türkiye genelinde hava durumuna bakalım! Antalya’da hava güneşli ve sıcak, bu yüzden insanlar güneş gözlüğü ve şapka takıyor. Rize’de yağmurlu ve ıslak—herkes şemsiye taşıyor! Kars’ta ise karlı ve dondurucu, bu yüzden çocuklar büyük bir kardan adam yapıyor!",
      "questions": [
        {
          "id": "w39-r1",
          "statementEn": "In Antalya, the weather is snowy.",
          "isTrue": false,
          "explanationTr": "Yanlış! Antalya’da hava güneşli ve sıcak (\"sunny and hot\")."
        },
        {
          "id": "w39-r2",
          "statementEn": "People in Rize carry umbrellas because it is rainy.",
          "isTrue": true,
          "explanationTr": "Doğru! Rize yağmurlu olduğu için herkes şemsiye taşıyor."
        },
        {
          "id": "w39-r3",
          "statementEn": "In Kars, it is freezing and snowy.",
          "isTrue": true,
          "explanationTr": "Doğru! Kars’ta hava karlı ve dondurucu."
        },
        {
          "id": "w39-r4",
          "statementEn": "Children in Antalya make a snowman.",
          "isTrue": false,
          "explanationTr": "Yanlış! Kardan adam yapan çocuklar Kars’tadır."
        }
      ]
    },
    "writing": [
      {
        "id": "w39-w1",
        "promptTr": "Bugün hava nasıl?",
        "answerEn": "How is the weather today?",
        "words": [
          "today?",
          "weather",
          "is",
          "How",
          "the"
        ],
        "explanationTr": "Hava durumu sorusu: \"How is the weather today?\"",
        "promptEn": "Ask about today weather."
      },
      {
        "id": "w39-w2",
        "promptTr": "Hava güneşli ve ılık.",
        "answerEn": "It is sunny and warm.",
        "words": [
          "warm.",
          "sunny",
          "is",
          "It",
          "and"
        ],
        "explanationTr": "Doğru sıra: \"It is sunny and warm.\"",
        "promptEn": "Write about a sunny warm day."
      },
      {
        "id": "w39-w3",
        "promptTr": "Şemsiyeni al.",
        "answerEn": "Take your umbrella.",
        "words": [
          "umbrella.",
          "your",
          "Take"
        ],
        "explanationTr": "Doğru sıra: \"Take your umbrella.\"",
        "promptEn": "Tell someone to take an umbrella."
      },
      {
        "id": "w39-w4",
        "promptTr": "Hava rüzgarlı ve serin.",
        "answerEn": "It is windy and cool.",
        "words": [
          "cool.",
          "windy",
          "and",
          "is",
          "It"
        ],
        "explanationTr": "Doğru sıra: \"It is windy and cool.\"",
        "promptEn": "Describe wind and cool air."
      },
      {
        "id": "w39-w5",
        "promptTr": "Dışarısı dondurucu soğuk.",
        "answerEn": "It is freezing outside.",
        "words": [
          "outside.",
          "freezing",
          "is",
          "It"
        ],
        "explanationTr": "Doğru sıra: \"It is freezing outside.\"",
        "promptEn": "Write about the cold outside."
      }
    ],
    "grammar": [
      {
        "id": "w39-g1",
        "before": "",
        "after": "is the weather in Ankara?",
        "options": [
          "How",
          "Who",
          "Where"
        ],
        "answer": "How",
        "translationTr": "Ankara’da hava nasıl?",
        "explanationTr": "Hava durumunu sorarken \"How is the weather?\" denir."
      },
      {
        "id": "w39-g2",
        "before": "It is rainy.",
        "after": "your umbrella!",
        "options": [
          "Take",
          "Eat",
          "Swim"
        ],
        "answer": "Take",
        "translationTr": "Hava yağmurlu. Şemsiyeni al!",
        "explanationTr": "Yağmurda \"Take your umbrella\" (Şemsiyeni al) denir."
      },
      {
        "id": "w39-g3",
        "before": "Is it hot today? — No, it is",
        "after": ".",
        "options": [
          "cold",
          "sunny",
          "warm"
        ],
        "answer": "cold",
        "translationTr": "Bugün hava sıcak mı? — Hayır, soğuk.",
        "explanationTr": "Sıcağın zıttı \"cold\" (soğuk) olur."
      },
      {
        "id": "w39-g4",
        "before": "It",
        "after": "cloudy and windy.",
        "options": [
          "is",
          "are",
          "am"
        ],
        "answer": "is",
        "translationTr": "Hava bulutlu ve rüzgarlı.",
        "explanationTr": "Hava durumunu söylerken \"It is...\" kullanılır."
      },
      {
        "id": "w39-g5",
        "before": "Let’s fly a kite! It is",
        "after": ".",
        "options": [
          "windy",
          "rainy",
          "freezing"
        ],
        "answer": "windy",
        "translationTr": "Hadi uçurtma uçuralım! Hava rüzgarlı.",
        "explanationTr": "Uçurtma uçurmak için rüzgarlı (\"windy\") hava gerekir."
      }
    ],
    "speaking": [
      {
        "id": "w39-s1",
        "speakerPromptEn": "How is the weather today?",
        "speakerPromptTr": "Bugün hava nasıl?",
        "options": [
          "It is sunny and warm!",
          "I am at the zoo.",
          "He is my uncle."
        ],
        "correctIndex": 0,
        "explanationTr": "Hava durumunu belirten cümle uygundur."
      },
      {
        "id": "w39-s2",
        "speakerPromptEn": "It is raining outside!",
        "speakerPromptTr": "Dışarıda yağmur yağıyor!",
        "options": [
          "Let’s take our umbrellas!",
          "Let’s eat ice cream in the snow!",
          "Stand up!"
        ],
        "correctIndex": 0,
        "explanationTr": "Yağmura karşı şemsiye almayı önermek uygundur."
      },
      {
        "id": "w39-s3",
        "speakerPromptEn": "Is it snowy in summer?",
        "speakerPromptTr": "Yazın hava karlı mıdır?",
        "options": [
          "No, it is hot and sunny!",
          "Yes, it is freezing!",
          "By plane."
        ],
        "correctIndex": 0,
        "explanationTr": "Yaz mevsimi sıcak ve güneşli olur."
      },
      {
        "id": "w39-s4",
        "speakerPromptEn": "It is cold! What should I wear?",
        "speakerPromptTr": "Hava soğuk! Ne giymeliyim?",
        "options": [
          "Wear your warm coat!",
          "Open the window!",
          "Color it pink."
        ],
        "correctIndex": 0,
        "explanationTr": "Soğukta kalın mont giymek tavsiye edilir."
      }
    ]
  },
  {
    "unitId": "g3-u10",
    "grade": 3,
    "unitNumber": 10,
    "title": "Nature",
    "titleTr": "Doğa",
    "grammarFocusTr": "Doğa Unsurları · I love ... / I dislike ... · There are ...",
    "vocabulary": [
      {
        "en": "nature",
        "tr": "doğa",
        "exampleEn": "I love nature!",
        "exampleTr": "Doğayı çok seviyorum!"
      },
      {
        "en": "forest",
        "tr": "orman",
        "exampleEn": "Bears live in the forest.",
        "exampleTr": "Ayılar ormanda yaşar."
      },
      {
        "en": "mountain",
        "tr": "dağ",
        "exampleEn": "Look at the high mountain.",
        "exampleTr": "Yüksek dağa bak."
      },
      {
        "en": "sea",
        "tr": "deniz",
        "exampleEn": "Whales swim in the sea.",
        "exampleTr": "Balinalar denizde yüzer."
      },
      {
        "en": "lake",
        "tr": "göl",
        "exampleEn": "Ducks are on the lake.",
        "exampleTr": "Ördekler göldedir."
      },
      {
        "en": "river",
        "tr": "nehir / ırmak",
        "exampleEn": "A long blue river.",
        "exampleTr": "Uzun mavi bir nehir."
      },
      {
        "en": "tree",
        "tr": "ağaç",
        "exampleEn": "Plant a green tree.",
        "exampleTr": "Yeşil bir ağaç dik."
      },
      {
        "en": "flower",
        "tr": "çiçek",
        "exampleEn": "Red and yellow flowers.",
        "exampleTr": "Kırmızı ve sarı çiçekler."
      },
      {
        "en": "bee",
        "tr": "arı",
        "exampleEn": "The bee loves flowers.",
        "exampleTr": "Arı çiçekleri sever."
      },
      {
        "en": "butterfly",
        "tr": "kelebek",
        "exampleEn": "A colorful butterfly.",
        "exampleTr": "Renkli bir kelebek."
      },
      {
        "en": "ladybird",
        "tr": "uğur böceği",
        "exampleEn": "The ladybird is red and black.",
        "exampleTr": "Uğur böceği kırmızı ve siyahtır."
      },
      {
        "en": "frog",
        "tr": "kurbağa",
        "exampleEn": "A green frog near the lake.",
        "exampleTr": "Göl kenarında yeşil bir kurbağa."
      },
      {
        "en": "dolphin",
        "tr": "yunus",
        "exampleEn": "Dolphins are friendly.",
        "exampleTr": "Yunuslar dost canlısıdır."
      },
      {
        "en": "whale",
        "tr": "balina",
        "exampleEn": "The whale is huge!",
        "exampleTr": "Balina kocaman!"
      },
      {
        "en": "shark",
        "tr": "köpek balığı",
        "exampleEn": "I don’t like sharks.",
        "exampleTr": "Köpek balıklarını sevmem."
      },
      {
        "en": "seagull",
        "tr": "martı",
        "exampleEn": "White seagulls fly over the sea.",
        "exampleTr": "Beyaz martılar denizin üstünde uçar."
      },
      {
        "en": "pigeon",
        "tr": "güvercin",
        "exampleEn": "Pigeons are in the park.",
        "exampleTr": "Güvercinler parktadır."
      },
      {
        "en": "bear",
        "tr": "ayı",
        "exampleEn": "A brown bear in the forest.",
        "exampleTr": "Ormanda kahverengi bir ayı."
      }
    ],
    "listening": [
      {
        "id": "w310-l1",
        "audioText": "I love dolphins and whales, but I dislike sharks.",
        "promptTr": "Konuşmacı hangi deniz canlısını sevmiyor?",
        "options": [
          "Dolphins",
          "Whales",
          "Sharks"
        ],
        "correctIndex": 2,
        "explanationTr": "\"dislike sharks\" köpek balıklarını sevmem demektir.",
        "promptEn": "What does he dislike?"
      },
      {
        "id": "w310-l2",
        "audioText": "Look! Two colorful butterflies are on the flowers.",
        "promptTr": "Çiçeklerin üzerinde ne var?",
        "options": [
          "Butterflies",
          "Frogs",
          "Seagulls"
        ],
        "correctIndex": 0,
        "explanationTr": "\"butterflies\" kelebekler demektir.",
        "promptEn": "What is on flowers?"
      },
      {
        "id": "w310-l3",
        "audioText": "There are three frogs in the lake.",
        "promptTr": "Kurbağalar nerededir?",
        "options": [
          "On the mountain",
          "In the lake",
          "In the forest"
        ],
        "correctIndex": 1,
        "explanationTr": "\"in the lake\" gölde demektir.",
        "promptEn": "Where are the frogs?"
      },
      {
        "id": "w310-l4",
        "audioText": "A big brown bear lives in the forest.",
        "promptTr": "Ayı nerede yaşıyor?",
        "options": [
          "In the forest",
          "In the sea",
          "In the river"
        ],
        "correctIndex": 0,
        "explanationTr": "\"forest\" orman demektir.",
        "promptEn": "Where does it live?"
      },
      {
        "id": "w310-l5",
        "audioText": "Look at the red and black ladybird on the leaf!",
        "promptTr": "Yaprağın üstündeki böcek hangisidir?",
        "options": [
          "Bee",
          "Ladybird",
          "Dove"
        ],
        "correctIndex": 1,
        "explanationTr": "\"ladybird\" uğur böceği demektir.",
        "promptEn": "What bug is this?"
      }
    ],
    "reading": {
      "title": "Amazing Nature!",
      "textEn": "I love nature! Last weekend, my family and I visited a green forest near a blue lake. We saw colorful butterflies, busy bees, and red ladybirds on the flowers. Three green frogs jumped into the water! There were no sharks in the lake, only small fish and happy ducks!",
      "textTr": "Doğayı çok seviyorum! Geçen hafta sonu ailemle mavi bir gölün yakınındaki yeşil bir ormanı ziyaret ettik. Çiçeklerin üzerinde renkli kelebekler, çalışkan arılar ve kırmızı uğur böcekleri gördük. Üç yeşil kurbağa suya atladı! Gölde hiç köpek balığı yoktu, sadece küçük balıklar ve mutlu ördekler vardı!",
      "questions": [
        {
          "id": "w310-r1",
          "statementEn": "The family visited a green forest near a lake.",
          "isTrue": true,
          "explanationTr": "Doğru! Göl yakınındaki yeşil bir ormanı ziyaret ettiler."
        },
        {
          "id": "w310-r2",
          "statementEn": "They saw five whales in the lake.",
          "isTrue": false,
          "explanationTr": "Yanlış! Gölde balina değil, küçük balıklar ve ördekler vardı."
        },
        {
          "id": "w310-r3",
          "statementEn": "Three green frogs jumped into the water.",
          "isTrue": true,
          "explanationTr": "Doğru! Üç yeşil kurbağa suya atladı."
        },
        {
          "id": "w310-r4",
          "statementEn": "There were bees and butterflies on the flowers.",
          "isTrue": true,
          "explanationTr": "Doğru! Çiçeklerin üstünde arılar ve kelebekler vardı."
        }
      ]
    },
    "writing": [
      {
        "id": "w310-w1",
        "promptTr": "Doğayı severim.",
        "answerEn": "I love nature.",
        "words": [
          "nature.",
          "love",
          "I"
        ],
        "explanationTr": "Doğru sıra: \"I love nature.\"",
        "promptEn": "Make a sentence about loving nature."
      },
      {
        "id": "w310-w2",
        "promptTr": "Köpek balıklarını sevmem.",
        "answerEn": "I dislike sharks.",
        "words": [
          "sharks.",
          "I",
          "dislike"
        ],
        "explanationTr": "Doğru sıra: \"I dislike sharks.\"",
        "promptEn": "Write about animals you dislike."
      },
      {
        "id": "w310-w3",
        "promptTr": "Ormanda ayılar var.",
        "answerEn": "There are bears in the forest.",
        "words": [
          "forest.",
          "bears",
          "are",
          "in",
          "There",
          "the"
        ],
        "explanationTr": "Doğru sıra: \"There are bears in the forest.\"",
        "promptEn": "Write about forest bears."
      },
      {
        "id": "w310-w4",
        "promptTr": "Yunuslar denizde yüzer.",
        "answerEn": "Dolphins swim in the sea.",
        "words": [
          "sea.",
          "swim",
          "the",
          "Dolphins",
          "in"
        ],
        "explanationTr": "Doğru sıra: \"Dolphins swim in the sea.\"",
        "promptEn": "Make a sentence about sea dolphins."
      },
      {
        "id": "w310-w5",
        "promptTr": "Bu mavi bir kelebek.",
        "answerEn": "This is a blue butterfly.",
        "words": [
          "butterfly.",
          "blue",
          "a",
          "is",
          "This"
        ],
        "explanationTr": "Doğru sıra: \"This is a blue butterfly.\"",
        "promptEn": "Describe a blue butterfly."
      }
    ],
    "grammar": [
      {
        "id": "w310-g1",
        "before": "There",
        "after": "five dolphins in the sea.",
        "options": [
          "are",
          "is",
          "am"
        ],
        "answer": "are",
        "translationTr": "Denizde beş yunus var.",
        "explanationTr": "Çoğul hayvanlarda \"There are\" kullanılır."
      },
      {
        "id": "w310-g2",
        "before": "Are there whales in the river? — No, there",
        "after": ".",
        "options": [
          "aren’t",
          "isn’t",
          "don’t"
        ],
        "answer": "aren’t",
        "translationTr": "Nehirde balinalar var mı? — Hayır, yok.",
        "explanationTr": "\"Are there...?\" sorusuna olumsuz cevap \"No, there aren’t.\" olur."
      },
      {
        "id": "w310-g3",
        "before": "I",
        "after": "bees, but I love ladybirds.",
        "options": [
          "dislike",
          "can",
          "am"
        ],
        "answer": "dislike",
        "translationTr": "Arıları sevmem ama uğur böceklerini severim.",
        "explanationTr": "Zıtlıkta \"dislike\" (sevmemek) uygundur."
      },
      {
        "id": "w310-g4",
        "before": "Bees fly near",
        "after": ".",
        "options": [
          "flowers",
          "whales",
          "sharks"
        ],
        "answer": "flowers",
        "translationTr": "Arılar çiçeklerin yakınında uçar.",
        "explanationTr": "Arılarla uyumlu kelime \"flowers\" (çiçekler) olur."
      },
      {
        "id": "w310-g5",
        "before": "There",
        "after": "one big mountain over there.",
        "options": [
          "is",
          "are",
          "am"
        ],
        "answer": "is",
        "translationTr": "Şurada bir tane büyük dağ var.",
        "explanationTr": "Tekil doğa unsuru için \"There is\" kullanılır."
      }
    ],
    "speaking": [
      {
        "id": "w310-s1",
        "speakerPromptEn": "Do you like dolphins?",
        "speakerPromptTr": "Yunusları sever misin?",
        "options": [
          "Yes, I love dolphins!",
          "It is snowy today.",
          "My name is Can."
        ],
        "correctIndex": 0,
        "explanationTr": "Hayvan sevgisini ifade etmek uygundur."
      },
      {
        "id": "w310-s2",
        "speakerPromptEn": "Where do bears live?",
        "speakerPromptTr": "Ayılar nerede yaşar?",
        "options": [
          "In the forest and mountains!",
          "In the fridge!",
          "At the post office!"
        ],
        "correctIndex": 0,
        "explanationTr": "Ayıların yaşam alanı orman ve dağlardır."
      },
      {
        "id": "w310-s3",
        "speakerPromptEn": "Are there bees in the garden?",
        "speakerPromptTr": "Bahçede arılar var mı?",
        "options": [
          "Yes, there are!",
          "I am ten years old.",
          "By train."
        ],
        "correctIndex": 0,
        "explanationTr": "\"Are there...?\" sorusuna \"Yes, there are!\" denir."
      },
      {
        "id": "w310-s4",
        "speakerPromptEn": "What color is a ladybird?",
        "speakerPromptTr": "Uğur böceği ne renktir?",
        "options": [
          "It is red and black!",
          "It is in the kitchen.",
          "Thank you!"
        ],
        "correctIndex": 0,
        "explanationTr": "Uğur böceğinin rengi kırmızı ve siyahtır."
      }
    ]
  }
];
