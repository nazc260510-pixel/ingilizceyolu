import type { GradeLevel, GradeMeta, UnitMeta } from '@/src/types/curriculum';

export const GRADES_META: GradeMeta[] = [
  {
    grade: 2,
    title: '2. Sınıf',
    stage: 'İlkokul · Başlangıç',
    description: 'Temel kelimeler, selamlaşma, sayılar, renkler ve sevimli hayvanlar.',
    accentHex: '#059669',
    accentSoft: 'bg-emerald-50',
    accentText: 'text-emerald-700',
    accentBorder: 'border-emerald-200',
    buttonBg: 'bg-emerald-600',
    buttonHover: 'hover:bg-emerald-700',
    iconName: 'sprout',
  },
  {
    grade: 3,
    title: '3. Sınıf',
    stage: 'İlkokul · Keşif',
    description: 'Aile, duygular, oyuncaklar, evimiz, şehrimiz ve hava durumu.',
    accentHex: '#0284C7',
    accentSoft: 'bg-sky-50',
    accentText: 'text-sky-700',
    accentBorder: 'border-sky-200',
    buttonBg: 'bg-sky-600',
    buttonHover: 'hover:bg-sky-700',
    iconName: 'compass',
  },
  {
    grade: 4,
    title: '4. Sınıf',
    stage: 'İlkokul · Gelişim',
    description: 'Sınıf kuralları, ülkeler, günlük rutin, bilim, meslekler ve kıyafetler.',
    accentHex: '#D97706',
    accentSoft: 'bg-amber-50',
    accentText: 'text-amber-700',
    accentBorder: 'border-amber-200',
    buttonBg: 'bg-amber-600',
    buttonHover: 'hover:bg-amber-700',
    iconName: 'sun',
  },
  {
    grade: 5,
    title: '5. Sınıf',
    stage: 'Ortaokul · Geçiş',
    description: 'Kendini tanıtma, kasabam, hobiler, sağlık, filmler ve bayramlar.',
    accentHex: '#E11D48',
    accentSoft: 'bg-rose-50',
    accentText: 'text-rose-700',
    accentBorder: 'border-rose-200',
    buttonBg: 'bg-rose-600',
    buttonHover: 'hover:bg-rose-700',
    iconName: 'rocket',
  },
  {
    grade: 6,
    title: '6. Sınıf',
    stage: 'Ortaokul · İlerleme',
    description: 'Günlük yaşam, kahvaltı, şehir hayatı, meslekler, tatiller ve çevre.',
    accentHex: '#4F46E5',
    accentSoft: 'bg-indigo-50',
    accentText: 'text-indigo-700',
    accentBorder: 'border-indigo-200',
    buttonBg: 'bg-indigo-600',
    buttonHover: 'hover:bg-indigo-700',
    iconName: 'bookOpen',
  },
  {
    grade: 7,
    title: '7. Sınıf',
    stage: 'Ortaokul · Ustalık',
    description: 'Dış görünüş, sporlar, biyografiler, doğa, hayaller ve gezegenler.',
    accentHex: '#0D9488',
    accentSoft: 'bg-teal-50',
    accentText: 'text-teal-700',
    accentBorder: 'border-teal-200',
    buttonBg: 'bg-teal-600',
    buttonHover: 'hover:bg-teal-700',
    iconName: 'globe',
  },
  {
    grade: 8,
    title: '8. Sınıf',
    stage: 'LGS Hazırlık',
    description: 'Arkadaşlık, genç yaşamı, mutfak, teknoloji, bilim ve LGS tarzı sorular.',
    accentHex: '#EA580C',
    accentSoft: 'bg-orange-50',
    accentText: 'text-orange-700',
    accentBorder: 'border-orange-200',
    buttonBg: 'bg-orange-600',
    buttonHover: 'hover:bg-orange-700',
    iconName: 'graduationCap',
  },
];

