# DRIP — Next Level Fashion Ecommerce

A fully functional Gen-Z fashion ecommerce website built with React.

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher) — Download from https://nodejs.org
- npm (comes with Node.js)

### Setup & Run

```bash
# 1. Extract the zip file, then open a terminal in the drip-store folder

# 2. Install dependencies
npm install

# 3. Start the development server
npm start

# 4. Open http://localhost:3000 in your browser
```

## ✨ Features

### Pages
- **Home** — Hero section, categories, trending & new arrivals, reviews
- **Shop** — Filter by category, sort by price/rating, search
- **Product Detail** — Image gallery, size/color picker, add to cart, reviews
- **Cart** — Full cart management, quantity updates, promo code input
- **Checkout** — 3-step checkout (Address → Payment → Review)
- **Orders** — Full order history with timeline tracking
- **Account** — Profile dashboard, order summary, quick links
- **Wishlist** — Save and manage favourite items
- **Login / Signup** — Full auth with localStorage persistence

### Functionality
- 🔐 User auth (signup/login/logout) — persisted in localStorage
- 🛒 Add to cart with size & color selection
- 💜 Wishlist toggle
- 💳 Checkout with UPI / Card / Cash on Delivery
- 📦 Order history with delivery timeline
- 🔍 Search & category/price filtering
- 📱 Fully responsive (mobile, tablet, desktop)
- 🔔 Toast notifications for all actions

### Design
- Dark theme with Gen-Z aesthetic
- Syne + DM Sans + Space Mono fonts
- Lime green (#c8ff00) accent with purple + orange highlights
- Smooth animations & hover effects
- Grid CSS layout, fully responsive

## 📁 Project Structure

```
src/
├── context/
│   └── AppContext.js     # Global state (cart, auth, orders, wishlist)
├── data/
│   └── products.js       # 12 product listings
├── components/
│   ├── Navbar.js
│   ├── Footer.js
│   ├── ProductCard.js
│   └── Notification.js
├── pages/
│   ├── Home.js
│   ├── Shop.js
│   ├── ProductDetail.js
│   ├── Cart.js
│   ├── Checkout.js
│   ├── Orders.js
│   ├── Auth.js           # Login + Signup
│   └── Account.js        # Account + Wishlist
├── App.js
├── index.js
└── index.css
```

## 🧪 Test Credentials

Create a new account via the Signup page — all data is stored in your browser's localStorage.

## 📝 Notes

- All data is stored in **localStorage** (no backend required)
- Product images are loaded from Unsplash CDN (requires internet)
- The app uses React Router v6 for navigation
