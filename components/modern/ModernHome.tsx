"use client";

import Image from "next/image";
import { useState } from "react";
import {
  ArrowUpRight,
  CheckIcon,
  HeartIcon,
  PlusIcon,
  SearchIcon,
  TruckIcon,
} from "@/components/icons";
import { ProductShot } from "@/components/ProductShot";
import { ReviewBar } from "@/components/review/ReviewBar";
import { useReview } from "@/components/review/ReviewProvider";
import { ReviewSection } from "@/components/review/ReviewSection";
import {
  brandNames,
  bundlePrice,
  bundles,
  byId,
  catalog,
  lifestyle,
  money,
  ritual,
  type Category,
} from "@/lib/catalog";
import { bagLabel, useStorefront } from "@/lib/useStorefront";
import s from "./modern.module.css";

const tabs: ["all" | Category, string][] = [
  ["all", "All"],
  ["serums", "Serums & Ampoules"],
  ["toners", "Toners"],
  ["cleansers", "Cleansers"],
  ["moisturisers", "Moisturisers"],
  ["makeup", "Makeup"],
  ["hair", "Hair"],
  ["masks", "Masks"],
];

const steps: { name: string; tags: string[]; cat: "all" | Category }[] = [
  { name: "Cleansers", tags: ["Oil", "Foam"], cat: "cleansers" },
  { name: "Toners & Mists", tags: ["Prep"], cat: "toners" },
  { name: "Serums & Ampoules", tags: ["Treat"], cat: "serums" },
  { name: "Moisturisers", tags: ["Seal"], cat: "moisturisers" },
  { name: "Sunscreens", tags: ["SPF50+"], cat: "all" },
  { name: "Face Masks", tags: ["Weekly"], cat: "masks" },
  { name: "Makeup", tags: ["Base"], cat: "makeup" },
  { name: "Hair Care", tags: ["Scalp"], cat: "hair" },
];

const heroShots = [
  { id: "toning" as const, cls: s.heroShotSide },
  { id: "tba" as const, cls: s.heroShotMain },
  { id: "cream" as const, cls: s.heroShotSmall },
];

