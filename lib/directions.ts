export type Direction = "modern" | "elegant";

export type Swatch = { name: string; value: string };

export type DirectionConfig = {
  letter: string;
  label: string;
  href: string;
  accents: Swatch[];
  tints: Swatch[];
  tintLabel: string;
};

/** Colour options carried over from the original design files' editable props. */
export const directions: Record<Direction, DirectionConfig> = {
  modern: {
    letter: "A",
    label: "Modern",
    href: "/review/modern",
    accents: [
      { name: "Lime", value: "#D4F36B" },
      { name: "Lilac", value: "#C9B8FF" },
      { name: "Peach", value: "#FFB59E" },
      { name: "Mint", value: "#A8E6CF" },
    ],
    tints: [
      { name: "Sage", value: "#DCE4D8" },
      { name: "Blush", value: "#EAD9D3" },
      { name: "Mist", value: "#D9DFEA" },
      { name: "Sand", value: "#E6E1D6" },
    ],
    tintLabel: "Hero card",
  },
  elegant: {
    letter: "B",
    label: "Elegant",
    href: "/review/elegant",
    accents: [
      { name: "Rose", value: "#A04F64" },
      { name: "Plum", value: "#7D5A92" },
      { name: "Terracotta", value: "#9E5A3F" },
      { name: "Jade", value: "#4F7A68" },
    ],
    tints: [
      { name: "Blush", value: "#F8E7E6" },
      { name: "Lavender", value: "#EFE7F7" },
      { name: "Mint", value: "#E5F2EC" },
      { name: "Peach", value: "#FBEDE1" },
    ],
    tintLabel: "Hero & footer",
  },
};

export const otherDirection = (d: Direction): Direction =>
  d === "modern" ? "elegant" : "modern";

export const swatchName = (list: Swatch[], value: string) =>
  list.find((s) => s.value === value)?.name ?? value;
