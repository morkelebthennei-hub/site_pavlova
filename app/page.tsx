import type { Metadata } from "next";

import { SectionDivider } from "@/components/brand/section-divider";
import { AboutHero } from "@/components/sections/about-hero";
import { Highlights } from "@/components/sections/highlights";
import { Services } from "@/components/sections/services";
import { PortfolioPreview } from "@/components/sections/portfolio-preview";
import { ReviewsPreview } from "@/components/sections/reviews-preview";
import { Contacts } from "@/components/sections/contacts";
import { siteConfig } from "@/lib/site-config";
import contacts from "@/content/contacts.json";

export const metadata: Metadata = {
  verification: {
    yandex: "cf777a23ff2ff53f",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteConfig.url}/#organization`,
      name: siteConfig.name,
      url: siteConfig.url,
      description: siteConfig.description,
      founder: { "@id": `${siteConfig.url}/#person` },
      sameAs: [contacts.vk.url, contacts.telegram.url, contacts.instagram.url],
    },
    {
      "@type": "Person",
      "@id": `${siteConfig.url}/#person`,
      name: siteConfig.author,
      jobTitle: "Художник-витражист",
      url: siteConfig.url,
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AboutHero />
      <SectionDivider />
      <PortfolioPreview />
      <SectionDivider />
      <Highlights />
      <SectionDivider />
      <Services />
      <SectionDivider />
      <ReviewsPreview />
      <SectionDivider />
      <Contacts />
    </>
  );
}
