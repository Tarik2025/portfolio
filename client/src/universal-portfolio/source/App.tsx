import { BrowserRouter } from "react-router-dom";
import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import PageTransition from "../components/PageTransition";
import ThemeAtmosphere from "../components/ThemeAtmosphere";
import { ThemeProvider } from "../components/ThemeProvider";
import { MotionProvider } from "../components/MotionProvider";
import MotionRuntime from "../components/MotionRuntime";
import { navigation } from "../data/portfolio";

function getPageName(pathname: string) {
  const page = navigation.find((item) => item.to === pathname);
  if (page) return page.label;
  if (pathname === "/search") return "Search";
  if (pathname === "/internships") return "Internships";
  if (pathname.startsWith("/experience/")) return "Experience details";
  if (pathname.startsWith("/projects/")) return "Project details";
  if (pathname === "/admin") return "Admin sign in";
  if (pathname.startsWith("/admin/edit/")) return "Admin editor";
  if (pathname === "/admin/dashboard") return "Admin dashboard";
  return "Page not found";
}

function SiteLayout() {
  const { pathname } = useLocation();
  const mainContentRef = useRef<HTMLDivElement>(null);
  const previousPathname = useRef(pathname);
  const pageName = getPageName(pathname);

  useEffect(() => {
    document.title = pageName === "Home"
      ? "Shaik Mahammad Tarik | Portfolio"
      : `${pageName} | Shaik Mahammad Tarik | Portfolio`;
    if (previousPathname.current !== pathname) {
      mainContentRef.current?.focus({ preventScroll: true });
    }
    previousPathname.current = pathname;
  }, [pageName, pathname]);

  return (
    <div className="relative z-10 min-h-screen">
      <a href="#main-content" className="sr-only z-[100] rounded-full bg-[var(--page-fg)] px-4 py-2 text-sm text-[var(--page-bg)] focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to content
      </a>
      <Navbar />
      <div ref={mainContentRef} id="main-content" tabIndex={-1}><PageTransition /></div>
      <span className="sr-only" aria-live="polite" aria-atomic="true">{pageName} page</span>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <MotionProvider>
      <ThemeProvider>
        <ThemeAtmosphere />
        <BrowserRouter>
          <MotionRuntime />
          <SiteLayout />
        </BrowserRouter>
      </ThemeProvider>
    </MotionProvider>
  );
}
