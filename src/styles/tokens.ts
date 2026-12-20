import type { AppTheme } from "@/types";

/*
 * Black and white. The project pictures bring the colour; hover and focus use the text colour.
 */
const darkTheme: AppTheme = {
  mode: "dark",
  body: "#0a0a0a",
  bodyGradient: "none",
  fontColor: "#f5f5f5",
  fontColorLight: "#b8b8b8",
  borderColor: "1px solid #262626",
  borderLight: "1px solid #1f1f1f",
  shadow: "none",
  accent: "#ffffff",
  accentHover: "#ffffff",
  accentSoft: "rgba(255, 255, 255, 0.08)",
  surface: "#121212",
  surfaceElevated: "#1a1a1a",
  muted: "#949494",
  focusRing: "0 0 0 2px #0a0a0a, 0 0 0 4px #f5f5f5",
  glass: "rgba(10, 10, 10, 0.82)",
  cardBorder: "#262626",
  navBg: "#0a0a0a",
  band: "#161616",
  bandText: "#f5f5f5",
  bandMuted: "#b4b4b4",
  bandLine: "#3a3a3a",
  mesh: "transparent",
};

const lightTheme: AppTheme = {
  mode: "light",
  body: "#ffffff",
  bodyGradient: "none",
  fontColor: "#0a0a0a",
  fontColorLight: "#474747",
  borderColor: "1px solid #e5e5e5",
  borderLight: "1px solid #efefef",
  shadow: "none",
  accent: "#0a0a0a",
  accentHover: "#0a0a0a",
  accentSoft: "rgba(0, 0, 0, 0.06)",
  surface: "#ffffff",
  surfaceElevated: "#f4f4f4",
  muted: "#6b6b6b",
  focusRing: "0 0 0 2px #ffffff, 0 0 0 4px #0a0a0a",
  glass: "rgba(255, 255, 255, 0.85)",
  cardBorder: "#e5e5e5",
  navBg: "#ffffff",
  band: "#0a0a0a",
  bandText: "#f5f5f5",
  bandMuted: "#b4b4b4",
  bandLine: "#3a3a3a",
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
