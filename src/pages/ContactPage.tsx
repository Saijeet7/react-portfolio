import styled from "styled-components";
import { DocumentHead } from "@/components/seo/DocumentHead";
import { PageHeader } from "@/components/ui/Primitives";
import { profile } from "@/content";
import { socialLinks } from "@/constants";
import { breadcrumbJsonLd } from "@/utils/seo";

const List = styled.ul`
  max-width: 660px;
  border-top: 1px solid ${({ theme }) => theme.cardBorder};

  li {
    border-bottom: 1px solid ${({ theme }) => theme.cardBorder};
  }

  a,
  div {
    display: grid;
    grid-template-columns: 140px minmax(0, 1fr) auto;
    gap: 16px;
    align-items: baseline;
    padding: 18px 0;
    text-decoration: none;
    color: inherit;
  }

  span.label {
    color: ${({ theme }) => theme.muted};
    font-size: 0.925rem;
  }

  span.value {
    font-size: 1.05rem;
    font-weight: 500;
    overflow-wrap: anywhere;
  }

  span.arrow {
    color: ${({ theme }) => theme.muted};
  }

  a:hover span.value,
  a:hover span.arrow {
    color: ${({ theme }) => theme.accent};
  }

  @media (max-width: 520px) {
    a,
    div {
      grid-template-columns: 1fr auto;
    }

    span.label {
      grid-column: 1 / -1;
    }
  }
`;

export const ContactPage = () => (
  <>
    <DocumentHead
      title="Contact"
      description="Contact Saijeet Upadhyay, frontend developer and project lead in Kathmandu, about website builds, WordPress work or project leadership."
      path="/contact"
      jsonLd={breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Contact", path: "/contact" },
      ])}
    />
    <PageHeader
      kicker="Contact"
      title="Get in touch"
      lead="Email is the best way to reach me. A few lines about the project and your timeline is plenty to start with."
    />

    <List>
      <li>
        <a href={`mailto:${profile.email}`}>
          <span className="label">Email</span>
          <span className="value">{profile.email}</span>
          <span className="arrow">→</span>
        </a>
      </li>
      {socialLinks.map((link) => (
        <li key={link.label}>
          <a href={link.href} target="_blank" rel="noopener noreferrer me">
            <span className="label">{link.label}</span>
            <span className="value">{link.handle}</span>
            <span className="arrow">↗</span>
          </a>
        </li>
      ))}
      <li>
        <div>
          <span className="label">Location</span>
          <span className="value">{profile.location} (GMT+5:45)</span>
        </div>
      </li>
    </List>
  </>
);
