import type { Metadata } from "next";
import { FruitArt } from "@/components/fruit-art";
import { ShopGrid } from "@/components/shop-grid";
import {
  Delivery,
  FinalCta,
  HowItWorks,
  Reviews,
  Statement,
  VisitUs,
} from "@/components/home/sections";
import { site } from "@/config/site";
import { formatPrice } from "@/lib/products";

export const metadata: Metadata = {
  title: "Shop fresh fruit",
  description:
    "Seasonal mangoes, Kashmiri apples, pomegranates, bananas and exotic fruit. Pick your pack size and order on WhatsApp.",
};

export default function ShopPage() {
  return (
    <>
    <div className="mx-auto max-w-7xl px-5 pb-28">
      <section className="relative pb-12 pt-14 sm:pt-20">
        <FruitArt kind="orange" className="fruit absolute right-[4%] top-10 w-20 sm:w-28" style={{ ["--r" as string]: "-10deg" }} />
        <FruitArt kind="leaf" className="fruit absolute right-[22%] top-36 hidden w-12 sm:block" style={{ ["--anim" as string]: "drift-b", ["--r" as string]: "30deg" }} />
        <p className="font-hand text-3xl text-leaf">today&rsquo;s market</p>
        <h1 className="mt-2 font-display text-[clamp(3.4rem,10vw,8.5rem)] leading-[0.85] tracking-[-0.04em]">
          The <span className="wonk italic text-mango">Market</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg text-ink-soft">
          Everything here came in this morning. Choose a pack size, add it to your basket, and
          send the order on WhatsApp. Free delivery above {formatPrice(site.freeDeliveryAbove)}.
        </p>
      </section>
      <ShopGrid />
    </div>
    <HowItWorks />
    <Statement />
    <Reviews />
    <Delivery />
    <VisitUs />
    <FinalCta />
    </>
  );
}
