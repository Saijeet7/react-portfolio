import styled from "styled-components";
import type { CertificationItem } from "@/types";

const Wrap = styled.section`
  margin-bottom: 24px;
`;

const Heading = styled.h2`
  font-family: "Futura", sans-serif;
  font-size: clamp(1.4rem, 2vw, 1.8rem);
  font-weight: 700;
  margin-bottom: 24px;
  text-transform: uppercase;
`;

const Grid = styled.div`
  display: grid;
  gap: 16px;
`;

const Card = styled.article`
  padding: 22px 24px;
  border-radius: 20px;
  border: 1px solid ${({ theme }) => theme.cardBorder};
  background: ${({ theme }) => theme.surface};
  transition: border-color 0.2s ease, transform 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.accent};
    transform: translateY(-2px);
  }
`;

const Title = styled.h3`
  font-family: "Futura", sans-serif;
  font-size: 1.15rem;
  font-weight: 700;
  margin-bottom: 8px;
  line-height: 1.35;
`;

const Meta = styled.p`
  color: ${({ theme }) => theme.fontColorLight};
  font-family: "Manrope", sans-serif;
  font-size: 0.95rem;
  line-height: 1.5;
  margin-bottom: 12px;
`;

const Chips = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 12px;
`;

const Chip = styled.span`
  border-radius: 999px;
  padding: 4px 12px;
  font-size: 0.8rem;
  font-family: "Manrope", sans-serif;
  font-weight: 600;
  background: ${({ theme }) => theme.surfaceElevated};
  color: ${({ theme }) => theme.fontColor};
`;

const CredLink = styled.a`
  color: ${({ theme }) => theme.accent};
  font-family: "Manrope", sans-serif;
  font-weight: 700;
  text-decoration: none;

  &:hover {
    color: ${({ theme }) => theme.accentHover};
  }
`;

interface CertificationsListProps {
  items: CertificationItem[];
}

export const CertificationsList = ({ items }: CertificationsListProps) => (
  <Wrap aria-labelledby="certs-heading">
    <Heading id="certs-heading">Certifications</Heading>
    <Grid>
      {items.map((cert) => (
        <Card key={cert.credentialId}>
          <Title>{cert.title}</Title>
          <Meta>
            {cert.issuer} · Issued {cert.issued}
            <br />
            Credential ID {cert.credentialId}
          </Meta>
          <Chips>
            {cert.skills.map((skill) => (
              <Chip key={skill}>{skill}</Chip>
            ))}
          </Chips>
          {cert.credentialUrl ? (
            <CredLink
              href={cert.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Show credential
            </CredLink>
          ) : null}
        </Card>
      ))}
    </Grid>
  </Wrap>
);
