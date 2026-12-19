import { BOTTLE_ASSETS } from '../assets/bottles';
import { FRAGRANCES } from '../data/fragrances';
import { http, setFallbackCsrfToken } from './http';

function resolveAssetImage(keyOrUrl, fallbackAsset) {
  if (!keyOrUrl) return fallbackAsset;
  if (/^https?:\/\//i.test(keyOrUrl) || keyOrUrl.startsWith('/')) {
    return keyOrUrl;
  }
  return BOTTLE_ASSETS[keyOrUrl] || fallbackAsset;
}

export function hydrateProduct(doc) {
  if (!doc) return null;
  const posterKey = doc.images?.poster || doc.slug;
  const cutoutKey = doc.images?.cutout || `${doc.slug}-cutout`;

  return {
    ...doc,
    id: doc._id || doc.id,
    image: resolveAssetImage(posterKey, BOTTLE_ASSETS[doc.slug] || doc.image),
    cutoutImage: resolveAssetImage(
      cutoutKey,
      BOTTLE_ASSETS[`${doc.slug}-cutout`] || doc.cutoutImage
    ),
  };
}

export function hydrateCartItem(item) {
  if (!item) return null;
  const cutoutKey = item.images?.cutout || `${item.slug}-cutout`;
  const posterKey = item.images?.poster || item.slug;

  return {
    ...item,
    image: resolveAssetImage(
      cutoutKey,
      resolveAssetImage(posterKey, item.image)
    ),
  };
}

export function isProductAvailable(product) {
  if (!product) return false;
  if (typeof product.stock === 'number') return product.stock > 0;
  return product.inStock !== false;
}

export function getProductPrice(product) {
  return product?.basePrice ?? product?.variants?.[0]?.price ?? 0;
}

// --- Products & Categories ---
export async function fetchProducts(params = {}) {
  try {
    const { data } = await http.get('/products', { params });
    return (data.products || []).map(hydrateProduct);
  } catch {
    return FRAGRANCES;
  }
}

export async function searchProductsApi(q) {
  const { data } = await http.get('/products/search', { params: { q } });
  return (data.products || []).map(hydrateProduct);
}

export async function fetchProductByIdOrSlug(idOrSlug) {
  try {
    const { data } = await http.get(`/products/${encodeURIComponent(idOrSlug)}`);
    return hydrateProduct(data.product);
  } catch {
    return (
      FRAGRANCES.find(
        (item) => item.id === idOrSlug || item.slug === idOrSlug
      ) || null
    );
  }
}

export async function fetchCategories() {
  const { data } = await http.get('/categories');
  return data.categories || [];
}

// --- Auth ---
export async function registerApi(payload) {
  const { data } = await http.post('/auth/register', payload);
  if (data.csrfToken) setFallbackCsrfToken(data.csrfToken);
  return data;
}

export async function loginApi(payload) {
  const { data } = await http.post('/auth/login', payload);
  if (data.csrfToken) setFallbackCsrfToken(data.csrfToken);
  return data;
}

export async function logoutApi() {
  const { data } = await http.post('/auth/logout');
  setFallbackCsrfToken('');
  return data;
}

export async function fetchMeApi() {
  const { data } = await http.get('/auth/me');
  if (data.csrfToken) setFallbackCsrfToken(data.csrfToken);
  return data;
}

export async function updateProfileApi(payload) {
  const { data } = await http.put('/auth/me', payload);
  return data;
}

// --- Cart ---
export async function fetchCartApi() {
  const { data } = await http.get('/cart');
  return {
    ...data.cart,
    items: (data.cart?.items || []).map(hydrateCartItem),
  };
}

export async function addToCartApi({ productId, sku, quantity = 1 }) {
  const { data } = await http.post('/cart', { productId, sku, quantity });
  return {
    ...data.cart,
    items: (data.cart?.items || []).map(hydrateCartItem),
  };
}

export async function updateCartItemApi({ productId, sku, quantity }) {
  const { data } = await http.put(`/cart/${encodeURIComponent(productId)}`, {
    sku,
    quantity,
  });
  return {
    ...data.cart,
    items: (data.cart?.items || []).map(hydrateCartItem),
  };
}

