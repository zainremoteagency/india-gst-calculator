# GSTCalc India — India GST Calculator (2026)

A fast, client-side **India GST Calculator** built with React, TypeScript, Vite, and Tailwind CSS. Designed with a deep navy and emerald fintech aesthetic, instant Indian Rupee (`en-IN`) formatting, and full support for **GST 2.0** tax slabs (`0%`, `5%`, `12%`, `18%`, `28%`, `40%`, plus custom rates).

- **Live URL (live 300x250 ads, premium gold/navy branding, Cloudflare auto-deploy connected):** https://india-gst-calculator.pages.dev/
- **GitHub Repository:** `zainremoteagency/india-gst-calculator`
- **Contact:** `nexusempire48@gmail.com`

---

## Features

- **Add GST (Exclusive Mode):** Computes `GST = Base × Rate / 100` and `Total = Base + GST`.
- **Remove GST / Reverse GST (Inclusive Mode):** Computes `Base = Total × 100 / (100 + Rate)` and `GST = Total − Base`.
- **Quantity & Pre-GST Discount:** Applies trade discounts before GST per Section 15 of the CGST Act, scaled across item quantity.
- **Supply Type Split:** Instant toggle between **Intra-state (CGST + SGST, 50/50 split)** and **Inter-state (IGST, 100%)**.
- **Interactive Visuals & Utilities:** Live SVG donut + stacked bar breakdown, worked formula display with live numbers, quick preset examples, 1-click Copy Summary, Print Invoice Summary (`@media print` styled), and Reset.
- **GST 2.0 Reference & Guides:** Click-to-load GST slab table (including September 2025 GST 2.0 5%/18%/40% updates), Add/Remove formulas, CGST vs SGST vs IGST explainer, Rule 46 invoice checklist, 10-question FAQ accordion, and in-app Trust & Legal tabs (About, Privacy Policy, Terms, Disclaimer, Contact).
- **100% Client-Side Privacy:** No API keys, no backend servers, and no user data leaves the browser.

---

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

The production static bundle is output to `dist/`.

---

## Cloudflare Pages Deployment Steps

1. Push this codebase to the public GitHub repository **`zainremoteagency/india-gst-calculator`**.
2. Log in to the **Cloudflare Dashboard** → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Select the repository **`zainremoteagency/india-gst-calculator`**.
4. Configure the build settings:
   - **Production branch:** `main`
   - **Framework preset:** `Vite` (or `None`)
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
5. Click **Save and Deploy**. Cloudflare Pages will publish the site to **`https://india-gst-calculator.pages.dev/`**.

---

## SEO Checklist

- [x] Specific `<title>` (`India GST Calculator (2026) - Add & Remove GST, CGST SGST IGST | GSTCalc India`)
- [x] Compelling `<meta name="description">`, `keywords`, `robots`, and `theme-color` (`#0B162C`)
- [x] Canonical URL pointing to `https://india-gst-calculator.pages.dev/`
- [x] Open Graph (`og:*`) and Twitter Card (`twitter:*`) tags
- [x] JSON-LD Structured Data: `WebApplication`, `BreadcrumbList`, and `FAQPage` (matching visible FAQs)
- [x] Single `<h1>` in hero, semantic `<h2>` and `<h3>` hierarchy, accessible labels
- [x] `public/robots.txt`, `public/sitemap.xml`, and `public/favicon.svg`

---

## Adsterra Compliance Rules

All ad slots are managed via `src/components/AdSlot.tsx` and currently render clean `"Advertisement"` placeholders until domain approval:

1. **Placements Included:**
   - `728×90` leaderboard below the hero (`adsterra-top-leaderboard-728x90`)
   - `300×250` sidebar rectangle (`adsterra-sidebar-300x250`)
   - In-content unit between the GST slab/guide section and FAQ accordion (`adsterra-in-content-between-slabs-faq`)
2. **Strict Policy Guardrails:**
   - No real ad scripts included before domain approval.
   - **No popunders, social bars, or sticky/floating overlay ads.**
   - **No fake buttons or misleading UI** inside ad containers.
   - Generous margins around calculator inputs and action buttons to prevent accidental clicks.
   - Look for `ADSTERRA_PASTE_POINT` in `src/components/AdSlot.tsx` to insert approved banner scripts after `india-gst-calculator.pages.dev` is verified.
