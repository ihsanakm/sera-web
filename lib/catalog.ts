import { store } from "./store";

export type Category =
  | "serums"
  | "toners"
  | "cleansers"
  | "moisturisers"
  | "makeup"
  | "hair"
  | "masks";

export type ProductId =
  | "tba"
  | "oil"
  | "trica"
  | "rice"
  | "lighton"
  | "cream"
  | "egf"
  | "purito"
  | "toning"
  | "bb"
  | "kundal"
  | "mask";

export type Product = {
  id: ProductId;
  /** URL slug for the product page. */
  slug: string;
  brand: string;
  /** Full name, used by the store and the Modern direction. */
  name: string;
  /** Shorter name, used by the Elegant direction. */
  shortName: string;
  size: string;
  price: number;
  was?: number;
  reviews: number;
  cat: Category;
  /**
   * Draft copy written only from what each product's name says. Replace with
   * the brands' official descriptions before launch.
   */
  description: string;
  highlights: string[];
  howTo: string;
  modern: { badge: string; sale?: boolean; bg: string };
  elegant: { badge: string; bg: string };
};

/**
 * Real packshots, normalised by scripts/normalize-products.mjs: square, white
 * background, product bottom-aligned so rows of them share a "shelf".
 */
export const productImage = (id: ProductId) => `/images/products/${id}.jpg`;

/**
 * Transparent cutouts of the same packshots (scripts/cutout-products.mjs), for
 * the hero's 3D scene where bottles float free of any background.
 */
export const productCutImage = (id: ProductId) => `/images/products/cut/${id}.png`;

export const lifestyle = {
  heroPortrait: "/images/lifestyle/hero-portrait.jpg",
  ritual: "/images/lifestyle/ritual.jpg",
  texture: "/images/lifestyle/texture.jpg",
  flatlay: "/images/lifestyle/flatlay.jpg",
  applying: "/images/lifestyle/applying.jpg",
  modelCloseup: "/images/lifestyle/model-closeup.jpg",
};

