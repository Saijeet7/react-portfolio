import type { ReactNode } from "react";
import styled, { css } from "styled-components";
import { Link } from "react-router-dom";

/* ---------- Layout ---------- */

export const Section = styled.section`
  padding: 72px 0;
  border-top: 1px solid ${({ theme }) => theme.cardBorder};

  @media (max-width: 720px) {
    padding: 52px 0;
  }
`;

const SectionHead = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 32px;
`;

const SectionTitle = styled.h2`
  font-size: 1.05rem;
  font-weight: 600;
  letter-spacing: -0.01em;
`;

interface SectionHeadingProps {
  id?: string;
  title: string;
  action?: ReactNode;
}

export const SectionHeading = ({ id, title, action }: SectionHeadingProps) => (
  <SectionHead>
    <SectionTitle id={id}>{title}</SectionTitle>
    {action}
  </SectionHead>
);

/* ---------- Page header ---------- */

const HeaderWrap = styled.header`
  padding: 72px 0 56px;
  max-width: 720px;

  @media (max-width: 720px) {
    padding: 48px 0 40px;
  }
`;

const Kicker = styled.p`
  font-size: 0.9rem;
  color: ${({ theme }) => theme.muted};
  margin-bottom: 14px;
`;

const PageTitle = styled.h1`
  font-size: clamp(2rem, 4.4vw, 3rem);
  letter-spacing: -0.03em;
  line-height: 1.08;
`;

const Lead = styled.p`
  margin-top: 20px;
  font-size: 1.125rem;
  line-height: 1.65;
  color: ${({ theme }) => theme.fontColorLight};
`;

interface PageHeaderProps {
  kicker?: string;
  title: string;
  lead?: string;
  children?: ReactNode;
}

export const PageHeader = ({ kicker, title, lead, children }: PageHeaderProps) => (
  <HeaderWrap>
    {kicker ? <Kicker>{kicker}</Kicker> : null}
    <PageTitle>{title}</PageTitle>
    {lead ? <Lead>{lead}</Lead> : null}
    {children}
  </HeaderWrap>
);

/* ---------- Buttons and links ---------- */

const buttonBase = css`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 44px;
  padding: 0 18px;
  border-radius: 8px;
  font-size: 0.95rem;
  font-weight: 600;
  text-decoration: none;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color 0.15s ease, border-color 0.15s ease,
    color 0.15s ease;
`;

const primary = css`
  ${buttonBase}
  background: ${({ theme }) => theme.fontColor};
  color: ${({ theme }) => theme.body};
  border: 1px solid ${({ theme }) => theme.fontColor};

  &:hover {
    background: ${({ theme }) => theme.fontColorLight};
    border-color: ${({ theme }) => theme.fontColorLight};
  }
`;

const secondary = css`
  ${buttonBase}
  background: transparent;
  color: ${({ theme }) => theme.fontColor};
  border: 1px solid ${({ theme }) => theme.cardBorder};

  &:hover {
    border-color: ${({ theme }) => theme.fontColor};
  }
`;

export const PrimaryLink = styled(Link)`
  ${primary}
`;

export const PrimaryAnchor = styled.a`
  ${primary}
`;

export const SecondaryLink = styled(Link)`
  ${secondary}
`;

export const SecondaryAnchor = styled.a`
  ${secondary}
`;

const textLink = css`
  color: ${({ theme }) => theme.fontColor};
  font-weight: 600;
  font-size: 0.95rem;
  text-decoration: underline;
  text-decoration-color: ${({ theme }) => theme.cardBorder};
  text-underline-offset: 4px;
  text-decoration-thickness: 1px;
  transition: text-decoration-color 0.15s ease, color 0.15s ease;

  &:hover {
    color: ${({ theme }) => theme.accent};
    text-decoration-color: currentColor;
  }
`;

export const TextLink = styled(Link)`
  ${textLink}
`;

export const TextAnchor = styled.a`
  ${textLink}
`;

export const ButtonRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
`;

/* ---------- Text ---------- */

export const Prose = styled.div`
  max-width: 660px;
  display: grid;
  gap: 20px;
  font-size: 1.0625rem;
  line-height: 1.75;
  color: ${({ theme }) => theme.fontColorLight};

  strong {
    color: ${({ theme }) => theme.fontColor};
    font-weight: 600;
  }

  a {
    color: ${({ theme }) => theme.fontColor};
    text-underline-offset: 3px;

    &:hover {
      color: ${({ theme }) => theme.accent};
    }
  }
`;

export const Muted = styled.span`
  color: ${({ theme }) => theme.muted};
`;

/** Label/value rows, e.g. "Role — Project lead". */
export const MetaList = styled.dl`
  display: grid;
  gap: 0;
  border-top: 1px solid ${({ theme }) => theme.cardBorder};

  > div {
    display: grid;
    grid-template-columns: 140px 1fr;
    gap: 16px;
    padding: 14px 0;
    border-bottom: 1px solid ${({ theme }) => theme.cardBorder};
  }

  dt {
    color: ${({ theme }) => theme.muted};
    font-size: 0.9rem;
  }

  dd {
    font-size: 0.95rem;
  }

  @media (max-width: 520px) {
    > div {
      grid-template-columns: 1fr;
      gap: 2px;
    }
  }
`;
