import { byId, type Product, type ProductId } from "./catalog";
import { store } from "./store";

export type CartLine = { id: ProductId; qty: number };

export const MAX_QTY = 10;

export type PricedLine = CartLine & { product: Product; total: number };

/**
 * Bag totals. The multi-buy offer takes 15% off full-price items once the bag
 * holds two or more of them; items already on sale are left out (TBC with Séra).
 * Free delivery is judged on the total after that discount.
 */
export function priceBag(lines: CartLine[]) {
  const items: PricedLine[] = lines.map((l) => {
    const product = byId(l.id);
    return { ...l, product, total: product.price * l.qty };
  });
  const units = items.reduce((n, i) => n + i.qty, 0);
  const subtotal = items.reduce((n, i) => n + i.total, 0);

  const fullPrice = items.filter((i) => !i.product.was);
  const fullUnits = fullPrice.reduce((n, i) => n + i.qty, 0);
  const discount =
    fullUnits >= store.multiBuy.minUnits
      ? Math.round(fullPrice.reduce((n, i) => n + i.total, 0) * store.multiBuy.rate)
      : 0;

  const merchandise = subtotal - discount;
  const delivery = units === 0 || merchandise >= store.delivery.freeOver ? 0 : store.delivery.fee;

  return {
    items,
    units,
    subtotal,
    discount,
    delivery,
    total: merchandise + delivery,
    toFreeDelivery: Math.max(0, store.delivery.freeOver - merchandise),
    unitsToMultiBuy: Math.max(0, store.multiBuy.minUnits - fullUnits),
    hasSaleItems: fullPrice.length < items.length,
  };
}

export type BagTotals = ReturnType<typeof priceBag>;
