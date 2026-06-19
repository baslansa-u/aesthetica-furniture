"use client";

import { Minus, Plus, Trash2 } from "lucide-react";
import { formatPriceDecimal } from "@/lib/utils";
import { useCartStore, type CartItem as StoreCartItem } from "@/store/cart-store";

interface CartItemProps {
  item: StoreCartItem;
}

export function CartItemRow({ item }: CartItemProps) {
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);

  return (
    <div className="flex flex-col md:flex-row gap-8 pb-12 border-b border-(--color-outline-variant)/30 group">
      <div className="w-full md:w-48 aspect-[3/4] bg-(--color-surface-container) overflow-hidden ambient-shadow flex-shrink-0">
        <img
          src={item.product.image}
          alt={item.product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>

      <div className="flex-1 flex flex-col justify-between py-2">
        <div>
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-headline-sm">{item.product.name}</h3>
            <p className="text-body-lg">
              {formatPriceDecimal(item.product.price * item.quantity)}
            </p>
          </div>
          {item.variant && (
            <p className="text-label-caps text-(--color-on-tertiary-fixed-variant) mb-4">
              VARIANT: {item.variant.toUpperCase()}
            </p>
          )}
          <p className="text-label-caps text-(--color-on-surface-variant) mb-1">
            CATEGORY: {item.product.category.toUpperCase()}
          </p>
        </div>

        <div className="flex items-center justify-between mt-8">
          <div className="flex items-center border border-(--color-outline) px-4 py-2 gap-3">
            <button
              aria-label="Decrease quantity"
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
              className="hover:text-(--color-secondary) transition-colors"
            >
              <Minus size={14} />
            </button>
            <span className="w-8 text-center text-body-md">{item.quantity}</span>
            <button
              aria-label="Increase quantity"
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
              className="hover:text-(--color-secondary) transition-colors"
            >
              <Plus size={14} />
            </button>
          </div>

          <button
            onClick={() => removeItem(item.id)}
            className="text-label-caps text-(--color-on-surface-variant) hover:text-(--color-error) transition-colors flex items-center gap-2"
          >
            <Trash2 size={18} strokeWidth={1.5} />
            REMOVE
          </button>
        </div>
      </div>
    </div>
  );
}
