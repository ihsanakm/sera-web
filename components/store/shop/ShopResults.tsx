"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { CloseIcon } from "@/components/icons";
import { brands, matchesQuery, type Brand, type Product } from "@/lib/catalog";
import { ProductGrid } from "../ProductCard";
import ui from "../ui.module.css";
import s from "./shop.module.css";

const sorts = [
  ["featured", "Featured"],
  ["price-asc", "Price: low to high"],
  ["price-desc", "Price: high to low"],
  ["reviews", "Most reviewed"],
] as const;

type Sort = (typeof sorts)[number][0];

const compare: Record<Sort, ((a: Product, b: Product) => number) | null> = {
  featured: null,
  "price-asc": (a, b) => a.price - b.price,
  "price-desc": (a, b) => b.price - a.price,
  reviews: (a, b) => b.reviews - a.reviews,
};

type Key = "q" | "brand" | "sort";

/** Reads the filters from the URL; needs a Suspense boundary on static pages. */
export function ShopResults({ products }: { products: Product[] }) {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const sortParam = params.get("sort");
  const update = (key: Key, value: string) => {
    const next = new URLSearchParams(params.toString());
    if (value && !(key === "sort" && value === "featured")) next.set(key, value);
    else next.delete(key);
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  return (
    <ResultsView
      products={products}
      q={params.get("q")?.trim() ?? ""}
      brand={brands.find((b) => b.slug === params.get("brand"))}
      sort={sorts.some(([k]) => k === sortParam) ? (sortParam as Sort) : "featured"}
      onUpdate={update}
      onClear={() => router.replace(pathname, { scroll: false })}
    />
  );
}

/**
 * The same layout before the URL has been read, so nothing shifts when the
 * real results take over.
 */
export function ShopResultsFallback({ products }: { products: Product[] }) {
  return <ResultsView products={products} q="" sort="featured" />;
}

function ResultsView({
  products,
  q,
  brand,
  sort,
  onUpdate,
  onClear,
}: {
  products: Product[];
  q: string;
  brand?: Brand;
  sort: Sort;
  onUpdate?: (key: Key, value: string) => void;
  onClear?: () => void;
}) {
  const brandOptions = brands.filter((b) => products.some((p) => p.brand === b.name));
  let list = products.filter(
    (p) => (!brand || p.brand === brand.name) && (!q || matchesQuery(p, q)),
  );
  const cmp = compare[sort];
  if (cmp) list = [...list].sort(cmp);
  const filtered = Boolean(q || brand);

  return (
    <>
      <div className={s.toolbar}>
        <div className={s.status}>
          <p className={s.count} role="status">
            {list.length} {list.length === 1 ? "product" : "products"}
            {q && <> for “{q}”</>}
          </p>
          {q && onUpdate && (
            <button type="button" className={s.clear} onClick={() => onUpdate("q", "")}>
              Clear search <CloseIcon size={14} />
            </button>
          )}
        </div>
        <div className={s.controls}>
          {brandOptions.length > 1 && (
            <label className={s.control}>
              <span className={ui.srOnly}>Brand</span>
              <select
                className={ui.select}
                value={brand?.slug ?? ""}
                disabled={!onUpdate}
                onChange={(e) => onUpdate?.("brand", e.target.value)}
              >
                <option value="">All brands</option>
                {brandOptions.map((b) => (
                  <option key={b.slug} value={b.slug}>
                    {b.name}
                  </option>
                ))}
              </select>
            </label>
          )}
          <label className={s.control}>
            <span className={ui.srOnly}>Sort by</span>
            <select
              className={ui.select}
              value={sort}
              disabled={!onUpdate}
              onChange={(e) => onUpdate?.("sort", e.target.value)}
            >
              {sorts.map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      {list.length > 0 ? (
        <ProductGrid products={list} />
      ) : (
        <div className={ui.empty}>
          <p className={ui.emptyTitle}>
            Nothing <em className={ui.serif}>here</em> yet.
          </p>
          <p className={ui.emptyText}>
            {filtered
              ? "No products match those filters. Try another brand or a broader search."
              : "We’re stocking this shelf now. Check back soon."}
          </p>
          {filtered && onClear && (
            <button type="button" className={ui.btnOutline} onClick={onClear}>
              Clear filters
            </button>
          )}
        </div>
      )}
    </>
  );
}
