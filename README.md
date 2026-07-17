# ChaiGPT Café — Frontend Website

A professional, single-page restaurant website built with React, Tailwind CSS, Framer Motion, React Router, and React Icons. All data (cart, orders, reservations, theme, menu availability) persists in the browser's **localStorage** — there is no backend.

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Then open the URL shown in the terminal (usually `http://localhost:5173`).

To create a production build:

```bash
npm run build
npm run preview
```

## 🗂️ Project Structure

```
src/
├── components/
│   ├── layout/      Header, Footer, Navigation, MobileMenu
│   ├── sections/    Hero, Features, MenuPreview, About, Reservation, Contact
│   ├── ui/          Button, Card, Modal, ThemeToggle, MenuCard, LoadingSpinner, ScrollToTop
│   ├── cart/        CartDrawer, CartItem, OrderSummary
│   └── common/      AnimatedSection, CountUp, StarRating
├── hooks/           useLocalStorage
├── context/         ThemeContext, CartContext, OrderContext
├── data/            menuData.js, heroImages.js, constants.js
├── utils/           helpers.js, validators.js
└── pages/           Home.jsx, Dashboard.jsx
```

## ✨ Features

- Light / Dark theme toggle with preference saved in localStorage
- Auto-playing hero image slider (5s interval, pause on hover, manual chevrons + dot indicators)
- Typing animation on the hero headline
- Animated stat counters and scroll-reveal animations throughout (Framer Motion)
- Menu system: category filtering, size/customization picker, add-to-cart
- Shopping cart: slide-in drawer, quantity controls, checkout flow, order confirmation — all in localStorage
- Table reservation system: form validation, mock availability check, confirmation modal, stored in localStorage
- Contact form with validation
- Staff Dashboard (/dashboard): order status management (advance/cancel), reservation list, revenue & stats overview, per-item menu availability toggles
- Fully responsive from 320px to 4K, mobile hamburger menu, touch-friendly controls
- Images sourced from free Unsplash stock photography

## 📝 Notes

- All images use Unsplash URLs (images.unsplash.com) — an internet connection is required to see them. Swap the URLs in src/data/menuData.js and src/data/heroImages.js for your own photos if you prefer.
- No backend/API calls are made anywhere in the app; all "orders" and "reservations" are mocked and stored locally in the browser.
- Clearing your browser's localStorage will reset the cart, order history, and reservations.
