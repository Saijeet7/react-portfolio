import styled from "styled-components";
import type { EducationItem } from "@/types";

const Wrap = styled.section`
  margin-bottom: 48px;
`;

const Heading = styled.h2`
  font-family: "Futura", sans-serif;
  font-size: clamp(1.4rem, 2vw, 1.8rem);
  font-weight: 700;
  margin-bottom: 24px;
  text-transform: uppercase;
`;

const Card = styled.article`
  padding: 22px 24px;
  border-radius: 20px;
  border: 1px solid ${({ theme }) => theme.cardBorder};
  background: ${({ theme }) => theme.surface};
`;

const School = styled.h3`
  font-family: "Futura", sans-serif;
  font-size: 1.2rem;
  font-weight: 700;
  margin-bottom: 6px;
`;

const Meta = styled.p`
  color: ${({ theme }) => theme.fontColorLight};
  font-family: "Manrope", sans-serif;
  line-height: 1.5;
`;

interface EducationBlockProps {
  items: EducationItem[];
}

export const EducationBlock = ({ items }: EducationBlockProps) => (
  <Wrap aria-labelledby="education-heading">
    <Heading id="education-heading">Education</Heading>
    {items.map((item) => (
      <Card key={item.school}>
        <School>{item.school}</School>
        <Meta>
          {item.degree}
          <br />
          {item.period} · {item.detail}
        </Meta>
      </Card>
    ))}
  </Wrap>
);
