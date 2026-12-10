"use client";

import Link from "next/link";
import { useState } from "react";
import { catalog, type Category } from "@/lib/catalog";
import { ProductGrid } from "../ProductCard";
import ui from "../ui.module.css";
import s from "./home.module.css";

const tabs: ["all" | Category, string][] = [
  ["all", "All"],
  ["serums", "Serums & Ampoules"],
  ["toners", "Toners"],
  ["cleansers", "Cleansers"],
  ["moisturisers", "Moisturisers"],
  ["makeup", "Makeup"],
  ["hair", "Hair"],
  ["masks", "Masks"],
];

export function Bestsellers() {
  const [cat, setCat] = useState<"all" | Category>("all");
  const products = catalog.filter((p) => cat === "all" || p.cat === cat);

  return (
    <section id="shop" className={s.shop} aria-labelledby="bestsellers-title">
      <div className={s.shopHead}>
        <h2 id="bestsellers-title" className={ui.h1Huge}>
          Bestsellers<sup>({products.length})</sup>
        </h2>
        <div role="group" aria-label="Filter by category" className={`${ui.tabs} ${s.tabs}`}>
          {tabs.map(([key, label]) => (
            <button
              key={key}
              type="button"
              className={ui.tab}
              aria-pressed={cat === key}
              onClick={() => setCat(key)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <ProductGrid products={products} />
      <div className={s.shopFoot}>
        <Link href={cat === "all" ? "/shop" : `/shop/${cat}`} className={ui.pillLink}>
          {cat === "all" ? "Shop all products" : `See all ${tabs.find(([k]) => k === cat)?.[1]}`}
        </Link>
      </div>
    </section>
  );
}
