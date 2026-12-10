"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight } from "@/components/icons";
import { ProductShot } from "@/components/ProductShot";
import { money } from "@/lib/catalog";
import { districts, submitOrder, type PaymentMethod } from "@/lib/orders";
import { store } from "@/lib/store";
import { useStore } from "../StoreProvider";
import ui from "../ui.module.css";
import s from "./checkout.module.css";

// Sri Lankan mobile numbers: 07X XXX XXXX, optionally +94 instead of the 0, spaces allowed.
const MOBILE = "(\\+94|0)[ ]?7[0-9]([ ]?[0-9]){7}";

function Field({
  label,
  name,
  hint,
  wide,
  ...input
}: {
  label: string;
  name: string;
  hint?: string;
  wide?: boolean;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  const id = `co-${name}`;
  return (
    <div className={wide ? `${ui.field} ${s.wide}` : ui.field}>
      <label htmlFor={id} className={ui.label}>
        {label}
      </label>
      <input
        id={id}
        name={name}
        className={ui.input}
        aria-describedby={hint ? `${id}-hint` : undefined}
        {...input}
      />
      {hint && (
        <span id={`${id}-hint`} className={ui.hint}>
          {hint}
        </span>
      )}
    </div>
  );
}

function CheckoutHead() {
  return (
    <div>
      <nav aria-label="Breadcrumb">
        <ol className={ui.crumbs}>
          <li>
            <Link href="/shop">Shop</Link>
          </li>
          <li aria-current="page">Checkout</li>
        </ol>
      </nav>
      <div className={ui.pageHead}>
        <h1 className={ui.h1Huge}>Checkout</h1>
        {store.demo && (
          <p className={s.demo}>Demo store — no order is sent and no payment is taken.</p>
        )}
      </div>
    </div>
  );
}

export function Checkout() {
  const { ready, bag, clear } = useStore();
  const router = useRouter();
  const [payment, setPayment] = useState<PaymentMethod>("cod");
  const [placing, setPlacing] = useState(false);
  const [error, setError] = useState("");

  // The heading renders on the server straight away (it is the page's largest
  // text); the form and summary need the bag, which lives in this browser.
  // Every state keeps the same shape, <CheckoutHead /> then the body, so React
  // never swaps the heading's box for the body's and nothing jumps.
  if (!ready) {
    return (
      <div className={ui.page} aria-busy="true">
        <CheckoutHead />
        {null}
      </div>
    );
  }

  if (bag.units === 0 && !placing) {
    return (
      <div className={ui.page}>
        <CheckoutHead />
        <div className={ui.empty}>
          <p className={ui.emptyTitle}>
            Your bag is <em className={ui.serif}>empty.</em>
          </p>
          <p className={ui.emptyText}>Add a few things first, then come back to check out.</p>
          <Link href="/shop" className={ui.btnDark}>
            Shop bestsellers
            <span className={ui.btnArrow}>
              <ArrowUpRight />
            </span>
          </Link>
        </div>
      </div>
    );
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const v = (key: string) => String(form.get(key) ?? "").trim();
    setPlacing(true);
    setError("");
    try {
      await submitOrder({
        lines: bag.items.map((i) => ({
          id: i.id,
          name: i.product.name,
          brand: i.product.brand,
          size: i.product.size,
          qty: i.qty,
          total: i.total,
        })),
        subtotal: bag.subtotal,
        discount: bag.discount,
        delivery: bag.delivery,
        total: bag.total,
        contact: { email: v("email"), phone: v("phone") },
        address: {
          name: v("name"),
          line1: v("line1"),
          line2: v("line2"),
          city: v("city"),
          district: v("district"),
          postcode: v("postcode"),
        },
        note: v("note"),
        payment,
      });
      clear();
      router.push("/checkout/confirmed");
    } catch {
      setPlacing(false);
      setError("We couldn’t place your order. Please check your connection and try again.");
    }
  }

  return (
    <div className={ui.page}>
      <CheckoutHead />
      <div className={s.layout}>
        <form id="checkout" className={s.form} onSubmit={onSubmit}>
          <section className={s.card} aria-labelledby="co-contact">
            <h2 id="co-contact" className={s.cardTitle}>
              <span>01</span> Contact
            </h2>
            <div className={s.grid}>
              <Field label="Email" name="email" type="email" autoComplete="email" required />
              <Field
                label="Mobile number"
                name="phone"
                type="tel"
                autoComplete="tel"
                inputMode="tel"
                required
                pattern={MOBILE}
                title="A Sri Lankan mobile number, e.g. 077 123 4567"
                hint="For delivery updates, e.g. 077 123 4567"
              />
            </div>
          </section>

          <section className={s.card} aria-labelledby="co-delivery">
            <h2 id="co-delivery" className={s.cardTitle}>
              <span>02</span> Delivery
            </h2>
            <div className={s.grid}>
              <Field label="Full name" name="name" autoComplete="name" required wide />
              <Field
                label="Address"
                name="line1"
                autoComplete="address-line1"
                placeholder="House number and street"
                required
                wide
              />
              <Field
                label="Apartment, landmark (optional)"
                name="line2"
                autoComplete="address-line2"
                wide
              />
              <Field label="City or town" name="city" autoComplete="address-level2" required />
              <div className={ui.field}>
                <label htmlFor="co-district" className={ui.label}>
                  District
                </label>
                <select
                  id="co-district"
                  name="district"
                  className={ui.select}
                  required
                  defaultValue=""
                >
                  <option value="" disabled>
                    Choose a district
                  </option>
                  {districts.map((d) => (
                    <option key={d}>{d}</option>
                  ))}
                </select>
              </div>
              <Field
                label="Postcode (optional)"
                name="postcode"
                autoComplete="postal-code"
                inputMode="numeric"
              />
              <div className={`${ui.field} ${s.wide}`}>
                <label htmlFor="co-note" className={ui.label}>
                  Note for the rider (optional)
                </label>
                <textarea id="co-note" name="note" className={ui.textarea} rows={3} />
              </div>
            </div>
            <p className={s.fine}>
              Colombo in {store.delivery.colombo}; the rest of the island in{" "}
              {store.delivery.islandwide}.
            </p>
          </section>

          <section className={s.card} aria-labelledby="co-payment">
            <h2 id="co-payment" className={s.cardTitle}>
              <span>03</span> Payment
            </h2>
            <fieldset className={s.payList}>
              <legend className={ui.srOnly}>Payment method</legend>
              <label className={s.pay}>
                <input
                  type="radio"
                  name="payment"
                  value="cod"
                  checked={payment === "cod"}
                  onChange={() => setPayment("cod")}
                />
                <span className={s.payText}>
                  <strong>Cash on delivery</strong>
                  <span>Pay the rider in cash when your order arrives.</span>
                </span>
              </label>
              <label className={s.pay}>
                <input
                  type="radio"
                  name="payment"
                  value="card"
                  checked={payment === "card"}
                  onChange={() => setPayment("card")}
                />
                <span className={s.payText}>
                  <strong>Card</strong>
                  <span>Visa, Mastercard or Amex, on a secure payment page.</span>
                </span>
              </label>
            </fieldset>
          </section>
        </form>

        <aside className={s.summary} aria-labelledby="co-summary">
          <h2 id="co-summary" className={s.summaryTitle}>
            Order summary <sup>({bag.units})</sup>
          </h2>
          <ul className={s.lines}>
            {bag.items.map(({ id, qty, total, product: p }) => (
              <li key={id} className={s.line}>
                <span className={s.thumb} style={{ background: p.modern.bg }}>
                  <ProductShot id={id} sizes="72px" decorative className={s.thumbShot} />
                  <span className={s.qty} aria-label={`Quantity ${qty}`}>
                    {qty}
                  </span>
                </span>
                <span className={s.lineText}>
                  <span className={s.lineMeta}>
                    {p.brand} · {p.size}
                  </span>
                  <span className={s.lineName}>{p.name}</span>
                </span>
                <span className={s.linePrice}>{money(total)}</span>
              </li>
            ))}
          </ul>
          <dl className={s.totals}>
            <div>
              <dt>Subtotal</dt>
              <dd>{money(bag.subtotal)}</dd>
            </div>
            {bag.discount > 0 && (
              <div className={s.saving}>
                <dt>Buy any 2 · −15%</dt>
                <dd>−{money(bag.discount)}</dd>
              </div>
            )}
            <div>
              <dt>Delivery</dt>
              <dd>{bag.delivery ? money(bag.delivery) : "Free"}</dd>
            </div>
            <div className={s.total}>
              <dt>Total</dt>
              <dd>{money(bag.total)}</dd>
            </div>
          </dl>
          <button
            type="submit"
            form="checkout"
            className={`${ui.btnAccent} ${ui.btnWide}`}
            disabled={placing}
          >
            {placing ? "Placing order…" : `Place order · ${money(bag.total)}`}
            <span className={ui.btnArrowDark}>
              <ArrowUpRight />
            </span>
          </button>
          {error && (
            <p role="alert" className={s.error}>
              {error}
            </p>
          )}
          <p className={s.summaryFine}>
            We’ll call to confirm before we send anything. Your details are used only to deliver
            this order — see our <Link href="/help/privacy">privacy policy</Link>. By ordering
            you agree to our <Link href="/help/terms">terms</Link> and{" "}
            <Link href="/help/delivery-returns">returns policy</Link>.
          </p>
        </aside>
      </div>
    </div>
  );
}
