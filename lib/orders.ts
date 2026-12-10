import type { ProductId } from "./catalog";

export type PaymentMethod = "cod" | "card";

export type Order = {
  number: string;
  placedAt: string;
  lines: { id: ProductId; name: string; brand: string; size: string; qty: number; total: number }[];
  subtotal: number;
  discount: number;
  delivery: number;
  total: number;
  contact: { email: string; phone: string };
  address: {
    name: string;
    line1: string;
    line2: string;
    city: string;
    district: string;
    postcode: string;
  };
  note: string;
  payment: PaymentMethod;
};

export type OrderDraft = Omit<Order, "number" | "placedAt">;

export const districts = [
  "Ampara",
  "Anuradhapura",
  "Badulla",
  "Batticaloa",
  "Colombo",
  "Galle",
  "Gampaha",
  "Hambantota",
  "Jaffna",
  "Kalutara",
  "Kandy",
  "Kegalle",
  "Kilinochchi",
  "Kurunegala",
  "Mannar",
  "Matale",
  "Matara",
  "Monaragala",
  "Mullaitivu",
  "Nuwara Eliya",
  "Polonnaruwa",
  "Puttalam",
  "Ratnapura",
  "Trincomalee",
  "Vavuniya",
];

const LAST_ORDER_KEY = "sera-last-order";

const orderNumber = () => "SR-" + Date.now().toString(36).slice(-6).toUpperCase();

/**
 * Demo: keeps the order in this browser tab so the confirmation page can show
 * it. This is the one place to swap for a call to the order backend.
 */
export async function submitOrder(draft: OrderDraft): Promise<Order> {
  const order: Order = { ...draft, number: orderNumber(), placedAt: new Date().toISOString() };
  try {
    window.sessionStorage.setItem(LAST_ORDER_KEY, JSON.stringify(order));
  } catch {
    /* storage unavailable; the confirmation page falls back to a generic message */
  }
  return order;
}

export function lastOrder(): Order | null {
  try {
    const raw = window.sessionStorage.getItem(LAST_ORDER_KEY);
    return raw ? (JSON.parse(raw) as Order) : null;
  } catch {
    return null;
  }
}
