import { Instrument_Serif, Inter, Inter_Tight } from "next/font/google";

// The store's fonts. The archived review's extra fonts are in lib/fonts-review.ts.

// Inter and Inter Tight are variable fonts: with no `weight`, each loads as one
// file covering every weight.
export const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
});

export const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["italic"],
  variable: "--font-instrument",
});

export const modernFonts = [inter, interTight, instrumentSerif]
  .map((f) => f.variable)
  .join(" ");
