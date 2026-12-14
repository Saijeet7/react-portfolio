import styled from "styled-components";
import { DocumentHead } from "@/components/seo/DocumentHead";
import {
  ButtonRow,
  PageHeader,
  Prose,
  SecondaryAnchor,
  SecondaryLink,
  Section,
  SectionHeading,
} from "@/components/ui/Primitives";
import { profile, skills } from "@/content";
import { RESUME_PDF_PATH } from "@/constants";
import { breadcrumbJsonLd, personJsonLd } from "@/utils/seo";

const SkillColumns = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 32px;

  h3 {
    font-size: 0.9rem;
    font-weight: 600;
    color: ${({ theme }) => theme.muted};
    margin-bottom: 12px;
  }

  li {
    font-size: 0.975rem;
    line-height: 1.9;
  }

  @media (max-width: 860px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

export const AboutPage = () => (
  <>
    <DocumentHead
      title="About"
      description="About Saijeet Upadhyay, frontend developer and project lead in Kathmandu. At Last Door since 2022, building and leading websites for travel, education and agency clients."
      path="/about"
      jsonLd={[
        personJsonLd(),
        breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ]),
      ]}
    />
    <PageHeader
      kicker="About"
      title="Frontend developer in Kathmandu."
      lead={profile.aboutIntro}
    />

    <Prose>
      {profile.aboutBody.map((paragraph) => (
        <p key={paragraph.slice(0, 40)}>{paragraph}</p>
      ))}
    </Prose>

    <ButtonRow style={{ marginTop: 36 }}>
      <SecondaryLink to="/resume">View resume</SecondaryLink>
      <SecondaryAnchor
        href={RESUME_PDF_PATH}
        download="Saijeet-Upadhyay-Resume.pdf"
      >
        Download CV (PDF)
      </SecondaryAnchor>
    </ButtonRow>

    <Section aria-labelledby="tools-heading" style={{ marginTop: 80 }}>
      <SectionHeading id="tools-heading" title="What I work with" />
      <SkillColumns>
        {skills.map((group) => (
          <div key={group.label}>
            <h3>{group.label}</h3>
            <ul>
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </SkillColumns>
    </Section>
  </>
);
