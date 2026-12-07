# 🎁 Giftora

**Thoughtful gifts, beautifully curated.**

Giftora is a polished React gift-shopping experience for discovering romantic, celebratory, personalised, local, and international gifts across Sri Lanka and beyond.

<p align="left">
  <img src="https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white" alt="React 18" />
  <img src="https://img.shields.io/badge/TypeScript-5.7-3178C6?logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Language-EN%20%7C%20SI-551747" alt="English and Sinhala" />
</p>

> Frontend demo: the catalog, orders, users, wishlists, partner shops, and admin portal run locally in the browser using safe local persistence.

---

## ✨ Highlights

- 🛍️ Curated gift catalog with market, occasion, recipient, category, search, and reset controls
- 🇱🇰 Sri Lankan local gifts alongside 🌍 international gift ideas
- 🎯 Five-step Gift Finder for occasion, recipient, interests, and budget
- 💬 Interactive gift-assistant experience with product suggestions
- ❤️ Persistent wishlist stored safely in the browser
- 👤 Customer sign-in/registration, profile, and order-history experience
- 🎀 Personalisation options for ribbon colour and gift notes
- 🏪 Local partner-shop showcase
- 🛠️ Built-in admin console for products, orders, and partner shops
- 🌐 English/Sinhala interface toggle
- 📱 Responsive layouts and accessible interaction states
- 🔐 Input sanitisation, email validation, rate limiting, and guarded browser storage

## 🖼️ Preview

Start the app, then explore:

- **Storefront:** `http://localhost:5173/`
- **Admin portal:** `http://localhost:5173/#admin`

## 🧰 Technology

| Area | Tools |
| --- | --- |
| UI | React 18, TypeScript |
| Build | Vite 6 |
| Icons | Lucide React |
| Styling | Custom responsive CSS |
| Persistence | Browser `localStorage` via a small storage utility |
| Images | Unsplash-hosted demonstration imagery |
| Fonts | Google Fonts |

## 🚀 Getting Started

### Prerequisites

- Node.js 18 or newer
- npm

### Install and run

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173/`.

### Production build

```bash
npm run build
npm run preview
```

The production bundle is generated in `dist/`.

## 🗺️ App Views

### Store

Browse curated gifts, filter by occasion or recipient, search the catalog, save favourites, open gift details, personalise an order, and use the AI-assisted discovery experience.

### Customer portal

The account modal supports registration and sign-in, profile details, sign-out, and customer order history. Demo account data is persisted locally in the browser.

### Admin console

Open `/#admin` to manage:

- Product catalog and product details
- Partner shop listings
- Order status
- Revenue and inventory summaries

> This is an in-browser demonstration portal, not a secured server-side administration system.

## 📁 Project Structure

```text
giftora/
├── public/
│   └── assets/             # Logos, occasion artwork, and static media
├── src/
│   ├── components/         # Store, modal, drawer, and admin components
│   ├── data/
│   │   └── products.ts     # Built-in demonstration catalog
│   ├── utils/
│   │   └── security.ts     # Validation and storage utilities
│   ├── App.tsx             # Application state and view routing
│   ├── main.tsx            # React entry point
│   ├── style.css           # Global and component styling
│   └── types.ts            # Shared TypeScript types
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## 💾 Browser Storage

Giftora uses namespaced local storage for demonstration data:

- Wishlist IDs
- Current customer
- Registered demo users
- Product catalog
- Orders
- Partner shops

Storage keys are prefixed internally by `giftora_sec_`. Data may be removed through browser settings or cleared with `localStorage.clear()`.

## ⚠️ Demo Limitations

This repository is a functional frontend prototype. It does not include:

- A live payment gateway or real checkout
- Verified merchant inventory or stock feeds
- Real affiliate or purchase transactions
- Server-side authentication or authorisation
- A production database or API
- Live AI or LLM integration
- Real geolocation-based shop discovery
- Automatic international currency conversion
- Complete English/Sinhala translation
- Production policies, analytics, or legal pages

Product listings, prices, shops, images, and order records are illustrative. International products use USD; local products use LKR.

## 🔒 Security Notes

The demo includes client-side sanitisation and validation helpers, secure-storage wrappers, and basic rate limiting for simulated forms and chat interactions. These protections improve browser-only demo behaviour but cannot replace backend authentication, authorisation, server validation, or database security in a deployed production system.

## 🌍 Deployment

Build the project and deploy the generated `dist/` directory to Vite-compatible static hosting, such as Cloudflare Pages, Netlify, or Vercel.

Example Cloudflare Pages settings:

```text
Build command: npm run build
Build output: dist
```

Configure SPA routing for hash routes if you add server-side routes; the current admin and home views use URL hashes.

## 🛠️ Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Run TypeScript checks and create the production build |
| `npm run preview` | Preview the production build locally |

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Keep changes responsive and accessible
4. Run `npm run build` before submitting
5. Open a pull request with a clear summary

## 📄 License

No open-source license is currently specified. Add a `LICENSE` file before distributing or accepting contributions publicly.

---

<p align="center"><strong>Giftora — Like you mean it.</strong></p>
