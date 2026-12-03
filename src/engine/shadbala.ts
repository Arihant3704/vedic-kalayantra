/**
 * Classical Shadbala (6-fold planetary strength), Jaimini Chara Karakas (7 & 8 schemes),
 * and Brihat Jataka Graha Yuddha (Planetary War) — ported from Kalayantra.
 */

import { GrahaPosition, KundaliChartData } from '../types/kalayantra';
import { RASHIS } from './kosha';

export interface ShadbalaEntry {
  grahaId: number;
  name: string;
  sthana: number;
  dig: number;
  kala: number;
  cheshta: number;
  naisargika: number;
  drik: number;
  totalVirupas: number;
  rupas: number;
  requiredRupas: number;
  isStrong: boolean;
}

const NAISARGIKA_BALA: Record<number, number> = {
  0: 60.0, // Sun
  1: 51.43, // Moon
  2: 17.14, // Mars
  3: 25.71, // Mercury
  4: 34.29, // Jupiter
  5: 42.86, // Venus
  6: 8.57, // Saturn
};

const REQUIRED_RUPAS: Record<number, number> = {
  0: 6.5,
  1: 6.0,
  2: 5.0,
  3: 7.0,
  4: 6.5,
  5: 5.5,
  6: 5.0,
};

const DIGBALA_STRONG_HOUSE: Record<number, number> = {
  0: 10, 1: 4, 2: 10, 3: 1, 4: 1, 5: 4, 6: 7,
};

const EXALTATION_DEG: Record<number, number> = {
  0: 10, 1: 33, 2: 298, 3: 165, 4: 95, 5: 357, 6: 200,
};

export function calculateShadbala(kundali: KundaliChartData): ShadbalaEntry[] {
  const classical = kundali.grahas.filter((g) => g.id >= 0 && g.id <= 6);
  const sun = classical.find((g) => g.id === 0);
  const isDay = sun ? (sun.bhava >= 7 && sun.bhava <= 12) : true;

  return classical.map((g) => {
    // 1. Sthana Bala (Uccha + dignity bonus)
    const exDeg = EXALTATION_DEG[g.id] ?? 0;
    const debDeg = (exDeg + 180) % 360;
    let diffDeb = Math.abs(g.longitude - debDeg);
    if (diffDeb > 180) diffDeb = 360 - diffDeb;
    const ucchaBala = (diffDeb / 180) * 60;
    const dignityBonus =
      g.dignity === 'Exalted' ? 45 :
      g.dignity === 'Moolatrikona' ? 40 :
      g.dignity === 'Own Sign' ? 35 :
      g.dignity === 'Great Friend' ? 25 :
      g.dignity === 'Friend' ? 20 :
      g.dignity === 'Neutral' ? 12 : 5;
    const sthana = +(ucchaBala + dignityBonus).toFixed(1);

    // 2. Dig Bala (directional strength)
    const strongH = DIGBALA_STRONG_HOUSE[g.id] ?? 1;
    const weakH = ((strongH + 5) % 12) + 1;
    let hDist = Math.abs(g.bhava - weakH);
    if (hDist > 6) hDist = 12 - hDist;
    const dig = +((hDist / 6) * 60).toFixed(1);

    // 3. Kala Bala (diurnal/nocturnal strength)
    const dayStrong = g.id === 0 || g.id === 4 || g.id === 5;
    const nightStrong = g.id === 1 || g.id === 2 || g.id === 6;
    const kala = g.id === 3 ? 45.0 : ((isDay && dayStrong) || (!isDay && nightStrong) ? 50.0 : 20.0);

    // 4. Cheshta Bala (motional strength)
    const cheshta = g.id === 0 || g.id === 1 ? 30.0 : (g.isRetrograde ? 60.0 : 30.0);

    // 5. Naisargika Bala (natural strength)
    const naisargika = NAISARGIKA_BALA[g.id] ?? 0;

    // 6. Drik Bala (simplified benefic/malefic aspect balance)
    let drik = 0;
    for (const other of classical) {
      if (other.id === g.id) continue;
      const dist = ((g.rashiIdx - other.rashiIdx + 12) % 12) + 1;
      const aspects = dist === 7 || (other.id === 4 && (dist === 5 || dist === 9)) ||
        (other.id === 2 && (dist === 4 || dist === 8)) || (other.id === 6 && (dist === 3 || dist === 10));
      if (aspects) {
        const isBenefic = other.id === 4 || other.id === 5 || other.id === 3 || other.id === 1;
        drik += isBenefic ? 15 : -10;
      }
    }
    drik = +drik.toFixed(1);

    const totalVirupas = +(sthana + dig + kala + cheshta + naisargika + drik).toFixed(1);
    const rupas = +(totalVirupas / 60).toFixed(2);
    const requiredRupas = REQUIRED_RUPAS[g.id] ?? 5.0;

    return {
      grahaId: g.id,
      name: g.name,
      sthana,
      dig,
      kala,
      cheshta,
      naisargika,
      drik,
      totalVirupas,
      rupas,
      requiredRupas,
      isStrong: rupas >= requiredRupas,
    };
  });
}

