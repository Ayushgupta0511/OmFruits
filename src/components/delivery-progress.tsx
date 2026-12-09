import { site } from "@/config/site";
import { formatPrice } from "@/lib/products";

export function DeliveryProgress({
  subtotal,
  tone = "light",
}: {
  subtotal: number;
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  const pct = Math.min(100, Math.round((subtotal / site.freeDeliveryAbove) * 100));
  const left = site.freeDeliveryAbove - subtotal;
  return (
    <div>
      <p className={`text-sm ${dark ? "text-paper/90" : ""}`}>
        {left > 0 ? (
          <>
            Add <strong className="font-semibold">{formatPrice(left)}</strong> more
            for <span className={`font-hand text-lg ${dark ? "text-butter" : "text-mango-deep"}`}>free delivery</span>
          </>
        ) : (
          <>
            <span className={`font-hand text-lg ${dark ? "text-butter" : "text-leaf"}`}>Yay!</span> Delivery is on us
            today.
          </>
        )}
      </p>
      <div
        className={`mt-2 h-2 overflow-hidden rounded-full ${dark ? "bg-paper/15" : "bg-ink/10"}`}
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={pct}
        aria-label="Progress to free delivery"
      >
        <div
          className={`h-full rounded-full transition-[width] duration-700 ease-[var(--ease-soft)] ${left > 0 ? "bg-mango" : "bg-moss"}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
