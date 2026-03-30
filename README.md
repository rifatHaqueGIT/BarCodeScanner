# 🔍 FoodScan — Barcode Scanner for MyFitnessPal

A React Native (Expo) app that scans food barcodes with your phone camera, looks up the product name, and lets you copy it to paste into MyFitnessPal.

## Quick Start

```bash
# Install dependencies (if not already done)
npm install

# Start the dev server
npx expo start
```

Open **Expo Go** on your phone and scan the QR code.

> ⚠️ Barcode scanning requires a **physical device** — emulators can't scan real barcodes.

## How It Works

1. **Scan** — Tap "Scan Barcode" to open the camera with an animated scan overlay
2. **Lookup** — Point at any food barcode (EAN-13, UPC-A, EAN-8, UPC-E, Code 128) — the product is identified automatically via the [Open Food Facts](https://world.openfoodfacts.org/) database
3. **Copy** — Tap "Copy Product Name" to copy it to your clipboard
4. **Paste** — Open MyFitnessPal and paste the name to search for the food
5. **History** — All scans are saved locally — tap any past scan to re-copy its name

## Tech Stack

| Tool | Purpose |
|---|---|
| **Expo SDK 55** | React Native framework, dev server, native modules |
| **expo-camera** | Camera access + built-in barcode detection |
| **expo-clipboard** | One-tap copy to clipboard |
| **AsyncStorage** | Persist scan history on-device |
| **Open Food Facts API** | Free food product database (800K+ products, no API key needed) |

## Project Structure

```
BarCodeScanner/
├── App.js                        # Main app — screen routing & state management
├── app.json                      # Expo config (camera permissions, dark theme)
├── components/
│   ├── BarcodeScanner.js         # Live camera with animated scan overlay & corner markers
│   ├── ProductCard.js            # Product display card with copy button & Nutri-Score badge
│   └── ScanHistory.js            # Scrollable history list with tap-to-copy & clear all
├── services/
│   ├── foodApi.js                # Open Food Facts API client (barcode → product info)
│   └── storage.js                # AsyncStorage wrapper (save/load/clear scan history)
└── styles/
    └── theme.js                  # Dark-mode design system (colors, typography, shadows)
```

### Key Components

- **BarcodeScanner** — Wraps `CameraView` from `expo-camera` with a translucent overlay, animated scan line, and corner markers. Supports EAN-13, UPC-A, EAN-8, UPC-E, and Code 128 formats. Includes debounce to prevent duplicate reads.

- **ProductCard** — Displays the scanned product's name, brand, image, and Nutri-Score. Features a large "Copy Product Name" button with animated press feedback and a "Copied ✓" success state. Shows loading spinner during API lookup and friendly error messages for unknown barcodes.

- **ScanHistory** — FlatList of previous scans stored in AsyncStorage (up to 50). Each row shows the product name, brand, barcode, and relative timestamp. Tap any row to copy, or use "Clear All" to reset.

- **foodApi.js** — Calls `https://world.openfoodfacts.org/api/v2/product/{barcode}.json` and returns the product name, brand, image URL, and Nutri-Score. Handles network errors and missing products gracefully.

## Design

- Dark-mode UI with glassmorphism-inspired cards
- Animated scan line with glow effect
- Spring animations on card entrance and button presses
- Color-coded Nutri-Score badges (A–E)

## License

MIT
