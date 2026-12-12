import Image from "next/image";
import Link from "next/link";
import { mapsLink, site } from "@/config/site";
import { formatPrice } from "@/lib/products";
import { FruitArt, type FruitKind } from "../fruit-art";
import { ArrowRight, ArrowUpRight, Clock, Phone, Pin, WhatsApp } from "../icons";
import { FeaturedGrid } from "./live";
import marketImg from "../../../public/images/market.webp";
import citrusImg from "../../../public/images/citrus.webp";
import kiwiImg from "../../../public/images/kiwi-float.webp";

/* ---------------- Marquee ---------------- */

const marqueeWords: [string, FruitKind][] = [
  ["Sitaphal", "custard-apple"],
  ["Strawberries", "strawberry"],
  ["Chiku", "chiku"],
  ["Kiwi", "kiwi"],
  ["Cherries", "cherry"],
  ["Anar", "pomegranate"],
  ["Shine Muscat", "green-grapes"],
  ["Picked at dawn", "leaf"],
];

export function Marquee() {
  const row = (hidden: boolean) => (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {marqueeWords.map(([word, kind]) => (
        <span key={word} className="flex items-center">
          <span className="whitespace-nowrap px-7 font-display text-5xl italic sm:text-6xl">
            {word}
          </span>
          <FruitArt kind={kind} className="size-12 shrink-0 sm:size-14" />
        </span>
      ))}
    </div>
  );
  return (
    <section aria-label="What we sell" className="overflow-hidden py-3">
      <div className="-mx-4 -rotate-[1.2deg] bg-ink py-6 text-paper">
        <div className="flex overflow-hidden">
          <div className="marquee-track flex">
            {row(false)}
            {row(true)}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Section heading ---------------- */

function Eyebrow({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-3 text-[0.78rem] uppercase tracking-[0.22em] text-ink-soft">
      <span className="font-display text-base normal-case tracking-normal text-mango">{n}</span>
      <span className="h-px w-10 bg-ink/30" />
      {children}
    </p>
  );
}

/* ---------------- This week's basket ---------------- */

export function FeaturedBasket() {
  return (
    <section className="mx-auto max-w-7xl px-5 pb-24 pt-28 sm:pt-36">
      <div className="reveal flex flex-wrap items-end justify-between gap-6">
        <div>
          <Eyebrow n="01">This week&rsquo;s basket</Eyebrow>
          <h2 className="mt-5 max-w-2xl font-display text-[clamp(2.6rem,6vw,5rem)] leading-[0.95]">
            Fruits we&rsquo;d <span className="wonk italic text-mango">happily</span> eat
            ourselves.
          </h2>
        </div>
        <Link
          href="/shop"
          className="group inline-flex min-h-11 items-center gap-2 border-b border-ink transition hover:text-mango-deep"
        >
          See the whole market
          <ArrowUpRight className="size-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      </div>

      <FeaturedGrid />
    </section>
  );
}

/* ---------------- How it works ---------------- */

const steps = [
  {
    title: "Fill your basket",
    body: "Choose your fruit and how many. Your basket stays saved on your phone, even if you close the page.",
    fruit: "orange" as FruitKind,
  },
  {
    title: "Send it on WhatsApp",
    body: "Pick a delivery day and slot. We open WhatsApp with your order already written, so you just hit send. Address by voice message is fine too.",
    fruit: "cherry" as FruitKind,
  },
  {
    title: "We bring it home",
    body: "We confirm on chat, pack it fresh, and you pay by cash or UPI at your door. No cards, no apps, no fuss.",
    fruit: "pear" as FruitKind,
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="scroll-mt-24 bg-mint/60">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 py-24 sm:py-32 lg:grid-cols-2 lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Eyebrow n="02">How ordering works</Eyebrow>
          <h2 className="reveal mt-5 font-display text-[clamp(2.6rem,6vw,5rem)] leading-[0.95]">
            From mandi to your table in <span className="wonk italic text-leaf">three taps.</span>
          </h2>
          <div className="reveal relative mt-10 aspect-[4/3] overflow-hidden rounded-[2rem]">
            <Image
              src={marketImg}
              alt="Crates of fresh fruit and vegetables at the morning market"
              fill
              placeholder="blur"
              sizes="(min-width: 1024px) 40vw, 92vw"
              className="object-cover"
            />
            <span className="absolute bottom-4 left-4 rounded-full bg-paper/90 px-4 py-2 font-hand text-xl text-ink backdrop-blur">
              5:30 AM, mandi run
            </span>
          </div>
        </div>

        <ol className="space-y-6">
          {steps.map((s, i) => (
            <li
              key={s.title}
              className="reveal group relative overflow-hidden rounded-[2rem] border border-ink/10 bg-cream p-8 transition hover:-translate-y-1 hover:shadow-[0_30px_60px_-35px_rgb(26_42_29/0.5)] sm:p-10"
            >
              <FruitArt
                kind={s.fruit}
                className="absolute -right-6 -top-6 w-28 opacity-90 transition-transform duration-700 ease-[var(--ease-spring)] group-hover:-rotate-12 group-hover:scale-110"
              />
              <span className="text-outline font-display text-7xl text-ink/80 sm:text-8xl">
                0{i + 1}
              </span>
              <h3 className="mt-4 font-display text-3xl sm:text-4xl">{s.title}</h3>
              <p className="mt-3 max-w-md text-lg leading-relaxed text-ink-soft">{s.body}</p>
            </li>
          ))}
          <li className="reveal pt-4">
            <Link
              href="/shop"
              className="group inline-flex h-14 items-center gap-3 rounded-full bg-ink pl-7 pr-2 text-paper transition hover:bg-leaf"
            >
              Start your basket
              <span className="grid size-10 place-items-center rounded-full bg-butter text-ink transition group-hover:translate-x-1">
                <ArrowRight className="size-[18px]" />
              </span>
            </Link>
          </li>
        </ol>
      </div>
    </section>
  );
}

/* ---------------- Statement band ---------------- */

export function Statement() {
  return (
    <section className="relative isolate overflow-hidden">
      <Image
        src={citrusImg}
        alt=""
        fill
        placeholder="blur"
        sizes="100vw"
        quality={60}
        className="-z-10 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-ink/65" />
      <div className="mx-auto max-w-7xl px-5 py-28 text-paper sm:py-40">
        <p className="reveal font-hand text-3xl text-butter">our only rule</p>
        <p className="reveal mt-4 max-w-5xl font-display text-[clamp(2.6rem,7vw,6.5rem)] leading-[0.95]">
          No wax. No carbide.
          <br />
          <span className="wonk italic text-butter">No cold-storage</span> shortcuts.
        </p>
        <p className="reveal mt-8 max-w-lg text-lg text-paper/80">
          If we wouldn&rsquo;t put it in our own children&rsquo;s tiffin, it doesn&rsquo;t go in
          your basket.
        </p>
      </div>
    </section>
  );
}

/* ---------------- Reviews ---------------- */

// TODO: replace with real customer reviews.
const reviews = [
  {
    quote: "The mangoes smelled like my nani's house. Ordered three times in one week, no regrets.",
    name: "Priya S.",
    note: "regular since spring",
    tone: "bg-butter",
    tilt: "-rotate-2",
  },
  {
    quote: "Sent the basket on WhatsApp at 11, fruit was at my door by 2. The pomegranates were proper ruby inside.",
    name: "Rakesh M.",
    note: "orders for the whole family",
    tone: "bg-blush",
    tilt: "rotate-1 lg:translate-y-10",
  },
  {
    quote: "The strawberries were sweet all the way through. Love that I can just chat if I need something specific.",
    name: "Neha K.",
    note: "weekly basket",
    tone: "bg-mint",
    tilt: "-rotate-1",
  },
];

export function Reviews() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-24 sm:py-32">
      <div className="reveal text-center">
        <div className="flex justify-center">
          <Eyebrow n="03">Kind words</Eyebrow>
        </div>
        <h2 className="mx-auto mt-5 max-w-3xl font-display text-[clamp(2.6rem,6vw,5rem)] leading-[0.95]">
          Our neighbours <span className="wonk italic text-mango">keep coming back.</span>
        </h2>
      </div>
      <div className="mt-16 grid gap-8 lg:grid-cols-3">
        {reviews.map((r) => (
          <figure
            key={r.name}
            className={`reveal relative rounded-[1.75rem] ${r.tone} ${r.tilt} p-8 shadow-[0_24px_50px_-30px_rgb(26_42_29/0.55)] transition duration-500 hover:rotate-0`}
          >
            <span className="absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 rotate-2 rounded-sm bg-cream/70" aria-hidden />
            <p className="font-display text-6xl leading-none text-ink/25">&ldquo;</p>
            <blockquote className="-mt-4 font-display text-2xl leading-snug">{r.quote}</blockquote>
            <figcaption className="mt-8 flex items-baseline justify-between border-t border-ink/15 pt-4">
              <span className="font-hand text-2xl">{r.name}</span>
              <span className="text-sm text-ink-soft">{r.note}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* ---------------- Delivery ---------------- */

export function Delivery() {
  const facts = [
    {
      icon: <Clock />,
      title: "Pick a slot",
      body: site.slots.map((s) => `${s.label} ${s.time}`).join(" · "),
    },
    {
      icon: <span className="font-display text-lg">₹</span>,
      title: `Minimum order ${formatPrice(site.minOrder)}`,
      body: `Delivery ${formatPrice(site.deliveryFee)}, free above ${formatPrice(site.freeDeliveryAbove)}.`,
    },
    {
      icon: <WhatsApp />,
      title: "Confirmed on chat",
      body: "We reply on WhatsApp to confirm your total and timing before we pack.",
    },
    {
      icon: <Pin />,
      title: "Book up to a week ahead",
      body: `Today, tomorrow, or any day in the next ${site.maxAdvanceDays} days.`,
    },
  ];
  return (
    <section id="delivery" className="scroll-mt-24 border-t border-line">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 py-24 sm:py-32 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-6">
          <Eyebrow n="04">Delivery</Eyebrow>
          <h2 className="reveal mt-5 font-display text-[clamp(2.6rem,6vw,5rem)] leading-[0.95]">
            Do we come to <span className="wonk italic text-mango">your door?</span>
          </h2>
          <p className="reveal mt-6 max-w-md text-lg text-ink-soft">
            Order on WhatsApp and we bring it over. Tell us where you are, by text, voice
            message or location, and we&rsquo;ll confirm timing.
          </p>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
          {facts.map((f) => (
            <li key={f.title} className="reveal rounded-[1.75rem] border border-line bg-cream p-7">
              <span className="grid size-11 place-items-center rounded-full bg-ink text-paper">
                {f.icon}
              </span>
              <h3 className="mt-6 font-display text-2xl leading-tight">{f.title}</h3>
              <p className="mt-2 text-ink-soft">{f.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------------- Visit the shop ---------------- */

export function VisitUs() {
  return (
    <section id="visit" className="scroll-mt-24 border-t border-line">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 sm:py-32 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-6">
          <Eyebrow n="05">Visit the shop</Eyebrow>
          <h2 className="reveal mt-5 font-display text-[clamp(2.6rem,6vw,5rem)] leading-[0.95]">
            Find us in <span className="wonk italic text-mango">{site.area}.</span>
          </h2>
          <p className="reveal mt-6 max-w-md text-lg text-ink-soft">
            Prefer to pick your own? Walk in, say hello, and choose from today&rsquo;s stock.
          </p>
          <div className="reveal mt-8 flex flex-wrap gap-3">
            <a
              href={mapsLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-14 items-center gap-3 rounded-full bg-ink pl-7 pr-2 text-paper transition hover:bg-leaf"
            >
              Open in Maps
              <span className="grid size-10 place-items-center rounded-full bg-butter text-ink transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                <ArrowUpRight className="size-[18px]" />
              </span>
            </a>
            <a
              href={`tel:+${site.whatsapp}`}
              className="inline-flex h-14 items-center gap-2.5 rounded-full border border-ink/25 px-6 transition hover:border-ink"
            >
              <Phone className="size-5" /> Call us
            </a>
          </div>
        </div>

        <dl className="reveal grid gap-px overflow-hidden rounded-[2rem] border border-line bg-line lg:col-span-6">
          <div className="bg-cream p-7">
            <dt className="flex items-center gap-2 text-[0.75rem] uppercase tracking-[0.2em] text-ink-soft">
              <Pin className="size-4 text-mango" /> Address
            </dt>
            <dd className="mt-2 font-display text-3xl leading-tight">
              {site.area}, {site.locality}
              <br />
              {site.city}
            </dd>
          </div>
          <div className="bg-cream p-7">
            <dt className="flex items-center gap-2 text-[0.75rem] uppercase tracking-[0.2em] text-ink-soft">
              <Clock className="size-4 text-mango" /> Opening hours
            </dt>
            <dd className="mt-2 font-display text-3xl leading-tight">{site.hours}</dd>
          </div>
          <div className="bg-cream p-7">
            <dt className="text-[0.75rem] uppercase tracking-[0.2em] text-ink-soft">
              Shop owners
            </dt>
            <dd className="mt-3 space-y-1">
              {site.owners.map((name) => (
                <p key={name} className="font-hand text-3xl leading-tight text-leaf">
                  {name}
                </p>
              ))}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

/* ---------------- Final call to action ---------------- */

export function FinalCta() {
  return (
    <section className="px-5 pb-24">
      <div className="reveal relative mx-auto grid max-w-7xl overflow-hidden rounded-[2.5rem] bg-butter lg:grid-cols-2">
        <div className="relative z-10 p-10 sm:p-16">
          <p className="font-hand text-3xl text-leaf">one last thing&hellip;</p>
          <h2 className="mt-3 font-display text-[clamp(2.6rem,5.5vw,4.8rem)] leading-[0.95]">
            Your fruit bowl is looking a little <span className="wonk italic">empty.</span>
          </h2>
          <p className="mt-6 max-w-md text-lg text-ink/75">
            Fill a basket in under a minute. We&rsquo;ll handle the rest on WhatsApp.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              href="/shop"
              className="group inline-flex h-14 items-center gap-3 rounded-full bg-ink pl-7 pr-2 text-paper transition hover:bg-leaf"
            >
              Shop now
              <span className="grid size-10 place-items-center rounded-full bg-mango text-white transition group-hover:translate-x-1">
                <ArrowRight className="size-[18px]" />
              </span>
            </Link>
            <a
              href={`tel:+${site.whatsapp}`}
              className="inline-flex h-14 items-center rounded-full border border-ink/30 px-6 transition hover:border-ink"
            >
              Call {site.phoneDisplay}
            </a>
          </div>
        </div>
        <div className="relative min-h-80 lg:min-h-full">
          <Image
            src={kiwiImg}
            alt="Slices of kiwi floating on a yellow background"
            fill
            placeholder="blur"
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-[50%_40%]"
          />
        </div>
      </div>
    </section>
  );
}
