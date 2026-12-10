"use client";

import { useEffect, useRef, useState } from "react";
import { CheckIcon, HeartIcon, PlusIcon } from "@/components/icons";
import { money, type Product } from "@/lib/catalog";
import { QtyStepper } from "../QtyStepper";
import { useStore } from "../StoreProvider";
import ui from "../ui.module.css";
import s from "./product.module.css";

export function BuyBox({ product: p }: { product: Product }) {
  const { add, qtyOf, isSaved, toggleSaved } = useStore();
  const [qty, setQty] = useState(1);
  const [pastButton, setPastButton] = useState(false);
  const [atFooter, setAtFooter] = useState(false);
  const rowRef = useRef<HTMLDivElement>(null);
  const inBag = qtyOf(p.id);
  const saved = isSaved(p.id);
  const barOn = pastButton && !atFooter;

  // On phones, show a slim add-to-bag bar once the main button has scrolled
  // away, and tuck it away again at the footer.
  useEffect(() => {
    const row = rowRef.current;
    const footer = document.querySelector("footer");
    if (!row) return;
    // The viewport is stretched far downwards, so the button only "leaves" it
    // by going off the top — even after a fast fling or a jump.
    const rowIO = new IntersectionObserver(([e]) => setPastButton(!e.isIntersecting), {
      rootMargin: "0px 0px 100000px 0px",
    });
    const footerIO = new IntersectionObserver(([e]) => setAtFooter(e.isIntersecting));
    rowIO.observe(row);
    if (footer) footerIO.observe(footer);
    return () => {
      rowIO.disconnect();
      footerIO.disconnect();
    };
  }, []);

  const addToBag = () => {
    add(p.id, qty);
    setQty(1);
  };

  return (
    <div className={s.buy}>
      <div ref={rowRef} className={s.buyRow}>
        <QtyStepper value={qty} onChange={setQty} label={p.name} />
        <button type="button" className={`${ui.btnDark} ${s.buyBtn}`} onClick={addToBag}>
          Add to bag · {money(p.price * qty)}
          <span className={ui.btnArrow}>
            <PlusIcon />
          </span>
        </button>
        <button
          type="button"
          className={s.wishBtn}
          aria-pressed={saved}
          aria-label={`Save ${p.name} to wishlist`}
          onClick={() => toggleSaved(p.id)}
        >
          <HeartIcon size={20} />
        </button>
      </div>
      {inBag > 0 && (
        <p className={s.inBag}>
          <CheckIcon size={14} /> {inBag} in your bag
        </p>
      )}

      <div className={s.bar} data-buybar={barOn ? "on" : "off"} inert={!barOn}>
        <div className={s.barText}>
          <span className={s.barName}>{p.name}</span>
          <span className={s.barPrice}>{money(p.price)}</span>
        </div>
        <button type="button" className={ui.btnDark} onClick={addToBag}>
          Add to bag
          <span className={ui.btnArrow}>
            <PlusIcon />
          </span>
        </button>
      </div>
    </div>
  );
}
