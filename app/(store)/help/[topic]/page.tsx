import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import c from "@/components/store/content.module.css";
import ui from "@/components/store/ui.module.css";
import { money } from "@/lib/catalog";
import { breadcrumbSchema } from "@/lib/schema";
import { store } from "@/lib/store";

type Props = { params: Promise<{ topic: string }> };

type Topic = {
  slug: string;
  title: string;
  lede: string;
  sections: { id?: string; heading: string; body: React.ReactNode }[];
};

const { delivery, contact, business } = store;

// Draft policy copy built from the settings in lib/store.ts. Séra to confirm before launch.
const topics: Topic[] = [
  {
    slug: "delivery-returns",
    title: "Delivery & returns",
    lede: "We deliver across Sri Lanka, with cash on delivery everywhere we go.",
    sections: [
      {
        heading: "Delivery times",
        body: (
          <p>
            Orders to Colombo usually arrive in {delivery.colombo}. Everywhere else on the island
            takes {delivery.islandwide}. We’ll call or message you before the rider sets out.
          </p>
        ),
      },
      {
        heading: "Delivery cost",
        body: (
          <p>
            Delivery is free on orders over {money(delivery.freeOver)}, after discounts. Below
            that it’s a flat {money(delivery.fee)} anywhere in Sri Lanka.
          </p>
        ),
      },
      {
        heading: "Paying",
        body: (
          <p>
            Pay the rider in cash when your order arrives, or pay online by Visa, Mastercard or
            Amex at checkout.
          </p>
        ),
      },
      {
        heading: "Returns",
        body: (
          <p>
            Changed your mind? Products that are unopened and still sealed can be returned within{" "}
            {store.returnsDays} days of delivery. For hygiene reasons we can’t take back skincare
            or makeup once it has been opened.
          </p>
        ),
      },
      {
        heading: "Damaged or wrong item",
        body: (
          <p>
            If something arrives damaged or isn’t what you ordered, message us within 48 hours
            with a photo and your order number. We’ll replace it or refund you.
          </p>
        ),
      },
    ],
  },
  {
    slug: "authenticity",
    title: "Authenticity",
    lede: "Every product on Séra is the brand’s original formula.",
    sections: [
      {
        heading: "Where our products come from",
        body: (
          <p>
            We buy from the brands themselves or their authorised distributors, never from
            grey-market resellers. That way you get the formula the brand intended, stored the
            way it should be.
          </p>
        ),
      },
      {
        heading: "Checking your product",
        body: (
          <p>
            Every product carries the brand’s batch code and expiry date. If anything looks off
            — a broken seal, a missing date — message us before you open it and we’ll sort it
            out.
          </p>
        ),
      },
    ],
  },
  {
    slug: "contact",
    title: "Contact & order help",
    lede: "Questions about a product, a routine or an order? We’re happy to help.",
    sections: [
      {
        heading: "Get in touch",
        body:
          contact.email || contact.phone || contact.whatsapp ? (
            <ul className={c.contactList}>
              {contact.whatsapp && (
                <li>
                  WhatsApp:{" "}
                  <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noreferrer">
                    +{contact.whatsapp}
                  </a>
                </li>
              )}
              {contact.phone && (
                <li>
                  Phone: <a href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a>
                </li>
              )}
              {contact.email && (
                <li>
                  Email: <a href={`mailto:${contact.email}`}>{contact.email}</a>
                </li>
              )}
              <li>Hours: {contact.hours}</li>
            </ul>
          ) : (
            <p>Our phone, WhatsApp and email details are coming soon.</p>
          ),
      },
      {
        id: "track",
        heading: "Track your order",
        body: (
          <p>
            Your order number starts with “SR-” and is shown on your order confirmation. Message
            us with it and we’ll tell you where your parcel is. Online tracking is on the way.
          </p>
        ),
      },
      ...(business.legalName || business.registration || business.address
        ? [
            {
              heading: "Who we are",
              body: (
                <ul className={c.contactList}>
                  {business.legalName && <li>{business.legalName}</li>}
                  {business.registration && <li>Business registration: {business.registration}</li>}
                  {business.address && <li>{business.address}</li>}
                </ul>
              ),
            },
          ]
        : []),
    ],
  },
  {
    slug: "privacy",
    title: "Privacy",
    lede: "What we collect, why, and who sees it. In short: only what we need to get your order to you.",
    sections: [
      {
        heading: "When you order",
        body: (
          <p>
            We ask for your name, email, mobile number and delivery address. We use them to
            deliver your order and to contact you about it — nothing else.
          </p>
        ),
      },
      {
        heading: "Your bag and wishlist",
        body: (
          <p>
            These are saved in your own browser, on this device. They aren’t sent to us, and
            clearing your browser data removes them.
          </p>
        ),
      },
      {
        heading: "Who we share it with",
        body: (
          <p>
            Our delivery partner gets your name, phone number and address so they can bring your
            parcel. If you pay by card, the payment provider handles your card details; we never
            see or store your full card number. We don’t sell your information.
          </p>
        ),
      },
      {
        heading: "Emails",
        body: (
          <p>
            If you sign up for restocks and drops, we use your email only for that, at most once a
            fortnight. Every email has a link to unsubscribe.
          </p>
        ),
      },
      {
        heading: "Cookies",
        body: (
          <p>We don’t use advertising or tracking cookies.</p>
        ),
      },
      {
        heading: "Your choices",
        body: (
          <p>
            Ask us at any time to see, correct or delete the details we hold about you. See{" "}
            <Link href="/help/contact">Contact</Link>.
          </p>
        ),
      },
    ],
  },
  {
    slug: "terms",
    title: "Terms of sale",
    lede: "The plain-language rules for buying from Séra.",
    sections: [
      {
        heading: "Prices",
        body: <p>All prices are in Sri Lankan rupees (Rs). Delivery is shown before you pay.</p>,
      },
      {
        heading: "Your order",
        body: (
          <p>
            We confirm every order by phone before it’s sent. If something you ordered is out of
            stock, we’ll tell you and offer a replacement or a refund.
          </p>
        ),
      },
      {
        heading: "Offers",
        body: (
          <p>
            {store.multiBuy.label} takes 15% off full-price items when your bag holds two or more
            of them. It doesn’t apply to items that are already on sale.
          </p>
        ),
      },
      {
        heading: "Delivery and returns",
        body: (
          <p>
            See <Link href="/help/delivery-returns">Delivery &amp; returns</Link> for delivery
            times, costs and how to return something.
          </p>
        ),
      },
      {
        heading: "Product information",
        body: (
          <p>
            We describe products as accurately as we can, but packaging can change. Always check
            the ingredient list on the pack, and patch-test anything new.
          </p>
        ),
      },
    ],
  },
];

