"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { Product } from "@/data/catalog";
import { SITE } from "@/data/site";

export interface CartItem {
  key: string;
  slug: string;
  name: string;
  price: number;
  image: string;
  finish: string;
  option: string;
  quantity: number;
}

export interface SavedOrder {
  id: string;
  date: string;
  status: "Confirmed" | "Scheduled for White-Glove Delivery";
  items: CartItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  promoCode?: string;
  customer: {
    name: string;
    email: string;
    address: string;
    city: string;
    postcode: string;
  };
}

interface StoreContextValue {
  items: CartItem[];
  wishlist: string[];
  orders: SavedOrder[];
  promoCode: string | null;
  drawerOpen: boolean;
  ready: boolean;
  setDrawerOpen: (open: boolean) => void;
  addToCart: (product: Product, finish?: string, option?: string, qty?: number, openDrawer?: boolean) => void;
  updateQty: (key: string, delta: number) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;
  toggleWishlist: (slug: string) => void;
  isWishlisted: (slug: string) => boolean;
  applyPromo: (code: string) => { ok: boolean; message: string };
  removePromo: () => void;
  placeOrder: (customer: SavedOrder["customer"]) => SavedOrder;
  itemCount: number;
  subtotal: number;
  discountAmount: number;
  shippingCost: number;
  total: number;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const CART_KEY = "noren:cart:v1";
const WISHLIST_KEY = "noren:wishlist:v1";
const ORDERS_KEY = "noren:orders:v1";
const PROMO_KEY = "noren:promo:v1";

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [orders, setOrders] = useState<SavedOrder[]>([]);
  const [promoCode, setPromoCode] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem(CART_KEY);
      if (savedCart) setItems(JSON.parse(savedCart));
      const savedWish = localStorage.getItem(WISHLIST_KEY);
      if (savedWish) setWishlist(JSON.parse(savedWish));
      const savedOrders = localStorage.getItem(ORDERS_KEY);
      if (savedOrders) setOrders(JSON.parse(savedOrders));
      const savedPromo = localStorage.getItem(PROMO_KEY);
      if (savedPromo) setPromoCode(savedPromo);
    } catch {
      // ignore storage errors
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(items));
    } catch {}
  }, [items, ready]);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
    } catch {}
  }, [wishlist, ready]);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
    } catch {}
  }, [orders, ready]);

  useEffect(() => {
    if (!ready) return;
    try {
      if (promoCode) localStorage.setItem(PROMO_KEY, promoCode);
      else localStorage.removeItem(PROMO_KEY);
    } catch {}
  }, [promoCode, ready]);

  const addToCart = useCallback(
    (product: Product, finish?: string, option?: string, qty = 1, openDrawer = true) => {
      const chosenFinish = finish || product.finishes[0]?.name || "Standard";
      const chosenOption = option || product.options[0] || "Standard";
      const key = `${product.slug}::${chosenFinish}::${chosenOption}`;

      setItems((prev) => {
        const existing = prev.find((i) => i.key === key);
        if (existing) {
          return prev.map((i) => (i.key === key ? { ...i, quantity: i.quantity + qty } : i));
        }
        return [
          ...prev,
          {
            key,
            slug: product.slug,
            name: product.name,
            price: product.price,
            image: product.image,
            finish: chosenFinish,
            option: chosenOption,
            quantity: qty,
          },
        ];
      });
      if (openDrawer) setDrawerOpen(true);
    },
    []
  );

  const updateQty = useCallback((key: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((i) => (i.key === key ? { ...i, quantity: i.quantity + delta } : i))
        .filter((i) => i.quantity > 0)
    );
  }, []);

  const removeFromCart = useCallback((key: string) => {
    setItems((prev) => prev.filter((i) => i.key !== key));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const toggleWishlist = useCallback((slug: string) => {
    setWishlist((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  }, []);

  const isWishlisted = useCallback((slug: string) => wishlist.includes(slug), [wishlist]);

  const applyPromo = useCallback((rawCode: string) => {
    const clean = rawCode.trim().toUpperCase();
    if (clean === SITE.promoCode || clean === "WELCOME10") {
      setPromoCode(clean);
      return { ok: true, message: `${clean} applied — 10% off your order.` };
    }
    return { ok: false, message: `Code "${clean || "empty"}" not recognized. Try ${SITE.promoCode}.` };
  }, []);

  const removePromo = useCallback(() => {
    setPromoCode(null);
  }, []);

  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const discountAmount = promoCode ? Math.round((subtotal * SITE.promoPercent) / 100) : 0;
  const discountedSubtotal = Math.max(0, subtotal - discountAmount);
  const shippingCost =
    items.length === 0 || discountedSubtotal >= SITE.freeDeliveryThreshold ? 0 : 79;
  const total = discountedSubtotal + shippingCost;

  const placeOrder = useCallback(
    (customer: SavedOrder["customer"]): SavedOrder => {
      const order: SavedOrder = {
        id: `NH-${Math.floor(100000 + Math.random() * 900000)}`,
        date: new Date().toLocaleDateString("en-US", {
          month: "long",
          day: "numeric",
          year: "numeric",
        }),
        status:
          discountedSubtotal >= SITE.freeDeliveryThreshold
            ? "Scheduled for White-Glove Delivery"
            : "Confirmed",
        items: [...items],
        subtotal,
        discount: discountAmount,
        shipping: shippingCost,
        total,
        promoCode: promoCode || undefined,
        customer,
      };
      setOrders((prev) => [order, ...prev]);
      setItems([]);
      setPromoCode(null);
      return order;
    },
    [items, subtotal, discountAmount, discountedSubtotal, shippingCost, total, promoCode]
  );

  return (
    <StoreContext.Provider
      value={{
        items,
        wishlist,
        orders,
        promoCode,
        drawerOpen,
        ready,
        setDrawerOpen,
        addToCart,
        updateQty,
        removeFromCart,
        clearCart,
        toggleWishlist,
        isWishlisted,
        applyPromo,
        removePromo,
        placeOrder,
        itemCount,
        subtotal,
        discountAmount,
        shippingCost,
        total,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
