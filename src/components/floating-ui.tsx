"use client";

import { usePathname } from "next/navigation";
import { whatsappLink } from "@/config/site";
import { openCart, ui, useCart } from "@/lib/cart";
import { formatRange } from "@/lib/products";
import { useHydrated } from "@/lib/store";
import { ArrowRight, Check, WhatsApp } from "./icons";

/** Floating WhatsApp button, mobile basket bar and the "added" toast. */
export function FloatingUI() {
  const pathname = usePathname();
  const { count, total, totalMax } = useCart();
  const { toast } = ui.useValue();
  const hydrated = useHydrated();
  const onCheckout = pathname === "/checkout";
  const showBar = hydrated && count > 0 && !onCheckout;

  return (
    <>
      <a
        href={whatsappLink("Hi Om Fruits! I have a question.")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className={`group fixed right-4 z-30 flex items-center gap-2 rounded-full bg-[#1f8f4e] p-3.5 text-white shadow-[0_12px_30px_-8px_rgb(31_143_78/0.6)] transition-all duration-500 hover:pr-5 sm:bottom-6 sm:right-6 ${onCheckout ? "max-lg:hidden" : ""} ${showBar ? "bottom-[calc(5.5rem+env(safe-area-inset-bottom))]" : "bottom-[max(1.25rem,env(safe-area-inset-bottom))]"}`}
      >
        <WhatsApp className="size-6" />
        <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm transition-all duration-500 group-hover:max-w-40">
          Chat with us
        </span>
      </a>

      {showBar && (
        <button
          type="button"
          onClick={openCart}
          className="fade-in fixed inset-x-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 flex min-h-14 items-center justify-between rounded-full bg-ink py-2 pl-5 pr-2 text-paper shadow-[0_18px_40px_-12px_rgb(26_42_29/0.6)] sm:hidden"
        >
          <span className="text-sm">
            {count} item{count > 1 ? "s" : ""} ·{" "}
            <strong className="font-semibold">{formatRange(total, totalMax)}</strong>
          </span>
          <span className="flex items-center gap-2 rounded-full bg-butter px-4 py-2.5 text-sm font-medium text-ink">
            View basket <ArrowRight className="size-4" />
          </span>
        </button>
      )}

      <div
        aria-live="polite"
        className="pointer-events-none fixed inset-x-0 top-28 z-[60] flex justify-center px-4"
      >
        {toast && (
          <div
            key={toast.id}
            className="fade-in pointer-events-auto flex max-w-full items-center gap-3 rounded-full bg-ink py-2 pl-2 pr-2 text-paper shadow-xl"
          >
            <span className="grid size-8 place-items-center rounded-full bg-moss">
              <Check className="size-4" />
            </span>
            <span className="text-sm">
              <strong className="font-semibold">{toast.title}</strong>{" "}
              <span className="text-paper/70">{toast.detail}</span>
            </span>
            <button
              type="button"
              onClick={openCart}
              className="min-h-9 rounded-full bg-paper/10 px-4 text-xs transition hover:bg-paper/20"
            >
              View
            </button>
          </div>
        )}
      </div>
    </>
  );
}
