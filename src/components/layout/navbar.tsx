"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, Heart, ShoppingBag, Menu, X } from "lucide-react";
import { useCartStore } from "@/store/cart-store";
import { cn } from "@/lib/utils";
import { SearchModal } from "./search-modal";

const NAV_LINKS = [
  { label: "LIVING", href: "/collections/living-room" },
  { label: "DINING", href: "/collections/dining-room" },
  { label: "BEDROOM", href: "/collections/bedroom" },
  { label: "LIGHTING", href: "/collections/lighting" },
  { label: "ALL COLLECTIONS", href: "/collections/all" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const itemCount = useCartStore((s) => s.itemCount());

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      {/* Announcement bar */}
      <div className="fixed top-0 w-full z-50 bg-(--color-primary) text-(--color-on-primary) text-center py-2 text-[10px] text-label-caps tracking-[0.2em]">
        COMPLIMENTARY DELIVERY ON ORDERS OVER $5,000 &nbsp;·&nbsp; FREE RETURNS WITHIN 30 DAYS
      </div>

      {/* Main nav */}
      <nav
        className={cn(
          "fixed top-8 w-full z-40 transition-all duration-500 ease-in-out",
          scrolled
            ? "bg-(--color-surface)/98 backdrop-blur-xl shadow-[0_1px_24px_rgba(0,0,0,0.07)] border-b border-(--color-outline-variant)/20 py-3"
            : "bg-(--color-surface)/80 backdrop-blur-md border-b border-(--color-outline-variant)/20 py-5"
        )}
      >
        <div className="flex justify-between items-center w-full px-8 md:px-16 max-w-[1440px] mx-auto">

          {/* Logo */}
          <Link
            href="/"
            className="font-display text-xl md:text-2xl tracking-tighter text-(--color-primary) flex-shrink-0"
          >
            AESTHETICA
          </Link>

          {/* Desktop nav links */}
          <div className="hidden lg:flex items-center gap-x-8">
            {NAV_LINKS.map((link) => {
              const active = pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative text-label-caps text-[11px] tracking-[0.15em] transition-colors duration-200 group",
                    active
                      ? "text-(--color-primary)"
                      : "text-(--color-on-surface-variant) hover:text-(--color-primary)"
                  )}
                >
                  {link.label}
                  <span
                    className={cn(
                      "absolute -bottom-1 left-0 h-px bg-(--color-primary) transition-all duration-300",
                      active ? "w-full" : "w-0 group-hover:w-full"
                    )}
                  />
                </Link>
              );
            })}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-x-5">
            <button
              aria-label="Search"
              onClick={() => setSearchOpen(true)}
              className="hover:opacity-60 transition-opacity duration-300 text-(--color-primary)"
            >
              <Search size={18} strokeWidth={1.5} />
            </button>
            <Link
              href="/wishlist"
              aria-label="Wishlist"
              className="hidden sm:block hover:opacity-60 transition-opacity duration-300 text-(--color-primary)"
            >
              <Heart size={18} strokeWidth={1.5} />
            </Link>
            <Link
              href="/cart"
              aria-label="Cart"
              className="hover:opacity-60 transition-opacity duration-300 relative text-(--color-primary)"
            >
              <ShoppingBag size={18} strokeWidth={1.5} />
              {mounted && itemCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-(--color-primary) text-(--color-on-primary) text-[9px] font-bold flex items-center justify-center">
                  {itemCount > 9 ? "9+" : itemCount}
                </span>
              )}
            </Link>

            {/* Mobile hamburger */}
            <button
              aria-label="Menu"
              onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden text-(--color-primary) hover:opacity-60 transition-opacity"
            >
              {mobileOpen ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile slide-in menu */}
      <div
        className={cn(
          "fixed inset-0 z-30 lg:hidden transition-all duration-500",
          mobileOpen ? "visible" : "invisible"
        )}
      >
        {/* Backdrop */}
        <div
          className={cn(
            "absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-500",
            mobileOpen ? "opacity-100" : "opacity-0"
          )}
          onClick={() => setMobileOpen(false)}
        />
        {/* Drawer */}
        <div
          className={cn(
            "absolute right-0 top-0 h-full w-72 bg-(--color-surface) flex flex-col transition-transform duration-500 ease-out",
            mobileOpen ? "translate-x-0" : "translate-x-full"
          )}
        >
          <div className="flex items-center justify-between px-8 py-6 border-b border-(--color-outline-variant)/30">
            <span className="font-display text-lg tracking-tighter text-(--color-primary)">MENU</span>
            <button onClick={() => setMobileOpen(false)} className="text-(--color-primary)">
              <X size={18} strokeWidth={1.5} />
            </button>
          </div>
          <nav className="flex-1 px-8 py-10 flex flex-col gap-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-label-caps tracking-[0.15em] text-lg transition-colors",
                  pathname.startsWith(link.href)
                    ? "text-(--color-primary)"
                    : "text-(--color-on-surface-variant) hover:text-(--color-primary)"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="px-8 py-8 border-t border-(--color-outline-variant)/30 space-y-4">
            <Link href="/wishlist" className="flex items-center gap-3 text-label-caps text-(--color-on-surface-variant) hover:text-(--color-primary) transition-colors">
              <Heart size={16} strokeWidth={1.5} /> WISHLIST
            </Link>
            <Link href="/cart" className="flex items-center gap-3 text-label-caps text-(--color-on-surface-variant) hover:text-(--color-primary) transition-colors">
              <ShoppingBag size={16} strokeWidth={1.5} /> CART {mounted && itemCount > 0 && `(${itemCount})`}
            </Link>
          </div>
        </div>
      </div>

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
