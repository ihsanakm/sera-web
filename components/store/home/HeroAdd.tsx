"use client";

import { CheckIcon, PlusIcon } from "@/components/icons";
import type { ProductId } from "@/lib/catalog";
import { useStore } from "../StoreProvider";
import ui from "../ui.module.css";

/** Round add button on the hero product callout. */
export function HeroAdd({ id, name }: { id: ProductId; name: string }) {
  const { qtyOf, add, setCartOpen } = useStore();
  const inBag = qtyOf(id) > 0;
  return (
    <button
      type="button"
      className={ui.roundBtn}
      onClick={() => (inBag ? setCartOpen(true) : add(id))}
      aria-label={inBag ? `${name} is in your bag. View bag` : `Add ${name} to bag`}
    >
      {inBag ? <CheckIcon size={18} /> : <PlusIcon size={18} strokeWidth={1.8} />}
    </button>
  );
}