export const ALL_UNITS_META: UnitMeta[] = [
  // 2. Sınıf
  { id: 'g2-u1', grade: 2, unitNumber: 1, title: 'Words', titleTr: 'Kelimeler', topicFocus: 'Tanıdık kelimeler ve basit eşleştirmeler' },
  { id: 'g2-u2', grade: 2, unitNumber: 2, title: 'Friends', titleTr: 'Arkadaşlar', topicFocus: 'Selamlaşma, hal hatır sorma ve tanışma' },
  { id: 'g2-u3', grade: 2, unitNumber: 3, title: 'In the Classroom', titleTr: 'Sınıfta', topicFocus: 'Basit sınıf yönergeleri ve nesneler' },
  { id: 'g2-u4', grade: 2, unitNumber: 4, title: 'Numbers', titleTr: 'Sayılar', topicFocus: '1-10 arası sayılar ve yaş sorma' },
  { id: 'g2-u5', grade: 2, unitNumber: 5, title: 'Colors', titleTr: 'Renkler', topicFocus: 'Temel renkler ve sevdiğimiz renkler' },
  { id: 'g2-u6', grade: 2, unitNumber: 6, title: 'At the Playground', titleTr: 'Oyun Parkında', topicFocus: 'Oyun davetleri ve basit eylemler' },
  { id: 'g2-u7', grade: 2, unitNumber: 7, title: 'Body Parts', titleTr: 'Vücudumuz', topicFocus: 'Vücudun bölümlerini tanıma' },
  { id: 'g2-u8', grade: 2, unitNumber: 8, title: 'Pets', titleTr: 'Evcil Hayvanlar', topicFocus: 'Evcil hayvanlar ve yer edatları' },
  { id: 'g2-u9', grade: 2, unitNumber: 9, title: 'Fruits', titleTr: 'Meyveler', topicFocus: 'Meyveler ve beğeniler (I like / don’t like)' },
  { id: 'g2-u10', grade: 2, unitNumber: 10, title: 'Animals', titleTr: 'Hayvanlar', topicFocus: 'Hayvanlar ve yapabildikleri (can / can’t)' },

  // 3. Sınıf
  { id: 'g3-u1', grade: 3, unitNumber: 1, title: 'Greeting', titleTr: 'Selamlaşma', topicFocus: 'Gün içi selamlaşmalar, sayılar 1-20' },
  { id: 'g3-u2', grade: 3, unitNumber: 2, title: 'My Family', titleTr: 'Ailem', topicFocus: 'Aile bireylerini tanıtma (Who is she/he?)' },
  { id: 'g3-u3', grade: 3, unitNumber: 3, title: 'People I Love', titleTr: 'Sevdiğim İnsanlar', topicFocus: 'Fiziksel özellikler ve yetenekler' },
  { id: 'g3-u4', grade: 3, unitNumber: 4, title: 'Feelings', titleTr: 'Duygular', topicFocus: 'Duygu durumlarını ifade etme' },
  { id: 'g3-u5', grade: 3, unitNumber: 5, title: 'Toys and Games', titleTr: 'Oyuncaklar ve Oyunlar', topicFocus: 'Have got / has got ve sayma' },
  { id: 'g3-u6', grade: 3, unitNumber: 6, title: 'My House', titleTr: 'Evim', topicFocus: 'Odalar, ev eşyaları ve konum sorma' },
  { id: 'g3-u7', grade: 3, unitNumber: 7, title: 'In My City', titleTr: 'Şehrimde', topicFocus: 'Şehirdeki yerler ve konumlar' },
  { id: 'g3-u8', grade: 3, unitNumber: 8, title: 'Transportation', titleTr: 'Ulaşım', topicFocus: 'Ulaşım araçları ve yönler' },
  { id: 'g3-u9', grade: 3, unitNumber: 9, title: 'Weather', titleTr: 'Hava Durumu', topicFocus: 'Hava koşullarını sorma ve söyleme' },
  { id: 'g3-u10', grade: 3, unitNumber: 10, title: 'Nature', titleTr: 'Doğa', topicFocus: 'Doğa unsurları ve sevilen hayvanlar' },

  // 4. Sınıf
  { id: 'g4-u1', grade: 4, unitNumber: 1, title: 'Classroom Rules', titleTr: 'Sınıf Kuralları', topicFocus: 'Rica etme, izin isteme (May I?) ve sayılar 1-50' },
  { id: 'g4-u2', grade: 4, unitNumber: 2, title: 'Nationality', titleTr: 'Milliyetler', topicFocus: 'Ülkeler, milletler ve nereli olduğunu sorma' },
  { id: 'g4-u3', grade: 4, unitNumber: 3, title: 'Cartoon Characters', titleTr: 'Çizgi Film Karakterleri', topicFocus: 'Yetenekler (can/can’t) ve sahiplik' },
  { id: 'g4-u4', grade: 4, unitNumber: 4, title: 'Free Time', titleTr: 'Boş Zaman', topicFocus: 'Sevilen/sevilmeyen boş zaman etkinlikleri' },
  { id: 'g4-u5', grade: 4, unitNumber: 5, title: 'My Day', titleTr: 'Günüm', topicFocus: 'Günlük rutinler ve saatler' },
  { id: 'g4-u6', grade: 4, unitNumber: 6, title: 'Fun with Science', titleTr: 'Bilimle Eğlence', topicFocus: 'Deney yönergeleri ve edatlar' },
  { id: 'g4-u7', grade: 4, unitNumber: 7, title: 'Jobs', titleTr: 'Meslekler', topicFocus: 'Meslekler ve çalışma yerleri' },
  { id: 'g4-u8', grade: 4, unitNumber: 8, title: 'My Clothes', titleTr: 'Kıyafetlerim', topicFocus: 'Mevsimler ve kıyafet önerileri' },
  { id: 'g4-u9', grade: 4, unitNumber: 9, title: 'My Friends', titleTr: 'Arkadaşlarım', topicFocus: 'Arkadaşların fiziksel görünüşü' },
  { id: 'g4-u10', grade: 4, unitNumber: 10, title: 'Food and Drinks', titleTr: 'Yiyecek ve İçecekler', topicFocus: 'İkram etme (Would you like?)' },

  // 5. Sınıf
  { id: 'g5-u1', grade: 5, unitNumber: 1, title: 'Hello!', titleTr: 'Merhaba!', topicFocus: 'Kendini tanıtma, dersler ve diller' },
  { id: 'g5-u2', grade: 5, unitNumber: 2, title: 'My Town', titleTr: 'Kasabam', topicFocus: 'Yer edatları ve yol tarifi' },
  { id: 'g5-u3', grade: 5, unitNumber: 3, title: 'Games and Hobbies', titleTr: 'Oyunlar ve Hobiler', topicFocus: 'Oyunlar, hobiler ve yetenekler' },
  { id: 'g5-u4', grade: 5, unitNumber: 4, title: 'My Daily Routine', titleTr: 'Günlük Rutinim', topicFocus: 'Geniş zaman ve 100’e kadar sayılar' },
  { id: 'g5-u5', grade: 5, unitNumber: 5, title: 'Health', titleTr: 'Sağlık', topicFocus: 'Hastalıklar ve should / shouldn’t' },
  { id: 'g5-u6', grade: 5, unitNumber: 6, title: 'Movies', titleTr: 'Filmler', topicFocus: 'Film türleri ve karakter yorumları' },
  { id: 'g5-u7', grade: 5, unitNumber: 7, title: 'Party Time', titleTr: 'Parti Zamanı', topicFocus: 'Aylar, günler ve izin isteme' },
  { id: 'g5-u8', grade: 5, unitNumber: 8, title: 'Fitness', titleTr: 'Spor ve Sağlık', topicFocus: 'Spor dalları ve öneri cümleleri (Let’s)' },
  { id: 'g5-u9', grade: 5, unitNumber: 9, title: 'The Animal Shelter', titleTr: 'Hayvan Barınağı', topicFocus: 'Şimdiki zaman (Present Continuous)' },
  { id: 'g5-u10', grade: 5, unitNumber: 10, title: 'Festivals', titleTr: 'Bayramlar', topicFocus: 'Ulusal ve dini bayramlar, büyük sayılar' },

  // 6. Sınıf
  { id: 'g6-u1', grade: 6, unitNumber: 1, title: 'Life', titleTr: 'Yaşam', topicFocus: 'Geniş zaman, sıklık ifadeleri ve tarihler' },
  { id: 'g6-u2', grade: 6, unitNumber: 2, title: 'Yummy Breakfast', titleTr: 'Lezzetli Kahvaltı', topicFocus: 'Sayılabilen/sayılamayan yiyecekler' },
  { id: 'g6-u3', grade: 6, unitNumber: 3, title: 'Downtown', titleTr: 'Şehir Merkezi', topicFocus: 'Karşılaştırma sıfatları (Comparatives)' },
  { id: 'g6-u4', grade: 6, unitNumber: 4, title: 'Weather and Emotions', titleTr: 'Hava Durumu ve Duygular', topicFocus: 'Hava durumuna göre hisler' },
  { id: 'g6-u5', grade: 6, unitNumber: 5, title: 'At the Fair', titleTr: 'Lunaparkta', topicFocus: 'Lunapark araçları ve kişisel görüşler' },
  { id: 'g6-u6', grade: 6, unitNumber: 6, title: 'Occupations', titleTr: 'Meslekler', topicFocus: 'Past Tense (was/were) ve meslekler' },
  { id: 'g6-u7', grade: 6, unitNumber: 7, title: 'Holidays', titleTr: 'Tatiller', topicFocus: 'Geçmiş zaman (Simple Past) tatil anıları' },
  { id: 'g6-u8', grade: 6, unitNumber: 8, title: 'Bookworms', titleTr: 'Kitap Kurtları', topicFocus: 'Kitap türleri ve yer edatları' },
  { id: 'g6-u9', grade: 6, unitNumber: 9, title: 'Saving the Planet', titleTr: 'Gezegeni Korumak', topicFocus: 'Çevre önerileri (should / shouldn’t)' },
  { id: 'g6-u10', grade: 6, unitNumber: 10, title: 'Democracy', titleTr: 'Demokrasi', topicFocus: 'Sınıf başkanlığı seçimi ve haklar' },

  // 7. Sınıf
  { id: 'g7-u1', grade: 7, unitNumber: 1, title: 'Appearance and Personality', titleTr: 'Dış Görünüş ve Kişilik', topicFocus: 'Karşılaştırma ve kişilik sıfatları' },
  { id: 'g7-u2', grade: 7, unitNumber: 2, title: 'Sports', titleTr: 'Sporlar', topicFocus: 'Sıklık zarfları ve spor ekipmanları' },
  { id: 'g7-u3', grade: 7, unitNumber: 3, title: 'Biographies', titleTr: 'Biyografiler', topicFocus: 'Geçmiş zaman ve önemli tarihler' },
  { id: 'g7-u4', grade: 7, unitNumber: 4, title: 'Wild Animals', titleTr: 'Vahşi Hayvanlar', topicFocus: 'Doğal yaşam ve koruma önerileri' },
  { id: 'g7-u5', grade: 7, unitNumber: 5, title: 'Television', titleTr: 'Televizyon', topicFocus: 'Prefer yapısı ve TV program türleri' },
  { id: 'g7-u6', grade: 7, unitNumber: 6, title: 'Celebrations', titleTr: 'Kutlamalar', topicFocus: 'Miktar ifadeleri ve davet kabul/red' },
  { id: 'g7-u7', grade: 7, unitNumber: 7, title: 'Dreams', titleTr: 'Hayaller', topicFocus: 'Gelecek zaman (will / won’t) tahminleri' },
  { id: 'g7-u8', grade: 7, unitNumber: 8, title: 'Public Buildings', titleTr: 'Kamu Binaları', topicFocus: 'Amaç bildiren yapılar (to + V1)' },
  { id: 'g7-u9', grade: 7, unitNumber: 9, title: 'Environment', titleTr: 'Çevre', topicFocus: 'Zorunluluk (must / have to) ve çevre' },
  { id: 'g7-u10', grade: 7, unitNumber: 10, title: 'Planets', titleTr: 'Gezegenler', topicFocus: 'Üstünlük (Superlatives) ve uzay' },

  // 8. Sınıf
  { id: 'g8-u1', grade: 8, unitNumber: 1, title: 'Friendship', titleTr: 'Arkadaşlık', topicFocus: 'Davet etme, kabul/red, mazeret bildirme (LGS)' },
  { id: 'g8-u2', grade: 8, unitNumber: 2, title: 'Teen Life', titleTr: 'Genç Yaşamı', topicFocus: 'Tercihler (prefer), rutinler ve görüşler (LGS)' },
  { id: 'g8-u3', grade: 8, unitNumber: 3, title: 'In the Kitchen', titleTr: 'Mutfakta', topicFocus: 'Yemek tarifleri ve süreç sıralama' },
  { id: 'g8-u4', grade: 8, unitNumber: 4, title: 'On the Phone', titleTr: 'Telefonda', topicFocus: 'Telefon konuşmaları ve mesaj bırakma' },
  { id: 'g8-u5', grade: 8, unitNumber: 5, title: 'The Internet', titleTr: 'İnternet', topicFocus: 'İnternet alışkanlıkları ve güvenli kullanım' },
  { id: 'g8-u6', grade: 8, unitNumber: 6, title: 'Adventures', titleTr: 'Maceralar', topicFocus: 'Ekstrem sporlar ve tercih nedenleri' },
  { id: 'g8-u7', grade: 8, unitNumber: 7, title: 'Tourism', titleTr: 'Turizm', topicFocus: 'Present Perfect Tense ve tatil deneyimleri' },
  { id: 'g8-u8', grade: 8, unitNumber: 8, title: 'Chores', titleTr: 'Ev İşleri', topicFocus: 'Sorumluluklar (must / have to / responsible for)' },
  { id: 'g8-u9', grade: 8, unitNumber: 9, title: 'Science', titleTr: 'Bilim', topicFocus: 'Bilimsel gelişmeler ve icatlar' },
  { id: 'g8-u10', grade: 8, unitNumber: 10, title: 'Natural Forces', titleTr: 'Doğal Afetler', topicFocus: 'Tahminler, neden-sonuç ve önlemler' },
];

export function getGradeMeta(grade: GradeLevel): GradeMeta {
  return GRADES_META.find((g) => g.grade === grade) || GRADES_META[0];
}

export function getUnitsByGrade(grade: GradeLevel): UnitMeta[] {
  return ALL_UNITS_META.filter((u) => u.grade === grade);
}

export function getUnitMeta(unitId: string): UnitMeta | undefined {
  return ALL_UNITS_META.find((u) => u.id === unitId);
}
