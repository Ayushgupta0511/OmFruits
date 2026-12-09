import Image from "next/image";
import Link from "next/link";
import { mapsLink, site, whatsappLink } from "@/config/site";
import { FruitArt } from "./fruit-art";
import { GitHub, LinkedIn, Message, WhatsApp } from "./icons";
import logo from "../../public/images/logo-sm.webp";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink pb-[env(safe-area-inset-bottom)] text-paper max-sm:pb-24">
      <div className="mx-auto max-w-7xl px-5 pt-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="inline-block rounded-[1.75rem] bg-paper p-4">
              <Image
                src={logo}
                alt="Om Fruits: fresh, healthy, natural"
                quality={75}
                sizes="160px"
                className="h-28 w-auto"
              />
            </div>
            <p className="mt-8 font-display text-4xl leading-tight">
              Good fruit, <span className="wonk italic text-butter">every morning.</span>
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={whatsappLink("Hi Om Fruits!")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-3 rounded-full bg-[#1f8f4e] px-6 py-3 transition hover:bg-[#177540]"
              >
                <WhatsApp /> Chat on WhatsApp
              </a>
              <a
                href={site.feedbackUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-3 rounded-full border border-paper/30 px-6 py-3 transition hover:border-butter hover:text-butter"
              >
                <Message /> Give feedback
              </a>
            </div>
            <p className="mt-4 max-w-sm text-sm text-paper/60">
              Did something feel confusing on the website? A one-minute note from you helps us
              make it better.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 md:col-span-7">
            <div>
              <h3 className="text-xs uppercase tracking-[0.2em] text-paper/50">Shop</h3>
              <ul className="mt-4 space-y-2.5">
                <li><Link className="hover:text-butter" href="/shop">All fruit</Link></li>
                <li><Link className="hover:text-butter" href="/orders">My orders</Link></li>
                <li><Link className="hover:text-butter" href="/#delivery">Delivery area</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-xs uppercase tracking-[0.2em] text-paper/50">Talk to us</h3>
              <ul className="mt-4 space-y-2.5">
                <li><a className="inline-block py-1 hover:text-butter" href={`tel:+${site.whatsapp}`}>{site.phoneDisplay}</a></li>
                <li className="text-paper/70">{site.address}</li>
                <li>
                  <a
                    className="inline-block py-1 text-paper/70 underline underline-offset-4 hover:text-butter"
                    href={mapsLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open in Maps
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-xs uppercase tracking-[0.2em] text-paper/50">Hours</h3>
              <p className="mt-4 text-paper/70">{site.hours}</p>
              <h3 className="mt-6 text-xs uppercase tracking-[0.2em] text-paper/50">Owners</h3>
              <ul className="mt-4 space-y-1 text-paper/70">
                {site.owners.map((name) => (
                  <li key={name}>{name}</li>
                ))}
              </ul>
              <Link className="mt-2 inline-block py-3 text-sm text-paper/60 underline underline-offset-4 hover:text-butter" href="/privacy">
                Privacy
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-6 rounded-[2rem] border border-paper/15 bg-paper/[0.04] p-6 sm:p-8">
          <div>
            <p className="font-hand text-2xl text-butter">Meet the Developer</p>
            <p className="mt-1 font-display text-3xl leading-tight">{site.developer.name}</p>
            <p className="mt-1 text-sm text-paper/60">Built this website for Om Fruits.</p>
          </div>
          <div className="flex items-center gap-3">
            <a
              href={site.developer.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${site.developer.name} on LinkedIn`}
              className="grid size-14 place-items-center rounded-full border border-paper/25 transition hover:-translate-y-1 hover:border-butter hover:bg-butter hover:text-ink"
            >
              <LinkedIn className="size-6" />
            </a>
            <a
              href={site.developer.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${site.developer.name} on GitHub`}
              className="grid size-14 place-items-center rounded-full border border-paper/25 transition hover:-translate-y-1 hover:border-butter hover:bg-butter hover:text-ink"
            >
              <GitHub className="size-6" />
            </a>
          </div>
        </div>

        <div className="relative mt-10 flex items-end justify-between gap-6 border-t border-paper/15 pb-6 pt-6 text-sm text-paper/50">
          <p>© {site.name}. Packed with care.</p>
          <p className="hidden sm:block">Prices include taxes</p>
        </div>
      </div>

      <div aria-hidden className="pointer-events-none relative -mb-[0.18em] select-none px-3 text-center font-display leading-[0.78] text-paper/[0.07]">
        <span className="text-[25vw] tracking-[-0.06em]">
          <span className="wonk italic">Om</span>Fruits
        </span>
        <FruitArt kind="cherry" className="absolute left-[6%] top-[4%] w-[7vw] opacity-80" />
      </div>
    </footer>
  );
}
