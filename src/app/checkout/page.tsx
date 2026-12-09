import type { Metadata } from "next";
import { CheckoutPage } from "@/components/checkout/checkout-form";

export const metadata: Metadata = {
  title: "Checkout",
  robots: { index: false },
};

export default function Checkout() {
  return (
    <div className="mx-auto max-w-7xl px-5 pb-16 pt-12 sm:pt-16">
      <CheckoutPage />
    </div>
  );
}
