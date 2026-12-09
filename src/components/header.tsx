"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site, whatsappLink } from "@/config/site";
import { closeCart, openCart, ui, useCart } from "@/lib/cart";
import { formatPrice, formatRange } from "@/lib/products";
import { useHydrated } from "@/lib/store";
import { Basket, Close, Menu, Message, WhatsApp } from "./icons";
import { Logo } from "./logo";

const nav = [
  { href: "/shop", label: "Shop" },
  { href: "/#how", label: "How it works" },
  { href: "/#delivery", label: "Delivery" },
  { href: "/orders", label: "My orders" },
];

export function Header() {
  const pathname = usePathname();
  const { count, total, totalMax } = useCart();
  const { bump } = ui.useValue();
  const hydrated = useHydrated();
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuPath, setMenuPath] = useState(pathname);

  // Close the drawer and menu whenever the route changes.
  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setMenuOpen(false);
  }
  useEffect(() => {
    closeCart();
  }, [pathname]);

  const shown = hydrated ? count : 0;

  return (
    <>
      <div className="bg-ink text-paper/90">
        <p className="mx-auto max-w-7xl px-5 py-2 text-center text-[0.78rem] tracking-wide">
          Free delivery above {formatPrice(site.freeDeliveryAbove)}
          <span className="mx-2.5 text-butter">✺</span>
          <span className="sm:hidden">Cash or UPI</span>
          <span className="hidden sm:inline">Pay by cash or UPI on delivery</span>
          <span className="mx-2.5 hidden text-butter md:inline">✺</span>
          <span className="hidden md:inline">Fresh stock every morning</span>
        </p>
      </div>

      <header className="sticky top-0 z-40 border-b border-line bg-paper/80 backdrop-blur-md">
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-4 px-5">
          <Logo />

          <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
            {nav.map((item) => {
              const active = item.href === pathname;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative rounded-full px-4 py-2 text-[0.94rem] transition-colors hover:text-mango-deep ${active ? "text-ink" : "text-ink-soft"}`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute inset-x-4 -bottom-0.5 h-[2px] rounded-full bg-mango" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden size-11 place-items-center rounded-full border border-line text-leaf transition hover:border-leaf hover:bg-leaf hover:text-paper sm:grid"
              aria-label="Chat with us on WhatsApp"
            >
              <WhatsApp />
            </a>
            <button
              type="button"
              onClick={openCart}
              className="group flex h-11 items-center gap-2.5 rounded-full bg-ink pl-4 pr-1.5 text-paper transition hover:bg-leaf"
              aria-label={`Open basket, ${shown} items`}
            >
              <Basket className="size-[18px]" />
              <span className="hidden text-sm sm:inline">
                {shown > 0 ? formatRange(total, totalMax) : "Basket"}
              </span>
              <span
                key={bump}
                className={`grid size-8 place-items-center rounded-full bg-butter text-[0.8rem] font-semibold text-ink ${bump ? "bump" : ""}`}
              >
                {shown}
              </span>
            </button>
            <button
              type="button"
              className="grid size-11 place-items-center rounded-full border border-line md:hidden"
              onClick={() => setMenuOpen((o) => !o)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
            >
              {menuOpen ? <Close /> : <Menu />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav
            aria-label="Mobile"
            className="fade-in border-t border-line bg-paper px-5 pb-6 pt-2 md:hidden"
          >
            {nav.map((item, i) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-baseline justify-between border-b border-line py-4 font-display text-3xl"
              >
                {item.label}
                <span className="font-sans text-xs text-ink-soft">0{i + 1}</span>
              </Link>
            ))}
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 flex min-h-11 items-center gap-2 text-leaf"
            >
              <WhatsApp /> {site.phoneDisplay}
            </a>
            <a
              href={site.feedbackUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex items-center gap-2 text-ink-soft"
            >
              <Message /> Give website feedback
            </a>
          </nav>
        )}
      </header>
    </>
  );
}
