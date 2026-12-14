import styled from "styled-components";
import { Link } from "react-router-dom";
import { profile } from "@/content";
import { socialLinks } from "@/constants";

const FooterWrap = styled.footer`
  border-top: 1px solid ${({ theme }) => theme.cardBorder};
`;

const Inner = styled.div`
  width: min(1080px, 100%);
  margin: 0 auto;
  padding: 40px 24px 48px;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 24px 48px;
  font-size: 0.9rem;
  color: ${({ theme }) => theme.muted};

  @media (max-width: 520px) {
    padding: 32px 20px 40px;
  }
`;

const Links = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 8px 24px;

  a {
    color: ${({ theme }) => theme.fontColorLight};
    text-decoration: none;

    &:hover {
      color: ${({ theme }) => theme.fontColor};
    }
  }
`;

export const Footer = () => (
  <FooterWrap>
    <Inner>
      <p>
        © {new Date().getFullYear()} {profile.fullName} · {profile.location}
      </p>
      <Links>
        <li>
          <a href={`mailto:${profile.email}`}>Email</a>
        </li>
        {socialLinks.map((link) => (
          <li key={link.label}>
            <a href={link.href} target="_blank" rel="noopener noreferrer me">
              {link.label}
            </a>
          </li>
        ))}
        <li>
          <Link to="/gym">Training</Link>
        </li>
      </Links>
    </Inner>
  </FooterWrap>
);
