import styled from "styled-components";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGithub,
  faInstagram,
  faLinkedin,
  faTwitter,
} from "@fortawesome/free-brands-svg-icons";
import { profile } from "@/content";
import { socialLinks } from "@/constants";

const iconMap = {
  twitter: faTwitter,
  instagram: faInstagram,
  linkedin: faLinkedin,
  github: faGithub,
} as const;

const FooterWrap = styled.footer`
  border-top: 1px solid ${({ theme }) => theme.cardBorder};
  background: ${({ theme }) => theme.glass};
  backdrop-filter: blur(12px);
`;

const Inner = styled.div`
  width: min(1120px, 100%);
  margin: 0 auto;
  padding: 40px 20px 48px;
  display: grid;
  gap: 24px;
`;

const Top = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 20px;
  align-items: flex-start;
`;

const Brand = styled.div`
  font-family: "Futura", sans-serif;
  font-size: 1.4rem;
  font-weight: 700;
  letter-spacing: -0.03em;

  span {
    color: ${({ theme }) => theme.accent};
  }
`;

const Role = styled.p`
  margin-top: 8px;
  font-family: "Manrope", sans-serif;
  color: ${({ theme }) => theme.muted};
  font-weight: 600;
`;

const Meta = styled.div`
  display: grid;
  gap: 8px;
  text-align: right;
  font-family: "Manrope", sans-serif;

  @media (max-width: 640px) {
    text-align: left;
  }

  a {
    color: ${({ theme }) => theme.fontColorLight};
    text-decoration: none;
    font-weight: 600;

    &:hover {
      color: ${({ theme }) => theme.accent};
    }
  }

  p {
    color: ${({ theme }) => theme.muted};
    font-weight: 600;
  }
`;

const Bottom = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 16px;
  align-items: center;
  padding-top: 20px;
  border-top: 1px solid ${({ theme }) => theme.cardBorder};
`;

const Copy = styled.p`
  color: ${({ theme }) => theme.muted};
  font-family: "Manrope", sans-serif;
  font-size: 0.9rem;
  line-height: 1.6;
`;

const Socials = styled.div`
  display: flex;
  gap: 10px;
`;

const Social = styled.a`
  width: 40px;
  height: 40px;
  border-radius: 12px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid ${({ theme }) => theme.cardBorder};
  color: ${({ theme }) => theme.fontColor};
  transition: all 0.2s ease;

  &:hover {
    color: ${({ theme }) => theme.accent};
    border-color: ${({ theme }) => theme.accent};
    background: ${({ theme }) => theme.accentSoft};
  }
`;

export const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <FooterWrap>
      <Inner>
        <Top>
          <div>
            <Brand>
              {profile.firstName}
              <span>.</span>
            </Brand>
            <Role>{profile.heroSubtitle}</Role>
          </div>
          <Meta>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <p>{profile.location}</p>
          </Meta>
        </Top>
        <Bottom>
          <Copy>
            © {year} {profile.fullName}. Designed and built with intention.
          </Copy>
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
        </Bottom>
      </Inner>
    </FooterWrap>
  );
};
