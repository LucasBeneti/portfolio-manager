# Portfolio Manager

## A personal project inspired by other portfolio-tracking tools, with the same

goal: organize your assets and keep your investment allocation balanced.

Nothing the app suggests is investment advice — you're the one making the
decisions and taking the risks.

The app can be seen [here](https://portfolio-manager.<your-subdomain>.workers.dev).

<img src="./docs/assets/home-screen.png" alt="Portfolio Manager Home screen" width="400px">

### How to use

**1. Register your assets.** In the **Assets** tab, add everything you already
hold. For each asset, pick a category and give it a grade from 0 to 10. Assets
with grade 0 don't enter the suggestions.

<img src="./docs/assets/demo-current-assets.gif" alt="Demo portfolio page on all tabs" width="400px">

**2. Set your goals.** In the **Goals** tab, distribute 100% of your ideal
portfolio across the categories. For example: 45% fixed income (BRL), 25%
Brazilian stocks, 15% US stocks, 15% FIIs.

<img src="./docs/assets/goals-form-tab.png" alt="Portfolio goals tab" width="400px">

**3. Simulate a new contribution.** In the **New contribution** tab, enter the
amount you plan to invest. The app compares your current allocation with your
goals and suggests how much to put into each asset.

<img src=".docs/assets/demo-new-contribution.gif" alt="New contribution tab" width="400px">

<new contribution results screenshot>

### How the suggestions work

1. The app finds which categories are furthest below their goal.
2. Your contribution funds those categories first, biggest deficit first.
3. Within each category, assets are weighted by the grade you gave them.
4. The table is ordered by deficit.

Whole units for Brazilian stocks and FIIs, fractions for US stocks and crypto,
direct amounts for fixed income.

### Where your data lives

Everything is stored in `localStorage` in your browser. Values, grades and
goals never leave your device; only the tickers are sent to the quotes service.

The **Data** button at the top exports your portfolio to a file and imports it
back on another device.

### Running it locally

Requires Node.js 24 (see `.nvmrc`).

```bash
npm install
npm run dev
npm run build    # type-check + production build
npm run lint
Quotes come from a separate backend, configured in .env:
VITE_BFF_URL=http://localhost:3001
Without it the app still runs, just without live prices. Backend repo:
<BFF repo>.
Stack: React 19 + TypeScript, Vite, TanStack Router/Query/Table, Tailwind CSS
v4, Recharts, react-i18next (English and Portuguese). Installable as a PWA.
Deploy
Pushes to main build and deploy to Cloudflare Workers via GitHub Actions.
npm run deploy does the same locally (needs CLOUDFLARE_API_TOKEN and
CLOUDFLARE_ACCOUNT_ID).
```
