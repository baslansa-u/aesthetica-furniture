import { cartRepository } from "./cart-repository";

const SHIPPING_THRESHOLD = 5000;
const SHIPPING_RATE = 125;
const TAX_RATE = 0.08;

function normalizePrice(price: unknown): number {
  if (typeof price === "number") return price;
  return parseFloat(String(price));
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function computeTotals(items: Array<any>) {
  const subtotal = items.reduce(
    (sum, item) => sum + normalizePrice(item.product.price) * item.quantity,
    0
  );
  const shipping = subtotal > SHIPPING_THRESHOLD ? 0 : SHIPPING_RATE;
  const tax = subtotal * TAX_RATE;
  const total = subtotal + shipping + tax;
  return { subtotal, shipping, tax, total };
}

export const cartService = {
  async getCart(userId?: string, sessionId?: string) {
    const cart = await cartRepository.findOrCreate(userId, sessionId);
    const { subtotal, shipping, tax, total } = computeTotals(cart.items);

    return {
      id: cart.id,
      items: cart.items.map((item) => ({
        ...item,
        product: {
          ...item.product,
          price: normalizePrice(item.product.price),
        },
      })),
      subtotal,
      shipping,
      tax,
      total,
    };
  },

  async addItem(
    cartId: string,
    productId: string,
    quantity: number,
    variant?: string
  ) {
    return cartRepository.addItem(cartId, productId, quantity, variant);
  },

  async updateItem(itemId: string, quantity: number) {
    return cartRepository.updateItem(itemId, quantity);
  },

  async removeItem(itemId: string) {
    return cartRepository.removeItem(itemId);
  },
};