export const dynamicParams = false;

export function generateStaticParams() {
  return topics.map((t) => ({ topic: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { topic } = await params;
  const t = topics.find((x) => x.slug === topic);
  return t
    ? { title: t.title, description: t.lede, alternates: { canonical: `/help/${t.slug}` } }
    : {};
}

export default async function HelpPage({ params }: Props) {
  const slug = (await params).topic;
  const t = topics.find((x) => x.slug === slug);
  if (!t) notFound();

  return (
    <div className={ui.page}>
      <JsonLd data={breadcrumbSchema([[t.title, `/help/${t.slug}`]])} />
      <nav aria-label="Breadcrumb">
        <ol className={ui.crumbs}>
          <li>
            <Link href="/">Home</Link>
          </li>
          <li aria-current="page">{t.title}</li>
        </ol>
      </nav>
      <div className={c.help}>
        <nav aria-label="Help topics" className={c.helpNav}>
          <span className={c.helpNavLabel}>Help</span>
          {topics.map((x) => (
            <Link
              key={x.slug}
              href={`/help/${x.slug}`}
              aria-current={x.slug === slug ? "page" : undefined}
            >
              {x.title}
            </Link>
          ))}
        </nav>
        <article className={c.helpBody}>
          <h1 className={ui.h2Display}>{t.title}</h1>
          <p className={c.helpLede}>{t.lede}</p>
          {t.sections.map((sec) => (
            <section key={sec.heading} id={sec.id} className={c.helpSection}>
              <h2>{sec.heading}</h2>
              {sec.body}
            </section>
          ))}
        </article>
      </div>
    </div>
  );
}
