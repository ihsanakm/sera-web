import { Cormorant_Garamond, Manrope } from "next/font/google";

/**
 * Fonts for the archived Direction B (Elegant) review pages only. Not
 * preloaded: the build otherwise preloads every font on every route, which
 * cost the store ~100 KB of font downloads ahead of its hero image.
 */

export const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  preload: false,
});

export const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-manrope",
  preload: false,
});

export const elegantFonts = [cormorant, manrope].map((f) => f.variable).join(" ");
