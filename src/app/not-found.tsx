import Link from "next/link";
import { FruitArt } from "@/components/fruit-art";
import { ArrowRight } from "@/components/icons";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-5 py-28 text-center">
      <div className="relative h-32 w-48">
        <FruitArt kind="banana" className="fruit absolute left-0 top-4 w-28" style={{ ["--r" as string]: "-20deg" }} />
        <FruitArt kind="apple" className="fruit absolute right-0 top-0 w-20" style={{ ["--anim" as string]: "drift-b", ["--r" as string]: "8deg" }} />
      </div>
      <h1 className="mt-8 font-display text-6xl">
        Oops, <span className="wonk italic text-mango">rolled away.</span>
      </h1>
      <p className="mt-4 text-lg text-ink-soft">This page doesn&rsquo;t exist. The fruit does, though.</p>
      <Link href="/shop" className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-paper hover:bg-leaf">
        Go to the market <ArrowRight className="size-4" />
      </Link>
    </div>
  );
}
