"use client";

import type { ProductId } from "@/lib/catalog";
import { useStore } from "./StoreProvider";

/** Adds a set or routine to the bag in one go, then opens the bag. */
export function AddAllButton({
  ids,
  className,
  children,
}: {
  ids: ProductId[];
  className?: string;
  children: React.ReactNode;
}) {
  const { addMany } = useStore();
  return (
    <button type="button" className={className} onClick={() => addMany(ids)}>
      {children}
    </button>
  );
}
