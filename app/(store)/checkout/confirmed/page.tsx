import type { Metadata } from "next";
import { Confirmation } from "@/components/store/checkout/Confirmation";

export const metadata: Metadata = { title: "Order placed", robots: { index: false } };

export default function ConfirmedPage() {
  return <Confirmation />;
}
