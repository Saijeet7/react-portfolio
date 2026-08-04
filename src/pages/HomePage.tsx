import { DocumentHead } from "@/components/seo/DocumentHead";
import { HomeHero } from "@/components/hero/HomeHero";
import { personJsonLd, websiteJsonLd } from "@/utils/seo";

export const HomePage = () => (
  <>
    <DocumentHead path="/" jsonLd={[personJsonLd(), websiteJsonLd()]} />
    <HomeHero />
  </>
);
