import styled from "styled-components";
import { Link } from "react-router-dom";

export const CardWrapper = styled.aside`
  padding: 36px 28px 40px;
  border-radius: 28px;
  position: sticky;
  top: 40px;
  border: 1px solid ${({ theme }) => theme.cardBorder};
  background:
    linear-gradient(
      165deg,
      ${({ theme }) => theme.surfaceElevated} 0%,
      ${({ theme }) => theme.glass} 100%
    );
  backdrop-filter: blur(18px) saturate(1.2);
  box-shadow: ${({ theme }) => theme.shadow};
  transition: border-color 0.25s ease, transform 0.25s ease;

  @media screen and (max-width: 1024px) {
    padding: 32px 24px 36px;
  }

  @media screen and (max-width: 768px) {
    padding: 28px 20px;
    max-width: 370px;
    position: static;
  }
`;

export const CardTopWrap = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 24px;
  color: ${({ theme }) => theme.muted};
  font-family: "Manrope", sans-serif;
  font-size: 0.85rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;

  p {
    max-width: 130px;
    text-align: right;
    line-height: 1.35;
  }
`;

export const CardTitle = styled.p`
  font-family: "Futura", sans-serif;
  font-size: clamp(1.85rem, 2.2vw, 2.4rem);
  color: ${({ theme }) => theme.fontColor};
  font-weight: 700;
  letter-spacing: -0.03em;
  text-transform: none;
`;

export const CardMedia = styled.figure`
  width: 100%;
  margin-bottom: 24px;
  overflow: hidden;
  border-radius: 18px;
  border: 1px solid ${({ theme }) => theme.cardBorder};

  img {
    width: 100%;
    height: auto;
    aspect-ratio: 5 / 4;
    border-radius: 18px;
    object-fit: cover;
    object-position: center 28%;
    transition: transform 0.5s ease;
  }

  &:hover img {
    transform: scale(1.04);
  }
`;

export const CardDescription = styled.div`
  margin-bottom: 28px;
  width: 100%;
`;

export const CardLink = styled.a`
  display: inline-block;
  text-align: center;
  width: 100%;
  color: ${({ theme }) => theme.fontColor};
  font-family: "Futura", sans-serif;
  font-size: clamp(1rem, 2vw, 1.2rem);
  font-weight: 700;
  margin-bottom: 10px;
  transition: color 0.2s ease;
  text-decoration: none;
  letter-spacing: -0.02em;

  &:hover {
    color: ${({ theme }) => theme.accent};
  }
`;

export const CardAddress = styled.p`
  color: ${({ theme }) => theme.muted};
  font-family: "Manrope", sans-serif;
  font-size: 0.95rem;
  font-weight: 600;
  text-align: center;
  width: 100%;
`;

export const CardIconWrap = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 14px;
  margin-bottom: 28px;
`;

export const CardIconLink = styled.a`
  width: 44px;
  height: 44px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 14px;
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.cardBorder};
  transition: all 0.2s ease;

  .icon {
    width: 18px;
    height: auto;
    color: ${({ theme }) => theme.fontColor};
    transition: color 0.2s ease;
  }

  &:hover,
  &:focus-visible {
    background: ${({ theme }) => theme.accentSoft};
    border-color: ${({ theme }) => theme.accent};

    .icon {
      color: ${({ theme }) => theme.accent};
    }
  }
`;

export const ContactButtonWrap = styled.div`
  display: flex;
  width: 100%;
`;

export const ContactButton = styled(Link)`
  color: #ffffff;
  width: 100%;
  font-family: "Manrope", sans-serif;
  font-size: 0.95rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  font-weight: 700;
  text-decoration: none;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  background: linear-gradient(
    135deg,
    ${({ theme }) => theme.accent} 0%,
    #ff8f3c 100%
  );
  padding: 14px 28px;
  border-radius: 14px;
  transition: transform 0.2s ease, filter 0.2s ease;
  box-shadow: 0 10px 24px ${({ theme }) => theme.accentSoft};

  .icon {
    width: 16px;
    height: auto;
    color: white;
  }

  &:hover {
    transform: translateY(-2px);
    filter: brightness(1.05);
  }
`;
