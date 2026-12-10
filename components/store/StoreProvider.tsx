"use client";

import { usePathname } from "next/navigation";
import {
  createContext,
  startTransition,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { catalog, type ProductId } from "@/lib/catalog";
import { MAX_QTY, priceBag, type BagTotals, type CartLine } from "@/lib/pricing";

type Persisted = { lines: CartLine[]; saved: ProductId[] };

const STORAGE_KEY = "sera-store-v1";

const known = new Set<string>(catalog.map((p) => p.id));

/** Drops anything that no longer matches the catalogue, e.g. after a product is removed. */
function clean(raw: unknown): Persisted {
  const data = (raw ?? {}) as Partial<Persisted>;
  const lines = Array.isArray(data.lines)
    ? data.lines
        .filter((l) => known.has(l?.id) && Number.isInteger(l.qty) && l.qty > 0)
        .map((l) => ({ id: l.id, qty: Math.min(l.qty, MAX_QTY) }))
    : [];
  const saved = Array.isArray(data.saved) ? data.saved.filter((id) => known.has(id)) : [];
  return { lines, saved };
}

function addTo(lines: CartLine[], id: ProductId, qty: number): CartLine[] {
  const line = lines.find((l) => l.id === id);
  if (!line) return [...lines, { id, qty: Math.min(MAX_QTY, qty) }];
  return lines.map((l) => (l.id === id ? { ...l, qty: Math.min(MAX_QTY, l.qty + qty) } : l));
}

type StoreContextValue = {
  /** False until the bag and wishlist have been read from this browser. */
  ready: boolean;
  bag: BagTotals;
  qtyOf: (id: ProductId) => number;
  add: (id: ProductId, qty?: number) => void;
  addMany: (ids: ProductId[]) => void;
  setQty: (id: ProductId, qty: number) => void;
  remove: (id: ProductId) => void;
  clear: () => void;
  saved: ProductId[];
  isSaved: (id: ProductId) => boolean;
  toggleSaved: (id: ProductId) => void;
  setCartOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setMenuOpen: (open: boolean) => void;
};

type Panels = { cartOpen: boolean; searchOpen: boolean; menuOpen: boolean };

// Which panel is open lives in its own context, so opening the bag or search
// doesn't re-render every product card on the page.
const StoreContext = createContext<StoreContextValue | null>(null);
const PanelsContext = createContext<Panels | null>(null);

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside <StoreProvider>");
  return ctx;
}

export function usePanels() {
  const ctx = useContext(PanelsContext);
  if (!ctx) throw new Error("usePanels must be used inside <StoreProvider>");
  return ctx;
}

/** Holds the bag and wishlist, and opens and closes the bag drawer, search and mobile menu. */
export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<Persisted>({ lines: [], saved: [] });
  const [ready, setReady] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const lastPath = useRef(pathname);

  // The bag and wishlist live in this browser only. Storage can be unavailable
  // (private mode), in which case they still work for the visit.
  useEffect(() => {
    const load = () => {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        setData(clean(raw ? JSON.parse(raw) : null));
      } catch {
        /* ignore */
      }
    };
    load();
    setReady(true);
    // Keep other open tabs in step.
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) load();
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      /* ignore */
    }
  }, [ready, data]);

  // Following a link out of the drawer or search closes it.
  useEffect(() => {
    if (lastPath.current === pathname) return;
    lastPath.current = pathname;
    setCartOpen(false);
    setSearchOpen(false);
    setMenuOpen(false);
  }, [pathname]);

  // Adding renders the bag drawer, which is the heaviest update on the site.
  // As a transition it doesn't block the tap's next paint (the button's press
  // state is the instant feedback), keeping interactions responsive (INP).
  const add = useCallback((id: ProductId, qty = 1) => {
    startTransition(() => {
      setData((d) => ({ ...d, lines: addTo(d.lines, id, qty) }));
      setCartOpen(true);
    });
  }, []);

  const addMany = useCallback((ids: ProductId[]) => {
    startTransition(() => {
      setData((d) => ({ ...d, lines: ids.reduce((lines, id) => addTo(lines, id, 1), d.lines) }));
      setCartOpen(true);
    });
  }, []);

  const setQty = useCallback((id: ProductId, qty: number) => {
    setData((d) => ({
      ...d,
      lines:
        qty < 1
          ? d.lines.filter((l) => l.id !== id)
          : d.lines.map((l) => (l.id === id ? { ...l, qty: Math.min(MAX_QTY, qty) } : l)),
    }));
  }, []);

  const remove = useCallback((id: ProductId) => {
    setData((d) => ({ ...d, lines: d.lines.filter((l) => l.id !== id) }));
  }, []);

  const clear = useCallback(() => setData((d) => ({ ...d, lines: [] })), []);

  const toggleSaved = useCallback((id: ProductId) => {
    setData((d) => ({
      ...d,
      saved: d.saved.includes(id) ? d.saved.filter((x) => x !== id) : [...d.saved, id],
    }));
  }, []);

  const value = useMemo<StoreContextValue>(
    () => ({
      ready,
      bag: priceBag(data.lines),
      qtyOf: (id) => data.lines.find((l) => l.id === id)?.qty ?? 0,
      add,
      addMany,
      setQty,
      remove,
      clear,
      saved: data.saved,
      isSaved: (id) => data.saved.includes(id),
      toggleSaved,
      setCartOpen,
      setSearchOpen,
      setMenuOpen,
    }),
    [ready, data, add, addMany, setQty, remove, clear, toggleSaved],
  );

  const panels = useMemo(
    () => ({ cartOpen, searchOpen, menuOpen }),
    [cartOpen, searchOpen, menuOpen],
  );

  return (
    <StoreContext.Provider value={value}>
      <PanelsContext.Provider value={panels}>{children}</PanelsContext.Provider>
    </StoreContext.Provider>
  );
}

const SCROLL_LOCK = "scroll-locked";

/**
 * Opens a <dialog> as a modal while `open` is true; Escape and backdrop clicks
 * go through onClose. With `lockScroll`, the page behind stops scrolling.
 */
export function useModal(open: boolean, lockScroll = false) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
    if (!open || !lockScroll) return;
    // Lock only once the dialog has painted: the page re-layout it causes then
    // stays out of the tap's response time.
    const root = document.documentElement;
    let timer = 0;
    const frame = requestAnimationFrame(() => {
      timer = window.setTimeout(() => root.classList.add(SCROLL_LOCK));
    });
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      root.classList.remove(SCROLL_LOCK);
    };
  }, [open, lockScroll]);
  return ref;
}
