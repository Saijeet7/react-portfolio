import type { ReactNode } from "react";
import { ThemeProvider } from "styled-components";
import { HelmetProvider, type HelmetServerState } from "react-helmet-async";
import { theme } from "@/styles/tokens";
import { GlobalStyle } from "@/styles/GlobalStyle";
import { ThemeModeProvider } from "@/contexts/ThemeModeContext";

interface AppProps {
  /** The router: browser router in the browser, static router at build time. */
  children: ReactNode;
  helmetContext?: { helmet?: HelmetServerState };
}

export const App = ({ children, helmetContext }: AppProps) => (
  <HelmetProvider context={helmetContext}>
    <ThemeModeProvider>
      <ThemeProvider theme={theme}>
        <GlobalStyle />
        {children}
      </ThemeProvider>
    </ThemeModeProvider>
  </HelmetProvider>
);
