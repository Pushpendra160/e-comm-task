# E-Commerce App (Next.js + Express + MongoDB + Stripe)

## Overview
This is a full-stack e-commerce web app with a Next.js frontend and an Express backend. It uses MongoDB for order storage and Stripe for payment processing. Product data and cart state are managed on the frontend.

---

## Features
- Browse products (static data, no DB)
- Add to cart, update quantity, remove items
- Cart state persists in localStorage
- Checkout with Stripe (hosted payment page)
- Orders stored in MongoDB (only orders, no products/cart)
- Stripe webhook updates order status
- Responsive UI with Tailwind CSS and shadcn/ui

---

## Folder Structure
```
e-comm/
  client/   # Next.js frontend
    src/
      app/           # Pages (products, cart, checkout, success, cancel)
      components/    # UI components
      context/       # CartContext (cart state)
      data.ts        # Static product data
      api/           # API helpers (checkout, stripe)
  server/   # Express backend
    src/
      controllers/   # orderController.js (order logic)
      routes/        # orderRoutes.js (order API)
      index.js       # Main server, Stripe integration
```

---

## Setup Instructions

### 1. Clone the Repository
```
git clone <repo-url>
cd e-comm
```

### 2. Install Dependencies
- **Frontend:**
  ```
  cd client
  npm install
  npm install @stripe/react-stripe-js @stripe/stripe-js
  ```
- **Backend:**
  ```
  cd ../server
  npm install
  ```

### 3. Environment Variables
- **Backend:**
  - `STRIPE_SECRET_KEY` (your Stripe secret key)
  - `STRIPE_WEBHOOK_SECRET` (from Stripe dashboard, webhook endpoint)
  - `MONGO_URI` (your MongoDB connection string)
- **Frontend:**
  - `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` (your Stripe publishable key)

### 4. Start the Servers
- **Backend:**
  ```
  cd server
  npm run dev
  ```
- **Frontend:**
  ```
  cd ../client
  npm run dev
  ```

### 5. Stripe Webhook Setup
- Use [ngrok](https://ngrok.com/) to expose your backend if running locally:
  ```
  ngrok http 4000
  ```
- Add the public ngrok URL as a webhook endpoint in your Stripe dashboard (e.g., `https://xxxx.ngrok.io/api/stripe-webhook`).
- Copy the webhook signing secret to your backend `.env` as `STRIPE_WEBHOOK_SECRET`.

---

## How the App Works

1. **Browse Products:**
   - Products are loaded from `client/src/data.ts`.
2. **Add to Cart:**
   - Cart state is managed by React Context and saved in localStorage.
3. **Cart Page:**
   - View, increase/decrease quantity, or remove items.
4. **Checkout:**
   - User enters email and is redirected to Stripe Checkout.
5. **Payment:**
   - On successful payment, Stripe redirects to `/success` and triggers a webhook.
6. **Order Storage:**
   - Orders are saved in MongoDB with status `pending`, updated to `success` by the webhook.
7. **Cart Cleared:**
   - Cart is cleared after successful payment.

---

## Order Management
- Orders are stored in the `orders` collection in MongoDB.
- Each order includes: items, status, transactionId (Stripe session ID), and customer email.
- No other collections are used.

---

## Customization
- To add/edit products, update `client/src/data.ts`.
- To change Stripe keys or MongoDB URI, update your `.env` files.

---

## Troubleshooting
- If webhooks are not working, check ngrok/public URL and webhook secret.
- If cart is not clearing, ensure CartProvider wraps all pages and `/success` page calls `clearCart()` in a `useEffect` with an empty dependency array.
- For Stripe test cards, use `4242 4242 4242 4242` with any future date and CVC.

---

## Credits
- Built with Next.js, Express, MongoDB, Stripe, Tailwind CSS, and shadcn/ui.
