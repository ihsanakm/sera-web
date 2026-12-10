"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, CloseIcon, SearchIcon } from "@/components/icons";
import { ProductShot } from "@/components/ProductShot";
import { catalog, categories, matchesQuery, money, productHref } from "@/lib/catalog";
import { useModal, usePanels, useStore } from "./StoreProvider";
import s from "./search.module.css";

const suggestions = ["Centella", "Vitamin C", "Cleansing oil", "Sheet mask", "Rice"];

export function SearchDialog() {
  const { setSearchOpen } = useStore();
  const { searchOpen } = usePanels();
  const ref = useModal(searchOpen);
  const input = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const [q, setQ] = useState("");

  useEffect(() => {
    if (searchOpen) input.current?.focus();
  }, [searchOpen]);

  const close = () => setSearchOpen(false);
  const query = q.trim();
  const results = query ? catalog.filter((p) => matchesQuery(p, query)) : [];
  const allHref = `/shop?q=${encodeURIComponent(query)}`;

  return (
    <dialog
      ref={ref}
      className={s.dialog}
      aria-label="Search the store"
      onClose={close}
      onClick={(e) => e.target === e.currentTarget && close()}
    >
      <div className={s.panel}>
        <form
          role="search"
          className={s.form}
          onSubmit={(e) => {
            e.preventDefault();
            if (!query) return;
            close();
            router.push(allHref);
          }}
        >
          <SearchIcon size={22} />
          <input
            ref={input}
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search products, brands, ingredients"
            aria-label="Search products"
            className={s.input}
            enterKeyHint="search"
          />
          <button type="button" className={s.close} onClick={close} aria-label="Close search">
            <CloseIcon />
          </button>
        </form>

        {query ? (
          results.length ? (
            <>
              <ul className={s.results}>
                {results.slice(0, 6).map((p) => (
                  <li key={p.id}>
                    <Link href={productHref(p)} className={s.result} onClick={close}>
                      <span className={s.thumb} style={{ background: p.modern.bg }}>
                        <ProductShot id={p.id} sizes="64px" decorative className={s.thumbShot} />
                      </span>
                      <span className={s.resultText}>
                        <span className={s.resultMeta}>
                          {p.brand} · {p.size}
                        </span>
                        <span className={s.resultName}>{p.name}</span>
                      </span>
                      <span className={s.resultPrice}>{money(p.price)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href={allHref} className={s.all} onClick={close}>
                See all {results.length} {results.length === 1 ? "result" : "results"}
                <ArrowUpRight />
              </Link>
            </>
          ) : (
            <p className={s.none} role="status">
              Nothing matches “{query}”. Try a brand, or an ingredient such as centella.
            </p>
          )
        ) : (
          <div className={s.suggest}>
            <div className={s.group}>
              <span className={s.groupLabel}>Popular searches</span>
              <div className={s.chips}>
                {suggestions.map((t) => (
                  <button key={t} type="button" className={s.chip} onClick={() => setQ(t)}>
                    {t}
                  </button>
                ))}
              </div>
            </div>
            <div className={s.group}>
              <span className={s.groupLabel}>Shop by category</span>
              <div className={s.chips}>
                {categories.map((c) => (
                  <Link key={c.id} href={`/shop/${c.id}`} className={s.chip} onClick={close}>
                    {c.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </dialog>
  );
}
