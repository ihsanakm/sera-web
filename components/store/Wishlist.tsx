"use client";

import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import { byId } from "@/lib/catalog";
import { ProductGrid } from "./ProductCard";
import { useStore } from "./StoreProvider";
import ui from "./ui.module.css";

export function Wishlist() {
  const { ready, saved } = useStore();
  const products = saved.map(byId);

  return (
    <div className={ui.page}>
      <div className={ui.pageHead}>
        <h1 className={ui.h1Huge}>
          Wishlist<sup>({ready ? products.length : "–"})</sup>
        </h1>
        <p className={ui.lede}>Saved on this device. Tap the heart on any product to add it here.</p>
      </div>
      {ready &&
        (products.length > 0 ? (
          <ProductGrid products={products} />
        ) : (
          <div className={ui.empty}>
            <p className={ui.emptyTitle}>
              Nothing saved <em className={ui.serif}>yet.</em>
            </p>
            <p className={ui.emptyText}>
              Keep a shortlist while you shop. Your saved products wait here for you.
            </p>
            <Link href="/shop" className={ui.btnDark}>
              Shop bestsellers
              <span className={ui.btnArrow}>
                <ArrowUpRight />
              </span>
            </Link>
          </div>
        ))}
    </div>
  );
}
