"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ChevronRight, ShieldCheck, Truck, CreditCard } from "lucide-react";
import { useCartStore } from "@/store/cart-store";
import { formatPriceDecimal } from "@/lib/utils";

const DELIVERY_OPTIONS = [
  {
    id: "standard",
    label: "Standard Delivery",
    sub: "5–10 business days",
    price: 0,
    note: "Complimentary on orders over $5,000",
  },
  {
    id: "express",
    label: "Express Delivery",
    sub: "2–4 business days",
    price: 250,
    note: "",
  },
  {
    id: "white-glove",
    label: "White Glove Delivery",
    sub: "7–14 business days",
    price: 450,
    note: "Includes professional assembly & placement",
  },
];

const PROMO_CODES: Record<string, number> = {
  AESTHETICA10: 0.1,
  WELCOME15: 0.15,
};

interface FormData {
  email: string;
  phone: string;
  firstName: string;
  lastName: string;
  address1: string;
  address2: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  cardNumber: string;
  cardName: string;
  expiry: string;
  cvv: string;
}

const EMPTY_FORM: FormData = {
  email: "", phone: "",
  firstName: "", lastName: "",
  address1: "", address2: "",
  city: "", state: "", zip: "", country: "United States",
  cardNumber: "", cardName: "", expiry: "", cvv: "",
};

function formatCardNumber(v: string) {
  return v.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
}
function formatExpiry(v: string) {
  const d = v.replace(/\D/g, "").slice(0, 4);
  return d.length >= 3 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
}

