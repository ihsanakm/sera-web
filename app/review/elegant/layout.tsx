import type { Metadata } from "next";
import { elegantFonts } from "@/lib/fonts-review";

export const metadata: Metadata = {
  title: { absolute: "Séra — Direction B · Elegant" },
};

export default function ElegantLayout({ children }: { children: React.ReactNode }) {
  return <div className={elegantFonts}>{children}</div>;
}