export interface CharaKarakaEntry {
  rank: number;
  karaka: string;
  sanskrit: string;
  grahaName: string;
  degreeInRashi: number;
  rashiName: string;
}

const KARAKAS_7 = [
  { karaka: 'Atmakaraka (AK)', sanskrit: 'आत्मकारक' },
  { karaka: 'Amatyakaraka (AmK)', sanskrit: 'अमात्यकारक' },
  { karaka: 'Bhratrukaraka (BK)', sanskrit: 'भ्रातृकारक' },
  { karaka: 'Matrukaraka (MK)', sanskrit: 'मातृकारक' },
  { karaka: 'Putrakaraka (PK)', sanskrit: 'पुत्रकारक' },
  { karaka: 'Gnatikaraka (GK)', sanskrit: 'ज्ञातिकारक' },
  { karaka: 'Darakaraka (DK)', sanskrit: 'दारकारक' },
];

const KARAKAS_8 = [
  { karaka: 'Atmakaraka (AK)', sanskrit: 'आत्मकारक' },
  { karaka: 'Amatyakaraka (AmK)', sanskrit: 'अमात्यकारक' },
  { karaka: 'Bhratrukaraka (BK)', sanskrit: 'भ्रातृकारक' },
  { karaka: 'Matrukaraka (MK)', sanskrit: 'मातृकारक' },
  { karaka: 'Pitrukaraka (PiK)', sanskrit: 'पितृकारक' },
  { karaka: 'Putrakaraka (PK)', sanskrit: 'पुत्रकारक' },
  { karaka: 'Gnatikaraka (GK)', sanskrit: 'ज्ञातिकारक' },
  { karaka: 'Darakaraka (DK)', sanskrit: 'दारकारक' },
];

export function calculateCharaKarakas(
  kundali: KundaliChartData,
  scheme: 'seven' | 'eight' = 'seven'
): CharaKarakaEntry[] {
  const pool = kundali.grahas
    .filter((g) => (scheme === 'eight' ? g.id >= 0 && g.id <= 7 : g.id >= 0 && g.id <= 6))
    .map((g) => ({
      graha: g,
      // Rahu moves retrograde, so its effective degree in sign for 8-karaka scheme is 30 - deg
      effectiveDeg: g.id === 7 ? 30 - g.degreeInRashi : g.degreeInRashi,
    }))
    .sort((a, b) => b.effectiveDeg - a.effectiveDeg);

  const labels = scheme === 'eight' ? KARAKAS_8 : KARAKAS_7;
  return pool.slice(0, labels.length).map((item, idx) => ({
    rank: idx + 1,
    karaka: labels[idx].karaka,
    sanskrit: labels[idx].sanskrit,
    grahaName: item.graha.name,
    degreeInRashi: +item.effectiveDeg.toFixed(2),
    rashiName: item.graha.rashiName,
  }));
}

export interface GrahaYuddhaEntry {
  grahaA: string;
  grahaB: string;
  rashiName: string;
  separationDeg: number;
  winner: string;
  loser: string;
  rule: string;
}

const YUDDHA_IDS = new Set([2, 3, 4, 5, 6]); // Mars, Mercury, Jupiter, Venus, Saturn

export function calculateGrahaYuddha(kundali: KundaliChartData): GrahaYuddhaEntry[] {
  const participants: GrahaPosition[] = kundali.grahas.filter((g) => YUDDHA_IDS.has(g.id));
  const wars: GrahaYuddhaEntry[] = [];

  for (let i = 0; i < participants.length; i++) {
    for (let j = i + 1; j < participants.length; j++) {
      const a = participants[i];
      const b = participants[j];
      let sep = Math.abs(a.longitude - b.longitude);
      if (sep > 180) sep = 360 - sep;
      if (sep <= 1.0) {
        // Brihat Jataka: planet with lower longitude (or direct vs retrograde) wins
        let winner = a.longitude < b.longitude ? a : b;
        let loser = winner === a ? b : a;
        if (winner.isRetrograde && !loser.isRetrograde) {
          const tmp = winner;
          winner = loser;
          loser = tmp;
        }
        wars.push({
          grahaA: a.name,
          grahaB: b.name,
          rashiName: RASHIS[a.rashiIdx].en,
          separationDeg: +sep.toFixed(3),
          winner: winner.name,
          loser: loser.name,
          rule: 'Bṛhat Jātaka: Graha Yuddha occurs within 1° orb among Mars–Saturn; direct motion / lower longitude prevails.',
        });
      }
    }
  }
  return wars;
}
