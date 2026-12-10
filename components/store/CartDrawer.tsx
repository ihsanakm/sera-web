"use client";

import Link from "next/link";
import { ArrowUpRight, CloseIcon } from "@/components/icons";
import { ProductShot } from "@/components/ProductShot";
import { money, productHref } from "@/lib/catalog";
import { store } from "@/lib/store";
import { QtyStepper } from "./QtyStepper";
import { useModal, usePanels, useStore } from "./StoreProvider";
import s from "./cart.module.css";
import ui from "./ui.module.css";

export function CartDrawer() {
  const { setCartOpen, bag, setQty, remove } = useStore();
  const { cartOpen } = usePanels();
  const ref = useModal(cartOpen, true);
  const close = () => setCartOpen(false);
  const progress = 1 - bag.toFreeDelivery / store.delivery.freeOver;

  return (
    <dialog
      ref={ref}
      className={s.drawer}
      aria-labelledby="bag-title"
      onClose={close}
      onClick={(e) => e.target === e.currentTarget && close()}
    >
      <div className={s.panel}>
        <div className={s.head}>
          <h2 id="bag-title" className={s.title}>
            Your bag <sup>({bag.units})</sup>
          </h2>
          <button type="button" className={s.close} onClick={close} aria-label="Close bag">
            <CloseIcon />
          </button>
        </div>

        {bag.units === 0 ? (
          <div className={s.empty}>
            <p className={s.emptyTitle}>
              Your bag is <em className={ui.serif}>empty.</em>
            </p>
            <p className={s.emptyText}>
              Start with a bestseller, or build a routine step by step.
            </p>
            <div className={ui.ctaRow}>
              <Link href="/shop" className={ui.btnDark} onClick={close}>
                Shop bestsellers
                <span className={ui.btnArrow}>
                  <ArrowUpRight />
                </span>
              </Link>
              <Link href="/routines" className={ui.btnOutline} onClick={close}>
                Routines
              </Link>
            </div>
          </div>
        ) : (
          <>
            <div className={s.perks}>
              <div className={s.perk}>
                <p>
                  {bag.toFreeDelivery > 0 ? (
                    <>
                      You’re <strong>{money(bag.toFreeDelivery)}</strong> away from free
                      islandwide delivery.
                    </>
                  ) : (
                    <>
                      You’ve unlocked <strong>free islandwide delivery.</strong>
                    </>
                  )}
                </p>
                <span aria-hidden className={s.meter}>
                  <span style={{ width: `${Math.round(progress * 100)}%` }} />
                </span>
              </div>
              <p className={s.offer} data-on={bag.discount > 0}>
                {bag.discount > 0 ? (
                  <>
                    {store.multiBuy.label} applied — you’re saving{" "}
                    <strong>{money(bag.discount)}</strong>.
                  </>
                ) : (
                  <>
                    Add {bag.unitsToMultiBuy} more {bag.hasSaleItems ? "full-price " : ""}
                    {bag.unitsToMultiBuy === 1 ? "item" : "items"} to save 15%.
                  </>
                )}
              </p>
            </div>

            <ul className={s.lines}>
              {bag.items.map(({ id, qty, total, product: p }) => (
                <li key={id} className={s.line}>
                  <div className={s.thumb} style={{ background: p.modern.bg }}>
                    <ProductShot id={id} sizes="96px" decorative className={s.thumbShot} />
                  </div>
                  <div className={s.lineBody}>
                    <span className={s.lineMeta}>
                      {p.brand} · {p.size}
                    </span>
                    <Link href={productHref(p)} className={s.lineName} onClick={close}>
                      {p.name}
                    </Link>
                    <div className={s.lineRow}>
                      <QtyStepper
                        small
                        value={qty}
                        onChange={(n) => setQty(id, n)}
                        label={p.name}
                      />
                      <button
                        type="button"
                        className={s.remove}
                        onClick={() => remove(id)}
                        aria-label={`Remove ${p.name}`}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                  <div className={s.linePrice}>
                    <span>{money(total)}</span>
                    {p.was && (
                      <span className={s.was}>
                        <span className={ui.srOnly}>Was </span>
                        {money(p.was * qty)}
                      </span>
                    )}
                  </div>
                </li>
              ))}
            </ul>

            <div className={s.foot}>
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
              <Link
                href="/checkout"
                className={`${ui.btnDark} ${ui.btnWide}`}
                onClick={close}
              >
                Checkout
                <span className={ui.btnArrow}>
                  <ArrowUpRight />
                </span>
              </Link>
              <p className={s.fine}>Cash on delivery or card · Delivered islandwide</p>
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}
