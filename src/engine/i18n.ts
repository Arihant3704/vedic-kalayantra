import { Language } from '../types/kalayantra';

export interface UiStrings {
  appName: string;
  tagline: string;
  motto: string;
  offlineBadge: string;
  settings: string;
  alerts: string;
  tabs: {
    panchanga: string;
    kaladarshana: string;
    muhurta: string;
    agnikarya: string;
    kundali: string;
    dasha: string;
    gochara: string;
    ashtakoota: string;
    bodha: string;
    vidya: string;
    festivals: string;
    mytithis: string;
    saved: string;
  };
  controls: {
    today: string;
    udaya: string;
    live: string;
    masa: string;
    amavasyanta: string;
    purnimanta: string;
    era: string;
    vikramSamvat: string;
    vikramKartak: string;
    shakaSamvat: string;
    saura: string;
  };
  panchanga: {
    fiveLimbs: string;
    festivalsHeader: string;
    tithi: string;
    nakshatra: string;
    yoga: string;
    karana: string;
    vaara: string;
    suryaNakshatra: string;
    lagna: string;
    suryaHorizon: string;
    chandraHorizon: string;
    keyCoordinates: string;
    sunrise: string;
    noon: string;
    sunset: string;
    arunodaya: string;
    moonrise: string;
    moonset: string;
    midnight: string;
    moonPhase: string;
    shakaYear: string;
    vikramYear: string;
    kaliYear: string;
    ends: string;
    started: string;
    next: string;
    activeNow: string;
    completed: string;
    kshaya: string;
    vriddhi: string;
    daylightProgress: string;
    auspicious: string;
    inauspicious: string;
    deity: string;
    lord: string;
    nature: string;
    pada: string;
  };
}

const EN: UiStrings = {
  appName: 'Kalayantra',
  tagline: 'Precise Panchanga, Dharmashastra Rules, Jyotisha Reasoning Graph & High-Precision Astronomy',
  motto: 'The Wheel of Time Turns',
  offlineBadge: 'Vedic Engine',
  settings: 'Settings',
  alerts: 'Alerts',
  tabs: {
    panchanga: 'Panchanga',
    kaladarshana: 'Kaladarshana',
    muhurta: 'Hora & Muhurta',
    agnikarya: 'Agnikarya / Homa',
    kundali: 'Kundali & Vargas',
    dasha: 'Vimshottari Dasha',
    gochara: 'Gochara (Transits)',
    ashtakoota: 'Ashtakoota (Gun Milan)',
    bodha: 'KalaBodha & Medha',
    vidya: 'KalaVidya (Concepts)',
    festivals: 'Festivals & Vratas',
    mytithis: 'My Tithis',
    saved: 'Saved',
  },
  controls: {
    today: 'Today',
    udaya: 'Udaya (Sunrise)',
    live: 'Live',
    masa: 'Masa:',
    amavasyanta: 'Amavasyanta',
    purnimanta: 'Purnimanta',
    era: 'Era:',
    vikramSamvat: 'Vikram Samvat (Chaitradi)',
    vikramKartak: 'Vikram Kartak (Kartikadi)',
    shakaSamvat: 'Shalivahana Shaka',
    saura: 'Saura (Solar)',
  },
  panchanga: {
    fiveLimbs: 'Five Limbs of the Day (Panchanga)',
    festivalsHeader: 'Festivals & Dharmashastra Observances',
    tithi: '1. Tithi (Lunar Day)',
    nakshatra: '2. Nakshatra (Star)',
    yoga: '3. Yoga (Lunisolar)',
    karana: '4. Karana (Half Tithi)',
    vaara: '5. Vaara (Weekday)',
    suryaNakshatra: 'Surya Nakshatra (Solar Constellation)',
    lagna: 'Lagna (Ascendant)',
    suryaHorizon: 'Surya (Solar Horizon)',
    chandraHorizon: 'Chandra (Lunar Horizon)',
    keyCoordinates: 'Key Astrological Coordinates (Surya Nakshatra & Lagna)',
    sunrise: 'Sunrise (Udaya)',
    noon: 'Madhyahna (Noon)',
    sunset: 'Sunset (Asta)',
    arunodaya: 'Arunodaya',
    moonrise: 'Moonrise',
    moonset: 'Moonset',
    midnight: 'Nishitha (Midnight)',
    moonPhase: 'Moon Phase',
    shakaYear: 'Shaka Year',
    vikramYear: 'Vikrama Samvat',
    kaliYear: 'Kali Yuga',
    ends: 'Ends',
    started: 'Started',
    next: 'Next',
    activeNow: 'Active now',
    completed: 'Completed',
    kshaya: 'Kshaya',
    vriddhi: 'Vriddhi',
    daylightProgress: 'Daylight Progress (Sunrise → Sunset)',
    auspicious: 'Shubha',
    inauspicious: 'Ashubha',
    deity: 'Deity',
    lord: 'Lord',
    nature: 'Nature',
    pada: 'Pada',
  },
};