export const catalog: Product[] = [
  {
    id: "tba",
    slug: "skin1004-centella-tone-brightening-capsule-ampoule",
    brand: "SKIN1004",
    name: "Madagascar Centella Tone Brightening Capsule Ampoule",
    shortName: "Tone Brightening Capsule Ampoule",
    size: "100ml",
    price: 8990,
    reviews: 38,
    cat: "serums",
    description:
      "A lightweight ampoule from SKIN1004’s Madagascar Centella line, made for skin that looks dull or uneven. It takes its name from the brightening capsules suspended in the formula.",
    highlights: ["Centella asiatica from Madagascar", "Tone-brightening capsules", "Layers under cream"],
    howTo:
      "After toner, press two or three drops into the face and neck, morning and evening. Finish with SPF in the day.",
    modern: { badge: "Best seller", bg: "#EBDCD6" },
    elegant: { badge: "Best seller", bg: "#F7E3E3" },
  },
  {
    id: "oil",
    slug: "skin1004-centella-light-cleansing-oil",
    brand: "SKIN1004",
    name: "Madagascar Centella Light Cleansing Oil",
    shortName: "Centella Light Cleansing Oil",
    size: "200ml",
    price: 7500,
    reviews: 17,
    cat: "cleansers",
    description:
      "A light cleansing oil for the first step of a double cleanse. It loosens sunscreen and makeup, then turns milky and rinses away when it meets water.",
    highlights: ["Centella asiatica from Madagascar", "First cleanse", "Rinses clean"],
    howTo:
      "Massage two pumps over dry skin. Add a little water to emulsify, then rinse. Follow with a foam cleanser.",
    modern: { badge: "Best seller", bg: "#DFE5D6" },
    elegant: { badge: "Best seller", bg: "#E3F0E8" },
  },
  {
    id: "trica",
    slug: "skin1004-centella-tea-trica-relief-ampoule",
    brand: "SKIN1004",
    name: "Madagascar Centella Tea-Trica Relief Ampoule",
    shortName: "Tea-Trica Relief Ampoule",
    size: "100ml",
    price: 8990,
    reviews: 6,
    cat: "serums",
    description:
      "A relief ampoule that pairs centella with tea tree, for days when skin looks red, congested or stressed.",
    highlights: ["Centella asiatica", "Tea tree", "For blemish-prone skin"],
    howTo:
      "After toner, smooth a few drops over the whole face, or pat onto the areas that need it most.",
    modern: { badge: "Editors’ choice", bg: "#D7E3DB" },
    elegant: { badge: "Editors’ choice", bg: "#E6EEF8" },
  },
  {
    id: "rice",
    slug: "beauty-of-joseon-glow-replenishing-rice-milk",
    brand: "Beauty of Joseon",
    name: "Glow Replenishing Rice Milk",
    shortName: "Glow Replenishing Rice Milk",
    size: "150ml",
    price: 7500,
    reviews: 1,
    cat: "toners",
    description:
      "A milky rice toner that preps skin after cleansing and leaves it soft, with a healthy glow.",
    highlights: ["Rice", "Milky toner", "Daily prep step"],
    howTo: "After cleansing, pour a little into your palms or onto a cotton pad and pat into skin.",
    modern: { badge: "Most repurchased", bg: "#E8E1D3" },
    elegant: { badge: "Most repurchased", bg: "#F8F0DC" },
  },
  {
    id: "lighton",
    slug: "beauty-of-joseon-light-on-serum-centella-vita-c",
    brand: "Beauty of Joseon",
    name: "Light On Serum: Centella + Vita C",
    shortName: "Light On Serum: Centella + Vita C",
    size: "30ml",
    price: 6990,
    reviews: 0,
    cat: "serums",
    description:
      "A serum that pairs soothing centella with vitamin C, for skin that looks brighter and more even.",
    highlights: ["Centella asiatica", "Vitamin C", "Morning or night"],
    howTo:
      "After toner, apply two or three drops. New to vitamin C? Start every other day. Wear SPF in the day.",
    modern: { badge: "Editors’ choice", bg: "#ECE3C9" },
    elegant: { badge: "Editors’ choice", bg: "#FBF0D6" },
  },
  {
    id: "cream",
    slug: "skin1004-centella-tone-brightening-capsule-cream",
    brand: "SKIN1004",
    name: "Madagascar Centella Tone Brightening Capsule Cream",
    shortName: "Tone Brightening Capsule Cream",
    size: "75ml",
    price: 8990,
    reviews: 10,
    cat: "moisturisers",
    description:
      "The cream partner to the Tone Brightening Capsule Ampoule: a soft moisturiser that seals in your serum step.",
    highlights: ["Centella asiatica from Madagascar", "Tone-brightening capsules", "Last step of the routine"],
    howTo: "As the last step of your routine, smooth a pea-sized amount over the face and neck.",
    modern: { badge: "Most repurchased", bg: "#EBDCD6" },
    elegant: { badge: "Most repurchased", bg: "#F7E3E3" },
  },
  {
    id: "egf",
    slug: "aplb-collagen-egf-peptide-ampoule-serum",
    brand: "APLB",
    name: "Collagen EGF Peptide Ampoule Serum",
    shortName: "Collagen EGF Peptide Ampoule Serum",
    size: "40ml",
    price: 5500,
    reviews: 0,
    cat: "serums",
    description:
      "An ampoule serum with collagen, EGF and peptides, for skin that wants to look firmer and bouncier.",
    highlights: ["Collagen", "EGF", "Peptides"],
    howTo: "After toner, apply two or three drops and pat until absorbed. Follow with moisturiser.",
    modern: { badge: "Hot on social", bg: "#DADFEA" },
    elegant: { badge: "", bg: "#ECE5F6" },
  },
  {
    id: "purito",
    slug: "purito-seoul-wonder-releaf-centella-serum",
    brand: "PURITO SEOUL",
    name: "Wonder Releaf Centella Serum",
    shortName: "Wonder Releaf Centella Serum",
    size: "60ml",
    price: 3475,
    was: 6950,
    reviews: 1,
    cat: "serums",
    description: "A gentle centella serum for sensitive skin that is easily irritated.",
    highlights: ["Centella asiatica", "For sensitive skin", "Layers easily"],
    howTo: "After toner, apply a small amount and pat in. Follow with moisturiser.",
    modern: { badge: "−50%", sale: true, bg: "#DCE6D8" },
    elegant: { badge: "Seasonal offer", bg: "#E6EEF8" },
  },
  {
    id: "toning",
    slug: "skin1004-centella-toning-toner",
    brand: "SKIN1004",
    name: "Madagascar Centella Toning Toner",
    shortName: "Centella Toning Toner",
    size: "210ml",
    price: 7500,
    reviews: 5,
    cat: "toners",
    description:
      "A centella toner that rebalances skin after cleansing and gets it ready for the serums that follow.",
    highlights: ["Centella asiatica from Madagascar", "Daily toning step", "Preps for serums"],
    howTo: "After cleansing, sweep over the face with a cotton pad, or pat in with your hands.",
    modern: { badge: "Buy 2, save 15%", bg: "#D7E3DB" },
    elegant: { badge: "", bg: "#E6EEF8" },
  },
  {
    id: "bb",
    slug: "missha-m-perfect-cover-bb-cream-27-honey-beige",
    brand: "MISSHA",
    name: "M Perfect Cover BB Cream EX #27 Honey Beige",
    shortName: "M Perfect Cover BB Cream EX #27 Honey Beige",
    size: "50ml",
    price: 6500,
    reviews: 0,
    cat: "makeup",
    description:
      "MISSHA’s Perfect Cover BB cream in shade #27 Honey Beige: one step to even out skin tone.",
    highlights: ["Shade #27 Honey Beige", "Covers in one step", "Base makeup"],
    howTo:
      "After skincare, dot over the face and blend outwards with fingers, a sponge or a brush.",
    modern: { badge: "Best seller", bg: "#E8DCCD" },
    elegant: { badge: "Best seller", bg: "#FBE5DA" },
  },
  {
    id: "kundal",
    slug: "kundal-macadamia-ultra-hair-serum-cherry-blossom",
    brand: "KUNDAL",
    name: "Macadamia Ultra Hair Serum, Cherry Blossom",
    shortName: "Macadamia Ultra Hair Serum, Cherry Blossom",
    size: "100ml",
    price: 6500,
    reviews: 0,
    cat: "hair",
    description:
      "A leave-in hair serum with macadamia, for smoother, shinier lengths, scented with cherry blossom.",
    highlights: ["Macadamia", "Cherry blossom scent", "Leave-in"],
    howTo: "Work one or two pumps through the mid-lengths and ends of damp or dry hair. Don’t rinse.",
    modern: { badge: "Hot on social", bg: "#EDDCE0" },
    elegant: { badge: "", bg: "#F8E1EA" },
  },
  {
    id: "mask",
    slug: "missha-airy-fit-sheet-mask-aloe-3-pack",
    brand: "MISSHA",
    name: "Airy Fit Sheet Mask Aloe (Pack of 3)",
    shortName: "Airy Fit Sheet Mask Aloe, Set of 3",
    size: "3 × 19g",
    price: 1350,
    was: 1470,
    reviews: 0,
    cat: "masks",
    description: "Three aloe sheet masks for a quick, soothing hit of hydration.",
    highlights: ["Aloe", "Pack of 3", "Weekly reset"],
    howTo:
      "After toner, lay a sheet over clean skin for 15–20 minutes. Remove it and pat in what’s left.",
    modern: { badge: "New", bg: "#DCE6D8" },
    elegant: { badge: "New", bg: "#E3F0E8" },
  },
];

