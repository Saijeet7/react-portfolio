import styled from "styled-components";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGithub,
  faInstagram,
  faLinkedin,
  faTwitter,
} from "@fortawesome/free-brands-svg-icons";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import profileImage from "@/assets/images/portfolio.webp";
import { profile } from "@/content";
import { RESUME_PDF_PATH, socialLinks } from "@/constants";

const iconMap = {
  twitter: faTwitter,
  instagram: faInstagram,
  linkedin: faLinkedin,
  github: faGithub,
} as const;

const Hero = styled.section`
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  gap: 56px;
  align-items: center;
  padding: 56px 0 72px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    gap: 36px;
    padding: 36px 0 56px;
  }
`;

const Eyebrow = styled.p`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-family: "Manrope", sans-serif;
  font-size: 0.82rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.accent};
  margin-bottom: 18px;
`;

const Title = styled.h1`
  font-family: "Futura", sans-serif;
  font-size: clamp(2.6rem, 6vw, 4.4rem);
  font-weight: 700;
  letter-spacing: -0.05em;
  line-height: 0.98;
  margin-bottom: 14px;
  color: ${({ theme }) => theme.fontColor};
`;

const Role = styled.p`
  font-family: "Manrope", sans-serif;
  font-size: clamp(1.05rem, 2vw, 1.25rem);
  font-weight: 600;
  color: ${({ theme }) => theme.fontColorLight};
  margin-bottom: 22px;
`;

const Lead = styled.p`
  font-family: "Manrope", sans-serif;
  font-size: clamp(1.05rem, 1.8vw, 1.2rem);
  line-height: 1.65;
  color: ${({ theme }) => theme.fontColorLight};
  max-width: 540px;
  margin-bottom: 28px;
`;

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 28px;
`;

const Primary = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  color: #fff;
  font-family: "Manrope", sans-serif;
  font-size: 0.9rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  padding: 14px 22px;
  border-radius: 14px;
  background: linear-gradient(135deg, ${({ theme }) => theme.accent}, #ff8f3c);
  box-shadow: 0 12px 28px ${({ theme }) => theme.accentSoft};
  transition: transform 0.2s ease;

  &:hover {
    transform: translateY(-2px);
  }
`;

const Secondary = styled.a`
  display: inline-flex;
  align-items: center;
  text-decoration: none;
  color: ${({ theme }) => theme.fontColor};
  font-family: "Manrope", sans-serif;
  font-size: 0.9rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  padding: 14px 22px;
  border-radius: 14px;
  border: 1px solid ${({ theme }) => theme.cardBorder};
  background: ${({ theme }) => theme.surface};
  transition: all 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.accent};
    color: ${({ theme }) => theme.accent};
  }
`;

const Meta = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 18px 28px;
  align-items: center;
`;

const MetaLink = styled.a`
  color: ${({ theme }) => theme.muted};
  text-decoration: none;
  font-family: "Manrope", sans-serif;
  font-weight: 600;
  font-size: 0.95rem;

  &:hover {
    color: ${({ theme }) => theme.accent};
  }
`;

const MetaNote = styled.span`
  color: ${({ theme }) => theme.muted};
  font-family: "Manrope", sans-serif;
  font-weight: 600;
  font-size: 0.95rem;
`;

const Socials = styled.div`
  display: flex;
  gap: 10px;
`;

const Social = styled.a`
  width: 42px;
  height: 42px;
  border-radius: 12px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid ${({ theme }) => theme.cardBorder};
  background: ${({ theme }) => theme.surface};
  color: ${({ theme }) => theme.fontColor};
  transition: all 0.2s ease;

  &:hover {
    color: ${({ theme }) => theme.accent};
    border-color: ${({ theme }) => theme.accent};
    background: ${({ theme }) => theme.accentSoft};
  }
`;

const Media = styled(motion.div)`
  position: relative;
  border-radius: 28px;
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.cardBorder};
  box-shadow: ${({ theme }) => theme.shadow};
  background: ${({ theme }) => theme.surface};

  img {
    width: 100%;
    aspect-ratio: 5 / 4;
    object-fit: cover;
    object-position: center 28%;
    display: block;
  }

  &::after {
    content: "";
    position: absolute;
    inset: auto 0 0 0;
    height: 28%;
    background: linear-gradient(transparent, rgba(0, 0, 0, 0.4));
    pointer-events: none;
  }

  @media (max-width: 900px) {
    max-width: 420px;
    margin: 0 auto;
    order: -1;
  }
`;

const FloatBadge = styled.div`
  position: absolute;
  left: 18px;
  bottom: 18px;
  z-index: 1;
  padding: 12px 16px;
  border-radius: 14px;
  background: ${({ theme }) => theme.glass};
  backdrop-filter: blur(12px);
  border: 1px solid ${({ theme }) => theme.cardBorder};
  font-family: "Manrope", sans-serif;
  font-size: 0.85rem;
  font-weight: 700;
  color: #fff;

  span {
    display: block;
    font-size: 0.72rem;
    font-weight: 600;
    opacity: 0.75;
    margin-bottom: 2px;
    text-transform: uppercase;
    letter-spacing: 0.06em;
  }
`;

export const HomeHero = () => (
  <Hero>
    <div>
      <Eyebrow>Senior frontend · UI · Project leadership</Eyebrow>
      <Title>{profile.heroTitle}</Title>
      <Role>{profile.heroSubtitle}</Role>
      <Lead>{profile.heroDescription}</Lead>
      <Actions>
        <Primary to="/project">
          View projects
          <FontAwesomeIcon icon={faArrowRight} />
        </Primary>
        <Secondary
          href={RESUME_PDF_PATH}
          download="Saijeet-Upadhyay-Resume.pdf"
          aria-label="Download resume PDF"
        >
          Download CV
        </Secondary>
      </Actions>
      <Meta>
        <MetaLink href={`mailto:${profile.email}`}>{profile.email}</MetaLink>
        <MetaNote>{profile.location}</MetaNote>
        <Socials>
          {socialLinks.map((link) => (
            <Social
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.label}
            >
              <FontAwesomeIcon icon={iconMap[link.icon]} />
            </Social>
          ))}
        </Socials>
      </Meta>
    </div>

    <Media
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <img
        src={profileImage}
        alt={`${profile.fullName} professional portrait`}
        width={1024}
        height={819}
        fetchPriority="high"
      />
      <FloatBadge>
        <span>Focus</span>
        Senior Frontend · Lead
      </FloatBadge>
    </Media>
  </Hero>
);
