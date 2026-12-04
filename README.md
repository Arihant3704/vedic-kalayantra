# Vedic Kalayantra (कालयन्त्र)

Offline-first Vedic Panchanga, Festival Calendar, Jyotisha Kundali & Agnikarya Muhurta web and Android application built with React, TypeScript, and Vite.

## Key Features

### 1. Core Panchanga & Live Vedic Timekeeping
- **Five Limbs (Panchanga)**: Tithi (with Kshaya & Vriddhi detection and exact transition times), Nakshatra & live Pada (1–4), Yoga, Karana, and Vaara.
- **Auto-Advancing Live Elements & Proportional Progress Bars**: Each element fills proportional to its elapsed life (`0–100%`) and automatically advances while displaying the transition (`From → To`).
- **Live Vedic Clock**: Real-time ticking **Ghadi : Vipal : Tatpara** and Prahara anchored to local sunrise and sunset.
- **Four Calendar Systems**: Shalivahana Shaka, Vikram Samvat (Chaitradi), Vikram Kartak (Kartikadi), and **Saura (Solar)** calendar.
- **Six Ayanamshas**: Lahiri (Chitra Paksha), B.V. Raman, Krishnamurti (KP), True Chitra, Fagan-Bradley, and Tropical (Sayana).
- **Trilingual UI**: User-selectable **English**, **English (IAST)**, and **Sanskrit (Devanagari)**.

### 2. Kaladarshana (Interactive Calendar) & Observances
- **42+ Festivals Included** across modular lists (**Festivals**, **Vratas**, **Sankrantis**, and **Yogas & Anadhyayana**).
- **Day Inspector**: Displays Kshaya Tithis, element end times, and direct navigation to Core Panchanga.
- **Chronological Directory**: Browse upcoming Festivals, Vratas & Sankrantis starting **From Today** or **From Ugadi**.

### 3. Agnikarya / Homa / Yagna Muhurta Selector
- **Tarabala Chakra** (9×3 Paryaya matrix), **Chandrabala** (with Chandrashtama detection), and **Agnivasa**.
- Rashi-filtered Janma Nakshatra selection.

### 4. Complete Jyotisha Kundali Suite
- **Four Chart Styles**: **North Indian**, **South Indian**, **East Indian**, and **Rashi Chakra**.
- **Four D1 Lagna Modes**: Lagna, Chandra Lagna, Shukra Lagna, and Surya Lagna, plus 14 Divisional Vargas (`D1–D60`).
- **Planets & Points**: 9 Navagrahas, outer planets, and 5 Upagrahas.
- **BPHS Ch. 27 Shadbala & Bhavabala**: Full 6-fold planetary strength and 12-house Bhavabala with interactive charts.
- **Embedded Vimshottari Dasha & Gochara**: Mahadasha/Antardasha/Pratyantardasha tree, planetary transits, **Sade Sati** timeline, and **Today's Tarabala & Chandrabala**.
- **Ashtakoota (Guna Milan)**, **KalaBodha**, and **KalaVidya** (Brief & Detailed Vedic astronomy guide).

## Quick Start

```bash
npm install
npm run dev
```

### Production Build
```bash
npm run lint
npm run build
```

### Android Build (Capacitor)
```bash
npm install @capacitor/core @capacitor/cli @capacitor/android
npm run build
npx cap add android
npx cap sync android
cd android && ./gradlew assembleDebug assembleRelease bundleRelease
```
