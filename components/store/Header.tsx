"use client";

import Link from "next/link";
import { startTransition } from "react";
import { BagIcon, MenuIcon, SearchIcon } from "@/components/icons";
import { money } from "@/lib/catalog";
import { store } from "@/lib/store";
import { useStore } from "./StoreProvider";
import s from "./shell.module.css";

/** The slide-out menu's links; Shop, Search and Bag live in the header itself. */
export const mainLinks: [string, string][] = [
  ["/shop/skin-care", "Skin Care"],
  ["/shop/makeup", "Make Up"],
  ["/shop/hair", "Hair & Body"],
  ["/brands", "Brands"],
  ["/routines", "Routines"],
];

const items = (n: number) => `${n} ${n === 1 ? "item" : "items"}`;

// Search, the bag and the menu open their panels as transitions, so the tap
// paints at once and the panel renders without blocking (see StoreProvider's add).
export function Header() {
  const { bag, setCartOpen, setSearchOpen, setMenuOpen } = useStore();

  return (
    <>
      <div className={s.announce}>
        <span>
          Free <span className={s.announceWide}>islandwide </span>delivery over{" "}
          {money(store.delivery.freeOver)}
        </span>
        <span aria-hidden className={s.announceDot} />
        <span>Cash on delivery</span>
        <span aria-hidden className={`${s.announceDot} ${s.announceWide}`} />
        <span className={s.announceWide}>{store.multiBuy.label}</span>
      </div>
      <div className={s.navWrap}>
        <header className={s.header}>
          <Link href="/" className={s.logo} aria-label="Séra, home">
            séra<span>/seoul</span>
          </Link>
          <div className={s.headerActions}>
            <Link href="/shop" className={s.shopBtn}>
              Shop
            </Link>
            <button
              type="button"
              aria-label="Search"
              className={s.iconBtn}
              onClick={() => startTransition(() => setSearchOpen(true))}
            >
              <SearchIcon />
            </button>
            <button
              type="button"
              aria-label={`Shopping bag, ${items(bag.units)}`}
              className={s.iconBtn}
              onClick={() => startTransition(() => setCartOpen(true))}
            >
              <BagIcon />
              {bag.units > 0 && (
                <span key={bag.units} className={s.bagBadge} data-bump="true">
                  {bag.units}
                </span>
              )}
            </button>
            <button
              type="button"
              aria-label="Menu"
              className={s.iconBtn}
              onClick={() => startTransition(() => setMenuOpen(true))}
            >
              <MenuIcon />
            </button>
          </div>
        </header>
      </div>
    </>
  );
}
