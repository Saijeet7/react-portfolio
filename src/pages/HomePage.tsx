import styled from "styled-components";
import { DocumentHead } from "@/components/seo/DocumentHead";
import { HomeHero } from "@/components/hero/HomeHero";
import { ProjectStrip } from "@/components/projects/ProjectStrip";
import { ArrowIcon } from "@/components/ui/Icons";
import { ProjectList } from "@/components/projects/ProjectList";
import {
  Section,
  SectionHeading,
  SecondaryAnchor,
  TextLink,
} from "@/components/ui/Primitives";
import {
  experience,
  homeProjects,
  otherClientProjects,
  productProjects,
  profile,
} from "@/content";
import { socialLinks } from "@/constants";
import { personJsonLd, websiteJsonLd } from "@/utils/seo";

const Timeline = styled.ol`
  border-top: 1px solid ${({ theme }) => theme.cardBorder};

  li {
    display: grid;
    grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
    gap: 40px;
    padding: 26px 0;
    border-bottom: 1px solid ${({ theme }) => theme.cardBorder};
  }

  .period {
    color: ${({ theme }) => theme.muted};
  }

  .title {
    font-size: 1.25rem;
    font-weight: 500;
    letter-spacing: -0.02em;
  }

  .company {
    color: ${({ theme }) => theme.fontColorLight};
    margin-top: 4px;
  }

  @media (max-width: 560px) {
    li {
      grid-template-columns: 1fr;
      gap: 4px;
    }
  }
`;

/** A dark band from edge to edge, in both themes. */
const AiBand = styled.section`
  width: 100vw;
  margin: 72px calc(50% - 50vw);
  padding: 120px max(32px, calc(50vw - 612px));
  background: ${({ theme }) => theme.band};
  color: ${({ theme }) => theme.bandText};

  h2 {
    color: ${({ theme }) => theme.bandMuted};
    font-size: 1.125rem;
    letter-spacing: -0.01em;
  }

  .statement {
    max-width: 21em;
    margin: 24px 0 96px;
    font-size: clamp(1.75rem, 4.2vw, 3.5rem);
    font-weight: 500;
    letter-spacing: -0.04em;
    line-height: 1.12;
    text-wrap: balance;
  }

  li {
    display: grid;
    grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
    gap: 8px 40px;
    align-items: center;
    padding: 28px 0;
    border-top: 1px solid ${({ theme }) => theme.bandLine};
    transition: padding 0.35s cubic-bezier(0.2, 0.7, 0.2, 1);
  }

  li:hover {
    padding-left: 20px;
  }

  h3 {
    font-size: clamp(1.75rem, 3.4vw, 2.75rem);
    letter-spacing: -0.04em;
  }

  li p {
    color: ${({ theme }) => theme.bandMuted};
    line-height: 1.6;
  }

  @media (max-width: 720px) {
    margin-block: 44px;
    padding: 72px 20px;

    .statement {
      margin-bottom: 52px;
    }

    li {
      grid-template-columns: 1fr;
      padding: 22px 0;
    }

    li:hover {
      padding-left: 0;
    }
  }
`;

const Contact = styled.div`
  padding-top: 24px;

  p {
    max-width: 560px;
    font-size: 1.1875rem;
    line-height: 1.6;
    color: ${({ theme }) => theme.fontColorLight};
  }

  .email {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    margin: 48px 0 32px;
    padding-bottom: 28px;
    border-bottom: 2px solid ${({ theme }) => theme.fontColor};
    font-size: clamp(1.55rem, 7vw, 5.75rem);
    font-weight: 500;
    letter-spacing: -0.055em;
    line-height: 1.1;
    text-decoration: none;
  }

  .email svg {
    flex: none;
    width: 0.7em;
    height: 0.7em;
    transition: transform 0.35s cubic-bezier(0.2, 0.7, 0.2, 1);
  }

  .email:hover svg {
    transform: translate(0.08em, -0.08em);
  }

  @media (max-width: 720px) {
    .email {
      margin: 32px 0 24px;
      padding-bottom: 18px;
    }
  }
`;

const linkedIn = socialLinks.find((link) => link.icon === "linkedin");

export const HomePage = () => (
  <>
    <DocumentHead path="/" jsonLd={[personJsonLd(), websiteJsonLd()]} />
    <HomeHero />
    <ProjectStrip projects={otherClientProjects} />

    <Section aria-labelledby="work-heading">
      <SectionHeading
        id="work-heading"
        title="Selected work"
        action={
          <TextLink to="/project" viewTransition>
            All projects
          </TextLink>
        }
      />
      <ProjectList projects={homeProjects} lead />
    </Section>

    <Section aria-labelledby="products-heading">
      <SectionHeading id="products-heading" title="My own products" />
      <ProjectList projects={productProjects} />
    </Section>

    <AiBand aria-labelledby="ai-heading">
      <h2 id="ai-heading">Working with AI</h2>
      <p className="statement">{profile.aiIntro}</p>
      <ul>
        {profile.aiTools.map((tool) => (
          <li key={tool.name}>
            <h3>{tool.name}</h3>
            <p>{tool.use}</p>
          </li>
        ))}
      </ul>
    </AiBand>

    <Section aria-labelledby="experience-heading">
      <SectionHeading
        id="experience-heading"
        title="Experience"
        action={
          <TextLink to="/resume" viewTransition>
            Full resume
          </TextLink>
        }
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
      <Contact>
        <SectionHeading id="contact-heading" title="Get in touch" />
        <p>
          If you need a website, app or product built, or someone to own the delivery from
          scope to launch, send me a note. Email is the quickest way to reach me.
        </p>
        <a className="email" href={`mailto:${profile.email}`}>
          {profile.email}
          <ArrowIcon out />
        </a>
        {linkedIn ? (
          <SecondaryAnchor href={linkedIn.href} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </SecondaryAnchor>
        ) : null}
      </Contact>
    </Section>
  </>
);
