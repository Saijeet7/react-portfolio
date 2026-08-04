import { DocumentHead } from "@/components/seo/DocumentHead";
import { IntroText } from "@/components/content/IntroText";
import { SectionTitle } from "@/components/content/SectionTitle";
import { BodyCopy } from "@/components/content/BodyCopy";
import { profile } from "@/content";

export const AboutPage = () => (
  <>
    <DocumentHead
      title="About"
      description="About Saijeet Upadhyay — frontend developer, UI craftsman, and project lead based in Kathmandu, Nepal."
      path="/about"
    />
    <IntroText text={profile.tagline} />
    <SectionTitle title={profile.aboutTitle} />
    <BodyCopy description={profile.aboutDescription} />
  </>
);
