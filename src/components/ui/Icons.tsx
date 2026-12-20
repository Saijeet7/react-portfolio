import type { ReactNode } from "react";

const Icon = ({ children }: { children: ReactNode }) => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

export const SunIcon = () => (
  <Icon>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </Icon>
);

export const MoonIcon = () => (
  <Icon>
    <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
  </Icon>
);

export const MenuIcon = () => (
  <Icon>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </Icon>
);

export const CloseIcon = () => (
  <Icon>
    <path d="M6 6l12 12M18 6L6 18" />
  </Icon>
);

/** The site icon, in the text colour so it suits both themes. */
export const LogoMark = () => (
  <svg width="32" height="32" viewBox="0 0 64 64" aria-hidden="true">
    <rect width="64" height="64" rx="15" fill="currentColor" />
    <path
      d="M42.5 23.2C40.7 19.4 36.9 17.3 32.2 17.3C26.2 17.3 21.7 20.3 21.7 25C21.7 35.5 43 29.4 43 39.2C43 44 38.3 46.9 32.1 46.9C26.9 46.9 22.8 44.6 21 40.6"
      fill="none"
      stroke="var(--body)"
      strokeWidth="5"
      strokeLinecap="round"
    />
  </svg>
);

/** Points to another page; `out` points off the site. */
export const ArrowIcon = ({ out = false }: { out?: boolean }) => (
  <Icon>
    <path d={out ? "M7 17L17 7M8 7h9v9" : "M5 12h14M13 6l6 6-6 6"} />
  </Icon>
);