export function ModernHome() {
  const { theme } = useReview();
  const shop = useStorefront();
  const [subscribed, setSubscribed] = useState(false);

  const products = catalog.filter((p) => shop.cat === "all" || p.cat === shop.cat);
  const featured = byId("tba");
  const [mainSet, ...sideSets] = bundles;

  return (
    <div
      className={s.root}
      style={{ "--accent": theme.accent, "--hero-tint": theme.tint } as React.CSSProperties}
    >
      <ReviewSection id="nav" label="Navigation">
        <div className={s.navWrap}>
          <header className={s.header}>
            <a href="#top" className={s.logo}>
              séra<span>/seoul</span>
            </a>
            <nav aria-label="Main" className={s.nav}>
              <a href="#shop">Shop</a>
              <a href="#index">Skin Care</a>
              <a href="#index">Make Up</a>
              <a href="#index">Hair &amp; Body</a>
              <a href="#brands">Brands</a>
              <a href="#ritual">Routines</a>
            </nav>
            <div className={s.headerActions}>
              <button type="button" aria-label="Search" className={s.iconBtn}>
                <SearchIcon />
              </button>
              <button type="button" aria-label={bagLabel(shop.bag)} className={s.bagBtn}>
                <span>Bag</span>
                <span className={s.bagCount}>{shop.bag}</span>
              </button>
            </div>
          </header>
        </div>
      </ReviewSection>

      <ReviewSection id="hero" label="Hero">
        <section id="top" className={s.hero}>
          <div className={s.heroGrid}>
            <div className={s.heroVisual}>
              <div aria-hidden className={s.heroGlow} />
              <div className={s.heroTop}>
                <span className={s.chip}>The Centella Edit</span>
                <span aria-hidden className={s.dots}>
                  <span />
                  <span />
                  <span />
                </span>
              </div>
              <div className={s.heroShots}>
                {heroShots.map((h, i) => (
                  <ProductShot
                    key={h.id}
                    id={h.id}
                    className={h.cls}
                    sizes="(max-width: 700px) 50vw, 440px"
                    preload={i === 1}
                  />
                ))}
              </div>
              <div className={s.heroCallout}>
                <div className={s.calloutCard}>
                  <div className={s.calloutText}>
                    <div className={s.calloutName}>Tone Brightening Capsule Ampoule</div>
                    <div className={s.calloutMeta}>
                      {featured.brand} · {featured.size} · {money(featured.price)}
                    </div>
                  </div>
                  <button
                    type="button"
                    className={s.roundBtn}
                    onClick={() => shop.add("tba")}
                    aria-label="Add Tone Brightening Capsule Ampoule to bag"
                  >
                    {shop.added.has("tba") ? <CheckIcon size={18} /> : <PlusIcon size={18} strokeWidth={1.8} />}
                  </button>
                </div>
                <span className={s.chipSoft}>Best seller · {featured.reviews} reviews</span>
              </div>
            </div>

            <div className={s.heroSide}>
              <div className={s.introCard}>
                <p className={s.introText}>
                  Original formulas from SKIN1004, Beauty of Joseon, APLB, MISSHA &amp;
                  KUNDAL — sourced direct, delivered islandwide.
                </p>
                <div className={s.ctaRow}>
                  <a href="#shop" className={s.btnDark}>
                    Shop bestsellers
                    <span className={s.btnArrow}>
                      <ArrowUpRight />
                    </span>
                  </a>
                  <a href="#ritual" className={s.btnOutline}>
                    Build a routine
                  </a>
                </div>
              </div>
              <div className={s.promoRow}>
                <div className={s.promoAccent}>
                  <span>Buy any 2</span>
                  <span className={s.promoBig}>−15%</span>
                </div>
                <div className={s.promoDark}>
                  <TruckIcon />
                  <span className={s.promoDarkText}>
                    Free islandwide delivery over Rs 25,000
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </ReviewSection>

      <ReviewSection id="marquee" label="Brand marquee">
        <section aria-label="Brands we carry" className={s.marquee}>
          <div className={s.track}>
            {[...brandNames, ...brandNames, ...brandNames, ...brandNames].map((n, i) => (
              <span key={i} className={s.marqueeItem} aria-hidden={i >= brandNames.length}>
                {n}
                <span aria-hidden className={s.marqueeDot} />
              </span>
            ))}
          </div>
        </section>
      </ReviewSection>

      <ReviewSection id="index" label="Shop by step">
        <section id="index" className={s.index}>
          <div className={s.indexIntro}>
            <h2 className={s.h2Index}>
              Every step of the <em className={s.serif}>ten-step</em>, in one place.
            </h2>
            <p className={s.lede}>
              Start with a cleanse, finish with SPF. Pick a step and we’ll show you what
              Seoul is using right now.
            </p>
            <div className={s.indexPhoto}>
              <Image
                src={lifestyle.applying}
                alt="Applying a serum as part of an evening routine"
                fill
                sizes="(max-width: 700px) 100vw, 420px"
                className={s.cover}
              />
            </div>
          </div>
          <div className={s.indexList}>
            {steps.map((c, i) => (
              <a
                key={c.name}
                href="#shop"
                className={s.indexRow}
                onClick={() => shop.setCat(c.cat)}
              >
                <span className={s.indexNum}>0{i + 1}</span>
                <span className={s.indexName}>{c.name}</span>
                <span className={s.tags}>
                  {c.tags.map((t) => (
                    <span key={t} className={s.tag}>
                      {t}
                    </span>
                  ))}
                </span>
                <span className={s.circleArrow}>
                  <ArrowUpRight strokeWidth={1.6} />
                </span>
              </a>
            ))}
          </div>
        </section>
      </ReviewSection>

      <ReviewSection id="bestsellers" label="Bestsellers">
        <section id="shop" className={s.shop}>
          <div className={s.shopHead}>
            <h2 className={s.h2Huge}>
              Bestsellers<sup>({products.length})</sup>
            </h2>
            <div role="group" aria-label="Filter by category" className={s.tabs}>
              {tabs.map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  className={s.tab}
                  aria-pressed={shop.cat === key}
                  onClick={() => shop.setCat(key)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
          <div className={s.grid}>
            {products.map((p) => {
              const isAdded = shop.added.has(p.id);
              const isSaved = shop.saved.has(p.id);
              const meta =
                p.size +
                (p.reviews ? ` · ${p.reviews} ${p.reviews === 1 ? "review" : "reviews"}` : "");
              return (
                <article key={p.id} className={s.card}>
                  <div className={s.cardMedia} style={{ background: p.modern.bg }}>
                    {p.modern.badge && (
                      <span className={p.modern.sale ? `${s.badge} ${s.badgeSale}` : s.badge}>
                        {p.modern.badge}
                      </span>
                    )}
                    <button
                      type="button"
                      className={s.wish}
                      aria-pressed={isSaved}
                      aria-label={`Save ${p.name} to wishlist`}
                      onClick={() => shop.toggleSaved(p.id)}
                    >
                      <HeartIcon />
                    </button>
                    <ProductShot
                      id={p.id}
                      className={s.cardShot}
                      sizes="(max-width: 640px) 90vw, 340px"
                    />
                    <button
                      type="button"
                      className={s.addBtn}
                      data-added={isAdded}
                      aria-label={`Add ${p.name} to bag`}
                      onClick={() => shop.add(p.id)}
                    >
                      <span>{isAdded ? "Added to bag" : "Add to bag"}</span>
                      <span className={s.addDot}>
                        {isAdded ? <CheckIcon /> : <PlusIcon />}
                      </span>
                    </button>
                  </div>
                  <div className={s.cardInfo}>
                    <div className={s.cardText}>
                      <span className={s.cardMeta}>
                        {p.brand} · {meta}
                      </span>
                      <h3 className={s.cardName}>{p.name}</h3>
                    </div>
                    <div className={s.priceCol}>
                      <span className={s.price}>{money(p.price)}</span>
                      {p.was && <span className={s.was}>{money(p.was)}</span>}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </ReviewSection>

      <ReviewSection id="ritual" label="Three-step ritual">
        <section id="ritual" className={s.ritualWrap}>
          <div className={s.ritual}>
            <div className={s.ritualIntro}>
              <h2 className={s.h2Ritual}>
                Three steps to <em className={`${s.serif} ${s.accentText}`}>calmer</em> skin.
              </h2>
              <p className={s.ritualLede}>
                A gentle everyday routine from SKIN1004, built around centella asiatica from
                Madagascar.
              </p>
              <a href="#shop" className={s.btnAccent}>
                Shop the ritual
                <span className={s.btnArrowDark}>
                  <ArrowUpRight />
                </span>
              </a>
              <span className={s.fine}>Buy any 2, save 15% — applied at checkout.</span>
            </div>
            <div className={s.steps}>
              {ritual.map((r, i) => {
                const p = byId(r.id);
                return (
                  <div key={r.step} className={s.step}>
                    <div className={s.stepHead}>
                      <span className={s.stepNum}>0{i + 1}</span>
                      <span className={s.stepTag}>{r.step}</span>
                    </div>
                    <div className={s.stepMedia} style={{ background: p.modern.bg }}>
                      <ProductShot id={r.id} className={s.stepShot} sizes="260px" decorative />
                    </div>
                    <div className={s.stepText}>
                      <span className={s.stepName}>{r.label.replace(",", "")}</span>
                      <span className={s.stepPrice}>{money(p.price)}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </ReviewSection>

      <ReviewSection id="sets" label="Sets — Better together">
        <section className={s.sets}>
          <div className={s.setsHead}>
            <h2 className={s.h2Ritual}>
              Better <em className={s.serif}>together.</em>
            </h2>
            <a href="#shop" className={s.pillLink}>
              All routines
            </a>
          </div>
          <div className={s.setsGrid}>
            <a href="#shop" className={s.setMain} style={{ background: "#EBDCD6" }}>
              <div className={s.setHead}>
                <div className={s.setTitle}>
                  <span className={s.setTag}>{mainSet.tag}</span>
                  <span className={s.setName}>{mainSet.name}</span>
                </div>
                <span className={s.setPrice}>{money(bundlePrice(mainSet.items))}</span>
              </div>
              <div className={s.setShots}>
                {mainSet.items.map((id, i) => (
                  <ProductShot
                    key={i}
                    id={id}
                    className={s.setMainShot}
                    sizes="(max-width: 700px) 45vw, 340px"
                    decorative
                  />
                ))}
              </div>
            </a>
            <div className={s.setSide}>
              {sideSets.map((set, k) => (
                <a
                  key={set.name}
                  href="#shop"
                  className={s.setCard}
                  style={{ background: k === 0 ? "#E8E1D3" : "#DADFEA" }}
                >
                  <div className={s.setCardText}>
                    <div className={s.setTitle}>
                      <span className={s.setTag}>{set.tag}</span>
                      <span className={s.setCardName}>{set.name}</span>
                    </div>
                    <span className={`${s.setPrice} ${s.setPriceSm}`}>
                      {money(bundlePrice(set.items))}
                    </span>
                  </div>
                  <div className={s.setCardShots}>
                    {set.items.map((id, i) => (
                      <ProductShot
                        key={i}
                        id={id}
                        className={s.setSideShot}
                        sizes="180px"
                        decorative
                      />
                    ))}
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      </ReviewSection>

      <ReviewSection id="brands" label="Brands grid">
        <section id="brands" className={s.brands}>
          <div className={s.brandGrid}>
            {brandNames.map((n, i) => (
              <a key={n} href="#shop" className={s.brandCell}>
                <span className={s.brandNum}>(0{i + 1})</span>
                <span className={s.brandRow}>
                  <span className={s.brandName}>{n}</span>
                  <ArrowUpRight size={18} strokeWidth={1.6} />
                </span>
              </a>
            ))}
          </div>
        </section>
      </ReviewSection>

      <ReviewSection id="newsletter" label="Newsletter">
        <section className={s.newsWrap}>
          <div className={s.news}>
            <h2 className={s.h2News}>
              Restocks &amp; drops, <em className={s.serif}>first.</em>
            </h2>
            <form
              className={s.newsForm}
              onSubmit={(e) => {
                e.preventDefault();
                setSubscribed(true);
              }}
            >
              <label htmlFor="sera-email" className={s.newsLabel}>
                {subscribed
                  ? "Thanks — you’re on the list. (Demo only: nothing was sent.)"
                  : "Email address — once a fortnight, never more."}
              </label>
              <div className={s.newsField}>
                <input
                  id="sera-email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  className={s.newsInput}
                />
                <button type="submit" className={s.newsBtn}>
                  Subscribe
                </button>
              </div>
            </form>
          </div>
        </section>
      </ReviewSection>

      <ReviewSection id="footer" label="Footer">
        <footer className={s.footer}>
          <div className={s.footerInner}>
            <div className={s.footerTop}>
              <p className={s.footerBlurb}>
                Original Korean skincare, beauty &amp; hair care — curated in Colombo,
                delivered across Sri Lanka.
              </p>
              <div className={s.footerCols}>
                <div className={s.footerCol}>
                  <span>Shop</span>
                  <a href="#shop">Cleansers</a>
                  <a href="#shop">Toners &amp; Mists</a>
                  <a href="#shop">Serums &amp; Ampoules</a>
                  <a href="#shop">Sunscreens</a>
                  <a href="#shop">Hair Care</a>
                </div>
                <div className={s.footerCol}>
                  <span>Help</span>
                  <a href="#top">Delivery &amp; returns</a>
                  <a href="#top">Track your order</a>
                  <a href="#top">Authenticity</a>
                  <a href="#top">Contact</a>
                </div>
                <div className={s.footerCol}>
                  <span>Follow</span>
                  <a href="#top">Instagram</a>
                  <a href="#top">TikTok</a>
                  <a href="#top">Facebook</a>
                </div>
              </div>
            </div>
            <div aria-hidden className={s.wordmark}>
              séra
            </div>
            <div className={s.footerBase}>
              <span>© 2026 Séra — Demo storefront</span>
              <span>Visa · Mastercard · Amex · Cash on delivery</span>
            </div>
          </div>
        </footer>
      </ReviewSection>

      <ReviewBar />
    </div>
  );
}
