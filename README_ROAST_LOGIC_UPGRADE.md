# Roast Logic Upgrade Bundle

This bundle adds:
- Hero toggle (**education** vs **swagger**)
- Membership + Certification CTAs (Stripe hosted links)
- Markdown-powered Blog (React Router + React Markdown)
- Tailwind CSS setup (optional but recommended)

## 1) Copy files into your Vite app
Unzip these into your project root (the folder that contains `src/` and `index.html`).

## 2) Install deps
```bash
npm i react-router-dom react-markdown
# Tailwind (optional, for the styling classes used)
npm i -D tailwindcss postcss autoprefixer @tailwindcss/typography
```

## 3) Enable Tailwind
- Ensure `tailwind.config.cjs`, `postcss.config.cjs`, and `src/index.css` from this bundle are in your project.
- In `index.html`, ensure `<link rel="stylesheet" href="/src/index.css">` is present if not already handled by Vite.

## 4) Run
```bash
npm run dev
```

Visit:
- `/` → home (toggle hero inside `src/App.jsx` by changing `HERO_STYLE`)
- `/blog` → blog index
- `/blog/water-for-coffee-fast-wins` → sample post

## 5) Payments
- **Stripe**: Replace the placeholder links in `STRIPE` object in `src/App.jsx` with real **Payment Links** from your Stripe Dashboard.
- **Shopify** (optional): Set `SHOPIFY.ENABLED = true` and replace the alerts with your Buy Button embed script and product IDs.

## Notes
- If you don't want Tailwind, you can still use the components, but classes won't style. Tailwind is strongly recommended for the provided UI.
