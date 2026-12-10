import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PlusIcon, TruckIcon } from "@/components/icons";
import { JsonLd } from "@/components/JsonLd";
import { ProductShot } from "@/components/ProductShot";
import { BuyBox } from "@/components/store/product/BuyBox";
import s from "@/components/store/product/product.module.css";
import { ProductGrid } from "@/components/store/ProductCard";
import ui from "@/components/store/ui.module.css";
import {
  brandOf,
  bySlug,
  catalog,
  categoryLabel,
  money,
  productHref,
  productImage,
  productsOf,
  type Product,
} from "@/lib/catalog";
import { breadcrumbSchema, productSchema } from "@/lib/schema";
import { store } from "@/lib/store";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return catalog.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = bySlug((await params).slug);
  if (!p) return {};
  const title = `${p.name} — ${p.brand}`;
  return {
    title,
    description: `${p.description} ${p.size}, ${money(p.price)}. Delivered across Sri Lanka.`,
    alternates: { canonical: productHref(p) },
    openGraph: {
      type: "website",
      siteName: store.name,
      locale: "en_LK",
      title,
      description: p.description,
      url: productHref(p),
      images: [{ url: productImage(p.id), width: 1000, height: 1000, alt: `${p.brand} ${p.name}` }],
    },
  };
}

/** Same step first, then the same brand, then everything else. */
function related(p: Product) {
  const others = catalog.filter((x) => x.id !== p.id);
  return [
    ...others.filter((x) => x.cat === p.cat),
    ...others.filter((x) => x.cat !== p.cat && x.brand === p.brand),
    ...others.filter((x) => x.cat !== p.cat && x.brand !== p.brand),
  ].slice(0, 4);
}

export default async function ProductPage({ params }: Props) {
  const p = bySlug((await params).slug);
  if (!p) notFound();
  const brand = brandOf(p);
  const brandCount = brand ? productsOf(brand).length : 0;
  const { delivery } = store;
  const category = categoryLabel(p.cat);

  return (
    <div className={s.wrap}>
      <JsonLd
        data={[
          productSchema(p),
          breadcrumbSchema([
            ["Shop", "/shop"],
            [category, `/shop/${p.cat}`],
            [p.name, productHref(p)],
          ]),
        ]}
      />
      <nav aria-label="Breadcrumb">
        <ol className={ui.crumbs}>
          <li>
            <Link href="/shop">Shop</Link>
          </li>
          <li>
            <Link href={`/shop/${p.cat}`}>{category}</Link>
          </li>
          <li aria-current="page">{p.name}</li>
        </ol>
      </nav>

      <div className={s.layout}>
        <div className={s.media} style={{ background: p.modern.bg }}>
          <div aria-hidden className={s.glow} />
          {p.modern.badge && (
            <span className={p.modern.sale ? `${s.badge} ${s.badgeSale}` : s.badge}>
              {p.modern.badge}
            </span>
          )}
          <ProductShot
            id={p.id}
            className={s.shot}
            sizes="(max-width: 1000px) 92vw, 760px"
            preload
          />
        </div>

        <div className={s.info}>
          <div className={s.titleBlock}>
            {brand ? (
              <Link href={`/brands/${brand.slug}`} className={s.brand}>
                {p.brand}
              </Link>
            ) : (
              <span className={s.brand}>{p.brand}</span>
            )}
            <h1 className={s.name}>{p.name}</h1>
            <p className={s.meta}>
              {category} · {p.size}
              {p.reviews > 0 && ` · ${p.reviews} ${p.reviews === 1 ? "review" : "reviews"}`}
            </p>
          </div>

          <div className={s.priceRow}>
            <span className={s.price}>{money(p.price)}</span>
            {p.was && (
              <>
                <span className={s.was}>
                  <span className={ui.srOnly}>Was </span>
                  {money(p.was)}
                </span>
                <span className={s.save}>Save {Math.round((1 - p.price / p.was) * 100)}%</span>
              </>
            )}
          </div>

          <p className={s.desc}>{p.description}</p>
          <ul className={s.highlights} aria-label="Highlights">
            {p.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>

          <BuyBox product={p} />

          <div className={s.perks}>
            <div className={s.perkAccent}>
              <span className={s.perkTitle}>{store.multiBuy.label}</span>
              <span>
                {p.was ? "Sale items aren’t included." : "Mix and match — it applies in your bag."}
              </span>
            </div>
            <div className={s.perkDark}>
              <TruckIcon size={22} />
              <span className={s.perkTitle}>Free delivery over {money(delivery.freeOver)}</span>
              <span className={s.perkText}>Cash on delivery available</span>
            </div>
          </div>

          <div className={s.details}>
            <details>
              <summary>
                How to use <PlusIcon />
              </summary>
              <p>{p.howTo}</p>
            </details>
            <details>
              <summary>
                Delivery &amp; returns <PlusIcon />
              </summary>
              <p>
                Colombo in {delivery.colombo}; the rest of the island in {delivery.islandwide}.
                Delivery is {money(delivery.fee)}, or free over {money(delivery.freeOver)}.
                Unopened products can be returned within {store.returnsDays} days.{" "}
                <Link href="/help/delivery-returns">Full policy</Link>
              </p>
            </details>
            <details>
              <summary>
                Authenticity <PlusIcon />
              </summary>
              <p>
                An original {p.brand} formula, sourced direct.{" "}
                <Link href="/help/authenticity">How we source</Link>
              </p>
            </details>
          </div>

          <p className={s.note}>
            New to a product? Patch-test it on a small area first. Check the full ingredient list
            on the pack if you have allergies.
          </p>
        </div>
      </div>

      <section className={s.related} aria-labelledby="related-title">
        <div className={ui.pageHead}>
          <h2 id="related-title" className={`${ui.h2Display} ${ui.reveal}`}>
            Pairs <em className={ui.serif}>well</em> with.
          </h2>
          <div className={ui.ctaRow}>
            {brand && brandCount > 1 && (
              <Link href={`/brands/${brand.slug}`} className={ui.pillLink}>
                More from {brand.name}
              </Link>
            )}
            <Link href={`/shop/${p.cat}`} className={ui.pillLink}>
              More {category}
            </Link>
          </div>
        </div>
        <ProductGrid products={related(p)} />
      </section>
    </div>
  );
}
