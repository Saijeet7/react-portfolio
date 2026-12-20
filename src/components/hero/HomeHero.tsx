import styled from "styled-components";
import profileImage from "@/assets/images/portfolio.webp";
import { profile } from "@/content";
import { RESUME_PDF_PATH } from "@/constants";
import { srcSet } from "@/utils/images";
import {
  ButtonRow,
  MetaList,
  PrimaryLink,
  SecondaryAnchor,
  TextAnchor,
} from "@/components/ui/Primitives";

const Hero = styled.section`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 320px;
  gap: 64px;
  align-items: start;
  padding: 88px 0 80px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    gap: 40px;
    padding: 48px 0 64px;
  }
`;

const Name = styled.p`
  font-size: 0.95rem;
  color: ${({ theme }) => theme.muted};
  margin-bottom: 20px;
`;

const Headline = styled.h1`
  font-size: clamp(2.25rem, 5.2vw, 3.75rem);
  letter-spacing: -0.035em;
  line-height: 1.04;
  max-width: 14ch;
`;

const Intro = styled.p`
  margin-top: 28px;
  max-width: 600px;
  font-size: 1.125rem;
  line-height: 1.7;
  color: ${({ theme }) => theme.fontColorLight};
`;

const Actions = styled(ButtonRow)`
  margin-top: 36px;
  gap: 12px 20px;
`;

const Facts = styled(MetaList)`
  margin-top: 56px;
  max-width: 600px;

  > div {
    grid-template-columns: 110px 1fr;
  }
`;

const Portrait = styled.figure`
  margin: 0;

  img {
    width: 100%;
    aspect-ratio: 4 / 5;
    object-fit: cover;
    object-position: 60% 25%;
    border-radius: 6px;
    background: ${({ theme }) => theme.surfaceElevated};
  }

  @media (max-width: 900px) {
    order: -1;
    max-width: 200px;

    img {
      aspect-ratio: 1;
    }
  }
`;

export const HomeHero = () => (
  <Hero>
    <div>
      <Name>
        {profile.fullName} · {profile.location}
      </Name>
      <Headline>{profile.heroHeadline}</Headline>
      <Intro>{profile.heroIntro}</Intro>
      <Actions>
        <PrimaryLink to="/project">See my work</PrimaryLink>
        <SecondaryAnchor
          href={RESUME_PDF_PATH}
          download="Saijeet-Upadhyay-Resume.pdf"
        >
          Download CV (PDF)
        </SecondaryAnchor>
        <TextAnchor href={`mailto:${profile.email}`}>{profile.email}</TextAnchor>
      </Actions>
      <Facts>
        {profile.facts.map((fact) => (
          <div key={fact.label}>
            <dt>{fact.label}</dt>
            <dd>{fact.value}</dd>
          </div>
        ))}
      </Facts>
    </div>

    <Portrait>
      <img
        src={profileImage}
        srcSet={srcSet("wide", "portfolio")}
        sizes="(max-width: 900px) 200px, 400px"
        alt={`Portrait of ${profile.fullName}`}
        width={640}
        height={800}
        {...{ fetchpriority: "high" }}
      />
    </Portrait>
  </Hero>
);
