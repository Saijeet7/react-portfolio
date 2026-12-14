import { ThemeProvider } from "styled-components";
import { HelmetProvider } from "react-helmet-async";
import { darkTheme, lightTheme } from "@/styles/tokens";
import { GlobalStyle } from "@/styles/GlobalStyle";
import { ThemeModeProvider, useThemeContext } from "@/contexts/ThemeModeContext";
import { AppRouter } from "@/app/router";

const ThemedApp = () => {
  const { isDark } = useThemeContext();
  const theme = isDark ? darkTheme : lightTheme;

  return (
    <ThemeProvider theme={theme}>
      <GlobalStyle />
      <AppRouter />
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
