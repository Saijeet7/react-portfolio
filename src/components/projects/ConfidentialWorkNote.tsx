import styled from "styled-components";

const Note = styled.aside`
  margin: 8px 0 40px;
  padding: 22px 24px;
  border-radius: 18px;
  border: 1px solid ${({ theme }) => theme.cardBorder};
  background: ${({ theme }) => theme.surface};
  display: grid;
  gap: 14px;
`;

const Title = styled.h2`
  font-family: "Futura", sans-serif;
  font-size: 1.15rem;
  font-weight: 700;
  letter-spacing: -0.02em;
`;

const Text = styled.p`
  font-family: "Manrope", sans-serif;
  color: ${({ theme }) => theme.fontColorLight};
  line-height: 1.6;
  font-size: 0.98rem;
`;

const List = styled.ul`
  display: grid;
  gap: 10px;
  padding-left: 18px;
  list-style: disc;

  li {
    font-family: "Manrope", sans-serif;
    color: ${({ theme }) => theme.fontColorLight};
    line-height: 1.55;
  }
`;

export const ConfidentialWorkNote = () => (
  <Note aria-labelledby="additional-work-heading">
    <Title id="additional-work-heading">Also in the mix</Title>
    <Text>
      Beyond the public case studies above, I&apos;ve shipped frontend work across
      50+ websites over 4 years — including many additional travel sites whose
      names aren&apos;t listed here, plus white-label and confidential contract
      projects for clients in the USA, Australia, and other markets. Those builds
      stay private under NDA or simply outside this featured set, but the same
      standards of craft, delivery ownership, and communication apply.
    </Text>
    <Text>
      I&apos;ve also contributed frontend and UI development on a confidential
      enterprise data platform — focused on loading, transforming, and
      synchronizing operational data for large-scale asset workflows.
    </Text>
    <List>
      <li>50+ websites over 4 years, with strong focus on travel frontend delivery</li>
      <li>Additional travel / client builds beyond the featured case studies</li>
      <li>Confidential white-label / contract work across US, AU, and global clients</li>
      <li>Frontend &amp; UI contribution on a private enterprise data sync / transform platform</li>
    </List>
  </Note>
);
