import styled from "styled-components";
import { DocumentHead } from "@/components/seo/DocumentHead";
import { ArrowIcon } from "@/components/ui/Icons";
import { PageHeader } from "@/components/ui/Primitives";
import { profile } from "@/content";
import { socialLinks } from "@/constants";
import { breadcrumbJsonLd } from "@/utils/seo";

const List = styled.ul`
  border-top: 1px solid ${({ theme }) => theme.cardBorder};

  li {
    border-bottom: 1px solid ${({ theme }) => theme.cardBorder};
  }

  a,
  div {
    display: grid;
    grid-template-columns: minmax(0, 3fr) minmax(0, 9fr) auto;
    gap: 24px;
    align-items: center;
    padding: 28px 0;
    text-decoration: none;
    color: inherit;
  }

  span.label {
    color: ${({ theme }) => theme.muted};
  }

  span.value {
    font-size: clamp(1.25rem, 2.6vw, 2rem);
    font-weight: 500;
    letter-spacing: -0.03em;
    overflow-wrap: anywhere;
  }

  svg {
    width: 24px;
    height: 24px;
    transition: transform 0.3s ease;
  }

  a:hover svg {
    transform: translateX(6px);
  }

  @media (max-width: 520px) {
    a,
    div {
      grid-template-columns: 1fr auto;
      gap: 6px 16px;
      padding: 22px 0;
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
      title="Get in touch"
      lead="Email is the best way to reach me. A few lines about the project and your timeline is plenty to start with."
    />

    <List>
      <li>
        <a href={`mailto:${profile.email}`}>
          <span className="label">Email</span>
          <span className="value">{profile.email}</span>
          <ArrowIcon />
        </a>
      </li>
      {socialLinks.map((link) => (
        <li key={link.label}>
          <a href={link.href} target="_blank" rel="noopener noreferrer me">
            <span className="label">{link.label}</span>
            <span className="value">{link.handle}</span>
            <ArrowIcon out />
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