export const byId = (id: ProductId) => catalog.find((p) => p.id === id)!;

export const bySlug = (slug: string) => catalog.find((p) => p.slug === slug);

export const productHref = (p: Product) => `/products/${p.slug}`;

/** Non-breaking space so "Rs" never wraps away from the amount. */
export const money = (n: number) => "Rs " + n.toLocaleString("en-US");

/** Full price of a set before the multi-buy offer. */
export const bundleFullPrice = (ids: ProductId[]) =>
  ids.reduce((sum, id) => sum + byId(id).price, 0);

/** Bundle price under the store's own "buy any 2, save 15%" offer. */
export const bundlePrice = (ids: ProductId[]) =>
  Math.round(bundleFullPrice(ids) * (1 - store.multiBuy.rate));

/* ---------- Categories & collections ---------- */

export const categories: { id: Category; label: string; blurb: string }[] = [
  { id: "cleansers", label: "Cleansers", blurb: "Oil and foam cleansers for the classic double cleanse." },
  { id: "toners", label: "Toners & Mists", blurb: "Prep steps that rebalance skin after cleansing." },
  {
    id: "serums",
    label: "Serums & Ampoules",
    blurb: "Concentrated treatments for brightening, soothing and firming.",
  },
  { id: "moisturisers", label: "Moisturisers", blurb: "Creams that seal in everything underneath." },
  { id: "masks", label: "Masks", blurb: "Sheet masks for a weekly reset." },
  { id: "makeup", label: "Make Up", blurb: "Korean base makeup, starting with BB cream." },
  { id: "hair", label: "Hair & Body", blurb: "Serums and treatments for hair and scalp." },
];

