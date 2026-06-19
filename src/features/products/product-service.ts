import { productRepository } from "./product-repository";
import type { Product, ProductFilters, ProductListResult } from "@/types/product";

function normalizePrice(price: unknown): number {
  if (typeof price === "number") return price;
  return parseFloat(String(price));
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function normalizeProduct(raw: any): Product {
  return {
    ...raw,
    price: normalizePrice(raw.price),
    compareAt: raw.compareAt ? normalizePrice(raw.compareAt) : null,
    dimensions: raw.dimensions ?? null,
  } as Product;
}

export const productService = {
  async getProducts(filters: ProductFilters = {}): Promise<ProductListResult> {
    const limit = filters.limit ?? 12;
    const page = filters.page ?? 1;

    const { products, total } = await productRepository.findMany(filters);

    return {
      products: products.map(normalizeProduct),
      total,
      page,
      totalPages: Math.ceil(total / limit),
    };
  },

  async getProductBySlug(slug: string): Promise<Product | null> {
    const product = await productRepository.findBySlug(slug);
    if (!product) return null;
    return normalizeProduct(product);
  },

  async getFeaturedProducts(limit = 3): Promise<Product[]> {
    const products = await productRepository.findFeatured(limit);
    return products.map(normalizeProduct);
  },

  async getCategories() {
    return productRepository.findCategories();
  },
};
