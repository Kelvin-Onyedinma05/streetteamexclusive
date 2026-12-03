import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { products, type Product } from "../data/products";

export type CartLine = {
  key: string;
  productId: string;
  color: string;
  size: string;
  qty: number;
};

const CART_KEY = "ste.cart.v2";
const WISH_KEY = "ste.wishlist.v2";

export const FREE_SHIPPING_THRESHOLD = 75;
export const FLAT_SHIPPING = 7.95;
export const BUNDLE_SAVINGS = 5;

function load<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

type StoreValue = {
  lines: CartLine[];
  cartCount: number;
  subtotal: number;
  teeQty: number;
  bundleSavings: number;
  discountedSubtotal: number;
  shipping: number;
  total: number;
  freeShippingRemaining: number;
  shippingProgress: number;
  isDrawerOpen: boolean;
  wishlist: string[];
  addToCart: (product: Product, color: string, size: string, qty?: number) => void;
  setQty: (key: string, qty: number) => void;
  removeLine: (key: string) => void;
  clearCart: () => void;
  openDrawer: () => void;
  closeDrawer: () => void;
  toggleWishlist: (id: string) => void;
  isSaved: (id: string) => boolean;
};

const StoreContext = createContext<StoreValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>(() => load<CartLine[]>(CART_KEY, []));
  const [wishlist, setWishlist] = useState<string[]>(() => load<string[]>(WISH_KEY, []));
  const [isDrawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_KEY, JSON.stringify(lines));
    } catch {
      /* storage unavailable */
    }
  }, [lines]);

  useEffect(() => {
    try {
      window.localStorage.setItem(WISH_KEY, JSON.stringify(wishlist));
    } catch {
      /* storage unavailable */
    }
  }, [wishlist]);

  useEffect(() => {
    if (!isDrawerOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setDrawerOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isDrawerOpen]);

  const addToCart = useCallback(
    (product: Product, color: string, size: string, qty = 1) => {
      const key = `${product.id}|${color}|${size}`;

      setLines((current) => {
        const existing = current.find((line) => line.key === key);

        if (existing) {
          return current.map((line) =>
            line.key === key ? { ...line, qty: line.qty + qty } : line,
          );
        }

        return [...current, { key, productId: product.id, color, size, qty }];
      });

      setDrawerOpen(true);
    },
    [],
  );

  const setQty = useCallback((key: string, qty: number) => {
    setLines((current) =>
      qty <= 0
        ? current.filter((line) => line.key !== key)
        : current.map((line) => (line.key === key ? { ...line, qty } : line)),
    );
  }, []);

  const removeLine = useCallback((key: string) => {
    setLines((current) => current.filter((line) => line.key !== key));
  }, []);

  const clearCart = useCallback(() => setLines([]), []);

  const openDrawer = useCallback(() => setDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  const toggleWishlist = useCallback((id: string) => {
    setWishlist((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  }, []);

  const isSaved = useCallback((id: string) => wishlist.includes(id), [wishlist]);

  const value = useMemo<StoreValue>(() => {
    const subtotal = lines.reduce((sum, line) => {
      const product = products.find((item) => item.id === line.productId);
      return sum + (product ? product.price * line.qty : 0);
    }, 0);

    const teeQty = lines.reduce((sum, line) => {
      const product = products.find((item) => item.id === line.productId);
      return product?.category === "tees" ? sum + line.qty : sum;
    }, 0);

    const bundleSavings = Math.floor(teeQty / 2) * BUNDLE_SAVINGS;
    const discountedSubtotal = Math.max(0, subtotal - bundleSavings);
    const shipping =
      lines.length === 0
        ? 0
        : discountedSubtotal >= FREE_SHIPPING_THRESHOLD
          ? 0
          : FLAT_SHIPPING;

    return {
      lines,
      cartCount: lines.reduce((sum, line) => sum + line.qty, 0),
      subtotal,
      teeQty,
      bundleSavings,
      discountedSubtotal,
      shipping,
      total: discountedSubtotal + shipping,
      freeShippingRemaining: Math.max(0, FREE_SHIPPING_THRESHOLD - discountedSubtotal),
      shippingProgress: Math.min(1, discountedSubtotal / FREE_SHIPPING_THRESHOLD),
      isDrawerOpen,
      wishlist,
      addToCart,
      setQty,
      removeLine,
      clearCart,
      openDrawer,
      closeDrawer,
      toggleWishlist,
      isSaved,
    };
  }, [
    lines,
    isDrawerOpen,
    wishlist,
    addToCart,
    setQty,
    removeLine,
    clearCart,
    openDrawer,
    closeDrawer,
    toggleWishlist,
    isSaved,
  ]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreValue {
  const context = useContext(StoreContext);

  if (!context) {
    throw new Error("useStore must be used inside a StoreProvider");
  }

  return context;
}
