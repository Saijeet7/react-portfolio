import {
  createContext,
  useContext,
  type ReactNode,
} from "react";
import { useThemeMode } from "@/hooks/useThemeMode";
import type { ThemeMode } from "@/types";

interface ThemeContextValue {
  theme: ThemeMode;
  isDark: boolean;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export const ThemeModeProvider = ({ children }: { children: ReactNode }) => {
  const value = useThemeMode();
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export const useThemeContext = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useThemeContext must be used within ThemeModeProvider");
  }
  return context;
};
