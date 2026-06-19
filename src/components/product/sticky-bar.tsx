"use client";

import { useState, useEffect } from "react";
import { Heart } from "lucide-react";
import { formatPriceDecimal } from "@/lib/utils";
import { useCartStore } from "@/store/cart-store";
import type { Product } from "@/types/product";

interface StickyBarProps {
  product: Product;
}

export function StickyBar({ product }: StickyBarProps) {
  const [visible, setVisible] = useState(false);
  const addItem = useCartStore((s) => s.addItem);

  useEffect(() => {
    const onScroll = () => {
      const title = document.querySelector("h1");
      if (!title) return;
      const bottom = title.getBoundingClientRect().bottom;
      setVisible(bottom < -100);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const image = product.images[0];

  return (
    <div
      className={`fixed bottom-0 left-0 w-full bg-white/95 backdrop-blur-lg border-t border-(--color-outline-variant)/30 z-60 transition-transform duration-500 hidden md:block ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-16 py-4 flex items-center justify-between">
        <div className="flex items-center gap-6">
          {image && (
            <div className="w-16 h-16 bg-(--color-surface-container-low) overflow-hidden">
              <img
                src={image.url}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
          )}
          <div>
            <h4 className="text-label-caps text-(--color-primary) mb-1">
              {product.name.toUpperCase()}
            </h4>
            <p className="text-body-md text-(--color-secondary)">
              {formatPriceDecimal(product.price)}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button className="p-4 border border-(--color-outline-variant) text-(--color-primary) hover:bg-(--color-surface-container) transition-colors">
            <Heart size={20} strokeWidth={1.5} />
          </button>
          <button
            onClick={() =>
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
              )
            }
            className="bg-(--color-primary) text-(--color-on-primary) px-12 py-4 text-label-caps tracking-widest uppercase hover:opacity-90 transition-opacity"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
