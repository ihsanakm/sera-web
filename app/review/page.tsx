import Image from "next/image";
import Link from "next/link";
import { lifestyle } from "@/lib/catalog";
import { interTight } from "@/lib/fonts";
import { cormorant } from "@/lib/fonts-review";
import s from "./landing.module.css";

const options = [
  {
    href: "/review/modern",
    letter: "A",
    name: "Modern",
    blurb:
      "Bold and playful. Rounded bento cards, big tight headlines and a bright accent colour. Feels young, social-first and energetic.",
    traits: ["Inter Tight type", "Lime accent", "Bento layout"],
    image: lifestyle.flatlay,
    alt: "Skincare bottles arranged on a soft pastel surface",
    nameClass: interTight.className,
  },
  {
    href: "/review/elegant",
    letter: "B",
    name: "Elegant",
    blurb:
      "Quiet and editorial. Serif headlines, arched photography and soft pastels. Feels premium, calm and boutique.",
    traits: ["Cormorant serif", "Rose accent", "Editorial layout"],
    image: lifestyle.heroPortrait,
    alt: "Soft-lit beauty portrait",
    nameClass: cormorant.className,
  },
];

const steps = [
  "Open each direction and scroll all the way down. Both work on phones too.",
  "Tap “Comment on a section”, then tap the part of the page you want to talk about and type your note.",
  "Try the coloured dots in the bottom bar to see other accent colours.",
  "Open “Feedback”, pick the direction you prefer, and send it with WhatsApp, email or copy-paste.",
];

export default function Landing() {
  return (
    <main className={`${s.page} ${cormorant.variable} ${interTight.variable}`}>
      <header className={s.head}>
        <p className={s.kicker}>Homepage review · November 2026</p>
        <h1 className={s.title}>
          Séra <span>— two directions for your homepage</span>
        </h1>
        <p className={s.lede}>
          Both pages use the same products, prices and sections, so you can compare look and
          feel side by side. Product names and prices are sample content for this review.
        </p>
      </header>

      <div className={s.options}>
        {options.map((o) => (
          <Link key={o.href} href={o.href} className={s.option}>
            <div className={s.media}>
              <Image src={o.image} alt={o.alt} fill sizes="(max-width: 800px) 100vw, 640px" className={s.img} priority />
              <span className={s.letter}>{o.letter}</span>
            </div>
            <div className={s.body}>
              <h2 className={`${s.name} ${o.nameClass}`}>{o.name}</h2>
              <p className={s.blurb}>{o.blurb}</p>
              <ul className={s.traits}>
                {o.traits.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <span className={s.open}>
                Open direction {o.letter} <span aria-hidden>→</span>
              </span>
            </div>
          </Link>
        ))}
      </div>

      <section className={s.how} aria-labelledby="how">
        <h2 id="how" className={s.howTitle}>
          How to leave feedback
        </h2>
        <ol className={s.steps}>
          {steps.map((t, i) => (
            <li key={i}>
              <span className={s.stepNum}>{i + 1}</span>
              <span>{t}</span>
            </li>
          ))}
        </ol>
        <p className={s.small}>
          Your notes save in this browser as you type, so you can close the page and come back
          later on the same device.
        </p>
      </section>
    </main>
  );
}
