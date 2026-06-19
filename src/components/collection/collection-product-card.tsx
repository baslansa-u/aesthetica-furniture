"use client";

import Link from "next/link";
import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/cart-store";
import type { Product } from "@/types/product";

interface CollectionProductCardProps {
  product: Product;
}

export function CollectionProductCard({ product }: CollectionProductCardProps) {
  const addItem = useCartStore((s) => s.addItem);
  const image = product.images[0];

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem(
      {
        id: product.id,
        name: product.name,
        slug: product.slug,
        price: product.price,
        image: image?.url ?? "",
        category: product.category.name,
      },
      1
    );
  };

  return (
    <article className="group relative">
      <Link href={`/products/${product.slug}`}>
        <div className="relative aspect-[4/5] overflow-hidden bg-(--color-surface-container) mb-6 ambient-shadow">
          {image && (
            <img
              src={image.url}
              alt={image.alt ?? product.name}
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          )}

          <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          <div className="absolute bottom-6 left-6 right-6 opacity-0 translate-y-2.5 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ease-out">
            <button
              onClick={handleQuickAdd}
              className="w-full py-4 bg-(--color-surface-container-lowest) text-(--color-primary) text-label-caps tracking-[0.2em] hover:bg-(--color-primary) hover:text-(--color-on-primary) transition-colors duration-300"
            >
              QUICK ADD
            </button>
          </div>

          <div className="absolute top-4 left-4 flex flex-col gap-2">
            {product.badge && (
              <span className="bg-(--color-surface-container-lowest) px-3 py-1 text-label-caps text-[10px] text-(--color-primary)">
                {product.badge.toUpperCase()}
              </span>
            )}
            {product.inStock && (
              <div className="flex items-center gap-1.5 bg-(--color-surface-container-lowest)/80 backdrop-blur-sm px-2 py-1">
                <span className="w-1.5 h-1.5 bg-emerald-500" />
                <span className="text-label-caps text-[9px] text-(--color-on-surface-variant)">
                  IN STOCK
                </span>
              </div>
            )}
          </div>
        </div>

        <div className="flex justify-between items-start px-1">
          <div>
            <h3 className="text-headline-sm text-(--color-primary) mb-1">
              {product.name}
            </h3>
            <p className="text-body-md text-sm text-(--color-on-surface-variant)">
              {product.category.name}
            </p>
          </div>
          <p className="text-body-md text-lg text-(--color-primary)">
            {formatPrice(product.price)}
          </p>
        </div>
      </Link>
    </article>
  );
}
