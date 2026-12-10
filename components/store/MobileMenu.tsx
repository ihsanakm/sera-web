"use client";

import Link from "next/link";
import { ArrowUpRight, CloseIcon } from "@/components/icons";
import { categories } from "@/lib/catalog";
import { hasContact, store } from "@/lib/store";
import { mainLinks } from "./Header";
import { useModal, usePanels, useStore } from "./StoreProvider";
import s from "./shell.module.css";

/** The menu opened from the header's Menu button; Shop, Search and Bag live in the header itself. */
export function MobileMenu() {
  const { setMenuOpen, saved } = useStore();
  const { menuOpen } = usePanels();
  const ref = useModal(menuOpen, true);
  const close = () => setMenuOpen(false);

  return (
    <dialog
      ref={ref}
      className={s.menu}
      aria-label="Shop menu"
      onClose={close}
      onClick={(e) => e.target === e.currentTarget && close()}
    >
      <div className={s.menuPanel}>
        <div className={s.menuHead}>
          <span className={s.logo}>
            séra<span>/seoul</span>
          </span>
          <button type="button" className={s.iconBtn} onClick={close} aria-label="Close menu">
            <CloseIcon />
          </button>
        </div>
        <nav aria-label="Shop menu" className={s.menuLinks}>
          {mainLinks.map(([href, label]) => (
            <Link key={href} href={href} onClick={close}>
              {label}
              <ArrowUpRight size={20} strokeWidth={1.5} />
            </Link>
          ))}
          <Link href="/wishlist" onClick={close}>
            Wishlist{saved.length > 0 && <sup>({saved.length})</sup>}
            <ArrowUpRight size={20} strokeWidth={1.5} />
          </Link>
        </nav>
        <div className={s.menuGroup}>
          <span className={s.menuLabel}>Shop by step</span>
          <div className={s.menuChips}>
            {categories.map((c) => (
              <Link key={c.id} href={`/shop/${c.id}`} onClick={close}>
                {c.label}
              </Link>
            ))}
          </div>
        </div>
        <div className={s.menuGroup}>
          <span className={s.menuLabel}>Help</span>
          <div className={s.menuSmall}>
            <Link href="/help/delivery-returns" onClick={close}>
              Delivery &amp; returns
            </Link>
            <Link href="/help/contact" onClick={close}>
              {hasContact ? "Contact us" : "Contact"}
            </Link>
            {store.contact.whatsapp && (
              <a href={`https://wa.me/${store.contact.whatsapp}`} target="_blank" rel="noreferrer">
                WhatsApp us
              </a>
            )}
          </div>
        </div>
      </div>
    </dialog>
  );
}
