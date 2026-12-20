import type { AppTheme } from "@/types";

/*
 * Neutral surfaces, one flat accent. No glows, gradients or glass.
 * Accent is used for links and small markers only.
 */
const darkTheme: AppTheme = {
  mode: "dark",
  body: "#111111",
  bodyGradient: "none",
  fontColor: "#ededeb",
  fontColorLight: "#b4b4b0",
  borderColor: "1px solid #2a2a29",
  borderLight: "1px solid #222221",
  shadow: "none",
  accent: "#f08a4b",
  accentHover: "#ffa66e",
  accentSoft: "rgba(240, 138, 75, 0.12)",
  surface: "#181818",
  surfaceElevated: "#1f1f1e",
  muted: "#8a8a86",
  focusRing: "0 0 0 2px #111111, 0 0 0 4px #f08a4b",
  glass: "rgba(17, 17, 17, 0.88)",
  cardBorder: "#2a2a29",
  navBg: "#111111",
  mesh: "transparent",
};

const lightTheme: AppTheme = {
  mode: "light",
  body: "#fafaf8",
  bodyGradient: "none",
  fontColor: "#161615",
  fontColorLight: "#4a4a47",
  borderColor: "1px solid #e4e4e0",
  borderLight: "1px solid #ededea",
  shadow: "none",
  accent: "#c2410c",
  accentHover: "#9a3412",
  accentSoft: "rgba(194, 65, 12, 0.08)",
  surface: "#ffffff",
  surfaceElevated: "#f3f3f0",
  muted: "#73736f",
  focusRing: "0 0 0 2px #fafaf8, 0 0 0 4px #c2410c",
  glass: "rgba(250, 250, 248, 0.9)",
  cardBorder: "#e4e4e0",
  navBg: "#fafaf8",
  mesh: "transparent",
};

const tokenNames = Object.keys(lightTheme) as (keyof AppTheme)[];

/** The tokens as CSS variables, for example `--body: #111111;`. */
const cssVariables = (tokens: AppTheme) =>
  tokenNames.map((name) => `--${name}: ${tokens[name]};`).join(" ");

export const lightVariables = `color-scheme: light; ${cssVariables(lightTheme)}`;
export const darkVariables = `color-scheme: dark; ${cssVariables(darkTheme)}`;

/** What components use: each token points at its variable, so the HTML is the same in both themes. */
export const theme = Object.fromEntries(
  tokenNames.map((name) => [name, `var(--${name})`]),
) as unknown as AppTheme;
