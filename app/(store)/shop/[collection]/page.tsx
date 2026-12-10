import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ShopView } from "@/components/store/shop/ShopView";
import { collectionBySlug, collections, inCollection } from "@/lib/catalog";

type Props = { params: Promise<{ collection: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return collections.map((c) => ({ collection: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = collectionBySlug((await params).collection);
  if (!c) return {};
  const kinds: Record<string, string> = { makeup: "makeup", hair: "hair care" };
  const kind = kinds[c.slug] ?? "skincare";
  return {
    title: `${c.title} — Korean ${kind}`,
    description: `${c.blurb} Original formulas, delivered across Sri Lanka with cash on delivery.`,
    alternates: { canonical: `/shop/${c.slug}` },
  };
}

export default async function CollectionPage({ params }: Props) {
  const c = collectionBySlug((await params).collection);
  if (!c) notFound();
  return (
    <ShopView title={c.title} blurb={c.blurb} products={inCollection(c)} path={`/shop/${c.slug}`} />
  );
}
