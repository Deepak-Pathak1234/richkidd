import { Cart } from '../models/Cart.js';

export async function buildTrustedCartResponse(userId) {
  const cart = await Cart.findOne({ user: userId }).populate('items.product');

  if (!cart || cart.items.length === 0) {
    return {
      items: [],
      itemCount: 0,
      subtotal: 0,
      shippingCharges: 0,
      total: 0,
      updatedAt: cart?.updatedAt || new Date(),
    };
  }

  let dirty = false;
  const validDbItems = [];
  const hydratedItems = [];

  for (const entry of cart.items) {
    const product = entry.product;
    if (!product || !product.isActive || product.stock <= 0) {
      dirty = true;
      continue;
    }

    const variant =
      product.variants.find((v) => v.sku === entry.sku) || product.variants[0];
    if (!variant) {
      dirty = true;
      continue;
    }

    const clampedQty = Math.min(entry.quantity, product.stock, 10);
    if (clampedQty !== entry.quantity) {
      dirty = true;
    }

    validDbItems.push({
      product: product._id,
      sku: variant.sku,
      size: variant.size,
      quantity: clampedQty,
    });

    hydratedItems.push({
      id: product._id.toString(),
      productId: product._id.toString(),
      slug: product.slug,
      code: product.code,
      name: product.name,
      concentration: product.concentration,
      images: product.images,
      sku: variant.sku,
      size: variant.size,
      price: variant.price, // Always computed from MongoDB product document
      stock: product.stock,
      quantity: clampedQty,
      lineTotal: variant.price * clampedQty,
    });
  }

  if (dirty) {
    cart.items = validDbItems;
    await cart.save();
  }

  const itemCount = hydratedItems.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = hydratedItems.reduce((sum, i) => sum + i.lineTotal, 0);
  const shippingCharges = 0;

  return {
    items: hydratedItems,
    itemCount,
    subtotal,
    shippingCharges,
    total: subtotal + shippingCharges,
    updatedAt: cart.updatedAt,
  };
}
