import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { ProductGrid } from "@/components/store/ProductCard";
import ui from "@/components/store/ui.module.css";
import { brandBySlug, brands, productsOf } from "@/lib/catalog";
import { breadcrumbSchema } from "@/lib/schema";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return brands.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const b = brandBySlug((await params).slug);
  if (!b) return {};
  return {
    title: `${b.name} in Sri Lanka`,
    description: `${b.blurb} Shop original ${b.name} at Séra, delivered across Sri Lanka.`,
    alternates: { canonical: `/brands/${b.slug}` },
  };
}

export default async function BrandPage({ params }: Props) {
  const b = brandBySlug((await params).slug);
  if (!b) notFound();
  const products = productsOf(b);

  return (
    <div className={ui.page}>
      <JsonLd
        data={breadcrumbSchema([
          ["Brands", "/brands"],
          [b.name, `/brands/${b.slug}`],
        ])}
      />
      <nav aria-label="Breadcrumb">
        <ol className={ui.crumbs}>
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <Link href="/brands">Brands</Link>
          </li>
          <li aria-current="page">{b.name}</li>
        </ol>
      </nav>
      <div className={ui.pageHead}>
        <h1 className={ui.h1Huge}>
          {b.name}
          <sup>({products.length})</sup>
        </h1>
        <p className={ui.lede}>{b.blurb}</p>
      </div>
      {products.length > 0 ? (
        <ProductGrid products={products} />
      ) : (
        <div className={ui.empty}>
          <p className={ui.emptyTitle}>
            Arriving <em className={ui.serif}>soon.</em>
          </p>
          <p className={ui.emptyText}>
            We’re bringing {b.name} to Séra. Sign up on the homepage to hear when it lands.
          </p>
          <div className={ui.ctaRow}>
            <Link href="/brands" className={ui.btnOutline}>
              All brands
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
