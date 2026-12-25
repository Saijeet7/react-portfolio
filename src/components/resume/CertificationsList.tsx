import styled from "styled-components";
import type { CertificationItem } from "@/types";
import { ResumeRow } from "./ExperienceTimeline";

const CredLink = styled.a`
  display: inline-block;
  margin-top: 10px;
  font-size: 0.9rem;
  color: ${({ theme }) => theme.fontColor};
  text-underline-offset: 3px;

  &:hover {
    color: ${({ theme }) => theme.accent};
  }
`;

interface CertificationsListProps {
  items: CertificationItem[];
}

export const CertificationsList = ({ items }: CertificationsListProps) => (
  <div>
    {items.map((cert) => (
      <ResumeRow key={cert.title}>
        <div className="when">{cert.issued}</div>
        <div>
          <h3>{cert.title}</h3>
          <p className="where">{cert.issuer}</p>
          {cert.covered ? <p>{cert.covered}</p> : null}
          {cert.credentialUrl ? (
            <CredLink href={cert.credentialUrl} target="_blank" rel="noopener noreferrer">
              {cert.badge ? "View badge" : "View certificate"} ↗
            </CredLink>
          ) : null}
        </div>
      </ResumeRow>
    ))}
  </div>
);
