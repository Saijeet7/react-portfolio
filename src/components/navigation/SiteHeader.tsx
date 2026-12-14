import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import styled from "styled-components";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faMoon, faSun, faXmark } from "@fortawesome/free-solid-svg-icons";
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
  backdrop-filter: blur(8px);
  border-bottom: 1px solid ${({ theme }) => theme.cardBorder};
`;

const Inner = styled.div`
  width: min(1080px, 100%);
  margin: 0 auto;
  padding: 0 24px;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;

  @media (max-width: 520px) {
    padding: 0 20px;
  }
`;

const Brand = styled(Link)`
  font-size: 1rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  text-decoration: none;
  color: ${({ theme }) => theme.fontColor};
`;

const Right = styled.div`
  display: flex;
  align-items: center;
  gap: 28px;
`;

const DesktopNav = styled.nav`
  display: flex;
  align-items: center;
  gap: 28px;

  @media (max-width: 720px) {
    display: none;
  }
`;

const NavItem = styled(NavLink)`
  text-decoration: none;
  font-size: 0.925rem;
  font-weight: 500;
  color: ${({ theme }) => theme.muted};
  transition: color 0.15s ease;

  &:hover,
  &.active {
    color: ${({ theme }) => theme.fontColor};
  }
`;

const IconButton = styled.button`
  width: 36px;
  height: 36px;
  border-radius: 8px;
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
  font-size: 1.05rem;
  font-weight: 500;
  color: ${({ theme }) => theme.fontColorLight};
  padding: 14px 0;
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
          {profile.fullName}
        </Brand>

        <Right>
          <DesktopNav aria-label="Primary">
            {navItems.map((item) => (
              <NavItem key={item.path} to={item.path}>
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
              <FontAwesomeIcon icon={isDark ? faSun : faMoon} />
            </IconButton>
            <MenuButton
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen((value) => !value)}
            >
              <FontAwesomeIcon icon={open ? faXmark : faBars} />
            </MenuButton>
          </Buttons>
        </Right>
      </Inner>

      {open ? (
        <MobilePanel id="mobile-nav" aria-label="Mobile">
          {navItems.map((item) => (
            <MobileLink key={item.path} to={item.path}>
              {item.label}
            </MobileLink>
          ))}
        </MobilePanel>
      ) : null}
    </HeaderBar>
  );
};
