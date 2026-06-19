"use client";

import { useState } from "react";
import Link from "next/link";
import { Truck, ShieldCheck, Heart } from "lucide-react";
import { formatPriceDecimal } from "@/lib/utils";
import { useCartStore } from "@/store/cart-store";
import type { Product } from "@/types/product";

interface ProductDetailsProps {
  product: Product;
}

export function ProductDetails({ product }: ProductDetailsProps) {
  const [selectedVariant, setSelectedVariant] = useState<string | null>(
    product.variants[0]?.value ?? null
  );
  const [added, setAdded] = useState(false);
  const addItem = useCartStore((s) => s.addItem);

  const handleAddToCart = () => {
    addItem(
      {
        id: product.id,
        name: product.name,
        slug: product.slug,
        price: product.price,
        image: product.images[0]?.url ?? "",
        category: product.category.name,
      },
      1,
      selectedVariant ?? undefined
    );
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const fabricVariants = product.variants.filter((v) => v.name === "Fabric");
  const displayVariants =
    fabricVariants.length > 0 ? fabricVariants : product.variants;

  return (
    <div className="lg:col-span-5 flex flex-col pt-4">
      {/* Breadcrumb */}
      <nav className="flex gap-2 mb-8 items-center text-label-caps text-(--color-on-surface-variant)">
        <Link
          href="/collections/living-room"
          className="hover:text-(--color-primary) transition-colors"
        >
          LIVING
        </Link>
        <span>›</span>
        <Link
          href="/collections/living-room"
          className="hover:text-(--color-primary) transition-colors"
        >
          SOFAS
        </Link>
        <span>›</span>
        <span className="text-(--color-primary)">{product.name.toUpperCase()}</span>
      </nav>

      <h1 className="text-display-lg text-(--color-primary) mb-4">
        {product.name}
      </h1>
      <div className="text-headline-sm text-(--color-secondary) mb-8">
        {formatPriceDecimal(product.price)}
      </div>

      <div className="space-y-8">
        {/* Description */}
        <div className="space-y-4">
          <h3 className="text-label-caps text-(--color-primary) tracking-widest">
            DESCRIPTION
          </h3>
          <p className="text-body-lg text-(--color-on-surface-variant) max-w-md">
            {product.description}
          </p>
        </div>

        {/* Fabric / Variant Swatches */}
        {displayVariants.length > 0 && (
          <div className="space-y-4">
            <h3 className="text-label-caps text-(--color-primary) tracking-widest">
              FABRIC:{" "}
              <span className="normal-case font-normal">
                {selectedVariant ?? displayVariants[0]?.value}
              </span>
            </h3>
            <div className="flex gap-4 flex-wrap">
              {displayVariants.map((variant) => (
                <button
                  key={variant.id}
                  title={variant.value}
                  onClick={() => setSelectedVariant(variant.value)}
                  className={`w-12 h-12 transition-all hover:scale-110 ${
                    selectedVariant === variant.value
                      ? "outline outline-1 outline-(--color-primary) outline-offset-4"
                      : ""
                  }`}
                  style={{
                    backgroundColor: variant.color ?? "#F5F2ED",
                  }}
                />
              ))}
            </div>
          </div>
        )}

        {/* Dimensions */}
        {product.dimensions && (
          <div className="space-y-4 border-t border-(--color-outline-variant) pt-8">
            <h3 className="text-label-caps text-(--color-primary) tracking-widest">
              DIMENSIONS
            </h3>
            <div className="grid grid-cols-3 gap-8">
              {product.dimensions.width && (
                <div>
                  <p className="text-[10px] text-label-caps text-(--color-on-surface-variant) mb-1">
                    WIDTH
                  </p>
                  <p className="text-body-md text-(--color-primary)">
                    {product.dimensions.width}
                  </p>
                </div>
              )}
              {product.dimensions.depth && (
                <div>
                  <p className="text-[10px] text-label-caps text-(--color-on-surface-variant) mb-1">
                    DEPTH
                  </p>
                  <p className="text-body-md text-(--color-primary)">
                    {product.dimensions.depth}
                  </p>
                </div>
              )}
              {product.dimensions.height && (
                <div>
                  <p className="text-[10px] text-label-caps text-(--color-on-surface-variant) mb-1">
                    HEIGHT
                  </p>
                  <p className="text-body-md text-(--color-primary)">
                    {product.dimensions.height}
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* CTA */}
        <div className="flex flex-col gap-4 pt-4">
          <button
            onClick={handleAddToCart}
            className="w-full bg-(--color-primary) text-(--color-on-primary) py-6 text-label-caps tracking-[0.2em] uppercase hover:opacity-90 transition-opacity"
          >
            {added ? "ADDED TO CART ✓" : "ADD TO CART"}
          </button>
          <button className="w-full border border-(--color-primary) text-(--color-primary) py-6 text-label-caps tracking-[0.2em] uppercase hover:bg-(--color-surface-container-low) transition-colors flex items-center justify-center gap-2">
            <Heart size={16} strokeWidth={1.5} />
            ADD TO WISHLIST
          </button>
        </div>

        {/* Trust signals */}
        <div className="flex justify-between py-8 border-y border-(--color-outline-variant)/30">
          <div className="flex items-center gap-2">
            <Truck size={18} strokeWidth={1.5} className="text-(--color-on-surface-variant)" />
            <span className="text-[10px] text-label-caps text-(--color-on-surface-variant)">
              White Glove Delivery
            </span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck size={18} strokeWidth={1.5} className="text-(--color-on-surface-variant)" />
            <span className="text-[10px] text-label-caps text-(--color-on-surface-variant)">
              Lifetime Frame Warranty
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
