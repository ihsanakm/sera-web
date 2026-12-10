import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import { JsonLd } from "@/components/JsonLd";
import c from "@/components/store/content.module.css";
import ui from "@/components/store/ui.module.css";
import { brands, productsOf } from "@/lib/catalog";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Korean beauty brands",
  description:
    "The Korean beauty brands we carry, including SKIN1004, Beauty of Joseon, MISSHA and KUNDAL. Original formulas, delivered across Sri Lanka.",
  alternates: { canonical: "/brands" },
};

export default function BrandsPage() {
  return (
    <div className={ui.page}>
      <JsonLd data={breadcrumbSchema([["Brands", "/brands"]])} />
      <nav aria-label="Breadcrumb">
        <ol className={ui.crumbs}>
          <li>
            <Link href="/">Home</Link>
          </li>
          <li aria-current="page">Brands</li>
        </ol>
      </nav>
      <div className={ui.pageHead}>
        <h1 className={ui.h1Huge}>
          Brands<sup>({brands.length})</sup>
        </h1>
        <p className={ui.lede}>
          Seoul’s most-loved labels, sourced direct and kept in stock in Colombo.
        </p>
      </div>
      <ul className={ui.list}>
        {brands.map((b, i) => {
          const n = productsOf(b).length;
          return (
            <li key={b.slug} className={ui.reveal}>
              <Link href={`/brands/${b.slug}`} className={ui.listRow}>
                <span className={ui.listNum}>(0{i + 1})</span>
                <span className={c.brandMain}>
                  <h2 className={ui.listName}>{b.name}</h2>
                  <span className={c.brandBlurb}>{b.blurb}</span>
                </span>
                <span className={ui.tags}>
                  <span className={ui.tag}>
                    {n ? `${n} ${n === 1 ? "product" : "products"}` : "Arriving soon"}
                  </span>
                </span>
                <span className={ui.circleArrow}>
                  <ArrowUpRight strokeWidth={1.6} />
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
