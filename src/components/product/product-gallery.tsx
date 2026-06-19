"use client";

import { useState } from "react";
import type { ProductImage } from "@/types/product";

interface ProductGalleryProps {
  images: ProductImage[];
  productName: string;
}

export function ProductGallery({ images, productName }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const mainImage = images[activeIndex] ?? images[0];

  return (
    <div className="lg:col-span-7 space-y-6">
      <div className="relative group overflow-hidden bg-(--color-surface-container-low) aspect-[4/5]">
        {mainImage && (
          <img
            src={mainImage.url}
            alt={mainImage.alt ?? productName}
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
          />
        )}
        <div className="absolute bottom-2 left-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button className="bg-(--color-surface)/80 backdrop-blur px-4 py-2 flex items-center gap-2 text-label-caps uppercase tracking-widest text-(--color-primary) border border-(--color-outline-variant) hover:bg-white transition-colors">
            View in AR
          </button>
          <button className="bg-(--color-surface)/80 backdrop-blur px-4 py-2 flex items-center gap-2 text-label-caps uppercase tracking-widest text-(--color-primary) border border-(--color-outline-variant) hover:bg-white transition-colors">
            360 View
          </button>
        </div>
      </div>

      {images.length > 1 && (
        <div className="grid grid-cols-2 gap-6">
          {images.slice(1, 3).map((img, i) => (
            <button
              key={img.id}
              onClick={() => setActiveIndex(i + 1)}
              className="aspect-square bg-(--color-surface-container-low) overflow-hidden"
            >
              <img
                src={img.url}
                alt={img.alt ?? productName}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </button>
          ))}
        </div>
      )}

      {images.length > 3 && (
        <div className="flex gap-3">
          {images.map((img, i) => (
            <button
              key={img.id}
              onClick={() => setActiveIndex(i)}
              className={`w-16 h-16 overflow-hidden border-2 transition-colors ${
                i === activeIndex
                  ? "border-(--color-primary)"
                  : "border-transparent"
              }`}
            >
              <img
                src={img.url}
                alt={img.alt ?? productName}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
