import { Outlet, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { SiteHeader } from "@/components/navigation/SiteHeader";
import { Footer } from "@/components/footer/Footer";
import { MainColumn, PageShell } from "@/layouts/PageShell.styles";
import { useThemeContext } from "@/contexts/ThemeModeContext";

export const MainLayout = () => {
  const location = useLocation();
  const { isDark, toggleTheme } = useThemeContext();

  return (
    <>
      <SiteHeader isDark={isDark} onToggleTheme={toggleTheme} />
      <PageShell>
        <MainColumn>
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.32, ease: "easeOut" }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </MainColumn>
      </PageShell>
      <Footer />
    </>
  );
};
