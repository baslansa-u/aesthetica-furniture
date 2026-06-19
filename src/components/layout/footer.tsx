import Link from "next/link";
import { ArrowRight } from "lucide-react";

const COLLECTIONS = [
  { label: "Living Room", href: "/collections/living-room" },
  { label: "Dining Area", href: "/collections/dining-room" },
  { label: "Bedroom Suite", href: "/collections/bedroom" },
  { label: "Lighting", href: "/collections/lighting" },
  { label: "New Arrivals", href: "/collections/new-arrivals" },
  { label: "All Collections", href: "/collections/all" },
];

const COMPANY = [
  { label: "Our Story", href: "/about" },
  { label: "Sustainability", href: "/sustainability" },
  { label: "Design Services", href: "/services" },
  { label: "Gallery Locations", href: "/locations" },
  { label: "Careers", href: "/careers" },
];

const SUPPORT = [
  { label: "Shipping & Returns", href: "/shipping" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact Us", href: "/contact" },
  { label: "Care Guide", href: "/care" },
  { label: "Privacy Policy", href: "/privacy" },
];

export function Footer() {
  return (
    <footer className="w-full bg-(--color-surface-container-lowest)">

      {/* Newsletter — full-width inverted panel */}
      <div className="bg-(--color-primary) text-(--color-on-primary)">
        <div className="max-w-[1440px] mx-auto px-8 md:px-16 py-20 flex flex-col md:flex-row md:items-center justify-between gap-12">
          <div className="flex-1 max-w-lg">
            <p className="text-[10px] tracking-[0.25em] opacity-60 mb-4 uppercase">
              The Aesthetica Journal
            </p>
            <h2 className="font-display text-4xl md:text-5xl tracking-tight leading-[1.05] mb-0">
              Stories behind<br />the craft.
            </h2>
          </div>

          <div className="flex-1 max-w-md">
            <p className="text-sm opacity-70 mb-6 leading-relaxed">
              Exclusive collection previews, material insights, and invitations
              to our Copenhagen studio events — delivered monthly.
            </p>
            <form className="flex items-center border-b border-(--color-on-primary)/30 pb-3 gap-4 group focus-within:border-(--color-on-primary) transition-colors">
              <input
                type="email"
                placeholder="Enter your email"
                className="bg-transparent flex-1 focus:outline-none text-sm placeholder:opacity-40 text-(--color-on-primary)"
              />
              <button
                type="submit"
                className="flex items-center gap-2 text-[10px] tracking-[0.2em] uppercase opacity-70 hover:opacity-100 hover:gap-3 transition-all duration-300 flex-shrink-0 text-(--color-on-primary)"
              >
                Subscribe <ArrowRight size={13} strokeWidth={1.5} />
              </button>
            </form>
            <p className="text-[10px] opacity-40 mt-3 tracking-wide">
              No spam. Unsubscribe anytime.
            </p>
          </div>
        </div>
      </div>

      {/* Main grid */}
      <div className="max-w-[1440px] mx-auto px-8 md:px-16 pt-20 pb-16">
        <div className="grid grid-cols-2 md:grid-cols-12 gap-x-8 gap-y-14">

          {/* Brand — wider column */}
          <div className="col-span-2 md:col-span-4">
            <Link
              href="/"
              className="font-display text-3xl text-(--color-primary) tracking-tighter block mb-8"
            >
              AESTHETICA
            </Link>
            <p className="text-sm text-(--color-on-surface-variant) leading-relaxed mb-8 max-w-xs">
              Elevating the ordinary into the extraordinary through architectural
              furniture and curated living objects since 2009.
            </p>
            <address className="not-italic text-sm text-(--color-on-surface-variant) leading-7 mb-8 space-y-0.5">
              <p>120 Architectural Way</p>
              <p>Copenhagen, Denmark DK-1050</p>
              <a href="mailto:studio@aesthetica.com" className="hover:text-(--color-primary) transition-colors block">
                studio@aesthetica.com
              </a>
              <a href="tel:+4512345678" className="hover:text-(--color-primary) transition-colors block">
                +45 12 34 56 78
              </a>
            </address>

            <div className="flex gap-2.5">
              {[
                { label: "Instagram", abbr: "IG" },
                { label: "Pinterest", abbr: "PT" },
                { label: "LinkedIn", abbr: "LI" },
              ].map(({ label, abbr }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-9 h-9 flex items-center justify-center border border-(--color-outline-variant) text-[10px] tracking-widest text-(--color-on-surface-variant) hover:bg-(--color-primary) hover:text-(--color-on-primary) hover:border-(--color-primary) transition-all duration-300"
                >
                  {abbr}
                </a>
              ))}
            </div>
          </div>

          {/* Spacer */}
          <div className="hidden md:block md:col-span-1" />

          {/* Collections */}
          <div className="col-span-1 md:col-span-2">
            <h4 className="text-[9px] tracking-[0.22em] text-(--color-primary) mb-7 uppercase border-b border-(--color-outline-variant)/40 pb-3">
              Collections
            </h4>
            <ul className="space-y-4">
              {COLLECTIONS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-(--color-on-surface-variant) hover:text-(--color-primary) hover:translate-x-1 inline-block transition-all duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="col-span-1 md:col-span-2">
            <h4 className="text-[9px] tracking-[0.22em] text-(--color-primary) mb-7 uppercase border-b border-(--color-outline-variant)/40 pb-3">
              Company
            </h4>
            <ul className="space-y-4">
              {COMPANY.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-(--color-on-surface-variant) hover:text-(--color-primary) hover:translate-x-1 inline-block transition-all duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div className="col-span-1 md:col-span-2">
            <h4 className="text-[9px] tracking-[0.22em] text-(--color-primary) mb-7 uppercase border-b border-(--color-outline-variant)/40 pb-3">
              Support
            </h4>
            <ul className="space-y-4">
              {SUPPORT.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-(--color-on-surface-variant) hover:text-(--color-primary) hover:translate-x-1 inline-block transition-all duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Promises */}
          <div className="col-span-1 md:col-span-1">
            <h4 className="text-[9px] tracking-[0.22em] text-(--color-primary) mb-7 uppercase border-b border-(--color-outline-variant)/40 pb-3">
              Our Promise
            </h4>
            <ul className="space-y-5">
              {[
                { title: "5-Year Warranty", sub: "On all pieces" },
                { title: "Free Returns", sub: "Within 30 days" },
                { title: "Sustainable", sub: "FSC certified" },
                { title: "Handcrafted", sub: "In Europe" },
              ].map(({ title, sub }) => (
                <li key={title}>
                  <p className="text-xs text-(--color-primary) font-medium leading-tight">{title}</p>
                  <p className="text-[11px] text-(--color-on-surface-variant) mt-0.5">{sub}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Big wordmark */}
      <div className="max-w-[1440px] mx-auto px-8 md:px-16 border-t border-(--color-outline-variant)/20 pt-10 pb-4 overflow-hidden">
        <p
          className="font-display text-[clamp(4rem,14vw,13rem)] leading-none tracking-tighter text-(--color-outline-variant)/25 select-none whitespace-nowrap"
          aria-hidden
        >
          AESTHETICA
        </p>
      </div>

      {/* Bottom bar */}
      <div className="max-w-[1440px] mx-auto px-8 md:px-16 pb-8 flex flex-col sm:flex-row justify-between items-center gap-4">
        <p className="text-[10px] tracking-[0.18em] text-(--color-on-surface-variant) uppercase">
          © {new Date().getFullYear()} Aesthetica Furniture · All rights reserved
        </p>
        <div className="flex flex-wrap justify-center items-center gap-6">
          {[
            { label: "Privacy Policy", href: "/privacy" },
            { label: "Terms of Service", href: "/terms" },
            { label: "Cookie Settings", href: "/cookies" },
          ].map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              className="text-[10px] tracking-[0.18em] text-(--color-on-surface-variant) hover:text-(--color-primary) transition-colors uppercase"
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
