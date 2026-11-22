import { animate } from "motion";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import type { ThemeName } from "../data/types";
import { useMotionSettings } from "./MotionProvider";

type ThemeContextValue = {
  theme: ThemeName;
  setTheme: (theme: ThemeName) => void;
  cycleTheme: () => Promise<void>;
  transitioning: boolean;
};

type ThemeStyles = CSSProperties & {
  "--page-bg": string;
  "--page-fg": string;
  "--page-muted": string;
  "--page-panel": string;
  "--page-border": string;
  "--page-accent": string;
  "--page-accent-soft": string;
};

const themeValues: Record<ThemeName, ThemeStyles> = {
  morning: {
    "--page-bg": "#EAF4FF",
    "--page-fg": "#14243A",
    "--page-muted": "#50677F",
    "--page-panel": "rgba(255,255,255,.72)",
    "--page-border": "rgba(28,66,100,.14)",
    "--page-accent": "#2563EB",
    "--page-accent-soft": "rgba(37,99,235,.10)",
  },
  afternoon: {
    "--page-bg": "#FFF8ED",
    "--page-fg": "#1C2838",
    "--page-muted": "#665C50",
    "--page-panel": "rgba(255,255,255,.78)",
    "--page-border": "rgba(84,62,36,.16)",
    "--page-accent": "#C65B20",
    "--page-accent-soft": "rgba(198,91,32,.10)",
  },
  night: {
    "--page-bg": "#030712",
    "--page-fg": "#E5E7EB",
    "--page-muted": "#9CA3AF",
    "--page-panel": "rgba(15,23,42,.78)",
    "--page-border": "rgba(148,163,184,.16)",
    "--page-accent": "#06B6D4",
    "--page-accent-soft": "rgba(6,182,212,.12)",
  },
};

const ThemeContext = createContext<ThemeContextValue | null>(null);
const nextTheme: Record<ThemeName, ThemeName> = {
  morning: "afternoon",
  afternoon: "night",
  night: "morning",
};
function getInitialTheme(): ThemeName {
  const savedTheme = window.localStorage.getItem("tarik-portfolio-theme");
  return savedTheme === "afternoon" || savedTheme === "night" ? savedTheme : "morning";
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<ThemeName>(getInitialTheme);
  const [transitioning, setTransitioning] = useState(false);
  const [transitionTarget, setTransitionTarget] = useState<ThemeName>("afternoon");
  const transitionInProgress = useRef(false);
  const surfaceRef = useRef<HTMLDivElement>(null);
  const skyRef = useRef<HTMLDivElement>(null);
  const sunRef = useRef<HTMLDivElement>(null);
  const moonRef = useRef<HTMLDivElement>(null);
  const moonShadowRef = useRef<HTMLDivElement>(null);
  const { enabled } = useMotionSettings();

  useEffect(() => {
    window.localStorage.setItem("tarik-portfolio-theme", theme);
  }, [theme]);

  const cycleTheme = useCallback(async () => {
    if (transitionInProgress.current) return;
    const targetTheme = nextTheme[theme];
    if (!enabled || !surfaceRef.current || !skyRef.current || !sunRef.current || !moonRef.current || !moonShadowRef.current) {
      setTheme(targetTheme);
      return;
    }

    transitionInProgress.current = true;
    setTransitioning(true);
    setTransitionTarget(targetTheme);
    const surface = surfaceRef.current;
    const sky = skyRef.current;
    const sun = sunRef.current;
    const moon = moonRef.current;
    const moonShadow = moonShadowRef.current;
    try {
      await Promise.all([
        animate(sky, { opacity: [0, 1] }, { duration: 0.25, ease: "easeOut" }).finished,
        animate(surface, { filter: ["blur(0px)", "blur(8px)"] }, { duration: 0.65, ease: "easeInOut" }).finished,
      ]);

      if (targetTheme === "afternoon") {
        await Promise.all([
          animate(sun, { y: [260, 0], opacity: [0, 1], scale: [0.3, 1.1], filter: ["brightness(.5)", "brightness(1.9)"] }, { duration: 2.4, ease: "easeOut" }).finished,
          animate(moon, { opacity: [0, 0] }, { duration: 0.2 }).finished,
        ]);
      } else if (targetTheme === "night") {
        await Promise.all([
          animate(sun, { y: [0, 300], opacity: [1, 0], scale: [1.1, 0.6], filter: ["brightness(1.5)", "brightness(.18)"] }, { duration: 2.4, ease: "easeIn" }).finished,
          animate(moon, { y: [-260, 0], opacity: [0, 1], scale: [0.72, 1] }, { duration: 2.4, ease: "easeOut" }).finished,
          animate(moonShadow, { transform: ["translateX(110%)", "translateX(110%)"] }, { duration: 0.2 }).finished,
        ]);
      } else {
        await Promise.all([
          animate(moonShadow, { transform: ["translateX(110%)", "translateX(52%)", "translateX(0%)"] }, { duration: 2.6, ease: "easeInOut" }).finished,
          animate(moon, { y: [0, -180], opacity: [1, 0] }, { duration: 2.6, ease: "easeIn" }).finished,
          animate(sun, { y: [260, 0], opacity: [0, 1], scale: [0.28, 1.1], filter: ["brightness(.4)", "brightness(1.9)"] }, { duration: 2.6, ease: "easeOut" }).finished,
        ]);
      }

      setTheme(targetTheme);
      await Promise.all([
        animate(sky, { opacity: [1, 0] }, { duration: 1.05, ease: "easeInOut" }).finished,
        animate(surface, { filter: ["blur(8px)", "blur(0px)"] }, { duration: 1.05, ease: "easeOut" }).finished,
      ]);
    } finally {
      sky.style.opacity = "0";
      sun.style.opacity = "0";
      sun.style.transform = "";
      sun.style.filter = "";
      moon.style.opacity = "0";
      moon.style.transform = "";
      moonShadow.style.transform = "";
      surface.style.filter = "";
      transitionInProgress.current = false;
      setTransitioning(false);
    }
  }, [enabled, theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, cycleTheme, transitioning }}>
      <div
        data-theme={theme}
        style={themeValues[theme]}
        className="relative isolate min-h-screen overflow-clip bg-[var(--page-bg)] font-display text-[var(--page-fg)] transition-colors duration-700"
      >
        <div ref={surfaceRef} className="min-h-screen">
          {children}
        </div>
        <div
          ref={skyRef}
          aria-hidden="true"
          data-transition-to={transitionTarget}
          className="theme-transition-sky pointer-events-none fixed inset-0 z-[110] grid place-items-center opacity-0"
        >
          <div ref={sunRef} className="theme-transition-sun">
            <img src="/images/sun-sdo-filament.jpg" alt="" draggable="false" />
          </div>
          <div ref={moonRef} className="theme-transition-moon">
            <img src="/images/moon-lro-surface.jpg" alt="" draggable="false" />
            <div ref={moonShadowRef} className="theme-transition-moon-shadow" />
          </div>
        </div>
      </div>
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used within ThemeProvider");
  return context;
}
