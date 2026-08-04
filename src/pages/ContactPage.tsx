import styled from "styled-components";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGithub,
  faInstagram,
  faLinkedin,
  faTwitter,
} from "@fortawesome/free-brands-svg-icons";
import { faEnvelope, faLocationDot } from "@fortawesome/free-solid-svg-icons";
import { DocumentHead } from "@/components/seo/DocumentHead";
import { IntroText } from "@/components/content/IntroText";
import { SectionTitle } from "@/components/content/SectionTitle";
import { profile } from "@/content";
import { socialLinks } from "@/constants";

const iconMap = {
  twitter: faTwitter,
  instagram: faInstagram,
  linkedin: faLinkedin,
  github: faGithub,
} as const;

const Panel = styled.div`
  display: grid;
  gap: 18px;
  max-width: 560px;
  margin-top: 8px;
`;

const Card = styled.a`
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 16px 18px;
  border-radius: 14px;
  border: 1px solid ${({ theme }) => theme.cardBorder};
  background: ${({ theme }) => theme.surface};
  text-decoration: none;
  color: ${({ theme }) => theme.fontColor};
  font-family: "Manrope", sans-serif;
  font-weight: 600;
  transition: all 0.2s ease;

  svg {
    color: ${({ theme }) => theme.accent};
  }

  &:hover {
    border-color: ${({ theme }) => theme.accent};
    background: ${({ theme }) => theme.accentSoft};
  }
`;

const Meta = styled.p`
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 16px 18px;
  border-radius: 14px;
  border: 1px solid ${({ theme }) => theme.cardBorder};
  background: ${({ theme }) => theme.surface};
  font-family: "Manrope", sans-serif;
  font-weight: 600;
  color: ${({ theme }) => theme.fontColorLight};

  svg {
    color: ${({ theme }) => theme.accent};
  }
`;

const Socials = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 6px;
`;

const Social = styled.a`
  width: 44px;
  height: 44px;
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

export const ContactPage = () => (
  <>
    <DocumentHead
      title="Contact"
      description="Contact Saijeet Upadhyay for frontend development, UI work, project leadership, or collaboration."
      path="/contact"
    />
    <IntroText text={profile.tagline} />
    <SectionTitle
      title={profile.contactTitle}
      subtitle="Reach out by email or social — no form needed."
    />
    <Panel>
      <Card href={`mailto:${profile.email}`}>
        <FontAwesomeIcon icon={faEnvelope} />
        {profile.email}
      </Card>
      <Meta>
        <FontAwesomeIcon icon={faLocationDot} />
        {profile.location}
      </Meta>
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
    </Panel>
  </>
);
