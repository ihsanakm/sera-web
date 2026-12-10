import type { Metadata } from "next";
import { modernFonts } from "@/lib/fonts";

export const metadata: Metadata = {
  title: { absolute: "Séra — Direction A · Modern" },
};

export default function ModernLayout({ children }: { children: React.ReactNode }) {
  return <div className={modernFonts}>{children}</div>;
}
