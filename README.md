# 🛒 Voice Command Shopping Assistant

A voice-controlled shopping list manager with natural language processing, smart suggestions, multilingual support, and a minimalist mobile-first UI.

**🌐 Live Demo:** [https://raadheshbajoria.github.io/voice-shopping-assistant/](https://raadheshbajoria.github.io/voice-shopping-assistant/)

## 📝 Brief Approach Write-up
For this Voice Command Shopping Assistant, I built a static SPA using React 18, TypeScript, and Vite. The core is powered by the browser-native Web Speech API (`SpeechRecognition` for input, `SpeechSynthesis` for audio feedback) coupled with a custom regex-based NLP engine.

Instead of relying on heavy third-party AI services, I designed a local intent parser (`src/engine/nlp`) that extracts actions (ADD, REMOVE, SEARCH) and entities (quantities, units) directly from transcriptions. This ensures fast, offline-capable processing and keeps dependencies minimal. It also supports multiple languages (English, Spanish, Hindi) via localized pattern matching.

State management is handled via React Context and `useReducer`, persisting seamlessly to `localStorage`. The smart suggestion engine (`src/engine/suggestions`) uses local catalog data and a frequency heuristic to offer seasonal items and substitutes.

The UI is built mobile-first with Tailwind CSS, utilizing a dark-mode enabled minimalist design. Crucially, a text-input fallback guarantees accessibility across unsupported browsers. The codebase is thoroughly tested using Vitest, achieving high coverage on the NLP, categorization, and recommendation engines, resulting in a production-ready, performant client-side application. (Time investment: 6 hours. 182 words)

![React](https://img.shields.io/badge/React-18-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue) ![Tailwind](https://img.shields.io/badge/Tailwind-3.4-blue) ![Vite](https://img.shields.io/badge/Vite-6-purple)

## ✨ Features

### 🎙️ Voice Input
- **Voice Command Recognition** — Add, remove, modify, search, and check off items using natural voice commands
- **Natural Language Processing** — Understands varied phrases ("Add milk", "I need apples", "Buy me some bread")
- **Multilingual Support** — Commands in English, Spanish, and Hindi
- **Typed Command Fallback** — Always-visible text input for unsupported browsers, noisy environments, or quick testing

### 🧠 Smart Suggestions
- **Buy Again** — Frequency-based suggestions from your local shopping history
- **In Season** — Seasonal produce recommendations based on the current month
- **Try Instead** — Dietary and budget-friendly substitute suggestions (e.g., almond milk for milk)
- **Goes Well With** — Co-occurrence pairings (e.g., pasta → tomato sauce)

### 📋 Shopping List Management
- **Add/Remove Items** — Voice or typed commands ("Add 2 bottles of water", "Remove bread")
- **Auto-Categorization** — Items automatically categorized (dairy, produce, meat, bakery, etc.)
- **Quantity Management** — Specify quantities and units ("Add 5 oranges", "Buy 3 bags of chips")
- **Check Off Items** — Mark items as purchased ("Done with eggs", "Check off milk")

### 🔍 Voice-Activated Search
- **Product Search** — Search the catalog by name ("Find me cheese")
- **Price Range Filtering** — "Find toothpaste under $5"
- **Organic Filter** — "Find organic apples"

### 📱 UI/UX
- **Mobile-First Design** — Optimized for phones, works on tablets and desktop
- **Real-Time Feedback** — Live transcript display with action confirmations
- **Dark Mode** — Automatic system-preference detection
- **Minimalist Interface** — Clean, focused shopping experience

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 + TypeScript |
| Build Tool | Vite 6 |
| Styling | Tailwind CSS 3.4 |
| Voice | Web Speech API (browser-native) |
| NLP | Custom regex-based intent parser |
| State | React Context + useReducer |
| Persistence | localStorage |
| Testing | Vitest |
| Icons | Lucide React |

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Run tests
npm test

# Run tests with coverage
npm run test:coverage
```

### Development
```bash
npm run dev
```
Opens at `http://localhost:5173`. The app works best in **Chrome/Edge** for voice recognition.

## 🏗️ Architecture

```
src/
├── components/          # React UI components
│   ├── App.tsx          # Root orchestrator
│   ├── VoiceButton.tsx  # Animated mic button
│   ├── CommandInput.tsx # Typed command fallback
│   ├── ShoppingList.tsx # Category-grouped list
│   └── ...
├── engine/              # Core business logic
│   ├── nlp/             # Intent parser + multilingual
│   ├── suggestions/     # Smart recommendation engine
│   ├── search/          # Product search + filtering
│   └── categories/      # Auto-categorization
├── hooks/               # Custom React hooks
├── context/             # State management
├── data/                # Product catalog + static data
├── types/               # TypeScript definitions
└── utils/               # Helpers + storage
```

### NLP Pipeline

Voice/text input flows through a unified pipeline:

```
User Input (voice/typed)
    ↓
Intent Detection (regex pattern matching)
    ↓
Entity Extraction (items, quantities, units, filters)
    ↓
Command Execution (add/remove/modify/search/clear/check)
    ↓
Feedback (visual + audio confirmation)
```

### Supported Commands

| Command Pattern | Intent | Example |
|---|---|---|
| "Add [item]" | ADD | "Add milk", "Add 2 bottles of water" |
| "I need [item]" | ADD | "I need apples" |
| "Buy [item]" | ADD | "Buy me some bread" |
| "Remove [item]" | REMOVE | "Remove milk from my list" |
| "Find [item]" | SEARCH | "Find organic apples under $5" |
| "Check off [item]" | CHECK | "Check off milk" |
| "Clear the list" | CLEAR | "Start over" |

## 🌍 Multilingual Support

| Language | Add | Remove | Search |
|---|---|---|---|
| 🇺🇸 English | "Add milk" | "Remove bread" | "Find cheese" |
| 🇪🇸 Spanish | "Agregar leche" | "Quitar pan" | "Buscar queso" |
| 🇮🇳 Hindi | "जोड़ो दूध" | "हटाओ रोटी" | "ढूंढो पनीर" |

## 🧪 Testing

Unit tests cover the core engine logic:

```bash
# Run all tests
npm test

# Run with coverage
npm run test:coverage
```

Test suites:
- **intentParser.test.ts** — NLP parser (~30 tests)
- **multilingual.test.ts** — Multi-language parsing (~15 tests)
- **categorizer.test.ts** — Auto-categorization (~20 tests)
- **suggestions.test.ts** — Suggestion engine (~15 tests)
- **productSearch.test.ts** — Search + filtering (~10 tests)

## ⚠️ Browser Compatibility

| Feature | Chrome/Edge | Safari | Firefox |
|---|---|---|---|
| Voice Recognition | ✅ Full support | ✅ Supported | ❌ Text fallback |
| Voice Synthesis | ✅ Full support | ✅ Supported | ✅ Supported |
| Core App | ✅ | ✅ | ✅ |

> The Web Speech API (`SpeechRecognition`) is available in Chromium-based browsers and Safari. Unsupported browsers automatically receive the typed-command fallback, ensuring full functionality without a microphone.

## 📦 Deployment

The app is a static SPA that can be deployed to any static hosting platform:

```bash
npm run build  # Outputs to dist/
```

Deploy the `dist/` folder to Vercel, Netlify, Firebase Hosting, or any CDN.

## 🔮 Future Enhancements

- Real product pricing via Open Food Facts API
- Cloud sync with user authentication
- Inventory-aware substitutions
- Live deal/coupon integration
- Additional languages (French, German, etc.)
- PWA with offline list access
- Offline voice recognition (Whisper)

## 📄 License

MIT
