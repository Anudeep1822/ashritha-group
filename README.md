# Ashritha Group — Supermarket & Chit Funds

A frontend website for Ashritha Group, built with **Next.js 16** (App Router, TypeScript, React 19).
One split screen opens either business as its own full page:

- **Ashritha Supermarket** (green) — the store day hour by hour, six departments, a demo
  cart, a dish-to-shopping-list basket builder, and store directions.
- **Ashritha Chit Funds** (navy) — a six-step explainer of how a chit works, a chit planner
  with live sliders and a chart, sample schemes, an auction tracker, a visit checklist and
  branch directions.

A draggable gold seam sits between the two, and a floating dock switches businesses from any page.

> Every figure on the site — prices, schemes, auction results, wallet balance, the loyalty
> programme and the "since 1994" line — is **sample data** waiting for approval. The chit fund
> numbers are illustrations for education, not an offer or a promised payout.

This is the same site you had as a single `index.html`, rebuilt as a proper Next.js project so
it runs on localhost and deploys to Vercel, with the content split into small files you can edit.

---

## Run it on your computer

You need **Node.js 20.9 or newer** (`node -v` to check).

```bash
npm install
npm run dev
```

Open **http://localhost:3000**.

Other commands:

```bash
npm run build    # production build
npm run start    # run the production build locally (after npm run build)
npm run lint     # check the code with ESLint
```

---

## Deploy to Vercel

No configuration or environment variables are needed — it is a static frontend.

**Option A — from the Vercel website**

1. Push this folder to a GitHub repository.
2. On [vercel.com](https://vercel.com) choose **Add New → Project** and import that repository.
3. Vercel detects Next.js automatically. Leave every setting as it is and click **Deploy**.

**Option B — from the terminal**

```bash
npm i -g vercel
vercel          # first run: links the project and deploys a preview
vercel --prod   # deploys to production
```

---

## Pages

| URL             | What it shows                                  |
| --------------- | ---------------------------------------------- |
| `/`             | Both businesses side by side (the split home)  |
| `/supermarket`  | Ashritha Supermarket on its own                |
| `/chit-funds`   | Ashritha Chit Funds on its own                 |

The cart, the chit planner sliders, the department you last viewed and your visit-checklist
ticks are kept in your own browser (localStorage). Nothing is sent anywhere, and there is no
login, payment or order — the cart only copies your list as text.

---

## Where to edit things

All the content lives in plain data files under `src/data/`, so you can change wording and
numbers without touching the components:

| File                     | What is in it                                                        |
| ------------------------ | -------------------------------------------------------------------- |
| `src/data/site.ts`       | Brand names, opening hours, the sample auction time                  |
| `src/data/locations.ts`  | **Stores and branches** — names, addresses and map directions        |
| `src/data/supermarket.ts`| Store day, departments, products and prices, basket dishes           |
| `src/data/chit.ts`       | Schemes, auction results, the worked example, FAQ, visit checklist   |

**To set real store/branch directions**, edit `src/data/locations.ts` and give each place a real
`address` and `mapsQuery`. The `mapsQuery` is what Google Maps routes to when a visitor taps
**Directions** (a full address, or `"Ashritha Supermarket, <area>, <city>"`, works best).

**Images** are in `public/img/` — `logo.jpg`, `market.jpg` and `food1–3.jpg`. Replace a file with
one of the same name to swap it. (The chit fund side currently reuses the group logo; drop in a
separate Ashritha Chit Funds logo when you have one and point the chit pages at it.)

---

## Project layout

```
src/
  app/              routes: / , /supermarket , /chit-funds , not-found, layout, favicon
  components/
    layout/         header, hero, seam, dock, footer, page shell
    market/         store day, departments, shop, quick basket
    chit/           hub wheel, calculator, step deck, planner, schemes, auctions, FAQ, planner state
    cart/           cart state, drawer, add/stepper buttons
  data/             all the editable content (see the table above)
  lib/              money formatting, chit maths, the India clock, localStorage helpers
public/img/         logo and photos
```

## How it is built

- **Next.js 16** App Router with Cache Components and Partial Prefetching on, so switching
  between the three pages feels instant. Every page is prerendered as static HTML.
- **Self-hosted fonts** (`@fontsource`): DM Serif Display for headings, Figtree for text. No
  request to Google Fonts, so the site works offline and loads faster.
- The clock-driven parts (what is happening in the store now, open/closed labels, the auction
  countdown) read the time in India (Asia/Kolkata) in the browser and update every minute.

## Credits

Fonts are licensed under the SIL Open Font License 1.1: **DM Serif Display** (Colophon
Foundry / Google) and **Figtree** (Erik Kennedy).
