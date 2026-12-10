import type { Metadata } from "next";
import Link from "next/link";
import { PlusIcon } from "@/components/icons";
import { ProductShot } from "@/components/ProductShot";
import { AddAllButton } from "@/components/store/AddAllButton";
import c from "@/components/store/content.module.css";
import { Ritual } from "@/components/store/Ritual";
import ui from "@/components/store/ui.module.css";
import {
  bundleFullPrice,
  bundlePrice,
  bundles,
  byId,
  money,
  productHref,
  ritual,
} from "@/lib/catalog";
import { store } from "@/lib/store";

export const metadata: Metadata = {
  title: "Skincare routines & sets",
  description:
    "How to layer a Korean skincare routine, morning and evening, plus ready-made sets. Buy any 2, save 15% — applied in your bag.",
  alternates: { canonical: "/routines" },
};

type Step = { name: string; note: string; href: string };

const morning: Step[] = [
  { name: "Cleanse", note: "A gentle cleanse, or just water.", href: "/shop/cleansers" },
  { name: "Tone", note: "Rebalance skin and prep it for what follows.", href: "/shop/toners" },
  { name: "Treat", note: "A serum or ampoule for your main concern.", href: "/shop/serums" },
  { name: "Moisturise", note: "Seal everything in.", href: "/shop/moisturisers" },
  { name: "Protect", note: "Sunscreen, every morning.", href: "/shop/skin-care" },
];

const evening: Step[] = [
  { name: "Oil cleanse", note: "Melts away sunscreen and makeup.", href: "/shop/cleansers" },
  { name: "Second cleanse", note: "A foam cleanser for whatever’s left.", href: "/shop/cleansers" },
  { name: "Tone", note: "Same as the morning.", href: "/shop/toners" },
  { name: "Treat", note: "Soothing, firming or brightening.", href: "/shop/serums" },
  { name: "Moisturise", note: "A richer layer is fine at night.", href: "/shop/moisturisers" },
];

const tips = [
  {
    title: "Thinnest to thickest",
    text: "Watery textures go on first and creams last, so each layer can sink in.",
  },
  {
    title: "One new product at a time",
    text: "Patch-test first, then give it a couple of weeks before you add the next one.",
  },
  {
    title: "A mask once or twice a week",
    text: "Use a sheet mask after toner in the evening, then carry on with your routine.",
  },
];

export default function RoutinesPage() {
  const ritualIds = ritual.map((r) => r.id);

  return (
    <>
      <div className={`${ui.page} ${c.pageTop}`}>
        <nav aria-label="Breadcrumb">
          <ol className={ui.crumbs}>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li aria-current="page">Routines</li>
          </ol>
        </nav>
        <div className={ui.pageHead}>
          <h1 className={ui.h1Huge}>
            Routines <em className={ui.serif}>&amp; sets</em>
          </h1>
          <p className={ui.lede}>
            Pairings that work together. {store.multiBuy.label} applies automatically, so every
            set is already discounted in your bag.
          </p>
        </div>
      </div>

      <Ritual
        cta={
          <AddAllButton ids={ritualIds} className={ui.btnAccent}>
            Add all three · {money(bundlePrice(ritualIds))}
            <span className={ui.btnArrowDark}>
              <PlusIcon />
            </span>
          </AddAllButton>
        }
      />

      <div className={ui.page}>
        <h2 className={`${ui.h2Display} ${c.setsTitle}`}>
          Better <em className={ui.serif}>together.</em>
        </h2>
        <div className={c.sets}>
          {bundles.map((b) => (
            <article key={b.slug} id={b.slug} className={c.set}>
              <div className={c.setMedia} style={{ background: b.bg }}>
                {b.items.map((id, i) => (
                  <ProductShot
                    key={i}
                    id={id}
                    className={c.setShot}
                    sizes="(max-width: 700px) 45vw, 300px"
                    decorative
                  />
                ))}
              </div>
              <div className={c.setBody}>
                <span className={c.setTag}>{b.tag}</span>
                <h3 className={c.setName}>{b.name}</h3>
                <ul className={c.setItems}>
                  {b.items.map((id, i) => {
                    const p = byId(id);
                    return (
                      <li key={i}>
                        <Link href={productHref(p)}>{p.name}</Link>
                        <span>{money(p.price)}</span>
                      </li>
                    );
                  })}
                </ul>
                <div className={c.setPriceRow}>
                  <span className={c.setPrice}>{money(bundlePrice(b.items))}</span>
                  <span className={c.setWas}>
                    <span className={ui.srOnly}>Was </span>
                    {money(bundleFullPrice(b.items))}
                  </span>
                </div>
                <AddAllButton ids={b.items} className={`${ui.btnDark} ${ui.btnWide}`}>
                  Add set to bag
                  <span className={ui.btnArrow}>
                    <PlusIcon />
                  </span>
                </AddAllButton>
              </div>
            </article>
          ))}
        </div>

        <section className={c.guide} aria-labelledby="guide-title">
          <div className={ui.pageHead}>
            <h2 id="guide-title" className={`${ui.h2Display} ${ui.reveal}`}>
              How to <em className={ui.serif}>layer.</em>
            </h2>
            <p className={ui.lede}>
              New to Korean skincare? Here’s where each step goes. You don’t need all of them —
              start with cleanse, moisturise and sunscreen.
            </p>
          </div>
          <div className={c.guideCards}>
            {(
              [
                ["Morning", morning],
                ["Evening", evening],
              ] as const
            ).map(([title, steps]) => (
              <div key={title} className={`${c.guideCard} ${ui.reveal}`}>
                <h3 className={c.guideTitle}>{title}</h3>
                <ol className={c.guideSteps}>
                  {steps.map((st, i) => (
                    <li key={st.name}>
                      <Link href={st.href} className={c.guideStep}>
                        <span className={c.guideNum}>0{i + 1}</span>
                        <span className={c.guideText}>
                          <strong>{st.name}</strong>
                          <span>{st.note}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
          <ul className={c.tips}>
            {tips.map((t) => (
              <li key={t.title} className={ui.reveal}>
                <h3 className={c.tipTitle}>{t.title}</h3>
                <p className={ui.copy}>{t.text}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
