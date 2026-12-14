import styled from "styled-components";
import { DocumentHead } from "@/components/seo/DocumentHead";
import { HomeHero } from "@/components/hero/HomeHero";
import { ProjectRow } from "@/components/projects/ProjectRow";
import {
  ButtonRow,
  PrimaryAnchor,
  Section,
  SectionHeading,
  SecondaryAnchor,
  TextLink,
} from "@/components/ui/Primitives";
import { experience, homeProjects, profile } from "@/content";
import { socialLinks } from "@/constants";
import { personJsonLd, websiteJsonLd } from "@/utils/seo";

const Timeline = styled.ol`
  border-top: 1px solid ${({ theme }) => theme.cardBorder};

  li {
    display: grid;
    grid-template-columns: 180px minmax(0, 1fr);
    gap: 24px;
    padding: 18px 0;
    border-bottom: 1px solid ${({ theme }) => theme.cardBorder};
  }

  .period {
    color: ${({ theme }) => theme.muted};
    font-size: 0.925rem;
  }

  .title {
    font-weight: 600;
  }

  .company {
    color: ${({ theme }) => theme.fontColorLight};
    font-size: 0.95rem;
  }

  @media (max-width: 560px) {
    li {
      grid-template-columns: 1fr;
      gap: 4px;
    }
  }
`;

const ContactBlock = styled.div`
  max-width: 640px;

  h2 {
    font-size: clamp(1.6rem, 3.2vw, 2.2rem);
    letter-spacing: -0.03em;
  }

  p {
    margin: 16px 0 28px;
    font-size: 1.075rem;
    line-height: 1.7;
    color: ${({ theme }) => theme.fontColorLight};
  }
`;

const linkedIn = socialLinks.find((link) => link.icon === "linkedin");

export const HomePage = () => (
  <>
    <DocumentHead path="/" jsonLd={[personJsonLd(), websiteJsonLd()]} />
    <HomeHero />

    <Section aria-labelledby="work-heading">
      <SectionHeading
        id="work-heading"
        title="Selected work"
        action={<TextLink to="/project">All projects</TextLink>}
      />
      <div>
        {homeProjects.map((project) => (
          <ProjectRow key={project.id} project={project} />
        ))}
      </div>
    </Section>

    <Section aria-labelledby="experience-heading">
      <SectionHeading
        id="experience-heading"
        title="Experience"
        action={<TextLink to="/resume">Full resume</TextLink>}
      />
      <Timeline>
        {experience.map((item) => (
          <li key={`${item.title}-${item.period}`}>
            <span className="period">{item.period}</span>
            <div>
              <div className="title">{item.title}</div>
              <div className="company">
                {item.company} · {item.type}
              </div>
            </div>
          </li>
        ))}
      </Timeline>
    </Section>

    <Section aria-labelledby="contact-heading">
      <ContactBlock>
        <h2 id="contact-heading">Get in touch</h2>
        <p>
          If you need a site built, or someone to own the delivery from scope
          to launch, send me a note. Email is the quickest way to reach me.
        </p>
        <ButtonRow>
          <PrimaryAnchor href={`mailto:${profile.email}`}>
            Email me
          </PrimaryAnchor>
          {linkedIn ? (
            <SecondaryAnchor
              href={linkedIn.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </SecondaryAnchor>
          ) : null}
        </ButtonRow>
      </ContactBlock>
    </Section>
  </>
);
