import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  addToCartApi,
  clearCartApi,
  fetchCartApi,
  isProductAvailable,
  removeCartItemApi,
  updateCartItemApi,
} from '../services/api';
import { extractApiError } from '../services/http';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);
const STORAGE_KEY = 'richkidd_bag_v2';
const MAX_ITEM_QUANTITY = 10;

export function CartProvider({ children }) {
  const { isAuthenticated, loading: authLoading } = useAuth();

  const [guestItems, setGuestItems] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed)
        ? parsed.filter((item) => item && Number.isInteger(item.quantity) && item.quantity > 0)
        : [];
    } catch {
      return [];
    }
  });

  const [serverCart, setServerCart] = useState(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [cartError, setCartError] = useState('');

  useEffect(() => {
    if (isAuthenticated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(guestItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [guestItems, isAuthenticated]);

  const syncCartFromServer = useCallback(async () => {
    if (!isAuthenticated) return;
    try {
      // Merge any guest items into authenticated DB cart once
      if (guestItems.length > 0) {
        for (const item of guestItems) {
          try {
            await addToCartApi({
              productId: item.slug || item.id,
              sku: item.sku,
              quantity: item.quantity,
            });
          } catch {
            // Skip unavailable guest items
          }
        }
        setGuestItems([]);
        localStorage.removeItem(STORAGE_KEY);
      }
      const cart = await fetchCartApi();
      setServerCart(cart);
    } catch {
      // Keep existing state if sync temporarily fails
    }
  }, [isAuthenticated, guestItems]);

  useEffect(() => {
    if (authLoading) return;
    if (isAuthenticated) {
      syncCartFromServer();
    } else {
      setServerCart(null);
    }
  }, [isAuthenticated, authLoading, syncCartFromServer]);

  const items = isAuthenticated ? serverCart?.items || [] : guestItems;

  const addItem = async (fragrance, variant, quantity = 1, openOnAdd = true) => {
    if (!fragrance || !variant || !isProductAvailable(fragrance)) return;
    setCartError('');
    const safeQty = Math.max(1, Math.min(MAX_ITEM_QUANTITY, Math.floor(Number(quantity) || 1)));

    if (isAuthenticated) {
      try {
        const cart = await addToCartApi({
          productId: fragrance.id || fragrance.slug,
          sku: variant.sku,
          quantity: safeQty,
        });
        setServerCart(cart);
        if (openOnAdd) setIsDrawerOpen(true);
      } catch (err) {
        setCartError(extractApiError(err, 'Could not add item to cart.'));
      }
      return;
    }

    const stockCap =
      typeof fragrance.stock === 'number'
        ? Math.min(MAX_ITEM_QUANTITY, fragrance.stock)
        : MAX_ITEM_QUANTITY;

    setGuestItems((prev) => {
      const existing = prev.find((entry) => entry.sku === variant.sku);
      if (existing) {
        const nextQty = Math.min(stockCap, existing.quantity + safeQty);
        return prev.map((entry) =>
          entry.sku === variant.sku ? { ...entry, quantity: nextQty } : entry
        );
      }
      return [
        ...prev,
        {
          id: fragrance.id,
          slug: fragrance.slug,
          code: fragrance.code,
          name: fragrance.name,
          concentration: fragrance.concentration,
          image: fragrance.cutoutImage || fragrance.image,
          sku: variant.sku,
          size: variant.size,
          price: variant.price,
          quantity: Math.min(stockCap, safeQty),
        },
      ];
    });

    if (openOnAdd) setIsDrawerOpen(true);
  };

  const setItemQuantity = async (sku, quantity) => {
    const parsed = Math.floor(Number(quantity));
    if (!Number.isFinite(parsed) || parsed < 1) return;
    const clamped = Math.min(MAX_ITEM_QUANTITY, parsed);
    setCartError('');

    if (isAuthenticated) {
      const target = items.find((i) => i.sku === sku);
      if (!target) return;
      try {
        const cart = await updateCartItemApi({
          productId: target.productId || target.slug,
          sku,
          quantity: clamped,
        });
        setServerCart(cart);
      } catch (err) {
        setCartError(extractApiError(err, 'Could not update quantity.'));
      }
      return;
    }

    setGuestItems((prev) =>
      prev.map((item) => (item.sku === sku ? { ...item, quantity: clamped } : item))
    );
  };

  const updateQuantity = async (sku, delta) => {
    const step = Math.trunc(Number(delta) || 0);
    if (step === 0) return;
    const target = items.find((i) => i.sku === sku);
    if (!target) return;

    const nextQty = Math.min(MAX_ITEM_QUANTITY, target.quantity + step);
    if (nextQty <= 0) {
      await removeItem(sku);
      return;
    }
    await setItemQuantity(sku, nextQty);
  };

  const removeItem = async (sku) => {
    setCartError('');
    if (isAuthenticated) {
      const target = items.find((i) => i.sku === sku);
      const productId = target?.productId || target?.slug || sku;
      const cart = await removeCartItemApi(productId, sku);
      setServerCart(cart);
      return;
    }
    setGuestItems((prev) => prev.filter((item) => item.sku !== sku));
  };

  const clearCart = async () => {
    setCartError('');
    if (isAuthenticated) {
      const cart = await clearCartApi();
      setServerCart(cart);
      return;
    }
    setGuestItems([]);
  };

  const openDrawer = () => setIsDrawerOpen(true);
  const closeDrawer = () => setIsDrawerOpen(false);
  const toggleDrawer = () => setIsDrawerOpen((prev) => !prev);

  const summary = useMemo(() => {
    if (isAuthenticated && serverCart) {
      return {
        itemCount: serverCart.itemCount || 0,
        subtotal: serverCart.subtotal || 0,
        shippingCharges: serverCart.shippingCharges || 0,
        total: serverCart.total || 0,
      };
    }
    const itemCount = guestItems.reduce((acc, item) => acc + item.quantity, 0);
    const subtotal = guestItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const shippingCharges = 0;
    return {
      itemCount,
      subtotal,
      shippingCharges,
      total: subtotal + shippingCharges,
    };
  }, [isAuthenticated, serverCart, guestItems]);

  return (
    <CartContext.Provider
      value={{
        items,
        isDrawerOpen,
        openDrawer,
        closeDrawer,
        toggleDrawer,
        addItem,
        setItemQuantity,
        updateQuantity,
        removeItem,
        clearCart,
        syncCartFromServer,
        cartError,
        setCartError,
        maxQuantity: MAX_ITEM_QUANTITY,
        itemCount: summary.itemCount,
        subtotal: summary.subtotal,
        shippingCharges: summary.shippingCharges,
        total: summary.total,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}
