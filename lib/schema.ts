import { productHref, productImage, type Product } from "./catalog";
import { siteUrl } from "./site";
import { store } from "./store";

/** Structured data (schema.org) for search engines. Server-side only. */

const abs = (path: string) => new URL(path, siteUrl).toString();

export function organizationSchema() {
  const { contact, social, business } = store;
  const sameAs = Object.values(social).filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@type": "OnlineStore",
    name: store.name,
    url: abs("/"),
    logo: abs("/icon.svg"),
    ...(business.legalName && { legalName: business.legalName }),
    ...(sameAs.length && { sameAs }),
    ...((contact.email || contact.phone) && {
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer service",
        areaServed: "LK",
        ...(contact.email && { email: contact.email }),
        ...(contact.phone && { telephone: contact.phone }),
      },
    }),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: store.name,
    url: abs("/"),
    potentialAction: {
      "@type": "SearchAction",
      target: { "@type": "EntryPoint", urlTemplate: abs("/shop?q={search_term_string}") },
      "query-input": "required name=search_term_string",
    },
  };
}

export function breadcrumbSchema(items: [name: string, path: string][]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: abs(path),
    })),
  };
}

export function productSchema(p: Product) {
  const { delivery } = store;
  const days = (unitRange: number[]) => ({
    "@type": "QuantitativeValue",
    minValue: unitRange[0],
    maxValue: unitRange[1],
    unitCode: "DAY",
  });
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${p.brand} ${p.name}`,
    sku: p.id,
    image: abs(productImage(p.id)),
    description: p.description,
    brand: { "@type": "Brand", name: p.brand },
    offers: {
      "@type": "Offer",
      url: abs(productHref(p)),
      price: p.price,
      priceCurrency: "LKR",
      itemCondition: "https://schema.org/NewCondition",
      availability: "https://schema.org/InStock",
      shippingDetails: {
        "@type": "OfferShippingDetails",
        shippingRate: {
          "@type": "MonetaryAmount",
          value: p.price >= delivery.freeOver ? 0 : delivery.fee,
          currency: "LKR",
        },
        shippingDestination: { "@type": "DefinedRegion", addressCountry: "LK" },
        deliveryTime: {
          "@type": "ShippingDeliveryTime",
          handlingTime: days(delivery.days.handling),
          transitTime: days(delivery.days.transit),
        },
      },
      hasMerchantReturnPolicy: {
        "@type": "MerchantReturnPolicy",
        applicableCountry: "LK",
        returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
        merchantReturnDays: store.returnsDays,
      },
    },
  };
}
