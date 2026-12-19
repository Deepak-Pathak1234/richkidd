import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { FRAGRANCES } from '../data/fragrances';
import {
  addToWishlistApi,
  fetchWishlistApi,
  removeFromWishlistApi,
} from '../services/api';
import { useAuth } from './AuthContext';

const WishlistContext = createContext(null);
const WISHLIST_STORAGE_KEY = 'richkidd_wishlist_v1';

function resolveSlug(idOrSlug) {
  if (!idOrSlug) return '';
  const match = FRAGRANCES.find(
    (item) => item.id === idOrSlug || item.slug === idOrSlug
  );
  return match ? match.slug : idOrSlug;
}

export function WishlistProvider({ children }) {
  const { isAuthenticated, loading: authLoading } = useAuth();

  const [guestSlugs, setGuestSlugs] = useState(() => {
    try {
      const saved = localStorage.getItem(WISHLIST_STORAGE_KEY);
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed.map(resolveSlug).filter(Boolean) : [];
    } catch {
      return [];
    }
  });

  const [serverProducts, setServerProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isAuthenticated) return;
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(guestSlugs));
    } catch {
      // Ignore storage quota errors
    }
  }, [guestSlugs, isAuthenticated]);

  const syncWishlistFromServer = useCallback(async () => {
    if (!isAuthenticated) return;
    setLoading(true);
    try {
      // Merge any guest items saved before login
      if (guestSlugs.length > 0) {
        for (const slugOrId of guestSlugs) {
          try {
            await addToWishlistApi(slugOrId);
          } catch {
            // Ignore invalid/inactive guest items
          }
        }
        setGuestSlugs([]);
        localStorage.removeItem(WISHLIST_STORAGE_KEY);
      }
      const products = await fetchWishlistApi();
      setServerProducts(products);
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated, guestSlugs]);

  useEffect(() => {
    if (authLoading) return;
    if (isAuthenticated) {
      syncWishlistFromServer();
    } else {
      setServerProducts([]);
    }
  }, [isAuthenticated, authLoading, syncWishlistFromServer]);

  const wishlistProducts = isAuthenticated
    ? serverProducts
    : FRAGRANCES.filter((item) => guestSlugs.includes(item.slug));

  const wishlistIds = isAuthenticated
    ? serverProducts.map((p) => p.slug)
    : guestSlugs;

  const isInWishlist = (productIdOrSlug) => {
    if (!productIdOrSlug) return false;
    const slug = resolveSlug(productIdOrSlug);
    if (isAuthenticated) {
      return serverProducts.some(
        (p) => p.id === productIdOrSlug || p._id === productIdOrSlug || p.slug === slug
      );
    }
    return guestSlugs.includes(slug);
  };

  const addToWishlist = async (productIdOrSlug) => {
    if (!productIdOrSlug) return;
    const slug = resolveSlug(productIdOrSlug);
    if (isAuthenticated) {
      const products = await addToWishlistApi(slug);
      setServerProducts(products);
      return;
    }
    setGuestSlugs((prev) => (prev.includes(slug) ? prev : [...prev, slug]));
  };

  const removeFromWishlist = async (productIdOrSlug) => {
    if (!productIdOrSlug) return;
    const slug = resolveSlug(productIdOrSlug);
    if (isAuthenticated) {
      const products = await removeFromWishlistApi(slug);
      setServerProducts(products);
      return;
    }
    setGuestSlugs((prev) => prev.filter((item) => item !== slug));
  };

  const toggleWishlist = async (productIdOrSlug) => {
    if (isInWishlist(productIdOrSlug)) {
      await removeFromWishlist(productIdOrSlug);
    } else {
      await addToWishlist(productIdOrSlug);
    }
  };

  const clearWishlist = async () => {
    if (isAuthenticated) {
      for (const prod of serverProducts) {
        await removeFromWishlistApi(prod.id || prod.slug);
      }
      setServerProducts([]);
    } else {
      setGuestSlugs([]);
    }
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlistIds,
        wishlistProducts,
        wishlistCount: wishlistProducts.length,
        loading,
        isInWishlist,
        addToWishlist,
        removeFromWishlist,
        toggleWishlist,
        clearWishlist,
        syncWishlistFromServer,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return ctx;
}
