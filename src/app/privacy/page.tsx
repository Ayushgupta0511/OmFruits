import type { Metadata } from "next";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: `How ${site.name} uses your details.`,
};

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-2xl px-5 pb-28 pt-12 sm:pt-16">
      <h1 className="font-display text-[clamp(3rem,8vw,5.5rem)] leading-[0.9]">
        Privacy, <span className="wonk italic text-mango">plainly.</span>
      </h1>
      <div className="mt-10 space-y-6 text-lg leading-relaxed text-ink-soft [&_h2]:mt-10 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:text-ink">
        <p>
          We only ask for what we need to bring fruit to your door: your name, mobile number,
          and, if you choose to share it, your address and map location.
        </p>
        <h2>Where your details go</h2>
        <p>
          When you place an order, your details are sent to us in a WhatsApp message and saved in
          our private order sheet. We use them only to deliver your order and to contact you about
          it. We never sell or share them.
        </p>
        <h2>On your device</h2>
        <p>
          Your basket, your past orders and your address are saved in your browser so the next
          order is quicker. You can remove them any time by clearing your browser data or using
          &ldquo;Clear history&rdquo; on the My orders page.
        </p>
        <h2>Questions or deletion</h2>
        <p>
          Message us on WhatsApp at {site.phoneDisplay} and we&rsquo;ll delete your details from
          our records.
        </p>
      </div>
    </article>
  );
}
