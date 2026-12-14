import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { SiteHeader } from "@/components/navigation/SiteHeader";
import { Footer } from "@/components/footer/Footer";
import { MainColumn, PageShell } from "@/layouts/PageShell.styles";
import { useThemeContext } from "@/contexts/ThemeModeContext";

export const MainLayout = () => {
  const { pathname } = useLocation();
  const { isDark, toggleTheme } = useThemeContext();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <a className="screen-reader-text" href="#main">
        Skip to content
      </a>
      <SiteHeader isDark={isDark} onToggleTheme={toggleTheme} />
      <PageShell>
        <MainColumn id="main">
          <Outlet />
        </MainColumn>
      </PageShell>
      <Footer />
    </>
  );
};
