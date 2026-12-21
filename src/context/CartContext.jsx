import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { getProductPricing } from '../lib/supabase';

const CART_STORAGE_KEY = 'belezia_retail_cart_v1';

const CartContext = createContext(null);

function loadInitialCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children, products = [] }) {
  const [items, setItems] = useState(loadInitialCart);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore storage quota errors
    }
  }, [items]);

  // Keep cart synced with latest live inventory quantities & MRPs
  useEffect(() => {
    if (!products || products.length === 0) return;
    const byId = new Map(products.map((p) => [p.id, p]));
    setItems((prev) => {
      let changed = false;
      const next = [];
      for (const item of prev) {
        const live = byId.get(item.product_id);
        if (!live || live.quantity <= 0) {
          changed = true;
          continue;
        }
        const livePricing = getProductPricing(live);
        const clampedQty = Math.min(item.quantity, live.quantity);
        if (
          clampedQty !== item.quantity ||
          live.mrp !== item.mrp ||
          livePricing.effectivePrice !== item.unit_price ||
          livePricing.isOnSale !== item.is_on_sale ||
          live.full_item_name !== item.full_item_name ||
          live.image_url !== item.image_url
        ) {
          changed = true;
        }
        next.push({
          product_id: live.id,
          full_item_name: live.full_item_name,
          brand: live.brand,
          category: live.category,
          mrp: livePricing.mrp,
          unit_price: livePricing.effectivePrice,
          is_on_sale: livePricing.isOnSale,
          discount_percent: livePricing.discountPercent,
          image_url: live.image_url || '',
          max_stock: live.quantity,
          quantity: clampedQty,
        });
      }
      return changed ? next : prev;
    });
  }, [products]);

  const addItem = useCallback((product) => {
    if (!product || product.quantity <= 0) return;
    const pricing = getProductPricing(product);
    setItems((prev) => {
      const existing = prev.find((i) => i.product_id === product.id);
      if (existing) {
        if (existing.quantity >= product.quantity) return prev;
        return prev.map((i) =>
          i.product_id === product.id
            ? {
                ...i,
                mrp: pricing.mrp,
                unit_price: pricing.effectivePrice,
                is_on_sale: pricing.isOnSale,
                discount_percent: pricing.discountPercent,
                quantity: Math.min(i.quantity + 1, product.quantity),
                max_stock: product.quantity,
              }
            : i
        );
      }
      return [
        ...prev,
        {
          product_id: product.id,
          full_item_name: product.full_item_name,
          brand: product.brand,
          category: product.category,
          mrp: pricing.mrp,
          unit_price: pricing.effectivePrice,
          is_on_sale: pricing.isOnSale,
          discount_percent: pricing.discountPercent,
          image_url: product.image_url || '',
          max_stock: product.quantity,
          quantity: 1,
        },
      ];
    });
  }, []);

  const updateQty = useCallback((productId, nextQty) => {
    setItems((prev) => {
      if (nextQty <= 0) {
        return prev.filter((i) => i.product_id !== productId);
      }
      return prev.map((i) =>
        i.product_id === productId
          ? { ...i, quantity: Math.min(nextQty, i.max_stock || nextQty) }
          : i
      );
    });
  }, []);

  const removeItem = useCallback((productId) => {
    setItems((prev) => prev.filter((i) => i.product_id !== productId));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);

  const totalCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const totalAmount = useMemo(
    () => items.reduce((sum, item) => sum + (item.unit_price ?? item.mrp) * item.quantity, 0),
    [items]
  );

  const totalSavings = useMemo(
    () =>
      items.reduce((sum, item) => {
        const unit = item.unit_price ?? item.mrp;
        return sum + Math.max(0, (item.mrp - unit) * item.quantity);
      }, 0),
    [items]
  );

  const getItemQty = useCallback(
    (productId) => items.find((i) => i.product_id === productId)?.quantity || 0,
    [items]
  );

  const value = useMemo(
    () => ({
      items,
      totalCount,
      totalAmount,
      totalSavings,
      isDrawerOpen,
      openDrawer,
      closeDrawer,
      addItem,
      updateQty,
      removeItem,
      clearCart,
      getItemQty,
    }),
    [items, totalCount, totalAmount, totalSavings, isDrawerOpen, openDrawer, closeDrawer, addItem, updateQty, removeItem, clearCart, getItemQty]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}
