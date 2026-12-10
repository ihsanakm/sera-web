import Link from "next/link";
import { hasContact, store } from "@/lib/store";
import s from "./shell.module.css";

const shop: [string, string][] = [
  ["/shop/cleansers", "Cleansers"],
  ["/shop/toners", "Toners & Mists"],
  ["/shop/serums", "Serums & Ampoules"],
  ["/shop/moisturisers", "Moisturisers"],
  ["/shop/hair", "Hair & Body"],
];

const help: [string, string][] = [
  ["/help/delivery-returns", "Delivery & returns"],
  ["/help/contact#track", "Track your order"],
  ["/help/authenticity", "Authenticity"],
  ["/help/contact", "Contact"],
];

export function Footer() {
  const { contact, business } = store;
  const social = (
    [
      ["Instagram", store.social.instagram],
      ["TikTok", store.social.tiktok],
      ["Facebook", store.social.facebook],
    ] as const
  ).filter(([, url]) => url);

  return (
    <footer className={s.footer}>
      <div className={s.footerInner}>
        <div className={s.footerTop}>
          <p className={s.footerBlurb}>
            Original Korean skincare, beauty &amp; hair care — curated in Colombo, delivered
            across Sri Lanka.
          </p>
          <div className={s.footerCols}>
            <nav aria-label="Shop" className={s.footerCol}>
              <span>Shop</span>
              {shop.map(([href, label]) => (
                <Link key={href} href={href}>
                  {label}
                </Link>
              ))}
            </nav>
            <nav aria-label="Help" className={s.footerCol}>
              <span>Help</span>
              {help.map(([href, label]) => (
                <Link key={href} href={href}>
                  {label}
                </Link>
              ))}
            </nav>
            {hasContact && (
              <div className={s.footerCol}>
                <span>Talk to us</span>
                {contact.whatsapp && (
                  <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noreferrer">
                    WhatsApp
                  </a>
                )}
                {contact.phone && (
                  <a href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a>
                )}
                {contact.email && <a href={`mailto:${contact.email}`}>{contact.email}</a>}
                <small>{contact.hours}</small>
              </div>
            )}
            {social.length > 0 && (
              <nav aria-label="Follow us" className={s.footerCol}>
                <span>Follow</span>
                {social.map(([label, url]) => (
                  <a key={label} href={url} target="_blank" rel="noreferrer">
                    {label}
                  </a>
                ))}
              </nav>
            )}
          </div>
        </div>
        <div aria-hidden className={s.wordmark}>
          séra
        </div>
        <div className={s.footerBase}>
          <span>
            © {new Date().getFullYear()} {business.legalName || "Séra"}
            {business.registration && ` · Reg. ${business.registration}`}
            {store.demo && " — Demo storefront"}
          </span>
          <span className={s.footerLegal}>
            <Link href="/help/privacy">Privacy</Link>
            <Link href="/help/terms">Terms</Link>
            <span>Visa · Mastercard · Amex · Cash on delivery</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