export async function removeCartItemApi(productId, sku) {
  const { data } = await http.delete(`/cart/${encodeURIComponent(productId)}`, {
    params: sku ? { sku } : undefined,
  });
  return {
    ...data.cart,
    items: (data.cart?.items || []).map(hydrateCartItem),
  };
}

export async function clearCartApi() {
  const { data } = await http.delete('/cart');
  return {
    ...data.cart,
    items: (data.cart?.items || []).map(hydrateCartItem),
  };
}

// --- Wishlist ---
export async function fetchWishlistApi() {
  const { data } = await http.get('/wishlist');
  return (data.products || []).map(hydrateProduct);
}

export async function addToWishlistApi(productId) {
  const { data } = await http.post(`/wishlist/${encodeURIComponent(productId)}`);
  return (data.products || []).map(hydrateProduct);
}

export async function removeFromWishlistApi(productId) {
  const { data } = await http.delete(`/wishlist/${encodeURIComponent(productId)}`);
  return (data.products || []).map(hydrateProduct);
}

// --- Orders & Razorpay Payments ---
export async function createRazorpayOrderApi({ shippingAddress, idempotencyKey }) {
  const { data } = await http.post(
    '/payments/create-order',
    { shippingAddress, idempotencyKey },
    idempotencyKey ? { headers: { 'Idempotency-Key': idempotencyKey } } : undefined
  );
  return data;
}

export async function verifyRazorpayPaymentApi(payload) {
  const { data } = await http.post('/payments/verify', payload);
  return data.order;
}

export async function simulateDevPaymentApi(orderId) {
  const { data } = await http.post('/payments/test-sim-complete', { orderId });
  return data.order;
}

export async function reportPaymentFailureApi({ orderId, reason, cancelledByUser = false }) {
  const { data } = await http.post('/payments/fail', {
    orderId,
    reason,
    cancelledByUser,
  });
  return data.order;
}

export async function fetchMyOrdersApi() {
  const { data } = await http.get('/orders/my-orders');
  return data.orders || [];
}

// --- Admin ---
export async function adminFetchDashboardApi() {
  const { data } = await http.get('/admin/dashboard');
  return data.dashboard;
}

export async function adminFetchProductsApi() {
  const { data } = await http.get('/admin/products');
  return (data.products || []).map(hydrateProduct);
}

export async function adminCreateProductApi(payload) {
  const { data } = await http.post('/admin/products', payload);
  return hydrateProduct(data.product);
}

export async function adminUpdateProductApi(productId, payload) {
  const { data } = await http.put(`/admin/products/${productId}`, payload);
  return hydrateProduct(data.product);
}

export async function adminDeleteProductApi(productId, hard = false) {
  const { data } = await http.delete(`/admin/products/${productId}`, {
    params: hard ? { hard: 'true' } : undefined,
  });
  return data;
}

export async function adminUpdateStockApi(productId, stock) {
  const { data } = await http.patch(`/admin/products/${productId}/stock`, { stock });
  return hydrateProduct(data.product);
}

export async function adminToggleProductActiveApi(productId, isActive) {
  const { data } = await http.put(`/admin/products/${productId}`, { isActive });
  return hydrateProduct(data.product);
}

export async function adminFetchCategoriesApi() {
  const { data } = await http.get('/admin/categories');
  return data.categories || [];
}

export async function adminCreateCategoryApi(payload) {
  const { data } = await http.post('/admin/categories', payload);
  return data.category;
}

export async function adminFetchOrdersApi(params = {}) {
  const { data } = await http.get('/admin/orders', { params });
  return data.orders || [];
}

export async function adminUpdateOrderStatusApi(orderId, orderStatus) {
  const { data } = await http.patch(`/admin/orders/${orderId}/status`, { orderStatus });
  return data.order;
}

export async function adminFetchCustomersApi() {
  const { data } = await http.get('/admin/customers');
  return data.customers || [];
}

export async function adminFetchCustomerDetailApi(customerId) {
  const { data } = await http.get(`/admin/customers/${customerId}`);
  return data;
}
