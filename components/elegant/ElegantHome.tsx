"use client";

import Image from "next/image";
import { useState } from "react";
import { LongArrow, SearchIcon } from "@/components/icons";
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
import s from "./elegant.module.css";

const tabs: ["all" | Category, string][] = [
  ["all", "All"],
  ["serums", "Serums"],
  ["toners", "Toners"],
  ["cleansers", "Cleansers"],
  ["moisturisers", "Creams"],
  ["makeup", "Makeup"],
  ["hair", "Hair"],
  ["masks", "Masks"],
];

const setBackgrounds = ["#FBE4DC", "#F8F0DA", "#E2EFE8"];

export function ElegantHome() {
  const { theme } = useReview();
  const shop = useStorefront();
  const [subscribed, setSubscribed] = useState(false);

  const products = catalog.filter((p) => shop.cat === "all" || p.cat === shop.cat);
  const featured = byId("tba");

  return (
    <div
      className={s.root}
      style={{ "--accent": theme.accent, "--tint": theme.tint } as React.CSSProperties}
    >
      <ReviewSection id="hero" label="Hero & navigation">
        <section id="top" className={s.heroSection}>
          <div className={s.announce}>
            Buy any two, save 15% <span aria-hidden className={s.sep}>—</span>
            Complimentary islandwide delivery over Rs 25,000
          </div>
          <header className={s.header}>
            <nav aria-label="Main" className={s.nav}>
              <a href="#collection">Shop</a>
              <a href="#collection">Skin</a>
              <a href="#collection">Make Up</a>
              <a href="#collection">Hair &amp; Body</a>
              <a href="#ritual">Rituals</a>
            </nav>
            <a href="#top" className={s.logo}>
              SÉRA
            </a>
            <div className={s.actions}>
              <button type="button" aria-label="Search" className={s.iconBtn}>
                <SearchIcon strokeWidth={1.2} />
              </button>
              <a href="#top" className={s.account}>
                Account
              </a>
              <button type="button" aria-label={bagLabel(shop.bag)} className={s.textBtn}>
                Bag ({shop.bag})
              </button>
            </div>
          </header>

          <div className={s.heroBody}>
            <div className={s.heroCopy}>
              <span className={s.heroEyebrow}>The Autumn Edit · MMXXVI</span>
              <h1 className={s.h1}>
                The quiet
                <br />
                <em>art of skin.</em>
              </h1>
              <div className={s.heroRow}>
                <p className={s.heroLede}>
                  Original Korean formulas from SKIN1004, Beauty of Joseon, APLB and MISSHA —
                  chosen with restraint, delivered across Sri Lanka.
                </p>
                <a href="#collection" className={s.btnLine}>
                  Discover the edit
                  <LongArrow />
                </a>
              </div>
            </div>
            <div className={s.heroArchCol}>
              <div className={s.arch}>
                <Image
                  src={lifestyle.heroPortrait}
                  alt="Soft-lit portrait with dewy, healthy skin"
                  fill
                  priority
                  sizes="(max-width: 700px) 92vw, 460px"
                  className={s.cover}
                />
                <div aria-hidden className={s.archLine} />
                <a href="#collection" className={s.archTag}>
                  <span className={s.archThumb}>
                    <ProductShot id="tba" sizes="64px" decorative />
                  </span>
                  <span className={s.archTagText}>
                    <span className={s.archTagEyebrow}>Featured</span>
                    <span className={s.archTagName}>Tone Brightening Capsule Ampoule</span>
                    <span className={s.archTagPrice}>{money(featured.price)}</span>
                  </span>
                </a>
              </div>
            </div>
          </div>

          <div className={s.features}>
            <div className={s.featureGrid}>
              <div className={s.feature}>
                <span className={s.featureNum}>i.</span>
                <div>
                  <div className={s.featureTitle}>Authentic, always</div>
                  <div className={s.featureText}>Sourced directly from each house</div>
                </div>
              </div>
              <div className={s.feature}>
                <span className={s.featureNum}>ii.</span>
                <div>
                  <div className={s.featureTitle}>NMRA approved</div>
                  <div className={s.featureText}>Registered for sale in Sri Lanka</div>
                </div>
              </div>
              <div className={s.feature}>
                <span className={s.featureNum}>iii.</span>
                <div>
                  <div className={s.featureTitle}>Featured · {money(featured.price)}</div>
                  <div className={s.featureText}>SKIN1004 Tone Brightening Capsule Ampoule</div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </ReviewSection>

      <ReviewSection id="statement" label="Philosophy statement">
        <section className={s.statement}>
          <span className={s.eyebrow}>Our philosophy</span>
          <p className={s.statementText}>
            Six Korean houses. One <em>considered</em> edit. Fewer steps, chosen well — and
            every formula sourced directly, never grey-market.
          </p>
          <div aria-hidden className={s.vline} />
        </section>
      </ReviewSection>

      <ReviewSection id="collection" label="The Collection">
        <section id="collection" className={s.collection}>
          <div className={s.collectionHead}>
            <h2 className={s.h2}>
              The <em>Collection</em>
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
              return (
                <article key={p.id} className={s.card}>
                  <div className={s.cardMedia} style={{ background: p.elegant.bg }}>
                    {p.elegant.badge && <span className={s.cardBadge}>{p.elegant.badge}</span>}
                    <ProductShot
                      id={p.id}
                      className={s.cardShot}
                      sizes="(max-width: 640px) 90vw, 320px"
                    />
                  </div>
                  <div className={s.cardInfo}>
                    <span className={s.cardBrand}>{p.brand}</span>
                    <h3 className={s.cardName}>{p.shortName}</h3>
                    <span className={s.cardSize}>{p.size}</span>
                  </div>
                  <div className={s.priceRow}>
                    <span className={s.price}>{money(p.price)}</span>
                    {p.was && <span className={s.was}>{money(p.was)}</span>}
                  </div>
                  <button
                    type="button"
                    className={s.addLink}
                    data-added={isAdded}
                    aria-label={`${isAdded ? "In your bag" : "Add to bag"}: ${p.brand} ${p.shortName}`}
                    onClick={() => shop.add(p.id)}
                  >
                    {isAdded ? "In your bag" : "Add to bag"}
                  </button>
                </article>
              );
            })}
          </div>
        </section>
      </ReviewSection>

      <ReviewSection id="ritual" label="The ritual">
        <section id="ritual" className={s.ritualSection}>
          <div className={s.ritual}>
            <div className={s.ritualArch}>
              <Image
                src={lifestyle.ritual}
                alt="Fresh green leaves and a glass skincare bottle"
                fill
                sizes="(max-width: 900px) 92vw, 620px"
                className={s.cover}
              />
            </div>
            <div className={s.ritualCopy}>
              <span className={s.eyebrow}>The ritual · SKIN1004</span>
              <h2 className={s.h2Ritual}>
                Madagascar <em>Centella,</em> in three movements.
              </h2>
              <div className={s.steps}>
                {ritual.map((r, i) => {
                  const p = byId(r.id);
                  return (
                    <div key={r.step} className={s.stepRow}>
                      <span className={s.stepNum}>{["i.", "ii.", "iii."][i]}</span>
                      <span className={s.stepThumb}>
                        <ProductShot id={r.id} sizes="72px" decorative />
                      </span>
                      <div className={s.stepBody}>
                        <div className={s.stepLabel}>{r.step}</div>
                        <div className={s.stepName}>{r.label}</div>
                      </div>
                      <span className={s.stepPrice}>{money(p.price)}</span>
                    </div>
                  );
                })}
              </div>
              <div className={s.ritualCta}>
                <a href="#collection" className={s.btnSolid}>
                  Shop the ritual
                  <LongArrow />
                </a>
                <span className={s.note}>Any two, 15% less — at checkout.</span>
              </div>
            </div>
          </div>
        </section>
      </ReviewSection>

      <ReviewSection id="sets" label="Coffrets & duos">
        <section className={s.setsSection}>
          <div className={s.sets}>
            <div className={s.setsHead}>
              <h2 className={s.h2}>
                Coffrets <em className={s.accentText}>&amp; duos</em>
              </h2>
              <p className={s.setsLede}>
                Paired by our editors to work as one — a thoughtful gift, or a quiet upgrade to
                your own shelf.
              </p>
            </div>
            <div className={s.setsGrid}>
              {bundles.map((set, k) => (
                <a key={set.name} href="#collection" className={s.setCard}>
                  <div className={s.setMedia} style={{ background: setBackgrounds[k] }}>
                    {set.items.map((id, i) => (
                      <ProductShot
                        key={i}
                        id={id}
                        className={s.setShot}
                        sizes="(max-width: 700px) 60vw, 280px"
                        decorative
                      />
                    ))}
                  </div>
                  <div className={s.setMeta}>
                    <div>
                      <div className={s.setTag}>{set.tag}</div>
                      <div className={s.setName}>
                        {set.name.replace("Madagascar Centella ", "")}
                      </div>
                    </div>
                    <span className={s.setPrice}>{money(bundlePrice(set.items))}</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      </ReviewSection>

      <ReviewSection id="houses" label="The houses">
        <section id="brands" className={s.houses}>
          <div className={`${s.eyebrow} ${s.housesLabel}`}>The houses</div>
          <div className={s.houseList}>
            {brandNames.map((n) => (
              <a key={n} href="#collection" className={s.house}>
                {n}
              </a>
            ))}
          </div>
        </section>
      </ReviewSection>

      <ReviewSection id="letters" label="Newsletter">
        <section className={s.letters}>
          <div className={s.lettersInner}>
            <span className={s.eyebrow}>Correspondence</span>
            <h2 className={s.h2Letters}>
              Letters <em>from Seoul</em>
            </h2>
            <p className={s.lettersLede}>
              {subscribed
                ? "Thank you — you’re on the list. (Demo only: nothing was sent.)"
                : "New arrivals, restocks and ritual notes — once a fortnight, never more."}
            </p>
            <form
              className={s.form}
              onSubmit={(e) => {
                e.preventDefault();
                setSubscribed(true);
              }}
            >
              <label htmlFor="sera-letters" className={s.formLabel}>
                Email address
              </label>
              <div className={s.formRow}>
                <input
                  id="sera-letters"
                  type="email"
                  required
                  placeholder="you@example.com"
                  className={s.formInput}
                />
                <button type="submit" className={s.formBtn}>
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
              <div className={s.footerBrand}>
                <span className={s.footerLogo}>SÉRA</span>
                <p className={s.footerBlurb}>
                  Original Korean skincare, curated in Colombo and delivered across Sri Lanka.
                </p>
              </div>
              <div className={s.footerCols}>
                <div className={s.footerCol}>
                  <span className={s.footerColHead}>Shop</span>
                  <a href="#collection">Cleansers</a>
                  <a href="#collection">Toners &amp; Mists</a>
                  <a href="#collection">Serums &amp; Ampoules</a>
                  <a href="#collection">Sunscreens</a>
                  <a href="#collection">Hair Care</a>
                </div>
                <div className={s.footerCol}>
                  <span className={s.footerColHead}>Care</span>
                  <a href="#top">Delivery &amp; returns</a>
                  <a href="#top">Track an order</a>
                  <a href="#top">Authenticity</a>
                  <a href="#top">Contact</a>
                </div>
                <div className={s.footerCol}>
                  <span className={s.footerColHead}>Follow</span>
                  <a href="#top">Instagram</a>
                  <a href="#top">TikTok</a>
                  <a href="#top">Facebook</a>
                </div>
              </div>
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
