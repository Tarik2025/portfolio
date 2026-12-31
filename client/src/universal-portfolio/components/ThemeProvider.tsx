import { animate } from "motion";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type CSSProperties, type Dispatch, type ReactNode, type SetStateAction } from "react";
import type { ThemeName } from "../data/types";
import { useMotionSettings } from "./MotionProvider";
type ThemeContextValue = {
  theme: ThemeName;
  setTheme: Dispatch<SetStateAction<ThemeName>>;
  cycleTheme: () => Promise<void>;
  transitioning: boolean;
};

type ThemeStyles = CSSProperties & Record<`--${string}`, string>;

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
        "--page-accent": "#B94B16",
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
const transitionBackgrounds: Record<ThemeName, string> = {
    afternoon: "radial-gradient(ellipse at 50% 44%, rgba(255,190,74,.36), rgba(75,29,8,.44) 64%, rgba(16,8,15,.66))",
    night: "radial-gradient(ellipse at 50% 55%, #172443 0%, #091226 48%, #030712 100%)",
    morning: "radial-gradient(ellipse at 50% 55%, #172443 0%, #091226 48%, #030712 100%)",
};
const transitionGlows: Record<ThemeName, string> = {
    afternoon: "radial-gradient(ellipse at 50% 54%, rgba(255,183,63,.28), transparent 58%)",
    night: "radial-gradient(ellipse at 50% 54%, rgba(255,183,63,.08), transparent 58%)",
    morning: "radial-gradient(ellipse at 50% 75%, rgba(255,202,92,.42), transparent 58%)",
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
    const surfaceRef = useRef<HTMLDivElement | null>(null);
    const skyRef = useRef<HTMLDivElement | null>(null);
    const sunRef = useRef<HTMLDivElement | null>(null);
    const moonRef = useRef<HTMLDivElement | null>(null);
    const moonShadowRef = useRef<HTMLDivElement | null>(null);
    const { enabled } = useMotionSettings();
    useEffect(() => {
        window.localStorage.setItem("tarik-portfolio-theme", theme);
    }, [theme]);
    const cycleTheme = useCallback(async () => {
        if (transitionInProgress.current)
            return;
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
            }
            else if (targetTheme === "night") {
                await Promise.all([
                    animate(sun, { y: [0, 300], opacity: [1, 0], scale: [1.1, 0.6], filter: ["brightness(1.5)", "brightness(.18)"] }, { duration: 2.4, ease: "easeIn" }).finished,
                    animate(moon, { y: [-260, 0], opacity: [0, 1], scale: [0.72, 1] }, { duration: 2.4, ease: "easeOut" }).finished,
                    animate(moonShadow, { transform: ["translateX(110%)", "translateX(110%)"] }, { duration: 0.2 }).finished,
                ]);
            }
            else {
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
        }
        finally {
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
    return (<ThemeContext.Provider value={{ theme, setTheme, cycleTheme, transitioning }}>
      <div data-theme={theme} data-motion={enabled ? "on" : "off"} style={themeValues[theme]} className="relative isolate min-h-screen overflow-clip bg-[var(--page-bg)] font-display text-[var(--page-fg)] transition-colors duration-700">
        <div ref={surfaceRef} className="min-h-screen">
          {children}
        </div>
        <div ref={skyRef} aria-hidden="true" data-transition-to={transitionTarget} style={{ background: transitionBackgrounds[transitionTarget] }} className="pointer-events-none fixed inset-0 z-[110] grid place-items-center overflow-hidden opacity-0 will-change-[opacity]">
          <div className="pointer-events-none absolute inset-0" style={{ background: transitionGlows[transitionTarget] }}/>
          <div ref={sunRef} className="absolute z-[1] aspect-square w-[clamp(230px,38vw,460px)] overflow-visible rounded-full bg-[radial-gradient(circle_at_34%_30%,#fff6cf_0%,#ffbd3e_28%,#f4520b_66%,#4b0702_100%)] opacity-0 shadow-[0_0_35px_12px_rgba(255,165,41,.88),0_0_130px_55px_rgba(255,99,18,.7),0_0_310px_120px_rgba(255,79,10,.34),inset_-24px_-24px_52px_rgba(63,5,0,.72)] will-change-[transform,opacity,filter]">
            <img className="absolute -inset-[2%] size-[104%] rounded-full object-cover mix-blend-screen saturate-[1.65] contrast-[1.2] brightness-[1.08] animate-sun-surface motion-off:animate-none" src="/images/sun-sdo-filament.jpg" alt="" draggable="false"/>
            <span className="absolute -inset-[18%] z-[2] rounded-full bg-[conic-gradient(from_0deg,transparent_0deg_36deg,rgba(255,190,83,.92)_50deg,transparent_72deg_128deg,rgba(255,123,32,.82)_145deg,transparent_174deg_258deg,rgba(255,213,122,.85)_278deg,transparent_318deg)] blur-[7px] [mask-image:radial-gradient(circle,transparent_50%,#000_55%,#000_70%,transparent_79%)] animate-sun-corona motion-off:animate-none"/>
            <span className="absolute -inset-[3%] z-[1] rounded-full bg-[radial-gradient(ellipse_17%_9%_at_29%_42%,rgba(255,242,171,.88),transparent_100%),radial-gradient(ellipse_13%_8%_at_72%_56%,rgba(255,221,110,.8),transparent_100%),radial-gradient(ellipse_12%_8%_at_55%_22%,rgba(255,149,35,.76),transparent_100%),radial-gradient(ellipse_18%_9%_at_42%_80%,rgba(255,176,55,.7),transparent_100%)] blur-[11px] mix-blend-screen animate-plasma-flow motion-off:animate-none"/>
          </div>
          <div ref={moonRef} className="absolute z-[2] aspect-square w-[clamp(230px,38vw,460px)] overflow-hidden rounded-full bg-[#d3d9e3] opacity-0 shadow-[0_0_28px_8px_rgba(213,228,255,.32),0_0_100px_36px_rgba(128,163,223,.22),inset_-20px_-18px_32px_rgba(18,30,52,.48)] will-change-[transform,opacity]">
            <img className="size-full rounded-full object-cover brightness-[.92] contrast-[1.12] animate-moon-surface-spin motion-off:animate-none" src="/images/moon-lro-surface.jpg" alt="" draggable="false"/>
            <div ref={moonShadowRef} className="absolute -inset-px rounded-full bg-[radial-gradient(circle_at_30%_30%,#384256,#111a2b_72%)] shadow-[-8px_0_14px_rgba(3,8,19,.45)] translate-x-[110%] will-change-transform"/>
          </div>
        </div>
      </div>
    </ThemeContext.Provider>);
}
// Safe outside the provider, for components that only need to pick an asset.
export function useThemeName(): ThemeName {
    return useContext(ThemeContext)?.theme ?? "morning";
}
export function useTheme(): ThemeContextValue {
    const context = useContext(ThemeContext);
    if (!context)
        throw new Error("useTheme must be used within ThemeProvider");
    return context;
}
