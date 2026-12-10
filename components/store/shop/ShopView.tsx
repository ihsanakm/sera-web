import Link from "next/link";
import { Suspense } from "react";
import { JsonLd } from "@/components/JsonLd";
import { categories, type Product } from "@/lib/catalog";
import { breadcrumbSchema } from "@/lib/schema";
import ui from "../ui.module.css";
import { ShopResults, ShopResultsFallback } from "./ShopResults";
import s from "./shop.module.css";

const chips: [string, string][] = [
  ["/shop", "All"],
  ["/shop/skin-care", "Skin Care"],
  ...categories.map((c): [string, string] => [`/shop/${c.id}`, c.label]),
];

/** Listing page for all products or one collection; sorting and filters live in the URL. */
export function ShopView({
  title,
  blurb,
  products,
  path,
}: {
  title: string;
  blurb: string;
  products: Product[];
  path: string;
}) {
  const trail: [string, string][] =
    path === "/shop" ? [["Shop", "/shop"]] : [["Shop", "/shop"], [title, path]];

  return (
    <div className={ui.page}>
      <JsonLd data={breadcrumbSchema(trail)} />
      <nav aria-label="Breadcrumb">
        <ol className={ui.crumbs}>
          <li>
            <Link href="/">Home</Link>
          </li>
          {path !== "/shop" && (
            <li>
              <Link href="/shop">Shop</Link>
            </li>
          )}
          <li aria-current="page">{title}</li>
        </ol>
      </nav>
      <div className={ui.pageHead}>
        <h1 className={ui.h1Huge}>
          {title}
          <sup>({products.length})</sup>
        </h1>
        <p className={ui.lede}>{blurb}</p>
      </div>
      <nav aria-label="Categories" className={`${ui.tabs} ${s.chips}`}>
        {chips.map(([href, label]) => (
          <Link
            key={href}
            href={href}
            className={ui.tab}
            aria-current={href === path ? "page" : undefined}
          >
            {label}
          </Link>
        ))}
      </nav>
      <h2 className={ui.srOnly}>Products</h2>
      <Suspense fallback={<ShopResultsFallback products={products} />}>
        <ShopResults products={products} />
      </Suspense>
    </div>
  );
}
