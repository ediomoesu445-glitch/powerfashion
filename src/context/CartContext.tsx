"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useState,
} from "react";
import type { CartItem, Product } from "@/lib/types";

const STORAGE_KEY = "powerfashion-cart-v1";

type State = { items: CartItem[] };

type Action =
  | { type: "hydrate"; items: CartItem[] }
  | { type: "add"; product: Product; size?: string; quantity: number }
  | { type: "remove"; key: string }
  | { type: "setQty"; key: string; quantity: number }
  | { type: "clear" };

const keyOf = (productId: string, size?: string) => `${productId}__${size ?? "-"}`;

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "hydrate":
      return { items: action.items };
    case "add": {
      const k = keyOf(action.product.id, action.size);
      const existing = state.items.find(
        (i) => keyOf(i.product.id, i.size) === k,
      );
      if (existing) {
        return {
          items: state.items.map((i) =>
            keyOf(i.product.id, i.size) === k
              ? { ...i, quantity: i.quantity + action.quantity }
              : i,
          ),
        };
      }
      return {
        items: [
          ...state.items,
          { product: action.product, size: action.size, quantity: action.quantity },
        ],
      };
    }
    case "remove":
      return {
        items: state.items.filter(
          (i) => keyOf(i.product.id, i.size) !== action.key,
        ),
      };
    case "setQty":
      return {
        items: state.items
          .map((i) =>
            keyOf(i.product.id, i.size) === action.key
              ? { ...i, quantity: Math.max(1, action.quantity) }
              : i,
          )
          .filter((i) => i.quantity > 0),
      };
    case "clear":
      return { items: [] };
    default:
      return state;
  }
}

interface CartContextValue {
  items: CartItem[];
  count: number;
  subtotal: number;
  isOpen: boolean;
  keyOf: typeof keyOf;
  add: (product: Product, size?: string, quantity?: number) => void;
  remove: (key: string) => void;
  setQty: (key: string, quantity: number) => void;
  clear: () => void;
  openCart: () => void;
  closeCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, { items: [] });
  const [isOpen, setIsOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  // Load from localStorage once on mount.
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) dispatch({ type: "hydrate", items: JSON.parse(raw) });
    } catch {
      /* ignore corrupt storage */
    }
    setHydrated(true);
  }, []);

  // Persist whenever items change (after hydration).
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
    } catch {
      /* storage may be unavailable */
    }
  }, [state.items, hydrated]);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const add = useCallback(
    (product: Product, size?: string, quantity = 1) => {
      dispatch({ type: "add", product, size, quantity });
      setIsOpen(true);
    },
    [],
  );
  const remove = useCallback(
    (key: string) => dispatch({ type: "remove", key }),
    [],
  );
  const setQty = useCallback(
    (key: string, quantity: number) => dispatch({ type: "setQty", key, quantity }),
    [],
  );
  const clear = useCallback(() => dispatch({ type: "clear" }), []);

  const value = useMemo<CartContextValue>(() => {
    const count = state.items.reduce((n, i) => n + i.quantity, 0);
    const subtotal = state.items.reduce(
      (n, i) => n + i.product.price * i.quantity,
      0,
    );
    return {
      items: state.items,
      count,
      subtotal,
      isOpen,
      keyOf,
      add,
      remove,
      setQty,
      clear,
      openCart,
      closeCart,
    };
  }, [state.items, isOpen, add, remove, setQty, clear, openCart, closeCart]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
