import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import styled from "styled-components";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faLightbulb, faXmark } from "@fortawesome/free-solid-svg-icons";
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
  backdrop-filter: blur(16px) saturate(1.2);
  background: ${({ theme }) => theme.glass};
  border-bottom: 1px solid ${({ theme }) => theme.cardBorder};
`;

const Inner = styled.div`
  width: min(1120px, 100%);
  margin: 0 auto;
  padding: 14px 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
`;

const Brand = styled(Link)`
  font-family: "Futura", sans-serif;
  font-size: 1.35rem;
  font-weight: 700;
  letter-spacing: -0.03em;
  text-decoration: none;
  color: ${({ theme }) => theme.fontColor};

  span {
    color: ${({ theme }) => theme.accent};
  }
`;

const DesktopNav = styled.nav`
  display: flex;
  align-items: center;
  gap: 6px;

  @media (max-width: 860px) {
    display: none;
  }
`;

const NavItem = styled(NavLink)`
  text-decoration: none;
  font-family: "Manrope", sans-serif;
  font-size: 0.88rem;
  font-weight: 700;
  letter-spacing: 0.02em;
  color: ${({ theme }) => theme.muted};
  padding: 10px 14px;
  border-radius: 10px;
  transition: all 0.2s ease;

  &.active {
    color: ${({ theme }) => theme.accent};
    background: ${({ theme }) => theme.accentSoft};
  }

  &:hover {
    color: ${({ theme }) => theme.fontColor};
    background: ${({ theme }) => theme.surface};
  }
`;

const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

const IconButton = styled.button`
  width: 42px;
  height: 42px;
  border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.cardBorder};
  background: ${({ theme }) => theme.surface};
  color: ${({ theme }) => theme.fontColor};
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.accent};
    color: ${({ theme }) => theme.accent};
    background: ${({ theme }) => theme.accentSoft};
  }
`;

const ContactCta = styled(Link)`
  display: inline-flex;
  align-items: center;
  text-decoration: none;
  color: #fff;
  font-family: "Manrope", sans-serif;
  font-size: 0.82rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  padding: 11px 18px;
  border-radius: 12px;
  background: linear-gradient(135deg, ${({ theme }) => theme.accent}, #ff8f3c);
  box-shadow: 0 8px 20px ${({ theme }) => theme.accentSoft};
  transition: transform 0.2s ease;

  &:hover {
    transform: translateY(-1px);
  }

  @media (max-width: 860px) {
    display: none;
  }
`;

const MenuButton = styled(IconButton)`
  @media (min-width: 861px) {
    display: none;
  }
`;

const MobilePanel = styled.div<{ $open: boolean }>`
  display: ${({ $open }) => ($open ? "grid" : "none")};
  gap: 8px;
  padding: 8px 20px 20px;
  width: min(1120px, 100%);
  margin: 0 auto;
  border-top: 1px solid ${({ theme }) => theme.cardBorder};

  @media (min-width: 861px) {
    display: none;
  }
`;

const MobileLink = styled(NavLink)`
  text-decoration: none;
  font-family: "Manrope", sans-serif;
  font-weight: 700;
  color: ${({ theme }) => theme.fontColor};
  padding: 14px 16px;
  border-radius: 12px;
  background: ${({ theme }) => theme.surface};

  &.active {
    color: ${({ theme }) => theme.accent};
    background: ${({ theme }) => theme.accentSoft};
  }
`;

const MobileContact = styled(Link)`
  text-decoration: none;
  text-align: center;
  color: #fff;
  font-family: "Manrope", sans-serif;
  font-weight: 700;
  padding: 14px 16px;
  border-radius: 12px;
  background: ${({ theme }) => theme.accent};
  margin-top: 4px;
`;

export const SiteHeader = ({ isDark, onToggleTheme }: SiteHeaderProps) => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 860) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <HeaderBar>
      <Inner>
        <Brand to="/" onClick={() => setOpen(false)}>
          {profile.firstName}
          <span>.</span>
        </Brand>

        <DesktopNav aria-label="Primary">
          {navItems.map((item) => (
            <NavItem key={item.path} to={item.path} end={item.path === "/"}>
              {item.label}
            </NavItem>
          ))}
        </DesktopNav>

        <Actions>
          <ContactCta to="/contact">Let's talk</ContactCta>
          <IconButton
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            aria-pressed={!isDark}
          >
            <FontAwesomeIcon icon={faLightbulb} />
          </IconButton>
          <MenuButton
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            <FontAwesomeIcon icon={open ? faXmark : faBars} />
          </MenuButton>
        </Actions>
      </Inner>

      <MobilePanel $open={open}>
        {navItems.map((item) => (
          <MobileLink
            key={item.path}
            to={item.path}
            end={item.path === "/"}
            onClick={() => setOpen(false)}
          >
            {item.label}
          </MobileLink>
        ))}
        <MobileContact to="/contact" onClick={() => setOpen(false)}>
          Let's talk
        </MobileContact>
      </MobilePanel>
    </HeaderBar>
  );
};
