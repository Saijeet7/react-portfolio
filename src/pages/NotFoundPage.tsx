import { DocumentHead } from "@/components/seo/DocumentHead";
import {
  ButtonRow,
  PageHeader,
  PrimaryLink,
  SecondaryLink,
} from "@/components/ui/Primitives";

export const NotFoundPage = () => (
  <>
    <DocumentHead
      title="Page not found"
      description="This page doesn't exist."
      path="/404"
      noIndex
    />
    <PageHeader
      kicker="404"
      title="This page doesn't exist"
      lead="The link may be old, or the page may have moved."
    >
      <ButtonRow style={{ marginTop: 28 }}>
        <PrimaryLink to="/">Go home</PrimaryLink>
        <SecondaryLink to="/project">See my work</SecondaryLink>
      </ButtonRow>
    </PageHeader>
  </>
);
