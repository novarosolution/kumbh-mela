"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { getItem, type CatalogItem } from "@/lib/catalog";

export type CartLine = {
  id: string;
  qty: number;
  note?: string;
};

type CartContextValue = {
  lines: CartLine[];
  count: number;
  add: (id: string, qty?: number, note?: string) => void;
  setQty: (id: string, qty: number) => void;
  remove: (id: string) => void;
  clear: () => void;
  items: Array<CartLine & { product: CatalogItem }>;
  total: number;
  ready: boolean;
};

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "nks-cart";

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setLines(JSON.parse(raw) as CartLine[]);
    } catch {
      setLines([]);
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  }, [lines, ready]);

  const add = useCallback((id: string, qty = 1, note?: string) => {
    setLines((prev) => {
      const found = prev.find((line) => line.id === id);
      if (found) {
        return prev.map((line) =>
          line.id === id
            ? { ...line, qty: line.qty + qty, note: note ?? line.note }
            : line,
        );
      }
      return [...prev, { id, qty, note }];
    });
  }, []);

  const setQty = useCallback((id: string, qty: number) => {
    setLines((prev) =>
      qty <= 0
        ? prev.filter((line) => line.id !== id)
        : prev.map((line) => (line.id === id ? { ...line, qty } : line)),
    );
  }, []);

  const remove = useCallback((id: string) => {
    setLines((prev) => prev.filter((line) => line.id !== id));
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const items = useMemo(
    () =>
      lines
        .map((line) => {
          const product = getItem(line.id);
          return product ? { ...line, product } : null;
        })
        .filter((line): line is CartLine & { product: CatalogItem } => Boolean(line)),
    [lines],
  );

  const count = items.reduce((sum, line) => sum + line.qty, 0);
  const total = items.reduce((sum, line) => sum + line.product.price * line.qty, 0);

  const value = useMemo(
    () => ({ lines, count, add, setQty, remove, clear, items, total, ready }),
    [lines, count, add, setQty, remove, clear, items, total, ready],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