const IAST: UiStrings = {
  appName: 'Kālayantra',
  tagline: 'Precise Pañcāṅga, Dharmaśāstra Rules, Jyotiṣa Reasoning Graph & High-Precision Astronomy',
  motto: 'Kālacakraṃ Pravarttate',
  offlineBadge: 'Vedic Engine',
  settings: 'Settings',
  alerts: 'Alerts',
  tabs: {
    panchanga: 'Pañcāṅga',
    kaladarshana: 'Kāladarśana',
    muhurta: 'Horā & Muhūrta',
    agnikarya: 'Agnikārya / Homa',
    kundali: 'Kuṇḍalī & Vargas',
    dasha: 'Viṃśottarī Daśā',
    gochara: 'Gocara (Transits)',
    ashtakoota: 'Aṣṭakūṭa (Guṇa Milāna)',
    bodha: 'Kālabodha & Medhā',
    vidya: 'Kālavidyā (Concepts)',
    festivals: 'Utsava & Vratas',
    mytithis: 'Mama Tithi',
    saved: 'Saṅgraha',
  },
  controls: {
    today: 'Today',
    udaya: 'Udaya (Sunrise)',
    live: 'Live',
    masa: 'Māsa:',
    amavasyanta: 'Amāvāsyānta',
    purnimanta: 'Pūrṇimānta',
    era: 'Era:',
    vikramSamvat: 'Vikrama Saṃvat (Caitrādi)',
    vikramKartak: 'Vikrama Kārtaka (Kārtikādi)',
    shakaSamvat: 'Śālivāhana Śaka',
    saura: 'Saura (Solar)',
  },
  panchanga: {
    fiveLimbs: 'Five Limbs of the Day (Pañcāṅga)',
    festivalsHeader: 'Utsava & Dharmaśāstra Observances',
    tithi: '1. Tithi (Lunar Day)',
    nakshatra: '2. Nakṣatra (Star)',
    yoga: '3. Yoga (Lunisolar)',
    karana: '4. Karaṇa (Half Tithi)',
    vaara: '5. Vāra (Weekday)',
    suryaNakshatra: 'Sūrya Nakṣatra (Solar Constellation)',
    lagna: 'Lagna (Ascendant)',
    suryaHorizon: 'Sūrya (Solar Horizon)',
    chandraHorizon: 'Candra (Lunar Horizon)',
    keyCoordinates: 'Key Astrological Coordinates (Sūrya Nakṣatra & Lagna)',
    sunrise: 'Sūryodaya (Sunrise)',
    noon: 'Madhyāhna (Noon)',
    sunset: 'Sūryāsta (Sunset)',
    arunodaya: 'Aruṇodaya',
    moonrise: 'Candrodaya',
    moonset: 'Candrāsta',
    midnight: 'Niśītha (Midnight)',
    moonPhase: 'Candra Kalā',
    shakaYear: 'Śaka Year',
    vikramYear: 'Vikrama Saṃvat',
    kaliYear: 'Kali Yuga',
    ends: 'Ends',
    started: 'Started',
    next: 'Next',
    activeNow: 'Active now',
    completed: 'Completed',
    kshaya: 'Kṣaya',
    vriddhi: 'Vṛddhi',
    daylightProgress: 'Dinamāna (Sūryodaya → Sūryāsta)',
    auspicious: 'Śubha',
    inauspicious: 'Aśubha',
    deity: 'Devatā',
    lord: 'Adhipati',
    nature: 'Svabhāva',
    pada: 'Pāda',
  },
};

