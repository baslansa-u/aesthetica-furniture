import Link from "next/link";
import { CheckCircle, ArrowRight, Package, Truck, Home } from "lucide-react";

interface ConfirmationPageProps {
  searchParams: Promise<{ order?: string; total?: string }>;
}

export default async function ConfirmationPage({ searchParams }: ConfirmationPageProps) {
  const { order = "AES-2026-00000", total = "0.00" } = await searchParams;

  const steps = [
    { icon: Package, label: "Order Confirmed", sub: "We've received your order", done: true },
    { icon: Truck, label: "In Production", sub: "Crafted to your specifications", done: false },
    { icon: Home, label: "Delivered", sub: "White glove installation", done: false },
  ];

  return (
    <div className="pt-32 pb-24 px-6 md:px-16 max-w-[860px] mx-auto">

      {/* Success mark */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center justify-center w-20 h-20 border border-(--color-outline-variant)/40 mb-8">
          <CheckCircle size={36} strokeWidth={1} className="text-(--color-primary)" />
        </div>
        <p className="text-label-caps text-(--color-on-surface-variant) tracking-widest mb-3">
          ORDER PLACED SUCCESSFULLY
        </p>
        <h1 className="font-display text-4xl md:text-5xl text-(--color-primary) tracking-tight mb-4">
          Thank you.
        </h1>
        <p className="text-body-md text-(--color-on-surface-variant) max-w-md mx-auto leading-relaxed">
          Your order has been confirmed. We&apos;ll send a confirmation email shortly
          with tracking details once your piece leaves our studio.
        </p>
      </div>

      {/* Order details card */}
      <div className="bg-(--color-surface-container-lowest) p-8 md:p-12 mb-12 flex flex-col sm:flex-row justify-between gap-6">
        <div>
          <p className="text-[10px] text-label-caps text-(--color-on-surface-variant) tracking-widest mb-2">
            ORDER NUMBER
          </p>
          <p className="font-display text-2xl text-(--color-primary) tracking-tight">{order}</p>
        </div>
        <div className="w-px bg-(--color-outline-variant)/30 hidden sm:block" />
        <div>
          <p className="text-[10px] text-label-caps text-(--color-on-surface-variant) tracking-widest mb-2">
            ORDER TOTAL
          </p>
          <p className="font-display text-2xl text-(--color-primary) tracking-tight">
            ${parseFloat(total).toLocaleString("en-US", { minimumFractionDigits: 2 })}
          </p>
        </div>
        <div className="w-px bg-(--color-outline-variant)/30 hidden sm:block" />
        <div>
          <p className="text-[10px] text-label-caps text-(--color-on-surface-variant) tracking-widest mb-2">
            ESTIMATED DELIVERY
          </p>
          <p className="font-display text-2xl text-(--color-primary) tracking-tight">
            {new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toLocaleDateString("en-US", {
              month: "long", day: "numeric",
            })}
          </p>
        </div>
      </div>

      {/* Progress tracker */}
      <div className="mb-16">
        <h2 className="text-label-caps text-[10px] text-(--color-on-surface-variant) tracking-widest mb-8">
          ORDER PROGRESS
        </h2>
        <div className="flex items-start gap-0">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <div key={step.label} className="flex-1 flex flex-col items-center text-center">
                {/* Connector + circle */}
                <div className="w-full flex items-center mb-5">
                  <div className={`flex-1 h-px ${i === 0 ? "opacity-0" : step.done ? "bg-(--color-primary)" : "bg-(--color-outline-variant)/40"}`} />
                  <div className={`w-10 h-10 flex items-center justify-center border flex-shrink-0 transition-colors ${
                    step.done
                      ? "border-(--color-primary) bg-(--color-primary)"
                      : "border-(--color-outline-variant)/40"
                  }`}>
                    <Icon size={16} strokeWidth={1.5} className={step.done ? "text-(--color-on-primary)" : "text-(--color-on-surface-variant)"} />
                  </div>
                  <div className={`flex-1 h-px ${i === steps.length - 1 ? "opacity-0" : step.done ? "bg-(--color-primary)" : "bg-(--color-outline-variant)/40"}`} />
                </div>
                <p className={`text-[11px] text-label-caps tracking-wider mb-1 ${step.done ? "text-(--color-primary)" : "text-(--color-on-surface-variant)"}`}>
                  {step.label}
                </p>
                <p className="text-[11px] text-(--color-on-surface-variant)">{step.sub}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* What's next */}
      <div className="border-t border-(--color-outline-variant)/30 pt-12 mb-12">
        <h2 className="text-label-caps text-[10px] text-(--color-on-surface-variant) tracking-widest mb-6">
          WHAT HAPPENS NEXT
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {[
            {
              step: "01",
              title: "Confirmation Email",
              body: "A receipt and order summary will arrive in your inbox within minutes.",
            },
            {
              step: "02",
              title: "Crafting Begins",
              body: "Your piece enters our production queue and is carefully handcrafted.",
            },
            {
              step: "03",
              title: "White Glove Delivery",
              body: "Our specialists will contact you to schedule a convenient delivery window.",
            },
          ].map(({ step, title, body }) => (
            <div key={step}>
              <p className="font-display text-4xl text-(--color-outline-variant)/40 mb-3 leading-none">{step}</p>
              <p className="text-sm text-(--color-primary) font-medium mb-2">{title}</p>
              <p className="text-[13px] text-(--color-on-surface-variant) leading-relaxed">{body}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-4">
        <Link
          href="/collections/all"
          className="flex-1 flex items-center justify-center gap-3 bg-(--color-primary) text-(--color-on-primary) py-5 text-label-caps tracking-[0.2em] hover:opacity-90 transition-opacity"
        >
          CONTINUE SHOPPING <ArrowRight size={16} />
        </Link>
        <Link
          href="/"
          className="flex-1 flex items-center justify-center gap-3 border border-(--color-primary) text-(--color-primary) py-5 text-label-caps tracking-[0.2em] hover:bg-(--color-primary) hover:text-(--color-on-primary) transition-colors"
        >
          BACK TO HOME
        </Link>
      </div>
    </div>
  );
}
