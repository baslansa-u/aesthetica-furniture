import Link from "next/link";
import { formatPrice } from "@/lib/utils";
import type { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
  className?: string;
}

export function ProductCard({ product, className }: ProductCardProps) {
  const image = product.images[0];

  return (
    <Link
      href={`/products/${product.slug}`}
      className={`group cursor-pointer ${className ?? ""}`}
    >
      <div className="aspect-[3/4] bg-(--color-surface-container-low) overflow-hidden mb-6 relative ambient-shadow">
        {image && (
          <img
            src={image.url}
            alt={image.alt ?? product.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
          />
        )}
        {product.badge && (
          <div className="absolute top-4 left-4 px-3 py-1 bg-white/80 backdrop-blur-sm border border-(--color-outline-variant)/30 text-label-caps text-[10px]">
            {product.badge.toUpperCase()}
          </div>
        )}
        {product.inStock && (
          <div className="absolute top-4 left-4 mt-8 flex items-center gap-1.5 bg-(--color-surface-container-lowest)/80 backdrop-blur-sm px-2 py-1">
            <span className="w-1.5 h-1.5 bg-emerald-500" />
            <span className="text-[9px] text-label-caps text-(--color-on-surface-variant)">
              IN STOCK
            </span>
          </div>
        )}
      </div>

      <h3 className="text-headline-sm text-(--color-primary) mb-1 group-hover:text-(--color-secondary) transition-colors">
        {product.name}
      </h3>
      <p className="text-label-caps text-(--color-on-surface-variant) mb-2">
        {product.category.name.toUpperCase()}
      </p>
      <p className="text-body-md text-(--color-primary)">{formatPrice(product.price)}</p>
    </Link>
  );
}
