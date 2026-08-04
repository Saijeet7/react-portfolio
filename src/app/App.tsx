import { ThemeProvider } from "styled-components";
import { HelmetProvider } from "react-helmet-async";
import { darkTheme, lightTheme } from "@/styles/tokens";
import { GlobalStyle } from "@/styles/GlobalStyle";
import { ThemeModeProvider, useThemeContext } from "@/contexts/ThemeModeContext";
import { AppRouter } from "@/app/router";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { ScrollToTop } from "@/components/ui/ScrollToTop";
import { FloatingIcons } from "@/components/ui/FloatingIcons";

const ThemedApp = () => {
  const { isDark } = useThemeContext();
  const theme = isDark ? darkTheme : lightTheme;

  return (
    <ThemeProvider theme={theme}>
      <GlobalStyle />
      <ScrollProgress />
      <FloatingIcons />
      <AppRouter />
      <ScrollToTop />
    </ThemeProvider>
  );
};

export const App = () => (
  <HelmetProvider>
    <ThemeModeProvider>
      <ThemedApp />
    </ThemeModeProvider>
  </HelmetProvider>
);
