# Haven — Hotel & Restaurant UI Prototype

A responsive React UI prototype for a hotel and restaurant platform, organized around three business outcomes:

1. Customer experience
2. Revenue growth
3. Business growth

## Stack

- React + Vite
- Node.js
- Express.js (small sample API)
- Lucide React icons
- CSS

**No MongoDB, database, authentication provider, or real payment gateway is configured.** This is a front-end prototype with sample data and local UI interactions.

## Requirements

- Node.js 18 or later
- npm

## Run locally

```bash
npm install
npm run dev
```

Open:

- Frontend: http://localhost:5173
- Express health endpoint: http://localhost:5000/api/health
- Sample summary endpoint: http://localhost:5000/api/summary

## Build

```bash
npm run build
```

## Main screens

- Customer experience: discovery, food menu, add-to-cart demo, coupon demo, rewards and stay card.
- Revenue growth: KPI cards, revenue charts, sales channels, top items and revenue opportunities.
- Business growth: customer segments, loyalty programme, retention trend and growth opportunities.
- Orders & bookings: sample order queue with interactive status updates.
- Menu management: food categories and sample menu.
- Customer management: sample customer directory and segments.
- Offers & rewards: coupon cards and statuses.

## Prototype limitations

- All displayed business figures and customer records are illustrative.
- Cart and order status interactions are in-memory only.
- Checkout is a demonstration; no payment is processed.
- Buttons show prototype feedback where a real workflow is not implemented.
- Data resets when the page is refreshed.
- Images are loaded from Unsplash and require an internet connection.

## Project structure

```text
hotel-restaurant-prototype/
├── server/
│   └── index.js
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── index.html
├── package.json
└── vite.config.js
```
