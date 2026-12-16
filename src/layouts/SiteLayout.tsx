import { AnimatePresence } from "framer-motion";
import { Outlet, useLocation } from "react-router-dom";
import { Footer } from "../components/Footer";
import { Navbar } from "../components/Navbar";
import { PageTransition, ScrollTopButton } from "../components/Sections";
import { ScrollToTop } from "../components/ScrollToTop";

export function SiteLayout() {
  const location = useLocation();

  return (
    <div className="site-shell">
      <ScrollToTop />
      <a className="skip-link" href="#main">Skip to content</a>
      <Navbar />
      <div id="main">
        <AnimatePresence mode="wait" initial={false}>
          <PageTransition key={location.pathname} pathname={location.pathname}>
            <Outlet />
          </PageTransition>
        </AnimatePresence>
      </div>
      <Footer />
      <ScrollTopButton />
    </div>
  );
}
