import { DocumentHead } from "@/components/seo/DocumentHead";
import {
  ButtonRow,
  PageHeader,
  PrimaryAnchor,
  Prose,
  SecondaryAnchor,
} from "@/components/ui/Primitives";
import { profile } from "@/content";
import { socialLinks } from "@/constants";

const instagram = socialLinks.find((link) => link.icon === "instagram");

export const GymPage = () => (
  <>
    <DocumentHead
      title="Training"
      description="Saijeet Upadhyay has trained for six years and offers custom diet and workout plans. Message on Instagram or by email."
      path="/gym"
    />
    <PageHeader
      kicker="Outside work"
      title="Training"
      lead="I've been training for six years. If you'd like a custom diet and workout plan, send me a message."
    />
    <Prose>
      <p>
        Message me on Instagram or by email with your goals and where you're
        starting from.
      </p>
      <p>This page is for training enquiries only. For web work, see the contact page.</p>
    </Prose>
    <ButtonRow style={{ marginTop: 32 }}>
      {instagram ? (
        <PrimaryAnchor
          href={instagram.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          Message on Instagram
        </PrimaryAnchor>
      ) : null}
      <SecondaryAnchor
        href={`mailto:${profile.email}?subject=${encodeURIComponent(
          "Custom diet and workout plan",
        )}`}
      >
        Email me
      </SecondaryAnchor>
    </ButtonRow>
  </>
);
