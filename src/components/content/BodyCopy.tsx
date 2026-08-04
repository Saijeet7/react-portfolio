import styled from "styled-components";

const Description = styled.div`
  color: ${({ theme }) => theme.fontColorLight};
  font-family: "Manrope", sans-serif;
  font-size: clamp(1.05rem, 1.8vw, 1.3rem);
  font-weight: 500;
  max-width: 720px;
  margin-bottom: 36px;
  line-height: 1.65;
`;

interface BodyCopyProps {
  description: string;
}

export const BodyCopy = ({ description }: BodyCopyProps) => (
  <Description>
    <p>{description}</p>
  </Description>
);
