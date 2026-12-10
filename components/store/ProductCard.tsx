"use client";

import Link from "next/link";
import { memo } from "react";
import { CheckIcon, HeartIcon, PlusIcon } from "@/components/icons";
import { ProductShot } from "@/components/ProductShot";
import { money, productHref, type Product, type ProductId } from "@/lib/catalog";
import { useStore } from "./StoreProvider";
import s from "./ProductCard.module.css";
import ui from "./ui.module.css";

/**
 * Reads the bag, then hands plain values to a memoised card, so adding one
 * product re-renders that card only, not the whole grid.
 */
export function ProductCard({ product, sizes }: { product: Product; sizes?: string }) {
  const { qtyOf, add, setCartOpen, isSaved, toggleSaved } = useStore();
  return (
    <Card
      product={product}
      sizes={sizes}
      inBag={qtyOf(product.id) > 0}
      saved={isSaved(product.id)}
      add={add}
      openBag={setCartOpen}
      toggleSaved={toggleSaved}
    />
  );
}

const Card = memo(function Card({
  product: p,
  sizes = "(max-width: 640px) 90vw, 340px",
  inBag,
  saved,
  add,
  openBag,
  toggleSaved,
}: {
  product: Product;
  sizes?: string;
  inBag: boolean;
  saved: boolean;
  add: (id: ProductId) => void;
  openBag: (open: boolean) => void;
  toggleSaved: (id: ProductId) => void;
}) {
  const meta =
    p.size + (p.reviews ? ` · ${p.reviews} ${p.reviews === 1 ? "review" : "reviews"}` : "");

  return (
    <article className={`${s.card} ${ui.reveal}`}>
      <div className={s.media} style={{ background: p.modern.bg }}>
        {p.modern.badge && (
          <span className={p.modern.sale ? `${s.badge} ${s.badgeSale}` : s.badge}>
            {p.modern.badge}
          </span>
        )}
        <button
          type="button"
          className={s.wish}
          aria-pressed={saved}
          aria-label={`Save ${p.name} to wishlist`}
          onClick={() => toggleSaved(p.id)}
        >
          <HeartIcon />
        </button>
        <ProductShot id={p.id} className={s.shot} sizes={sizes} decorative />
        <button
          type="button"
          className={s.add}
          data-added={inBag}
          aria-label={inBag ? `${p.name} is in your bag. View bag` : `Add ${p.name} to bag`}
          onClick={() => (inBag ? openBag(true) : add(p.id))}
        >
          <span>{inBag ? "In your bag" : "Add to bag"}</span>
          <span className={s.addDot}>{inBag ? <CheckIcon /> : <PlusIcon />}</span>
        </button>
      </div>
      <div className={s.info}>
        <div className={s.text}>
          <span className={s.meta}>
            {p.brand} · {meta}
          </span>
          <h3 className={s.name}>
            <Link href={productHref(p)} className={s.link}>
              {p.name}
            </Link>
          </h3>
        </div>
        <div className={s.priceCol}>
          <span className={s.price}>{money(p.price)}</span>
          {p.was && (
            <span className={s.was}>
              <span className={ui.srOnly}>Was </span>
              {money(p.was)}
            </span>
          )}
        </div>
      </div>
    </article>
  );
});

export function ProductGrid({ products, sizes }: { products: Product[]; sizes?: string }) {
  return (
    <div className={s.grid}>
      {products.map((p) => (
        <ProductCard key={p.id} product={p} sizes={sizes} />
      ))}
    </div>
  );
}
