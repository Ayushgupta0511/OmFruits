import { Hero } from "@/components/home/hero";
import { site } from "@/config/site";
import {
  Delivery,
  FeaturedBasket,
  FinalCta,
  HowItWorks,
  Marquee,
  Reviews,
  Statement,
  VisitUs,
} from "@/components/home/sections";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FruitShop",
  name: site.name,
  description: site.description,
  url: site.url,
  telephone: `+${site.whatsapp}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: `${site.area}, ${site.locality}`,
    addressRegion: site.state,
    addressCountry: "IN",
  },
  employee: site.owners.map((name) => ({ "@type": "Person", name })),
};

export default function Home() {
  return (
    <>
      {/* Structured data for search engines. "<" is escaped so it can't close the tag. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Hero />
      <Marquee />
      <FeaturedBasket />
      <HowItWorks />
      <Statement />
      <Reviews />
      <Delivery />
      <VisitUs />
      <FinalCta />
    </>
  );
}
