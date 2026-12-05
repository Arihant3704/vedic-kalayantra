# Vedic Kalayantra (कालयन्त्र)

Offline-first Vedic Panchanga, Festival Calendar, Jyotisha Kundali & Agnikarya Muhurta web and Android application built with React, TypeScript, and Vite.

## Key Features

### 1. Core Panchanga & Live Vedic Timekeeping
- **Five Limbs (Panchanga)**: Tithi (with Kshaya & Vriddhi detection and exact transition times), Nakshatra & live Pada (1–4), Yoga, Karana, and Vaara.
- **Auto-Advancing Live Elements & Proportional Progress Bars**: Each element fills proportional to its elapsed life (`0–100%`) and automatically advances while displaying the transition (`From → To`).
- **Live Vedic Clock**: Real-time ticking **Ghadi : Vipal : Tatpara** and Prahara anchored to local sunrise and sunset.
- **Default Settings**: **B.V. Raman Ayanamsa**, **Shalivahana Shaka (Amavasyanta)**, and **Ujjain**.
- **Four Calendar Systems**: Shalivahana Shaka, Vikram Samvat (Chaitradi), Vikram Kartak (Kartikadi), and **Saura (Solar)** calendar.
- **Eight Ayanamshas**: B.V. Raman (default), Lahiri (Chitra Paksha), KP Old (Krishnamurti), KP New (VP291), True Chitra, True Revati, Fagan-Bradley, and Tropical (Sayana).
- **Multilingual UI (Partial)**: Supports **English**, **English (IAST)**, **Sanskrit (Devanagari)**, and **Kannada (ಕನ್ನಡ)** across core views and Samvatsara PDF/Excel exports. *(Note: Full Sanskrit Devanagari and Kannada translation across all secondary tabs is currently in progress.)*

### 2. Kaladarshana (Interactive Calendar) & Observances
- **42+ Festivals Included** with Shukla/Krishna Paksha visual color scheme and Kshaya/Vriddhi indicators on Tithi.
- **Modular Lists**: Separated **Festivals** and **Events** (both enabled by default), plus **Vratas**, **Sankrantis**, and **Yogas & Anadhyayana**, with calendar cross-list deduplication.
- **Day Inspector**: Displays Kshaya Tithis, element end times, and direct navigation to Core Panchanga.
- **Chronological Directory & Samvatsara Export**: Browse upcoming Festivals, Events, Vratas & Sankrantis starting **From Today** or **Samvatsara (Ugadi)** with multi-select list filtering and one-click **Samvatsara PDF** & **Excel / CSV** export (with export language selection).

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

### Android TV & Wear OS Watch Face
- **Android TV**: Run `python3 packaging/android/patch_android_tv.py android` after `npx cap sync android` for Leanback launcher, TV banner, and D-pad focus support.
- **Wear OS Watch Face**: Standalone Google Watch Face Format module in `wear-watchface/` displaying live Samvatsara & Shaka year, Masa, Paksha (gold/slate-blue theme), Tithi, Vaara, Gregorian date, digital time, Vedic `Ghadi : Vipal` clock, battery %, and a Sunrise/Sunset complication.
