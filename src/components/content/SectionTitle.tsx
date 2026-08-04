import styled from "styled-components";

const Wrapper = styled.div`
  width: 100%;
  padding-top: 36px;
`;

const Title = styled.h1`
  font-family: "Futura", sans-serif;
  color: ${({ theme }) => theme.fontColor};
  font-size: clamp(2.2rem, 4vw, 3.4rem);
  text-transform: none;
  max-width: 720px;
  font-weight: 700;
  margin-bottom: 24px;
  position: relative;
  letter-spacing: -0.04em;
  line-height: 1.08;

  strong {
    display: block;
    font-size: inherit;
    font-weight: 700;
    background: linear-gradient(
      120deg,
      ${({ theme }) => theme.accent} 0%,
      #ffb347 55%,
      ${({ theme }) => theme.accentHover} 100%
    );
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
  }

  span {
    display: block;
    margin-top: 10px;
    font-size: clamp(1rem, 2vw, 1.25rem);
    font-family: "Manrope", sans-serif;
    font-weight: 600;
    letter-spacing: 0.01em;
    color: ${({ theme }) => theme.fontColorLight};
    text-transform: none;
  }

  &::after {
    content: "";
    display: block;
    width: 56px;
    height: 4px;
    margin-top: 18px;
    border-radius: 999px;
    background: ${({ theme }) => theme.accent};
  }
`;

interface SectionTitleProps {
  title: string;
  subtitle?: string;
}

export const SectionTitle = ({ title, subtitle }: SectionTitleProps) => (
  <Wrapper>
    <Title>
      <strong>{title}</strong>
      {subtitle ? <span>{subtitle}</span> : null}
    </Title>
  </Wrapper>
);
