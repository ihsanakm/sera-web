import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  CashIcon,
  ReturnIcon,
  ShieldIcon,
  TruckIcon,
} from "@/components/icons";
import { JsonLd } from "@/components/JsonLd";
import { ProductShot } from "@/components/ProductShot";
import {
  brands,
  bundlePrice,
  bundles,
  byId,
  lifestyle,
  money,
  productHref,
} from "@/lib/catalog";
import { organizationSchema, websiteSchema } from "@/lib/schema";
import { store } from "@/lib/store";
import { BrandGrid } from "../BrandGrid";
import { Ritual } from "../Ritual";
import ui from "../ui.module.css";
import { Bestsellers } from "./Bestsellers";
import { Hero3D } from "./Hero3D";
import { HeroAdd } from "./HeroAdd";
import { Newsletter } from "./Newsletter";
import s from "./home.module.css";

// The catalogue has no sunscreens yet, so that step points at Skin Care for now.
const steps: { name: string; tags: string[]; href: string }[] = [
  { name: "Cleansers", tags: ["Oil", "Foam"], href: "/shop/cleansers" },
  { name: "Toners & Mists", tags: ["Prep"], href: "/shop/toners" },
  { name: "Serums & Ampoules", tags: ["Treat"], href: "/shop/serums" },
  { name: "Moisturisers", tags: ["Seal"], href: "/shop/moisturisers" },
  { name: "Sunscreens", tags: ["SPF50+"], href: "/shop/skin-care" },
  { name: "Face Masks", tags: ["Weekly"], href: "/shop/masks" },
  { name: "Makeup", tags: ["Base"], href: "/shop/makeup" },
  { name: "Hair Care", tags: ["Scalp"], href: "/shop/hair" },
];

const { delivery } = store;

const promises = [
  {
    icon: <ShieldIcon />,
    title: "Original formulas",
    text: "Sourced direct from the brands",
    href: "/help/authenticity",
  },
  {
    icon: <CashIcon />,
    title: "Cash on delivery",
    text: "Pay when your order arrives",
    href: "/help/delivery-returns",
  },
  {
    icon: <TruckIcon size={22} strokeWidth={1.5} />,
    title: `Free delivery over ${money(delivery.freeOver)}`,
    text: `Colombo in ${delivery.colombo}`,
    href: "/help/delivery-returns",
  },
  {
    icon: <ReturnIcon />,
    title: "Easy returns",
    text: `Unopened items, within ${store.returnsDays} days`,
    href: "/help/delivery-returns",
  },
];

const reasons = [
  {
    title: "Only the originals",
    text: "We buy from the brands and their authorised distributors, so every bottle holds the formula the brand made.",
  },
  {
    title: "Routines, not guesswork",
    text: "Every product sits in a step — cleanse, tone, treat, seal — and our ready-made sets put the right ones together.",
  },
  {
    title: "Delivered your way",
    text: `Free islandwide delivery over ${money(delivery.freeOver)}, a flat ${money(delivery.fee)} below that, and cash on delivery everywhere.`,
  },
];

const marquee = brands.map((b) => b.name);

