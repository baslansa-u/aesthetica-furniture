import { prisma } from "@/lib/prisma";

const cartItemSelect = {
  id: true,
  productId: true,
  quantity: true,
  variant: true,
  product: {
    select: {
      id: true,
      name: true,
      slug: true,
      price: true,
      images: {
        select: { url: true, alt: true },
        orderBy: { position: "asc" as const },
        take: 1,
      },
    },
  },
} as const;

export const cartRepository = {
  async findOrCreate(userId?: string, sessionId?: string) {
    const where = userId ? { userId } : { sessionId };

    let cart = await prisma.cart.findFirst({
      where,
      include: { items: { select: cartItemSelect } },
    });

    if (!cart) {
      cart = await prisma.cart.create({
        data: { userId, sessionId },
        include: { items: { select: cartItemSelect } },
      });
    }

    return cart;
  },

  async addItem(
    cartId: string,
    productId: string,
    quantity: number,
    variant?: string
  ) {
    const variantKey = variant ?? null;

    const existing = await prisma.cartItem.findFirst({
      where: { cartId, productId, variant: variantKey },
    });

    if (existing) {
      return prisma.cartItem.update({
        where: { id: existing.id },
        data: { quantity: existing.quantity + quantity },
        select: cartItemSelect,
      });
    }

    return prisma.cartItem.create({
      data: { cartId, productId, quantity, variant: variantKey },
      select: cartItemSelect,
    });
  },

  async updateItem(itemId: string, quantity: number) {
    if (quantity <= 0) {
      return prisma.cartItem.delete({ where: { id: itemId } });
    }
    return prisma.cartItem.update({
      where: { id: itemId },
      data: { quantity },
      select: cartItemSelect,
    });
  },

  async removeItem(itemId: string) {
    return prisma.cartItem.delete({ where: { id: itemId } });
  },

  async getCart(cartId: string) {
    return prisma.cart.findUnique({
      where: { id: cartId },
      include: { items: { select: cartItemSelect } },
    });
  },

  async clearCart(cartId: string) {
    return prisma.cartItem.deleteMany({ where: { cartId } });
  },
};
