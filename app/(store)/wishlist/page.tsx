import type { Metadata } from "next";
import { Wishlist } from "@/components/store/Wishlist";

export const metadata: Metadata = { title: "Wishlist", robots: { index: false } };

export default function WishlistPage() {
  return <Wishlist />;
}
