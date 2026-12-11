# ذائقہ Restaurant - World Class Website

A complete, production-ready restaurant website built with React, TypeScript, Vite, and Firebase.

## 🌐 Live Website
**https://zaiqa-restaurant-d3812.web.app**

## 📦 GitHub Repository
**https://github.com/Hamza641-sys/zaiqa-restaurent**

---

## 🚀 Tech Stack

- **Frontend:** React 19 + TypeScript + Vite
- **Animations:** Framer Motion
- **Backend:** Firebase Firestore (real-time database)
- **Hosting:** Firebase Hosting
- **Styling:** Pure CSS with CSS Variables (no Tailwind)
- **Icons:** Lucide React + React Icons

---

## ✨ Features

| Feature | Details |
|---|---|
| 🏠 Hero Section | Animated Urdu name ذائقہ with parallax background slideshow |
| 🍽️ Full Menu | 18 dishes across 5 categories with cart integration |
| 🛒 Cart System | Persistent cart with localStorage + Firebase order placement |
| 📅 Reservation | Table booking system saved to Firestore |
| 👨‍🍳 Chef Section | Real chef photos with about/story section |
| 📞 Contact | Contact form + Google Maps |
| 🔧 Admin Panel | Real-time orders & reservation management at `/admin` |
| 📱 Responsive | Fully mobile-friendly design |

---

## 🛠️ Local Development

```bash
# Install dependencies
npm install

# Create .env file
cp .env.example .env
# Fill in your Firebase config values

# Start dev server
npm run dev

# Build for production
npm run build
```

---

## 🔥 Deploy to Firebase

```bash
# Build first
npm run build

# Deploy hosting only
firebase deploy --only hosting

# Deploy everything
firebase deploy
```

---

## ⚙️ GitHub Actions Auto-Deploy Setup

To enable automatic deployment on every push to `main`:

1. Go to: **https://github.com/Hamza641-sys/zaiqa-restaurent/settings/secrets/actions**
2. Add these secrets:

| Secret Name | Value |
|---|---|
| `VITE_FIREBASE_API_KEY` | Your Firebase API Key |
| `VITE_FIREBASE_AUTH_DOMAIN` | zaiqa-restaurant-d3812.firebaseapp.com |
| `VITE_FIREBASE_PROJECT_ID` | zaiqa-restaurant-d3812 |
| `VITE_FIREBASE_STORAGE_BUCKET` | zaiqa-restaurant-d3812.firebasestorage.app |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | 133168712460 |
| `VITE_FIREBASE_APP_ID` | Your App ID |
| `VITE_FIREBASE_MEASUREMENT_ID` | G-5Z8PJ7RT50 |
| `FIREBASE_SERVICE_ACCOUNT` | Firebase service account JSON |

---

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar/          # Sticky nav with cart
│   ├── Hero/            # Animated hero with Urdu name
│   ├── Menu/            # Menu grid + dish modal
│   ├── Chef/            # Chef photos + about
│   ├── Cart/            # Cart sidebar + order modal
│   ├── Reservation/     # Table booking form
│   ├── Contact/         # Contact form + map
│   └── Footer/          # Footer with links
├── pages/               # Route pages
├── context/             # CartContext
├── firebase/            # Firebase config + Firestore services
└── data/                # Menu items data
```

---

## 📞 Contact Numbers
- 0333-5977007
- 0336-9000480
