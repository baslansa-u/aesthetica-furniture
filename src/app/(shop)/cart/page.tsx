"use client";

import Link from "next/link";
import { CartItemRow } from "@/components/cart/cart-item";
import { CrossSell } from "@/components/cart/cross-sell";
import { OrderSummary } from "@/components/cart/order-summary";
import { useCartStore } from "@/store/cart-store";

export default function CartPage() {
  const items = useCartStore((s) => s.items);

  return (
    <div className="pt-32 pb-[120px] px-16 max-w-[1440px] mx-auto">
      {/* Header */}
      <header className="mb-16">
        <h1 className="text-display-lg mb-4">Your Shopping Cart</h1>
        <p className="text-body-lg text-(--color-on-surface-variant)">
          Review your selections and curate your home with intention.
        </p>
      </header>

      {items.length === 0 ? (
        <div className="text-center py-24">
          <p className="text-body-lg text-(--color-on-surface-variant) mb-8">
            Your cart is empty.
          </p>
          <Link
            href="/collections/all"
            className="px-10 py-4 bg-(--color-primary) text-(--color-on-primary) text-label-caps inline-block hover:opacity-90 transition-opacity"
          >
            EXPLORE COLLECTIONS
          </Link>
        </div>
      ) : (
        <div
          className="grid gap-16"
          style={{ gridTemplateColumns: "1fr 400px" }}
        >
          {/* Cart Items */}
          <section className="space-y-12">
            {items.map((item) => (
              <CartItemRow key={item.id} item={item} />
            ))}
            <CrossSell />
          </section>

          {/* Order Summary */}
          <OrderSummary />
        </div>
      )}
    </div>
  );
}
