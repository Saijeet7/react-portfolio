import styled from "styled-components";
import profileImage from "@/assets/images/portfolio.webp";
import { profile } from "@/content";
import { RESUME_PDF_PATH } from "@/constants";
import { srcSet } from "@/utils/images";
import { ButtonRow, PrimaryLink, SecondaryAnchor } from "@/components/ui/Primitives";

const Hero = styled.section`
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
  gap: 40px 64px;
  padding: 40px 0 72px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    padding: 32px 0 44px;
  }
`;

const Words = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 48px;
  padding: 24px 0 8px;

  @media (max-width: 900px) {
    gap: 28px;
    padding: 0;
  }
`;

const Headline = styled.h1`
  font-size: clamp(2.9rem, 7.2vw, 6.5rem);
  letter-spacing: -0.05em;
  word-spacing: 0.04em;
  line-height: 0.96;
`;

const Portrait = styled.img`
  width: 100%;
  height: 100%;
  min-height: 620px;
  object-fit: cover;
  object-position: 42% 50%;
  border-radius: 24px;
  background: ${({ theme }) => theme.surfaceElevated};

  @media (max-width: 900px) {
    min-height: 0;
    height: auto;
    aspect-ratio: 5 / 4;
    object-position: 50% 15%;
    border-radius: 16px;
  }
`;

const Intro = styled.p`
  max-width: 600px;
  font-size: 1.125rem;
  line-height: 1.6;
  color: ${({ theme }) => theme.fontColorLight};
`;

const Actions = styled(ButtonRow)`
  margin-top: 32px;
  gap: 12px;
`;

export const HomeHero = () => (
  <Hero>
    <Words>
      <Headline>{profile.heroHeadline}</Headline>
      <div>
        <Intro>{profile.heroIntro}</Intro>
        <Actions>
          <PrimaryLink to="/project" viewTransition>
            See my work
          </PrimaryLink>
          <SecondaryAnchor href={RESUME_PDF_PATH} download="Saijeet-Upadhyay-Resume.pdf">
            Download CV (PDF)
          </SecondaryAnchor>
        </Actions>
      </div>
    </Words>
    <Portrait
      src={profileImage}
      srcSet={srcSet("wide", "portfolio")}
      sizes="(max-width: 900px) calc(100vw - 40px), 620px"
      alt={`Portrait of ${profile.fullName}`}
      width={800}
      height={1000}
    />
  </Hero>
);
