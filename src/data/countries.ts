export interface CountryEntry {
  cca2: string;
  nameAr: string;
  capitalAr: string;
  continentAr: string;
  isArab?: boolean;
}

export const COUNTRIES_DATASET: readonly CountryEntry[] = [
  // Arab World
  { cca2: 'sa', nameAr: 'السعودية', capitalAr: 'الرياض', continentAr: 'آسيا', isArab: true },
  { cca2: 'eg', nameAr: 'مصر', capitalAr: 'القاهرة', continentAr: 'أفريقيا', isArab: true },
  { cca2: 'ae', nameAr: 'الإمارات', capitalAr: 'أبوظبي', continentAr: 'آسيا', isArab: true },
  { cca2: 'kw', nameAr: 'الكويت', capitalAr: 'مدينة الكويت', continentAr: 'آسيا', isArab: true },
  { cca2: 'qa', nameAr: 'قطر', capitalAr: 'الدوحة', continentAr: 'آسيا', isArab: true },
  { cca2: 'bh', nameAr: 'البحرين', capitalAr: 'المنامة', continentAr: 'آسيا', isArab: true },
  { cca2: 'om', nameAr: 'سلطنة عُمان', capitalAr: 'مسقط', continentAr: 'آسيا', isArab: true },
  { cca2: 'jo', nameAr: 'الأردن', capitalAr: 'عمّان', continentAr: 'آسيا', isArab: true },
  { cca2: 'ps', nameAr: 'فلسطين', capitalAr: 'القدس', continentAr: 'آسيا', isArab: true },
  { cca2: 'lb', nameAr: 'لبنان', capitalAr: 'بيروت', continentAr: 'آسيا', isArab: true },
  { cca2: 'sy', nameAr: 'سوريا', capitalAr: 'دمشق', continentAr: 'آسيا', isArab: true },
  { cca2: 'iq', nameAr: 'العراق', capitalAr: 'بغداد', continentAr: 'آسيا', isArab: true },
  { cca2: 'ye', nameAr: 'اليمن', capitalAr: 'صنعاء', continentAr: 'آسيا', isArab: true },
  { cca2: 'ma', nameAr: 'المغرب', capitalAr: 'الرباط', continentAr: 'أفريقيا', isArab: true },
  { cca2: 'dz', nameAr: 'الجزائر', capitalAr: 'الجزائر', continentAr: 'أفريقيا', isArab: true },
  { cca2: 'tn', nameAr: 'تونس', capitalAr: 'تونس', continentAr: 'أفريقيا', isArab: true },
  { cca2: 'ly', nameAr: 'ليبيا', capitalAr: 'طرابلس', continentAr: 'أفريقيا', isArab: true },
  { cca2: 'sd', nameAr: 'السودان', capitalAr: 'الخرطوم', continentAr: 'أفريقيا', isArab: true },
  { cca2: 'mr', nameAr: 'موريتانيا', capitalAr: 'نواكشوط', continentAr: 'أفريقيا', isArab: true },
  { cca2: 'so', nameAr: 'الصومال', capitalAr: 'مقديشو', continentAr: 'أفريقيا', isArab: true },
  { cca2: 'dj', nameAr: 'جيبوتي', capitalAr: 'جيبوتي', continentAr: 'أفريقيا', isArab: true },
  { cca2: 'km', nameAr: 'جزر القمر', capitalAr: 'موروني', continentAr: 'أفريقيا', isArab: true },

  // Asia
  { cca2: 'jp', nameAr: 'اليابان', capitalAr: 'طوكيو', continentAr: 'آسيا' },
  { cca2: 'kr', nameAr: 'كوريا الجنوبية', capitalAr: 'سول', continentAr: 'آسيا' },
  { cca2: 'cn', nameAr: 'الصين', capitalAr: 'بكين', continentAr: 'آسيا' },
  { cca2: 'in', nameAr: 'الهند', capitalAr: 'نيودلهي', continentAr: 'آسيا' },
  { cca2: 'pk', nameAr: 'باكستان', capitalAr: 'إسلام آباد', continentAr: 'آسيا' },
  { cca2: 'id', nameAr: 'إندونيسيا', capitalAr: 'جاكرتا', continentAr: 'آسيا' },
  { cca2: 'my', nameAr: 'ماليزيا', capitalAr: 'كوالالمبور', continentAr: 'آسيا' },
  { cca2: 'tr', nameAr: 'تركيا', capitalAr: 'أنقرة', continentAr: 'آسيا' },
  { cca2: 'th', nameAr: 'تايلاند', capitalAr: 'بانكوك', continentAr: 'آسيا' },
  { cca2: 'vn', nameAr: 'فيتنام', capitalAr: 'هانوي', continentAr: 'آسيا' },
  { cca2: 'ph', nameAr: 'الفلبين', capitalAr: 'مانيلا', continentAr: 'آسيا' },
  { cca2: 'sg', nameAr: 'سنغافورة', capitalAr: 'سنغافورة', continentAr: 'آسيا' },
  { cca2: 'kz', nameAr: 'كازاخستان', capitalAr: 'أستانا', continentAr: 'آسيا' },
  { cca2: 'uz', nameAr: 'أوزبكستان', capitalAr: 'طشقند', continentAr: 'آسيا' },
  { cca2: 'az', nameAr: 'أذربيجان', capitalAr: 'باكو', continentAr: 'آسيا' },
  { cca2: 'np', nameAr: 'نيبال', capitalAr: 'كاتماندو', continentAr: 'آسيا' },
  { cca2: 'lk', nameAr: 'سريلانكا', capitalAr: 'سري جاياواردنابورا كوتي', continentAr: 'آسيا' },

  // Europe
  { cca2: 'gb', nameAr: 'المملكة المتحدة', capitalAr: 'لندن', continentAr: 'أوروبا' },
  { cca2: 'fr', nameAr: 'فرنسا', capitalAr: 'باريس', continentAr: 'أوروبا' },
  { cca2: 'de', nameAr: 'ألمانيا', capitalAr: 'برلين', continentAr: 'أوروبا' },
  { cca2: 'es', nameAr: 'إسبانيا', capitalAr: 'مدريد', continentAr: 'أوروبا' },
  { cca2: 'it', nameAr: 'إيطاليا', capitalAr: 'روما', continentAr: 'أوروبا' },
  { cca2: 'pt', nameAr: 'البرتغال', capitalAr: 'لشبونة', continentAr: 'أوروبا' },
  { cca2: 'nl', nameAr: 'هولندا', capitalAr: 'أمستردام', continentAr: 'أوروبا' },
  { cca2: 'be', nameAr: 'بلجيكا', capitalAr: 'بروكسل', continentAr: 'أوروبا' },
  { cca2: 'ch', nameAr: 'سويسرا', capitalAr: 'برن', continentAr: 'أوروبا' },
  { cca2: 'se', nameAr: 'السويد', capitalAr: 'ستوكهولم', continentAr: 'أوروبا' },
  { cca2: 'no', nameAr: 'النرويج', capitalAr: 'أوسلو', continentAr: 'أوروبا' },
  { cca2: 'dk', nameAr: 'الدنمارك', capitalAr: 'كوبنهاغن', continentAr: 'أوروبا' },
  { cca2: 'fi', nameAr: 'فنلندا', capitalAr: 'هلسنكي', continentAr: 'أوروبا' },
  { cca2: 'pl', nameAr: 'بولندا', capitalAr: 'وارسو', continentAr: 'أوروبا' },
  { cca2: 'gr', nameAr: 'اليونان', capitalAr: 'أثينا', continentAr: 'أوروبا' },
  { cca2: 'at', nameAr: 'النمسا', capitalAr: 'فيينا', continentAr: 'أوروبا' },
  { cca2: 'ie', nameAr: 'أيرلندا', capitalAr: 'دبلن', continentAr: 'أوروبا' },
  { cca2: 'hr', nameAr: 'كرواتيا', capitalAr: 'زغرب', continentAr: 'أوروبا' },
  { cca2: 'cz', nameAr: 'التشيك', capitalAr: 'براغ', continentAr: 'أوروبا' },
  { cca2: 'is', nameAr: 'آيسلندا', capitalAr: 'ريكيافيك', continentAr: 'أوروبا' },

  // Americas
  { cca2: 'us', nameAr: 'الولايات المتحدة', capitalAr: 'واشنطن العاصمة', continentAr: 'أمريكا الشمالية' },
  { cca2: 'ca', nameAr: 'كندا', capitalAr: 'أوتاوا', continentAr: 'أمريكا الشمالية' },
  { cca2: 'mx', nameAr: 'المكسيك', capitalAr: 'مكسيكو سيتي', continentAr: 'أمريكا الشمالية' },
  { cca2: 'br', nameAr: 'البرازيل', capitalAr: 'برازيليا', continentAr: 'أمريكا الجنوبية' },
  { cca2: 'ar', nameAr: 'الأرجنتين', capitalAr: 'بوينس آيرس', continentAr: 'أمريكا الجنوبية' },
  { cca2: 'co', nameAr: 'كولومبيا', capitalAr: 'بوغوتا', continentAr: 'أمريكا الجنوبية' },
  { cca2: 'cl', nameAr: 'تشيلي', capitalAr: 'سانتياغو', continentAr: 'أمريكا الجنوبية' },
  { cca2: 'pe', nameAr: 'بيرو', capitalAr: 'ليما', continentAr: 'أمريكا الجنوبية' },
  { cca2: 'uy', nameAr: 'أوروغواي', capitalAr: 'مونتيفيديو', continentAr: 'أمريكا الجنوبية' },

  // Africa & Oceania
  { cca2: 'za', nameAr: 'جنوب أفريقيا', capitalAr: 'بريتوريا', continentAr: 'أفريقيا' },
  { cca2: 'ng', nameAr: 'نيجيريا', capitalAr: 'أبوجا', continentAr: 'أفريقيا' },
  { cca2: 'ke', nameAr: 'كينيا', capitalAr: 'نيروبي', continentAr: 'أفريقيا' },
  { cca2: 'sn', nameAr: 'السنغال', capitalAr: 'داكار', continentAr: 'أفريقيا' },
  { cca2: 'gh', nameAr: 'غانا', capitalAr: 'أكرا', continentAr: 'أفريقيا' },
  { cca2: 'et', nameAr: 'إثيوبيا', capitalAr: 'أديس أبابا', continentAr: 'أفريقيا' },
  { cca2: 'au', nameAr: 'أستراليا', capitalAr: 'كانبرا', continentAr: 'أوقيانوسيا' },
  { cca2: 'nz', nameAr: 'نيوزيلندا', capitalAr: 'ويلينغتون', continentAr: 'أوقيانوسيا' },
];

export function getFlagCdnUrl(cca2: string): string {
  return `https://flagcdn.com/w640/${cca2.toLowerCase()}.png`;
}
