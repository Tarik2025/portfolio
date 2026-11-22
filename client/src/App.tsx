import { BrowserRouter } from "react-router-dom";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import PageTransition from "./components/PageTransition";
import ThemeAtmosphere from "./components/ThemeAtmosphere";
import { ThemeProvider } from "./components/ThemeProvider";
import { MotionProvider } from "./components/MotionProvider";
import MotionRuntime from "./components/MotionRuntime";

function SiteLayout() {
  return (
    <div className="relative z-10 min-h-screen">
      <a href="#main-content" className="sr-only z-[100] rounded-full bg-[var(--page-fg)] px-4 py-2 text-sm text-[var(--page-bg)] focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to content
      </a>
      <Navbar />
      <div id="main-content"><PageTransition /></div>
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