export function Home() {
  const featured = byId("tba");
  const [mainSet, ...sideSets] = bundles;

  return (
    <>
      <JsonLd data={[organizationSchema(), websiteSchema()]} />

      <section className={s.hero}>
        <div className={s.stage} data-tilt-area>
          <div className={s.stageHead}>
            <h1 className={s.h1}>
              Original Korean skincare, <em className={ui.serif}>delivered.</em>
            </h1>
            <p className={s.heroCopy}>
              SKIN1004, Beauty of Joseon, APLB, MISSHA and KUNDAL — sourced direct and sent to
              your door, with cash on delivery anywhere on the island.
            </p>
            <div className={`${ui.ctaRow} ${s.stageCtas}`}>
              <Link href="/shop" className={ui.btnDark}>
                Shop bestsellers
                <span className={ui.btnArrow}>
                  <ArrowUpRight />
                </span>
              </Link>
              <Link href="/routines" className={ui.btnOutline}>
                Build a routine
              </Link>
            </div>
          </div>

          <Hero3D />

          <div className={s.heroCallout}>
            <div className={s.calloutCard}>
              <div className={s.calloutText}>
                <Link href={productHref(featured)} className={s.calloutName}>
                  Tone Brightening Capsule Ampoule
                </Link>
                <div className={s.calloutMeta}>
                  {featured.brand} · {featured.size} · {money(featured.price)}
                </div>
              </div>
              <HeroAdd id="tba" name="Tone Brightening Capsule Ampoule" />
            </div>
            <span className={s.chipSoft}>Best seller · {featured.reviews} reviews</span>
          </div>
        </div>

        <ul className={s.promises} aria-label="Why shop with us">
          {promises.map((p) => (
            <li key={p.title}>
              <Link href={p.href} className={s.promise}>
                <span className={s.promiseIcon}>{p.icon}</span>
                <span className={s.promiseText}>
                  <strong>{p.title}</strong>
                  <span>{p.text}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-label="Brands we carry" className={s.marquee}>
        <div className={s.track}>
          {[...marquee, ...marquee, ...marquee, ...marquee].map((n, i) => (
            <span key={i} className={s.marqueeItem} aria-hidden={i >= marquee.length}>
              {n}
              <span aria-hidden className={s.marqueeDot} />
            </span>
          ))}
        </div>
      </section>

      <section className={s.index} aria-labelledby="steps-title">
        <div className={s.indexIntro}>
          <h2 id="steps-title" className={`${s.h2Index} ${ui.reveal}`}>
            Every step of the <em className={ui.serif}>ten-step</em>, in one place.
          </h2>
          <p className={s.lede}>
            Start with a cleanse, finish with SPF. Pick a step and we’ll show you what Seoul
            is using right now.
          </p>
          <div className={s.indexPhoto}>
            <Image
              src={lifestyle.applying}
              alt="Applying a serum as part of an evening routine"
              fill
              sizes="(max-width: 700px) 100vw, 420px"
              className={ui.cover}
            />
          </div>
        </div>
        <ul className={`${ui.list} ${s.indexList}`}>
          {steps.map((c, i) => (
            <li key={c.name} className={ui.reveal}>
              <Link href={c.href} className={ui.listRow}>
                <span className={ui.listNum}>0{i + 1}</span>
                <span className={ui.listName}>{c.name}</span>
                <span className={ui.tags}>
                  {c.tags.map((t) => (
                    <span key={t} className={ui.tag}>
                      {t}
                    </span>
                  ))}
                </span>
                <span className={ui.circleArrow}>
                  <ArrowUpRight strokeWidth={1.6} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <Bestsellers />

      <Ritual
        cta={
          <Link href="/routines" className={ui.btnAccent}>
            Shop the ritual
            <span className={ui.btnArrowDark}>
              <ArrowUpRight />
            </span>
          </Link>
        }
      />

      <section className={s.sets} aria-labelledby="sets-title">
        <div className={s.setsHead}>
          <h2 id="sets-title" className={`${ui.h2Display} ${ui.reveal}`}>
            Better <em className={ui.serif}>together.</em>
          </h2>
          <Link href="/routines" className={ui.pillLink}>
            All routines
          </Link>
        </div>
        <div className={s.setsGrid}>
          <Link
            href={`/routines#${mainSet.slug}`}
            className={`${s.setMain} ${ui.reveal}`}
            style={{ background: mainSet.bg }}
          >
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
          </Link>
          <div className={s.setSide}>
            {sideSets.map((set) => (
              <Link
                key={set.slug}
                href={`/routines#${set.slug}`}
                className={`${s.setCard} ${ui.reveal}`}
                style={{ background: set.bg }}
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
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className={s.why} aria-labelledby="why-title">
        <div className={`${s.whyPhoto} ${ui.reveal}`}>
          <Image
            src={lifestyle.ritual}
            alt="Centella asiatica leaves with water droplets"
            fill
            sizes="(max-width: 900px) 100vw, 560px"
            className={ui.cover}
          />
          <span className={s.whyCaption}>Centella asiatica — the star of our bestsellers</span>
        </div>
        <div className={s.whyBody}>
          <span className={ui.eyebrow}>Why Séra</span>
          <h2 id="why-title" className={`${ui.h2Display} ${ui.reveal}`}>
            Korean skincare, <em className={ui.serif}>made simple.</em>
          </h2>
          <ol className={s.reasons}>
            {reasons.map((r, i) => (
              <li key={r.title} className={`${s.reason} ${ui.reveal}`}>
                <span className={s.reasonNum}>0{i + 1}</span>
                <div>
                  <h3 className={s.reasonTitle}>{r.title}</h3>
                  <p className={ui.copy}>{r.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className={ui.ctaRow}>
            <Link href="/help/authenticity" className={ui.btnOutline}>
              How we source
            </Link>
          </div>
        </div>
      </section>

      <section className={s.brands} aria-labelledby="brands-title">
        <div className={s.setsHead}>
          <h2 id="brands-title" className={`${ui.h2Display} ${ui.reveal}`}>
            Shop by <em className={ui.serif}>brand.</em>
          </h2>
          <Link href="/brands" className={ui.pillLink}>
            All brands
          </Link>
        </div>
        <BrandGrid />
      </section>

      <Newsletter />
    </>
  );
}
