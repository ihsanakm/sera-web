import Link from "next/link";
import { ProductShot } from "@/components/ProductShot";
import { byId, money, productHref, ritual } from "@/lib/catalog";
import { store } from "@/lib/store";
import s from "./ritual.module.css";
import ui from "./ui.module.css";

/** The dark three-step SKIN1004 routine block, used on the homepage and Routines. */
export function Ritual({ cta }: { cta: React.ReactNode }) {
  return (
    <section id="ritual" className={s.wrap} aria-labelledby="ritual-title">
      <div className={s.ritual}>
        <div className={s.intro}>
          <h2 id="ritual-title" className={ui.h2Display}>
            Three steps to <em className={`${ui.serif} ${ui.accentText}`}>calmer</em> skin.
          </h2>
          <p className={s.lede}>
            A gentle everyday routine from SKIN1004, built around centella asiatica from
            Madagascar.
          </p>
          {cta}
          <span className={s.fine}>{store.multiBuy.label} — applied in your bag.</span>
        </div>
        <ol className={s.steps}>
          {ritual.map((r, i) => {
            const p = byId(r.id);
            return (
              <li key={r.step} className={s.step}>
                <Link href={productHref(p)} className={s.stepLink}>
                  <span className={s.stepHead}>
                    <span className={s.stepNum}>0{i + 1}</span>
                    <span className={s.stepTag}>{r.step}</span>
                  </span>
                  <span className={s.stepMedia} style={{ background: p.modern.bg }}>
                    <ProductShot id={r.id} className={s.stepShot} sizes="260px" decorative />
                  </span>
                  <span className={s.stepText}>
                    <span className={s.stepName}>{r.label.replace(",", "")}</span>
                    <span className={s.stepPrice}>{money(p.price)}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