export default function CheckoutPage() {
  const router = useRouter();
  const items = useCartStore((s) => s.items);
  const subtotal = useCartStore((s) => s.subtotal());
  const clearCart = useCartStore((s) => s.clearCart);

  const [form, setForm] = useState<FormData>(EMPTY_FORM);
  const [delivery, setDelivery] = useState("standard");
  const [promoInput, setPromoInput] = useState("");
  const [promoDiscount, setPromoDiscount] = useState(0);
  const [promoError, setPromoError] = useState("");
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [placing, setPlacing] = useState(false);

  const deliveryPrice = DELIVERY_OPTIONS.find((d) => d.id === delivery)?.price ?? 0;
  const TAX_RATE = 0.08;
  const tax = subtotal * TAX_RATE;
  const discountAmount = subtotal * promoDiscount;
  const total = subtotal - discountAmount + deliveryPrice + tax;

  const set = (field: keyof FormData, value: string) => {
    setForm((f) => ({ ...f, [field]: value }));
    setErrors((e) => ({ ...e, [field]: undefined }));
  };

  const applyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    if (PROMO_CODES[code]) {
      setPromoDiscount(PROMO_CODES[code]);
      setPromoError("");
    } else {
      setPromoDiscount(0);
      setPromoError("Invalid promo code.");
    }
  };

  const validate = (): boolean => {
    const required: (keyof FormData)[] = [
      "email", "firstName", "lastName",
      "address1", "city", "state", "zip", "country",
      "cardNumber", "cardName", "expiry", "cvv",
    ];
    const next: Partial<FormData> = {};
    for (const f of required) {
      if (!form[f].trim()) next[f] = "Required";
    }
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = "Enter a valid email";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const placeOrder = async () => {
    if (!validate()) return;
    setPlacing(true);
    await new Promise((r) => setTimeout(r, 1400));
    const orderNum = `AES-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 90000)}`;
    clearCart();
    router.push(`/checkout/confirmation?order=${orderNum}&total=${total.toFixed(2)}`);
  };

  if (items.length === 0) {
    return (
      <div className="pt-40 pb-24 text-center px-8">
        <p className="text-headline-sm text-(--color-primary) mb-6">Your cart is empty.</p>
        <Link href="/collections/all" className="text-label-caps underline underline-offset-4 text-(--color-primary) hover:opacity-60 transition-opacity">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 px-6 md:px-16 max-w-[1440px] mx-auto">

      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-[10px] text-label-caps text-(--color-on-surface-variant) mb-12">
        <Link href="/cart" className="hover:text-(--color-primary) transition-colors">Cart</Link>
        <ChevronRight size={10} />
        <span className="text-(--color-primary)">Checkout</span>
        <ChevronRight size={10} />
        <span>Confirmation</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-16">

        {/* ── LEFT: Form ── */}
        <div className="space-y-12">

          {/* Contact */}
          <section>
            <h2 className="text-headline-sm text-(--color-primary) mb-6 pb-3 border-b border-(--color-outline-variant)/30">
              01 — Contact
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Field label="Email address *" error={errors.email}>
                <input type="email" value={form.email} onChange={(e) => set("email", e.target.value)}
                  placeholder="you@example.com" className={inputCls(errors.email)} />
              </Field>
              <Field label="Phone (optional)">
                <input type="tel" value={form.phone} onChange={(e) => set("phone", e.target.value)}
                  placeholder="+1 (555) 000-0000" className={inputCls()} />
              </Field>
            </div>
          </section>

          {/* Shipping Address */}
          <section>
            <h2 className="text-headline-sm text-(--color-primary) mb-6 pb-3 border-b border-(--color-outline-variant)/30">
              02 — Shipping Address
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Field label="First name *" error={errors.firstName}>
                <input value={form.firstName} onChange={(e) => set("firstName", e.target.value)}
                  placeholder="Jane" className={inputCls(errors.firstName)} />
              </Field>
              <Field label="Last name *" error={errors.lastName}>
                <input value={form.lastName} onChange={(e) => set("lastName", e.target.value)}
                  placeholder="Smith" className={inputCls(errors.lastName)} />
              </Field>
              <Field label="Address line 1 *" error={errors.address1} className="sm:col-span-2">
                <input value={form.address1} onChange={(e) => set("address1", e.target.value)}
                  placeholder="123 Main Street" className={inputCls(errors.address1)} />
              </Field>
              <Field label="Address line 2" className="sm:col-span-2">
                <input value={form.address2} onChange={(e) => set("address2", e.target.value)}
                  placeholder="Apartment, suite, etc. (optional)" className={inputCls()} />
              </Field>
              <Field label="City *" error={errors.city}>
                <input value={form.city} onChange={(e) => set("city", e.target.value)}
                  placeholder="New York" className={inputCls(errors.city)} />
              </Field>
              <Field label="State / Province *" error={errors.state}>
                <input value={form.state} onChange={(e) => set("state", e.target.value)}
                  placeholder="NY" className={inputCls(errors.state)} />
              </Field>
              <Field label="ZIP / Postal code *" error={errors.zip}>
                <input value={form.zip} onChange={(e) => set("zip", e.target.value)}
                  placeholder="10001" className={inputCls(errors.zip)} />
              </Field>
              <Field label="Country *" error={errors.country}>
                <select value={form.country} onChange={(e) => set("country", e.target.value)}
                  className={inputCls(errors.country)}>
                  {["United States", "United Kingdom", "Canada", "Australia", "Denmark", "Germany", "France", "Singapore", "Thailand"].map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </Field>
            </div>
          </section>

          {/* Delivery Method */}
          <section>
            <h2 className="text-headline-sm text-(--color-primary) mb-6 pb-3 border-b border-(--color-outline-variant)/30">
              03 — Delivery Method
            </h2>
            <div className="space-y-3">
              {DELIVERY_OPTIONS.map((opt) => (
                <label
                  key={opt.id}
                  className={`flex items-start gap-5 p-5 border cursor-pointer transition-all duration-200 ${
                    delivery === opt.id
                      ? "border-(--color-primary) bg-(--color-surface-container)"
                      : "border-(--color-outline-variant)/40 hover:border-(--color-outline)"
                  }`}
                >
                  <input type="radio" name="delivery" value={opt.id}
                    checked={delivery === opt.id} onChange={() => setDelivery(opt.id)}
                    className="mt-0.5 accent-(--color-primary)" />
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-label-caps text-sm text-(--color-primary)">{opt.label}</p>
                        <p className="text-[12px] text-(--color-on-surface-variant) mt-1">{opt.sub}</p>
                        {opt.note && <p className="text-[11px] text-(--color-on-surface-variant) mt-1 italic">{opt.note}</p>}
                      </div>
                      <p className="text-label-caps text-sm text-(--color-primary) flex-shrink-0 ml-4">
                        {opt.price === 0 ? "FREE" : formatPriceDecimal(opt.price)}
                      </p>
                    </div>
                  </div>
                </label>
              ))}
            </div>
          </section>

          {/* Payment */}
          <section>
            <h2 className="text-headline-sm text-(--color-primary) mb-2 pb-3 border-b border-(--color-outline-variant)/30">
              04 — Payment
            </h2>
            <div className="flex items-center gap-2 mb-6">
              <ShieldCheck size={14} strokeWidth={1.5} className="text-(--color-on-surface-variant)" />
              <p className="text-[11px] text-(--color-on-surface-variant)">
                Your payment information is encrypted and secure.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Field label="Card number *" error={errors.cardNumber} className="sm:col-span-2">
                <div className="relative">
                  <input
                    value={form.cardNumber}
                    onChange={(e) => set("cardNumber", formatCardNumber(e.target.value))}
                    placeholder="1234 5678 9012 3456"
                    className={inputCls(errors.cardNumber)}
                    maxLength={19}
                  />
                  <CreditCard size={16} strokeWidth={1.5} className="absolute right-3 top-1/2 -translate-y-1/2 text-(--color-on-surface-variant)" />
                </div>
              </Field>
              <Field label="Name on card *" error={errors.cardName} className="sm:col-span-2">
                <input value={form.cardName} onChange={(e) => set("cardName", e.target.value)}
                  placeholder="Jane Smith" className={inputCls(errors.cardName)} />
              </Field>
              <Field label="Expiry date *" error={errors.expiry}>
                <input value={form.expiry}
                  onChange={(e) => set("expiry", formatExpiry(e.target.value))}
                  placeholder="MM/YY" maxLength={5} className={inputCls(errors.expiry)} />
              </Field>
              <Field label="CVV *" error={errors.cvv}>
                <input value={form.cvv}
                  onChange={(e) => set("cvv", e.target.value.replace(/\D/g, "").slice(0, 4))}
                  placeholder="123" maxLength={4} className={inputCls(errors.cvv)} />
              </Field>
            </div>
          </section>

          {/* Place order CTA */}
          <button
            onClick={placeOrder}
            disabled={placing}
            className="w-full bg-(--color-primary) text-(--color-on-primary) py-5 text-label-caps tracking-[0.2em] hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
          >
            {placing ? (
              <>
                <span className="w-4 h-4 border-2 border-(--color-on-primary)/30 border-t-(--color-on-primary) rounded-full animate-spin" />
                PROCESSING…
              </>
            ) : (
              `PLACE ORDER · ${formatPriceDecimal(total)}`
            )}
          </button>

          <p className="text-center text-[11px] text-(--color-on-surface-variant) -mt-6">
            By placing your order you agree to our{" "}
            <Link href="/terms" className="underline underline-offset-2 hover:text-(--color-primary)">Terms of Service</Link>
            {" "}and{" "}
            <Link href="/privacy" className="underline underline-offset-2 hover:text-(--color-primary)">Privacy Policy</Link>.
          </p>
        </div>

        {/* ── RIGHT: Order Summary ── */}
        <aside className="lg:sticky lg:top-36 h-fit">
          <div className="bg-(--color-surface-container-lowest) p-8 space-y-8">
            <h2 className="text-headline-sm text-(--color-primary)">Order Summary</h2>

            {/* Items */}
            <ul className="space-y-5 max-h-72 overflow-y-auto pr-1">
              {items.map((item) => (
                <li key={item.id} className="flex gap-4">
                  <div className="w-16 h-20 flex-shrink-0 bg-(--color-surface-container) overflow-hidden">
                    <img src={item.product.image} alt={item.product.name}
                      className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-(--color-primary) truncate font-medium">{item.product.name}</p>
                    <p className="text-[11px] text-(--color-on-surface-variant) mt-0.5">Qty: {item.quantity}</p>
                    <p className="text-sm text-(--color-primary) mt-1">{formatPriceDecimal(item.product.price * item.quantity)}</p>
                  </div>
                </li>
              ))}
            </ul>

            {/* Promo */}
            <div>
              <div className="flex gap-2 border-b border-(--color-outline) pb-2">
                <input
                  value={promoInput}
                  onChange={(e) => { setPromoInput(e.target.value); setPromoError(""); }}
                  placeholder="PROMO CODE"
                  className="bg-transparent flex-1 text-[11px] text-label-caps placeholder:text-(--color-outline-variant) focus:outline-none tracking-widest"
                />
                <button onClick={applyPromo}
                  className="text-[10px] text-label-caps text-(--color-primary) hover:opacity-60 transition-opacity tracking-widest flex-shrink-0">
                  APPLY
                </button>
              </div>
              {promoError && <p className="text-[11px] text-red-500 mt-1">{promoError}</p>}
              {promoDiscount > 0 && (
                <p className="text-[11px] text-emerald-600 mt-1">
                  {(promoDiscount * 100).toFixed(0)}% discount applied!
                </p>
              )}
            </div>

            {/* Totals */}
            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-(--color-on-surface-variant)">
                <span>Subtotal</span><span>{formatPriceDecimal(subtotal)}</span>
              </div>
              {promoDiscount > 0 && (
                <div className="flex justify-between text-emerald-600">
                  <span>Discount ({(promoDiscount * 100).toFixed(0)}%)</span>
                  <span>−{formatPriceDecimal(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between text-(--color-on-surface-variant)">
                <span>Delivery</span>
                <span>{deliveryPrice === 0 ? "Free" : formatPriceDecimal(deliveryPrice)}</span>
              </div>
              <div className="flex justify-between text-(--color-on-surface-variant)">
                <span>Tax (8%)</span><span>{formatPriceDecimal(tax)}</span>
              </div>
              <div className="flex justify-between text-(--color-primary) font-medium pt-4 border-t border-(--color-outline-variant)/30 text-base">
                <span className="text-label-caps">TOTAL</span>
                <span>{formatPriceDecimal(total)}</span>
              </div>
            </div>

            {/* Trust badges */}
            <div className="pt-2 space-y-4 border-t border-(--color-outline-variant)/30">
              {[
                { icon: ShieldCheck, text: "256-bit SSL encryption" },
                { icon: Truck, text: "White glove delivery available" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-3">
                  <Icon size={14} strokeWidth={1.5} className="text-(--color-on-surface-variant)" />
                  <p className="text-[11px] text-(--color-on-surface-variant)">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

/* ── Helpers ── */
function inputCls(error?: string) {
  return `w-full bg-(--color-surface-container-lowest) border ${
    error ? "border-red-400" : "border-(--color-outline-variant)/50"
  } focus:border-(--color-primary) focus:outline-none px-4 py-3 text-sm text-(--color-primary) placeholder:text-(--color-on-surface-variant)/50 transition-colors`;
}

function Field({
  label,
  error,
  children,
  className = "",
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label className="block text-[10px] text-label-caps text-(--color-on-surface-variant) mb-2 tracking-widest">
        {label}
      </label>
      {children}
      {error && <p className="text-[11px] text-red-500 mt-1">{error}</p>}
    </div>
  );
}
