import type { AppTheme } from "@/types";

/** Ink & Ember — modern graphite surfaces with refined amber accent */
export const darkTheme: AppTheme = {
  mode: "dark",
  body: "#0f1115",
  bodyGradient:
    "radial-gradient(ellipse 80% 60% at 10% -10%, rgba(240, 115, 22, 0.18), transparent 55%), radial-gradient(ellipse 60% 50% at 100% 0%, rgba(26, 143, 209, 0.12), transparent 50%), radial-gradient(ellipse 50% 40% at 50% 100%, rgba(240, 115, 22, 0.08), transparent 60%), #0f1115",
  fontColor: "#f4f1ec",
  fontColorLight: "rgba(244, 241, 236, 0.72)",
  borderColor: "1px solid rgba(244, 241, 236, 0.16)",
  borderLight: "1px solid rgba(244, 241, 236, 0.1)",
  shadow: "0 18px 50px rgba(0, 0, 0, 0.45)",
  accent: "#f07316",
  accentHover: "#1a8fd1",
  accentSoft: "rgba(240, 115, 22, 0.16)",
  surface: "rgba(255, 255, 255, 0.04)",
  surfaceElevated: "rgba(255, 255, 255, 0.07)",
  muted: "rgba(244, 241, 236, 0.52)",
  focusRing: "0 0 0 3px rgba(240, 115, 22, 0.4)",
  glass: "rgba(18, 20, 26, 0.72)",
  cardBorder: "rgba(244, 241, 236, 0.12)",
  navBg: "rgba(255, 255, 255, 0.04)",
  mesh: "rgba(240, 115, 22, 0.05)",
};

export const lightTheme: AppTheme = {
  mode: "light",
  body: "#eef1f4",
  bodyGradient:
    "radial-gradient(ellipse 80% 55% at 0% 0%, rgba(240, 115, 22, 0.12), transparent 50%), radial-gradient(ellipse 55% 45% at 100% 10%, rgba(26, 143, 209, 0.1), transparent 48%), linear-gradient(180deg, #f7f8fa 0%, #e8ecf1 100%)",
  fontColor: "#14171c",
  fontColorLight: "rgba(20, 23, 28, 0.7)",
  borderColor: "1px solid rgba(20, 23, 28, 0.12)",
  borderLight: "1px solid rgba(20, 23, 28, 0.08)",
  shadow: "0 16px 40px rgba(20, 23, 28, 0.1)",
  accent: "#e85d04",
  accentHover: "#1677b8",
  accentSoft: "rgba(232, 93, 4, 0.12)",
  surface: "rgba(255, 255, 255, 0.72)",
  surfaceElevated: "rgba(255, 255, 255, 0.92)",
  muted: "rgba(20, 23, 28, 0.52)",
  focusRing: "0 0 0 3px rgba(232, 93, 4, 0.28)",
  glass: "rgba(255, 255, 255, 0.78)",
  cardBorder: "rgba(20, 23, 28, 0.1)",
  navBg: "rgba(255, 255, 255, 0.65)",
  mesh: "rgba(232, 93, 4, 0.04)",
};
