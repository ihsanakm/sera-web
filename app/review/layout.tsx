import type { Metadata } from "next";

/** The original two-direction homepage review, kept for reference. */
export const metadata: Metadata = {
  title: { absolute: "Séra — Homepage review" },
  robots: { index: false, follow: false },
};

export default function ReviewLayout({ children }: { children: React.ReactNode }) {
  return children;
}