const DEVANAGARI: UiStrings = {
  appName: 'कालयन्त्र',
  tagline: 'शुद्ध पञ्चाङ्ग, धर्मशास्त्र निर्णय, ज्योतिष तर्क एवं खगोल गणित',
  motto: '॥ कालचक्रं प्रवर्त्तते ॥',
  offlineBadge: 'वैदिक यन्त्र',
  settings: 'विन्यास',
  alerts: 'सूचना',
  tabs: {
    panchanga: 'पञ्चाङ्ग',
    kaladarshana: 'कालदर्शन',
    muhurta: 'होरा एवं मुहूर्त',
    agnikarya: 'अग्निकार्य / होम',
    kundali: 'कुण्डली एवं वर्ग',
    dasha: 'विंशोत्तरी दशा',
    gochara: 'गोचर',
    ashtakoota: 'अष्टकूट मिलान',
    bodha: 'कालबोध एवं मेधा',
    vidya: 'कालविद्या',
    festivals: 'उत्सव एवं व्रत',
    mytithis: 'मेरी तिथियाँ',
    saved: 'संग्रह',
  },
  controls: {
    today: 'आज',
    udaya: 'उदयकालीन',
    live: 'वर्तमान',
    masa: 'मास:',
    amavasyanta: 'अमावास्यान्त',
    purnimanta: 'पूर्णिमान्त',
    era: 'संवत्:',
    vikramSamvat: 'विक्रम संवत् (चैत्रादि)',
    vikramKartak: 'विक्रम कार्तक (कार्तिकादि)',
    shakaSamvat: 'शालिवाहन शक',
    saura: 'सौर पञ्चाङ्ग',
  },
  panchanga: {
    fiveLimbs: 'पञ्चाङ्ग के पाँच अंग',
    festivalsHeader: 'उत्सव एवं धर्मशास्त्र व्रत',
    tithi: '१. तिथि',
    nakshatra: '२. नक्षत्र',
    yoga: '३. योग',
    karana: '४. करण',
    vaara: '५. वार',
    suryaNakshatra: 'सूर्य नक्षत्र',
    lagna: 'लग्न',
    suryaHorizon: 'सूर्य क्षितिज',
    chandraHorizon: 'चन्द्र क्षितिज',
    keyCoordinates: 'सूर्य नक्षत्र एवं लग्न',
    sunrise: 'सूर्योदय',
    noon: 'मध्याह्न',
    sunset: 'सूर्यास्त',
    arunodaya: 'अरुणोदय',
    moonrise: 'चन्द्रोदय',
    moonset: 'चन्द्रास्त',
    midnight: 'निशीथ',
    moonPhase: 'चन्द्र कला',
    shakaYear: 'शक संवत्',
    vikramYear: 'विक्रम संवत्',
    kaliYear: 'कलियुग',
    ends: 'समाप्ति',
    started: 'प्रारम्भ',
    next: 'आगामी',
    activeNow: 'वर्तमान',
    completed: 'पूर्ण',
    kshaya: 'क्षय',
    vriddhi: 'वृद्धि',
    daylightProgress: 'दिनमान (सूर्योदय → सूर्यास्त)',
    auspicious: 'शुभ',
    inauspicious: 'अशुभ',
    deity: 'देवता',
    lord: 'स्वामी',
    nature: 'स्वभाव',
    pada: 'पाद',
  },
};

export function getUiStrings(lang: Language): UiStrings {
  if (lang === 'iast') return IAST;
  if (lang === 'devanagari') return DEVANAGARI;
  return EN;
}

