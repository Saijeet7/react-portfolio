import styled from "styled-components";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleRight } from "@fortawesome/free-solid-svg-icons";

const Wrapper = styled.div`
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  gap: 12px;

  @media screen and (max-width: 768px) {
    justify-content: center;
  }
`;

const Button = styled(Link)`
  background: linear-gradient(
    135deg,
    ${({ theme }) => theme.accent} 0%,
    #ff8f3c 100%
  );
  text-decoration: none;
  display: inline-flex;
  border-radius: 14px;
  justify-content: center;
  align-items: center;
  gap: 10px;
  color: #ffffff;
  font-family: "Manrope", sans-serif;
  font-size: 0.92rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  padding: 14px 28px;
  cursor: pointer;
  transition: transform 0.2s ease, filter 0.2s ease;
  box-shadow: 0 10px 24px ${({ theme }) => theme.accentSoft};

  .icon {
    color: #ffffff;
    height: 14px;
  }

  &:hover {
    transform: translateY(-2px);
    filter: brightness(1.05);
  }
`;

const Secondary = styled(Link)`
  text-decoration: none;
  display: inline-flex;
  border-radius: 14px;
  justify-content: center;
  align-items: center;
  gap: 10px;
  color: ${({ theme }) => theme.fontColor};
  border: 1px solid ${({ theme }) => theme.cardBorder};
  background: ${({ theme }) => theme.surface};
  font-family: "Manrope", sans-serif;
  font-size: 0.92rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  padding: 14px 24px;
  transition: all 0.2s ease;
  backdrop-filter: blur(8px);

  &:hover {
    border-color: ${({ theme }) => theme.accent};
    color: ${({ theme }) => theme.accent};
    background: ${({ theme }) => theme.accentSoft};
  }
`;

export const HeroActions = () => (
  <Wrapper>
    <Button to="/about">
      <span>More about me</span>
      <FontAwesomeIcon icon={faAngleRight} className="icon" />
    </Button>
    <Secondary to="/project">View projects</Secondary>
  </Wrapper>
);
