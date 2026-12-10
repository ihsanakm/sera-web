import type { Metadata } from "next";
import { NotFoundContent } from "@/components/store/NotFoundContent";
import { StoreShell } from "@/components/store/StoreShell";

export const metadata: Metadata = { title: "Page not found" };

/** Unmatched URLs render outside the store layout, so this brings its own shell. */
export default function NotFound() {
  return (
    <StoreShell>
      <NotFoundContent />
    </StoreShell>
  );
}
