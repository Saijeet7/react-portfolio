import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import styled from "styled-components";
import { CloseIcon, LogoMark, MenuIcon, MoonIcon, SunIcon } from "@/components/ui/Icons";
import { navItems } from "@/constants";
import { profile } from "@/content";

interface SiteHeaderProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

const HeaderBar = styled.header`
  position: sticky;
  top: 0;
  z-index: 100;
  background: ${({ theme }) => theme.glass};
  backdrop-filter: blur(14px);
`;

const Inner = styled.div`
  width: min(1288px, 100%);
  margin: 0 auto;
  padding: 0 32px;
  height: 72px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;

  @media (max-width: 720px) {
    padding: 0 20px;
  }
`;

const Brand = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 12px;
  font-size: 1rem;
  font-weight: 600;
  letter-spacing: -0.02em;
  text-decoration: none;
  color: ${({ theme }) => theme.fontColor};
`;

const Right = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

const DesktopNav = styled.nav`
  display: flex;
  align-items: center;
  gap: 4px;

  @media (max-width: 720px) {
    display: none;
  }
`;

const NavItem = styled(NavLink)`
  padding: 8px 16px;
  border-radius: 999px;
  text-decoration: none;
  font-size: 0.95rem;
  font-weight: 500;
  color: ${({ theme }) => theme.fontColorLight};
  transition:
    color 0.15s ease,
    background-color 0.15s ease;

  &:hover {
    color: ${({ theme }) => theme.fontColor};
  }

  &.active {
    color: ${({ theme }) => theme.fontColor};
    background: ${({ theme }) => theme.accentSoft};
  }
`;

const IconButton = styled.button`
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 1px solid ${({ theme }) => theme.cardBorder};
  background: transparent;
  color: ${({ theme }) => theme.fontColor};
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 0.85rem;
  transition: border-color 0.15s ease;

  &:hover {
    border-color: ${({ theme }) => theme.fontColor};
  }
`;

const Buttons = styled.div`
  display: flex;
  gap: 8px;
`;

const MenuButton = styled(IconButton)`
  @media (min-width: 721px) {
    display: none;
  }
`;

const MobilePanel = styled.nav`
  display: grid;
  padding: 8px 20px 20px;
  border-top: 1px solid ${({ theme }) => theme.cardBorder};

  @media (min-width: 721px) {
    display: none;
  }
`;

const MobileLink = styled(NavLink)`
  text-decoration: none;
  font-size: 1.75rem;
  font-weight: 500;
  letter-spacing: -0.03em;
  color: ${({ theme }) => theme.fontColorLight};
  padding: 16px 0;
  border-bottom: 1px solid ${({ theme }) => theme.cardBorder};

  &:last-child {
    border-bottom: 0;
  }

  &.active {
    color: ${({ theme }) => theme.fontColor};
  }
`;

export const SiteHeader = ({ isDark, onToggleTheme }: SiteHeaderProps) => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);

  return (
    <HeaderBar>
      <Inner>
        <Brand to="/" aria-label={`${profile.fullName}, home`}>
          <LogoMark />
          {profile.fullName}
        </Brand>

        <Right>
          <DesktopNav aria-label="Primary">
            {navItems.map((item) => (
              <NavItem key={item.path} to={item.path} viewTransition>
                {item.label}
              </NavItem>
            ))}
          </DesktopNav>

          <Buttons>
            <IconButton
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
              title={isDark ? "Light theme" : "Dark theme"}
            >
              {isDark ? <SunIcon /> : <MoonIcon />}
            </IconButton>
            <MenuButton
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <CloseIcon /> : <MenuIcon />}
            </MenuButton>
          </Buttons>
        </Right>
      </Inner>

      {open ? (
        <MobilePanel id="mobile-nav" aria-label="Mobile">
          {navItems.map((item) => (
            <MobileLink key={item.path} to={item.path} viewTransition>
              {item.label}
            </MobileLink>
          ))}
        </MobilePanel>
      ) : null}
    </HeaderBar>
  );
};
