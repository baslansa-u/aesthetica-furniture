"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Truck, ShieldCheck } from "lucide-react";
import { formatPriceDecimal } from "@/lib/utils";
import { useCartStore } from "@/store/cart-store";

const SHIPPING_THRESHOLD = 5000;
const SHIPPING_RATE = 125;
const TAX_RATE = 0.08;

export function OrderSummary() {
  const router = useRouter();
  const [promoCode, setPromoCode] = useState("");
  const subtotal = useCartStore((s) => s.subtotal());

  const shipping = subtotal > SHIPPING_THRESHOLD ? 0 : SHIPPING_RATE;
  const tax = subtotal * TAX_RATE;
  const total = subtotal + shipping + tax;

  return (
    <aside>
      <div className="bg-(--color-surface-container-lowest) p-8 md:p-10 ambient-shadow sticky top-32">
        <h2 className="text-headline-sm mb-8">Order Summary</h2>

        <div className="space-y-6 mb-10">
          <div className="flex justify-between text-body-md">
            <span className="text-(--color-on-surface-variant)">Subtotal</span>
            <span>{formatPriceDecimal(subtotal)}</span>
          </div>
          <div className="flex justify-between text-body-md">
            <span className="text-(--color-on-surface-variant)">
              Estimated Shipping
            </span>
            <span>
              {shipping === 0 ? "Free" : formatPriceDecimal(shipping)}
            </span>
          </div>
          <div className="flex justify-between text-body-md">
            <span className="text-(--color-on-surface-variant)">Tax</span>
            <span>{formatPriceDecimal(tax)}</span>
          </div>

          <div className="pt-6 border-t border-(--color-outline-variant)/30 flex justify-between items-end">
            <span className="text-label-caps">TOTAL</span>
            <span className="text-headline-md">{formatPriceDecimal(total)}</span>
          </div>
        </div>

        <div className="space-y-4">
          <button
            onClick={() => router.push("/checkout")}
            className="w-full bg-(--color-primary) text-(--color-on-primary) py-5 text-label-caps tracking-widest hover:opacity-90 transition-opacity flex items-center justify-center gap-3"
          >
            PROCEED TO CHECKOUT
            <ArrowRight size={16} />
          </button>
          <p className="text-center text-[11px] text-(--color-on-surface-variant) uppercase tracking-wider">
            Secure Checkout Guaranteed
          </p>
        </div>

        {/* Trust signals */}
        <div className="mt-12 pt-8 border-t border-(--color-outline-variant)/30 space-y-6">
          <div className="flex items-start gap-4">
            <Truck
              size={20}
              strokeWidth={1.5}
              className="text-(--color-secondary) flex-shrink-0"
            />
            <div>
              <p className="text-[10px] text-label-caps mb-1">
                WHITE GLOVE DELIVERY
              </p>
              <p className="text-[13px] text-(--color-on-surface-variant) leading-relaxed">
                Our specialists handle every detail of the assembly and
                placement in your home.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <ShieldCheck
              size={20}
              strokeWidth={1.5}
              className="text-(--color-secondary) flex-shrink-0"
            />
            <div>
              <p className="text-[10px] text-label-caps mb-1">
                5-YEAR LIMITED WARRANTY
              </p>
              <p className="text-[13px] text-(--color-on-surface-variant) leading-relaxed">
                AESTHETICA quality is guaranteed. We stand by the craftsmanship
                of every piece.
              </p>
            </div>
          </div>
        </div>

        {/* Promo Code */}
        <div className="mt-10">
          <label className="text-[10px] text-label-caps block mb-2">
            PROMO CODE
          </label>
          <div className="relative">
            <input
              type="text"
              value={promoCode}
              onChange={(e) => setPromoCode(e.target.value)}
              placeholder="ENTER CODE"
              className="w-full bg-transparent border-b border-(--color-outline) focus:border-(--color-primary) focus:outline-none px-0 py-3 text-body-md text-sm placeholder:text-(--color-outline-variant)"
            />
            <button className="absolute right-0 top-1/2 -translate-y-1/2 text-label-caps hover:text-(--color-secondary) transition-colors">
              APPLY
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
