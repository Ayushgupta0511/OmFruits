import type { Metadata } from "next";
import { OrderHistory } from "@/components/order-history";

export const metadata: Metadata = {
  title: "My orders",
  robots: { index: false },
};

export default function OrdersPage() {
  return (
    <div className="mx-auto max-w-5xl px-5 pb-28 pt-12 sm:pt-16">
      <header className="mb-10">
        <p className="font-hand text-3xl text-leaf">your past baskets</p>
        <h1 className="font-display text-[clamp(3rem,8vw,6rem)] leading-[0.9] tracking-[-0.03em]">
          My <span className="wonk italic text-mango">orders</span>
        </h1>
        <p className="mt-5 max-w-xl text-ink-soft">
          Saved only on this device. Clearing your browser data removes them, but every order is
          also in your WhatsApp chat with us.
        </p>
      </header>
      <OrderHistory />
    </div>
  );
}
