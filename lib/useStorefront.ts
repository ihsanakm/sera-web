"use client";

import { useCallback, useState } from "react";
import type { Category, ProductId } from "./catalog";

/** Demo-only shop state: category filter, bag count and wishlist. Nothing is sent anywhere. */
export function useStorefront() {
  const [cat, setCat] = useState<"all" | Category>("all");
  const [bag, setBag] = useState(0);
  const [added, setAdded] = useState<Set<ProductId>>(() => new Set());
  const [saved, setSaved] = useState<Set<ProductId>>(() => new Set());

  const add = useCallback((id: ProductId) => {
    setBag((b) => b + 1);
    setAdded((s) => new Set(s).add(id));
  }, []);

  const toggleSaved = useCallback((id: ProductId) => {
    setSaved((s) => {
      const next = new Set(s);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  return { cat, setCat, bag, added, add, saved, toggleSaved };
}

export const bagLabel = (n: number) => `Shopping bag, ${n} ${n === 1 ? "item" : "items"}`;