export const categoryLabel = (c: Category) => categories.find((x) => x.id === c)!.label;

export type Collection = { slug: string; title: string; blurb: string; cats: Category[] };

/** Shop pages: one per category, plus Skin Care, which groups the skincare steps. */
export const collections: Collection[] = [
  {
    slug: "skin-care",
    title: "Skin Care",
    blurb: "Every step of the routine, from the first cleanse to the last layer.",
    cats: ["cleansers", "toners", "serums", "moisturisers", "masks"],
  },
  ...categories.map((c) => ({ slug: c.id, title: c.label, blurb: c.blurb, cats: [c.id] })),
];

export const collectionBySlug = (slug: string) => collections.find((c) => c.slug === slug);

export const inCollection = (c: Collection) => catalog.filter((p) => c.cats.includes(p.cat));

/* ---------- Brands ---------- */

export type Brand = { slug: string; name: string; blurb: string };

/** Draft brand blurbs; confirm wording with Séra. */
export const brands: Brand[] = [
  {
    slug: "skin1004",
    name: "SKIN1004",
    blurb: "Seoul skincare built around centella asiatica from Madagascar.",
  },
  {
    slug: "beauty-of-joseon",
    name: "Beauty of Joseon",
    blurb: "Modern formulas inspired by hanbang, Korea’s traditional herbal medicine.",
  },
  { slug: "aplb", name: "APLB", blurb: "Korean ampoules and serums with a focus on firming care." },
  {
    slug: "missha",
    name: "MISSHA",
    blurb: "One of the brands that made BB cream a K-beauty staple, plus everyday skincare and masks.",
  },
  { slug: "kundal", name: "KUNDAL", blurb: "Korean hair and body care with soft, signature scents." },
  {
    slug: "purito-seoul",
    name: "PURITO SEOUL",
    blurb: "Gentle, centella-based formulas for sensitive skin.",
  },
  { slug: "axis-y", name: "AXIS-Y", blurb: "Korean skincare for balanced, healthy-looking skin." },
];

export const brandBySlug = (slug: string) => brands.find((b) => b.slug === slug);

export const brandOf = (p: Product) => brands.find((b) => b.name === p.brand);

export const productsOf = (b: Brand) => catalog.filter((p) => p.brand === b.name);

/** The six brands from the original homepage design; the review pages use this list. */
export const brandNames = [
  "SKIN1004",
  "Beauty of Joseon",
  "APLB",
  "MISSHA",
  "KUNDAL",
  "AXIS-Y",
];

/* ---------- Search ---------- */

/** True when every word of the query appears in the product's brand, name, category or highlights. */
export function matchesQuery(p: Product, query: string) {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!terms.length) return true;
  const text = `${p.brand} ${p.name} ${categoryLabel(p.cat)} ${p.highlights.join(" ")}`.toLowerCase();
  return terms.every((t) => text.includes(t));
}

/* ---------- Sets & routines ---------- */

export type Bundle = { slug: string; tag: string; name: string; items: ProductId[]; bg: string };

export const bundles: Bundle[] = [
  {
    slug: "everyday-brightening-duo",
    tag: "SKIN1004",
    name: "Madagascar Centella Everyday Brightening Duo",
    items: ["tba", "cream"],
    bg: "#EBDCD6",
  },
  {
    slug: "rice-glow-set",
    tag: "Beauty of Joseon × MISSHA",
    name: "Rice Glow Set",
    items: ["rice", "bb"],
    bg: "#E8E1D3",
  },
  {
    slug: "day-night-glow-pack",
    tag: "APLB",
    name: "Day & Night Glow Pack",
    items: ["egf", "egf"],
    bg: "#DADFEA",
  },
];

export const ritual: { step: string; id: ProductId; label: string }[] = [
  { step: "Cleanse", id: "oil", label: "Madagascar Centella Light Cleansing Oil, 200ml" },
  { step: "Tone", id: "toning", label: "Madagascar Centella Toning Toner, 210ml" },
  { step: "Treat", id: "trica", label: "Madagascar Centella Tea-Trica Relief Ampoule, 100ml" },
];
