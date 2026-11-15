# NoorDaily 🌙
### *Your Islamic Daily Companion*

**NoorDaily** is a modern, elegant, and peaceful Islamic daily companion designed to help Muslims remember Allah, practice their religion, access foundational Islamic knowledge in authentic Arabic, and maintain beneficial daily habits through a single, offline-first digital platform.

---

## 🌟 Core Features

- **Home Dashboard**: Dynamic Hijri & Gregorian date calculation, daily authentic reminder, today's remembrance snapshot, and quick module navigation.
- **Digital Tasbih Counter**:
  - Large ergonomic central tap counter with visual progress ring.
  - Zero-latency synthesized click sounds (Web Audio API, 100% offline).
  - Tactile haptic vibration feedback (`navigator.vibrate`).
  - Target goals (33, 99, 100, 500, Custom) with celebratory feedback.
  - Undo previous count & reset with local session history tracking.
  - Custom Dhikr creator with custom targets.
- **Islamic Books Library**:
  - Foundational Arabic texts (*The Three Fundamental Principles*, *The 40 Hadith of An-Nawawi*, *Conditions & Pillars of Salah*).
  - In-app Arabic reading experience with Right-to-Left (RTL) typography.
  - Chapter navigation, font size adjustment (A- / A+), offline preloading, and saved reading progress.
- **Daily Adhkar & Supplications**:
  - Morning, Evening, After-Salah, Sleeping, Waking, Eating, Travel, and Home invocations.
  - Arabic text, English transliteration, and translations.
  - Interactive on-card repetition counter and bookmarking.
- **Visual Islamic Guides & Infographics**:
  - Step-by-step illustrated guides for Wudu (Ablution) and Salah (Prayer).
  - Full-screen mode with interactive zoom controls.
- **Islamic Tips & Reminders**:
  - Categorized reminders for good manners, worship, family, and lifestyle.
  - Authentic references (Bukhari, Muslim, Tirmidhi, Quran) with practical action points.
  - One-tap clipboard copy and social sharing.
- **Personal Islamic Notes**:
  - Local creation, editing, tagging, search, and deletion of personal reflections and spiritual goals.
  - Persisted privately in IndexedDB via Dexie.js.
- **Unified Bookmarks & Favorites**:
  - Quick-access bookmarks across books, adhkar, guides, and tips.
- **Multilingual Support (4 Languages)**:
  - English (LTR)
  - Arabic / العربية (Native RTL layout)
  - Amharic / አማርኛ (LTR)
  - Afaan Oromoo (LTR)
- **Hybrid Offline-First & Optional Cloud Sync**:
  - **Guest Mode (Default)**: Full functionality out of the box with zero internet or registration required. All data is saved on the user's device.
  - **Registered Mode**: Optional account creation and seamless bi-directional synchronization with MongoDB Atlas.
- **Administration Dashboard (`/admin`)**:
  - Protected admin panel for managing published books, adhkar, and tips.

---

## 🎨 Color Palette & Visual Identity

- **Primary**: Deep Emerald Green (`#064E3B`)
- **Secondary**: Islamic Green (`#0F766E`)
- **Accent**: Soft Gold (`#D4AF37`)
- **Light Background**: Warm Off-White (`#F8FAF5`)
- **Dark Background**: Deep Charcoal (`#111827`)

---

## 🛠 Tech Stack

- **Frontend**: React 19, Vite, Tailwind CSS, React Router, Lucide Icons
- **Offline Storage**: IndexedDB (Dexie.js), Service Worker Cache, Web Audio API
- **Localization**: i18next & react-i18next with automatic RTL/LTR direction switching
- **Backend**: Node.js, Express.js, JWT, bcryptjs, Mongoose
- **Database**: MongoDB Atlas / Local MongoDB
- **Mobile Packaging (Future)**: Capacitor

---

## 🚀 Getting Started

### 1. Frontend (PWA)

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev

# Or build for production
npm run build
npm run preview
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### 2. Backend (REST API)

```bash
cd backend

# Install dependencies
npm install

# Configure environment variables
# Copy .env.example to .env and configure your MONGO_URI
npm start
```

Backend will run on [http://localhost:5000](http://localhost:5000) with health endpoint at `/api/health`.

---

## 📱 Progressive Web App (PWA) Installation

NoorDaily includes a complete web application manifest (`/manifest.json`) and Service Worker (`/sw.js`):
1. Open the application in Chrome, Safari, or Edge.
2. Click the **Install** or **Add to Home Screen** icon in your browser's address bar.
3. NoorDaily will install as a standalone app on your mobile device or desktop with full offline access.

---

## 📦 Future Android APK Build (Capacitor)

The codebase has zero platform-specific bottlenecks and is structured for Capacitor:
```bash
cd frontend
npm install @capacitor/core @capacitor/cli @capacitor/android
npx cap init NoorDaily com.noordaily.app --web-dir dist
npm run build
npx cap add android
npx cap open android
```

---

## 📄 Documentation

The complete Software Requirements Specification (SRS) is maintained in [documentation/SRS.md](documentation/SRS.md).

