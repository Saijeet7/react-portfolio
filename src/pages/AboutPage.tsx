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
import profileImage from "@/assets/images/portfolio.webp";
import { srcSet } from "@/utils/images";
import { profile, skills } from "@/content";
import { RESUME_PDF_PATH } from "@/constants";
import { breadcrumbJsonLd, personJsonLd } from "@/utils/seo";

const SkillColumns = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 56px 40px;

  > div {
    padding-top: 20px;
    border-top: 1px solid ${({ theme }) => theme.fontColor};
  }

  h3 {
    font-size: 1.125rem;
    margin-bottom: 16px;
  }

  li {
    line-height: 1.95;
    color: ${({ theme }) => theme.fontColorLight};
  }

  @media (max-width: 960px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

const Story = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
  gap: 48px 80px;
  align-items: start;

  img {
    position: sticky;
    top: 104px;
    width: 100%;
    aspect-ratio: 4 / 5;
    object-fit: cover;
    object-position: 42% 50%;
    border-radius: 24px;
    background: ${({ theme }) => theme.surfaceElevated};
  }

  @media (max-width: 900px) {
    grid-template-columns: 1fr;

    img {
      position: static;
      order: -1;
      aspect-ratio: 5 / 4;
      object-position: 50% 15%;
      border-radius: 16px;
    }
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
    <PageHeader title="Frontend developer in Kathmandu." lead={profile.aboutIntro} />

    <Story>
      <div>
        <Prose>
          {profile.aboutBody.map((paragraph) => (
            <p key={paragraph.slice(0, 40)}>{paragraph}</p>
          ))}
        </Prose>

        <ButtonRow style={{ marginTop: 36 }}>
          <SecondaryLink to="/resume">View resume</SecondaryLink>
          <SecondaryAnchor href={RESUME_PDF_PATH} download="Saijeet-Upadhyay-Resume.pdf">
            Download CV (PDF)
          </SecondaryAnchor>
        </ButtonRow>
      </div>
      <img
        src={profileImage}
        srcSet={srcSet("wide", "portfolio")}
        sizes="(max-width: 900px) calc(100vw - 40px), 480px"
        alt={`Portrait of ${profile.fullName}`}
        width={800}
        height={1000}
      />
    </Story>

    <Section aria-labelledby="tools-heading" style={{ marginTop: 48 }}>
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
