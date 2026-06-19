import { prisma } from "@/lib/prisma";
import type { ProductFilters } from "@/types/product";

const productSelect = {
  id: true,
  name: true,
  slug: true,
  description: true,
  price: true,
  compareAt: true,
  badge: true,
  inStock: true,
  featured: true,
  createdAt: true,
  category: {
    select: { id: true, name: true, slug: true, description: true, image: true },
  },
  images: {
    select: { id: true, url: true, alt: true, position: true },
    orderBy: { position: "asc" as const },
  },
  variants: {
    select: { id: true, name: true, value: true, color: true },
  },
  dimensions: {
    select: { width: true, depth: true, height: true, weight: true },
  },
  _count: {
    select: { reviews: true },
  },
} as const;

export const productRepository = {
  async findMany(filters: ProductFilters = {}) {
    const {
      category,
      minPrice,
      maxPrice,
      inStock,
      page = 1,
      limit = 12,
      sort = "featured",
    } = filters;

    const where = {
      ...(category && {
        category: { slug: category },
      }),
      ...(minPrice !== undefined && {
        price: { gte: minPrice },
      }),
      ...(maxPrice !== undefined && {
        price: { lte: maxPrice },
      }),
      ...(inStock !== undefined && { inStock }),
    };

    const orderBy = (() => {
      switch (sort) {
        case "price_asc":
          return { price: "asc" as const };
        case "price_desc":
          return { price: "desc" as const };
        case "newest":
          return { createdAt: "desc" as const };
        default:
          return { featured: "desc" as const };
      }
    })();

    const [products, total] = await prisma.$transaction([
      prisma.product.findMany({
        where,
        select: productSelect,
        orderBy,
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.product.count({ where }),
    ]);

    return { products, total };
  },

  async findBySlug(slug: string) {
    return prisma.product.findUnique({
      where: { slug },
      select: {
        ...productSelect,
        reviews: {
          select: {
            id: true,
            rating: true,
            title: true,
            body: true,
            verified: true,
            createdAt: true,
            user: {
              select: { name: true, image: true },
            },
          },
          orderBy: { createdAt: "desc" },
          take: 10,
        },
      },
    });
  },

  async findFeatured(limit = 3) {
    return prisma.product.findMany({
      where: { featured: true, inStock: true },
      select: productSelect,
      orderBy: { createdAt: "desc" },
      take: limit,
    });
  },

  async findByCategory(categorySlug: string, limit = 6) {
    return prisma.product.findMany({
      where: { category: { slug: categorySlug }, inStock: true },
      select: productSelect,
      take: limit,
    });
  },

  async findCategories() {
    return prisma.category.findMany({
      select: {
        id: true,
        name: true,
        slug: true,
        description: true,
        image: true,
        _count: { select: { products: true } },
      },
      orderBy: { name: "asc" },
    });
  },
};
