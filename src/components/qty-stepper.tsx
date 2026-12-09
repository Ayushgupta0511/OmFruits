"use client";

import { Minus, Plus } from "./icons";

export function QtyStepper({
  qty,
  onChange,
  label,
  size = "md",
}: {
  qty: number;
  onChange: (qty: number) => void;
  label: string;
  size?: "sm" | "md";
}) {
  const btn =
    size === "sm"
      ? "size-10"
      : "size-11";
  return (
    <div
      className="inline-flex items-center rounded-full border border-ink/80 bg-cream"
      role="group"
      aria-label={`Quantity for ${label}`}
    >
      <button
        type="button"
        className={`${btn} grid place-items-center rounded-full transition hover:bg-ink hover:text-paper`}
        onClick={() => onChange(qty - 1)}
        aria-label={qty === 1 ? `Remove ${label}` : `One less ${label}`}
      >
        <Minus className="size-4" />
      </button>
      <span
        className={`${size === "sm" ? "w-6 text-sm" : "w-8"} text-center font-semibold tabular-nums`}
        aria-live="polite"
      >
        {qty}
      </span>
      <button
        type="button"
        className={`${btn} grid place-items-center rounded-full transition hover:bg-ink hover:text-paper disabled:opacity-30`}
        onClick={() => onChange(qty + 1)}
        disabled={qty >= 20}
        aria-label={`One more ${label}`}
      >
        <Plus className="size-4" />
      </button>
    </div>
  );
}
