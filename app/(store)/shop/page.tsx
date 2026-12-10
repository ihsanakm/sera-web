import type { Metadata } from "next";
import { ShopView } from "@/components/store/shop/ShopView";
import { catalog } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Shop all",
  description:
    "Shop original Korean skincare, base makeup and hair care. Free islandwide delivery over Rs 25,000 and cash on delivery across Sri Lanka.",
  alternates: { canonical: "/shop" },
};

export default function ShopPage() {
  return (
    <ShopView
      title="Shop all"
      blurb="Original Korean formulas, sourced direct and delivered islandwide."
      products={catalog}
      path="/shop"
    />
  );
}
