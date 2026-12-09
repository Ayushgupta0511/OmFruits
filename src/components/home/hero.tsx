import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { site, whatsappLink } from "@/config/site";
import { formatPrice } from "@/lib/products";
import { FruitArt } from "../fruit-art";
import { ArrowRight, WhatsApp } from "../icons";
import { FruitField } from "./fruit-field";
import { FreshSticker } from "./live";
import heroImg from "../../../public/images/hero.webp";


const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      {/* Soft colour blooms behind everything */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute -left-40 top-10 size-[38rem] rounded-full bg-[radial-gradient(closest-side,rgb(245_200_76/0.38),transparent)]" />
        <div className="absolute -right-32 bottom-0 size-[34rem] rounded-full bg-[radial-gradient(closest-side,rgb(234_181_163/0.5),transparent)]" />
      </div>
      <FruitField />

      <div className="relative mx-auto grid min-h-[calc(100svh-112px)] max-w-7xl items-center gap-12 px-5 pb-20 pt-12 lg:grid-cols-12 lg:gap-8 lg:pb-16 lg:pt-8">
        <div className="lg:col-span-7">
          <p
            className="fade-in inline-flex items-center gap-2.5 rounded-full border border-line bg-cream/70 py-1.5 pl-2 pr-4 text-[0.8rem] text-ink-soft backdrop-blur"
            style={d(0.1)}
          >
            <span className="live-dot size-2.5 rounded-full bg-moss" />
            Fresh stock in today · Delivering now
          </p>

          <h1 className="mt-7 font-display leading-[0.86]">
            <span className="rise-line text-[clamp(2.2rem,5.4vw,4.4rem)] italic text-ink-soft">
              <span style={d(0.15)}>Welcome to</span>
            </span>
            <span className="rise-line text-[clamp(4.6rem,11vw,10rem)] tracking-[-0.045em]">
              <span style={d(0.3)}>
                <span className="wonk italic text-mango">Om</span> Fruits
                <span className="text-mango">.</span>
              </span>
            </span>
          </h1>

          <div className="relative mt-7 max-w-xl">
            <p className="fade-in text-lg leading-relaxed text-ink-soft sm:text-xl" style={d(0.6)}>
              Fruit that tastes like it was picked this morning, because it was.
              Hand-sorted from the dawn mandi, packed by people who eat it too,
              and at your door the same day.
            </p>
          </div>

          <div className="fade-in mt-9 flex flex-wrap items-center gap-3" style={d(0.75)}>
            <Link
              href="/shop"
              className="group inline-flex h-14 items-center gap-3 rounded-full bg-ink pl-7 pr-2 text-paper transition hover:bg-leaf"
            >
              Shop today&rsquo;s fruit
              <span className="grid size-10 place-items-center rounded-full bg-butter text-ink transition-transform duration-500 ease-[var(--ease-spring)] group-hover:translate-x-1 group-hover:-rotate-12">
                <ArrowRight className="size-[18px]" />
              </span>
            </Link>
            <a
              href={whatsappLink("Hi Om Fruits! What's fresh today?")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-14 items-center gap-2.5 rounded-full border border-ink/25 bg-cream/60 px-6 backdrop-blur transition hover:border-ink"
            >
              <WhatsApp className="text-[#1f8f4e]" /> Ask what&rsquo;s fresh
            </a>
          </div>

          <dl className="fade-in mt-12 grid max-w-xl grid-cols-3 divide-x divide-line border-y border-line" style={d(0.9)}>
            {[
              ["Free delivery", `above ${formatPrice(site.freeDeliveryAbove)}`],
              ["3 slots", "morning to evening"],
              ["Cash or UPI", "pay at your door"],
            ].map(([k, v]) => (
              <div key={k} className="px-3 py-4 first:pl-0 sm:px-5">
                <dt className="font-display text-base leading-tight sm:text-xl">{k}</dt>
                <dd className="mt-0.5 text-xs text-ink-soft sm:text-sm">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Arch-framed photo */}
        <div className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
          <div className="fade-in relative" style={d(0.35)}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[2.5rem] border-[6px] border-cream shadow-[0_40px_80px_-30px_rgb(26_42_29/0.45)]">
              <Image
                src={heroImg}
                alt="A basket of fresh mangoes, kiwis, grapes and a pineapple"
                fill
                preload
                fetchPriority="high"
                placeholder="blur"
                sizes="(min-width: 1024px) 38vw, (min-width: 640px) 28rem, 90vw"
                className="object-cover"
              />
            </div>

            {/* Rotating stamp */}
            <div className="absolute -left-8 top-10 grid size-32 place-items-center sm:-left-12 sm:size-36">
              <svg viewBox="0 0 200 200" className="spin-slow absolute inset-0 text-ink">
                <defs>
                  <path id="stamp-circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
                </defs>
                <circle cx="100" cy="100" r="98" fill="#F5C84C" />
                <text fill="currentColor" fontSize="15" fontWeight="600">
                  <textPath href="#stamp-circle" textLength="486" lengthAdjust="spacing">FRESH FROM THE MANDI ✺ EVERY MORNING ✺</textPath>
                </text>
              </svg>
              <FruitArt kind="mango" className="relative w-14 -rotate-12" />
            </div>

            {/* Handwritten note */}
            <div className="absolute -right-2 -top-6 hidden rotate-6 sm:block">
              <p className="font-hand text-2xl leading-none text-leaf">
                sorted by hand,
                <br /> every single one
              </p>
              <svg viewBox="0 0 80 60" className="ml-6 mt-1 w-16 text-leaf" fill="none" aria-hidden>
                <path
                  pathLength={1}
                  className="draw-path"
                  d="M70 4 C 60 30, 40 44, 12 50 M12 50 L 24 40 M12 50 L 26 56"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <FreshSticker />
          </div>
        </div>
      </div>
    </section>
  );
}
