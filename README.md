# Séra — storefront

Next.js 16 storefront for Séra, a Korean skincare store in Sri Lanka, built on
Direction A (Modern) from the homepage review.

| Route                    | What it is                                                  |
| ------------------------ | ----------------------------------------------------------- |
| `/`                      | Homepage                                                    |
| `/shop`, `/shop/[slug]`  | All products, Skin Care, and one page per category          |
| `/products/[slug]`       | Product page                                                |
| `/brands`, `/brands/[slug]` | Brand index and brand pages                              |
| `/routines`              | The three-step ritual and the sets                          |
| `/wishlist`              | Saved products (this browser only)                          |
| `/checkout`, `/checkout/confirmed` | Checkout and order confirmation                   |
| `/help/[topic]`          | Delivery & returns, Authenticity, Contact & order help, Privacy, Terms of sale |
| `/review`                | The original two-direction homepage review, kept for reference (`/modern` and `/elegant` redirect there) |

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000
```

## Where things live

- `lib/catalog.ts` — products, categories, collections, brands, sets and search.
- `lib/store.ts` — store settings: demo mode, the multi-buy offer, delivery fee
  and times, returns window, contact details, business details and social
  links. Contact, business and social details are hidden until filled in; a
  WhatsApp number also turns on the floating chat button.
- `lib/pricing.ts` — bag totals (multi-buy discount, delivery).
- `lib/orders.ts` — order shape and `submitOrder()`, the one function to
  replace when orders go to a real backend.
- `lib/schema.ts` — structured data (OnlineStore, WebSite search, Product with
  shipping and returns, breadcrumbs).
- `components/store/` — the store UI. `StoreProvider` holds the bag and
  wishlist; `StoreShell` adds the offers bar, header, footer, bag drawer,
  search and phone menu.

## Design system

- **Colour:** ink `#0d0d0d`, paper `#efeeea` and one accent, lime `#d4f36b`.
  Product cards add soft tints. Tokens live in `components/store/shell.module.css`.
- **Type:** Inter Tight for display, Instrument Serif italic for single accent
  words, Inter for reading. Sizes come from one scale (`--fs-xs` … `--fs-2xl`);
  body text runs at 1.6 line height, long-form copy at 1.7.
- **Motion:** sections fade up as they scroll in, using CSS scroll-driven
  animations, which need no JavaScript. Visitors who prefer reduced motion get
  none.

## Performance

Lab check, phone profile (4× CPU slowdown, slow 4G, no cache), median of three
runs on a local production build: LCP 1.0–1.8 s, CLS 0, INP under 110 ms
(targets: 2.5 s, 0.1, 200 ms). Re-check on the live domain with PageSpeed
Insights after deploying.

What keeps it fast:

- Every page is static HTML; images are AVIF/WebP at the right size, and the
  likely LCP image is preloaded.
- Only the store's three fonts are preloaded (Inter and Inter Tight as single
  variable files). The archived review's fonts set `preload: false`, because
  the build otherwise preloads every font on every route.
- `main` is at least a screen tall, so the footer can't jump when a
  browser-rendered page (bag, wishlist, checkout) fills in.
- Adding to the bag and opening panels are React transitions, and the scroll
  lock is applied after the panel paints, so taps respond at once.
- Product cards are memoised: adding one product re-renders that card only.

## Demo mode

`store.demo` in `lib/store.ts` is on. While it is:

- the bag and wishlist are saved in the visitor's browser only;
- checkout keeps the order in the browser tab and says that nothing was sent;
- every page is `noindex`, and `robots.txt` blocks crawlers.

Turn it off only once orders reach a real backend.

## Product photos

Raw packshots go in `assets-src/products/<id>.(jpg|png|webp)` (ids are in
`lib/catalog.ts`). Normalise them before building:

```bash
node scripts/normalize-products.mjs
```

This trims the white margins and places each product bottom-aligned on a
1000×1000 white square in `public/images/products/<id>.jpg`. The site
multiplies them onto the tinted cards, so the white disappears.

Lifestyle photos live in `public/images/lifestyle/`. Sources and licences are
listed in `public/images/CREDITS.md`. The packshots are not licensed for
commercial use; see that file.

## Deploy

```bash
npx vercel deploy --prod
```

Set `NEXT_PUBLIC_SITE_URL` to the live domain so the sitemap and product
structured data use it.

## Placeholder content to confirm with Séra

- **Prices, names, sizes, review counts and badges** are sample content from
  the design files.
- **Product descriptions, highlights and how-to-use** are draft copy written
  only from the product names. Replace with the brands' official copy.
- **Brand blurbs** are drafts.
- **Policies** in `lib/store.ts` marked TBC: delivery fee (Rs 400), delivery
  times, 14-day returns, opening hours.
- **The multi-buy rule:** 15% off full-price items once the bag holds two or
  more; sale items are excluded. Free delivery is judged after the discount.
- **Sourcing claims:** the Authenticity page, the homepage "Why Séra" section and
  the trust strip say products come from the brands or their authorised
  distributors. Séra must confirm that is true before launch.
- **Privacy and Terms** are plain-language drafts that match how the site works
  today (no tracking cookies, bag kept in the browser). Have them checked
  before launch, and update Privacy if analytics or a payment provider is added.
- **Contact details, business registration and social links** are blank, so
  they are hidden.
- **Reviews and testimonials:** there are none on the site. The review counts
  on products come from the design files; replace them with real counts or
  remove them. Add customer quotes only with the customer's permission.
- **There are no sunscreens in the catalogue**, so the homepage "Sunscreens"
  step links to Skin Care for now.
- **Accent and hero colours** use the review defaults (Lime, Sage). Change
  `--accent` and `--hero-tint` in `components/store/shell.module.css`.
