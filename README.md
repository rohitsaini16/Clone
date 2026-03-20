# Minimal Amazon-like Clone

This is a starter e-commerce project built with React (Vite), Tailwind, Firebase auth, and Stripe checkout.

Quick start

1. Install frontend deps:

```bash
cd C:/Users/Lenovo/OneDrive/Desktop/Clone
npm install
```

2. Start frontend:

```bash
npm run dev
```

3. Start Stripe server (optional) in a separate terminal:

```bash
cd server
npm install
npm start
```

Notes
- Replace Firebase config in `src/context/AuthContext.jsx` and `src/services/firebase.js` with your project values.
- Replace Stripe keys in `server/index.js` (ENV) and `src/services/stripe.js`.
- Product data is in `src/utils/data.js` and uses placeholder images in `/assets`.

What's included
- Full React app with routing and pages: Home, Login, Products, Product Detail, Cart, Checkout, Orders, Profile, Admin.
- Contexts: `AuthContext` and `CartContext`.
- Simple Stripe Express server at `server/index.js` for creating checkout sessions.
