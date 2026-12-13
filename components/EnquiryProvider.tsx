"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { BagItem } from "@/lib/enquiry-message";

type Ctx = {
  items: BagItem[];
  count: number;
  totalPieces: number;
  hydrated: boolean;
  has: (id: string) => boolean;
  add: (item: Omit<BagItem, "qty"> & { qty?: number }) => void;
  remove: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  clear: () => void;
};

const EnquiryContext = createContext<Ctx | null>(null);
const KEY = "arya-enquiry-bag-v1";

export function EnquiryProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<BagItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setItems(JSON.parse(raw) as BagItem[]);
    } catch {
      /* ignore corrupted storage */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(items));
    } catch {
      /* storage may be unavailable (private mode) */
    }
  }, [items, hydrated]);

  const add = useCallback<Ctx["add"]>((item) => {
    setItems((prev) =>
      prev.some((p) => p.id === item.id) ? prev : [...prev, { ...item, qty: Math.max(item.qty ?? item.moq, item.moq) }],
    );
  }, []);

  const remove = useCallback((id: string) => setItems((p) => p.filter((i) => i.id !== id)), []);
  const setQty = useCallback(
    (id: string, qty: number) =>
      setItems((p) => p.map((i) => (i.id === id ? { ...i, qty: Math.max(i.moq, Math.floor(qty) || i.moq) } : i))),
    [],
  );
  const clear = useCallback(() => setItems([]), []);

  const value = useMemo<Ctx>(
    () => ({
      items,
      count: items.length,
      totalPieces: items.reduce((n, i) => n + i.qty, 0),
      hydrated,
      has: (id) => items.some((i) => i.id === id),
      add,
      remove,
      setQty,
      clear,
    }),
    [items, hydrated, add, remove, setQty, clear],
  );

  return <EnquiryContext.Provider value={value}>{children}</EnquiryContext.Provider>;
}

export function useEnquiry() {
  const ctx = useContext(EnquiryContext);
  if (!ctx) throw new Error("useEnquiry must be used inside <EnquiryProvider>");
  return ctx;
}
