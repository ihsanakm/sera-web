"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight } from "@/components/icons";
import { money } from "@/lib/catalog";
import { lastOrder, type Order } from "@/lib/orders";
import { store } from "@/lib/store";
import ui from "../ui.module.css";
import s from "./checkout.module.css";

export function Confirmation() {
  // undefined until the browser has been checked for a just-placed order.
  const [order, setOrder] = useState<Order | null | undefined>(undefined);
  useEffect(() => setOrder(lastOrder()), []);

  if (order === undefined) return <div className={ui.page} aria-busy="true" />;

  if (!order) {
    return (
      <div className={ui.page}>
        <div className={ui.empty}>
          <h1 className={ui.emptyTitle}>
            No recent <em className={ui.serif}>order.</em>
          </h1>
          <p className={ui.emptyText}>
            We couldn’t find an order placed in this browser tab. If you placed one, your
            confirmation is on its way.
          </p>
          <Link href="/shop" className={ui.btnDark}>
            Keep shopping
            <span className={ui.btnArrow}>
              <ArrowUpRight />
            </span>
          </Link>
        </div>
      </div>
    );
  }

  const firstName = order.address.name.split(/\s+/)[0];
  const a = order.address;

  return (
    <div className={ui.page}>
      <div className={s.confirm}>
        <span className={ui.chip}>Order {order.number}</span>
        <h1 className={ui.h1Huge}>
          Thank you, <em className={ui.serif}>{firstName}.</em>
        </h1>
        <p className={s.confirmLede}>
          {order.payment === "cod"
            ? `We’ll call ${order.contact.phone} to confirm, then deliver. Please have ${money(order.total)} ready in cash.`
            : `We’ll call ${order.contact.phone} to confirm, then deliver.`}
        </p>
        {store.demo && (
          <p className={s.demo}>This is a demo store: no order was sent and no payment was taken.</p>
        )}
      </div>

      <div className={s.layout}>
        <section className={`${s.card} ${s.cardMain}`} aria-labelledby="cf-items">
          <h2 id="cf-items" className={s.cardTitle}>
            Your order
          </h2>
          <ul className={s.cfLines}>
            {order.lines.map((l) => (
              <li key={l.id}>
                <span>
                  {l.qty} × {l.brand} {l.name}, {l.size}
                </span>
                <span>{money(l.total)}</span>
              </li>
            ))}
          </ul>
          <dl className={`${s.totals} ${s.totalsLight}`}>
            <div>
              <dt>Subtotal</dt>
              <dd>{money(order.subtotal)}</dd>
            </div>
            {order.discount > 0 && (
              <div>
                <dt>Buy any 2 · −15%</dt>
                <dd>−{money(order.discount)}</dd>
              </div>
            )}
            <div>
              <dt>Delivery</dt>
              <dd>{order.delivery ? money(order.delivery) : "Free"}</dd>
            </div>
            <div className={s.total}>
              <dt>Total</dt>
              <dd>{money(order.total)}</dd>
            </div>
          </dl>
        </section>

        <section className={`${s.card} ${s.cardSide}`} aria-labelledby="cf-delivery">
          <h2 id="cf-delivery" className={s.cardTitle}>
            Delivering to
          </h2>
          <address className={s.address}>
            {a.name}
            <br />
            {a.line1}
            {a.line2 && (
              <>
                <br />
                {a.line2}
              </>
            )}
            <br />
            {a.city}, {a.district}
            {a.postcode && ` ${a.postcode}`}
          </address>
          <p className={s.fine}>
            {order.payment === "cod" ? "Cash on delivery" : "Paid by card"} · {order.contact.email}
          </p>
          <Link href="/shop" className={ui.btnDark}>
            Keep shopping
            <span className={ui.btnArrow}>
              <ArrowUpRight />
            </span>
          </Link>
        </section>
      </div>
    </div>
  );
}
