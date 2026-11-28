import { Pause, Play } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { useMotionSettings } from "./MotionProvider";
import type { ThemeName } from "../data/types";

const themes: { id: ThemeName; label: string }[] = [
    { id: "morning", label: "Morning" },
    { id: "afternoon", label: "Afternoon" },
    { id: "night", label: "Night" },
];
const nextTheme: Record<ThemeName, ThemeName> = {
    morning: "afternoon",
    afternoon: "night",
    night: "morning",
};
const themeLabels: Record<ThemeName, string> = {
    morning: "Morning",
    afternoon: "Afternoon",
    night: "Night",
};
export default function ThemeSwitcher() {
    const { theme, cycleTheme, transitioning } = useTheme();
    const { enabled, systemReduced, setEnabled } = useMotionSettings();
    const currentTheme = themes.find((item) => item.id === theme)?.id ?? "morning";
    const nextThemeLabel = themeLabels[nextTheme[theme]];
    return (<div className="flex items-center gap-1 rounded-full border border-[var(--page-border)] bg-[var(--page-panel)] p-1 shadow-sm" role="group" aria-label="Theme and motion controls">
      <button type="button" aria-label={`Switch theme to ${nextThemeLabel}`} title={`Switch theme to ${nextThemeLabel}`} aria-busy={transitioning} disabled={transitioning} onClick={() => { void cycleTheme(); }} className="grid size-11 place-items-center rounded-full transition hover:scale-105 disabled:opacity-70">
        {currentTheme === "night" ? (
          <span className="block size-9 rounded-full bg-[#aab4c3] bg-[url('/images/moon-lro-surface.jpg')] bg-cover bg-center shadow-[0_0_7px_rgba(222,235,255,.78),inset_-3px_-3px_5px_rgba(31,44,66,.35)] animate-moon-surface-spin motion-off:animate-none"/>
        ) : (
          <span className={`relative block size-9 overflow-hidden rounded-full isolate bg-[#ff922b] bg-[url('/images/sun-sdo-filament.jpg')] bg-cover bg-center [background-blend-mode:screen] animate-sun-surface-fast motion-off:animate-none ${currentTheme === "morning" ? "[box-shadow:0_0_8px_2px_rgba(255,197,103,.7),inset_-3px_-3px_8px_rgba(163,50,7,.45)]" : "[box-shadow:0_0_12px_4px_rgba(255,193,49,.9),0_0_24px_rgba(255,109,16,.92),inset_-4px_-4px_10px_rgba(163,50,7,.5)]"}`}>
            <span className={`absolute -inset-[10%] rounded-full bg-[conic-gradient(from_0deg,transparent_0deg_32deg,rgba(255,248,203,.95)_48deg,transparent_64deg_142deg,rgba(255,110,30,.88)_163deg,transparent_185deg_280deg,rgba(255,219,118,.8)_298deg,transparent_318deg)] [mask-image:radial-gradient(circle,transparent_54%,#000_61%,#000_79%,transparent_87%)] animate-sun-corona-fast motion-off:animate-none ${currentTheme === "morning" ? "opacity-[.58]" : ""}`}/>
            <span className={`absolute inset-[14%] rounded-full bg-[radial-gradient(ellipse_at_28%_42%,rgba(255,250,195,.74),transparent_38%),radial-gradient(ellipse_at_70%_66%,rgba(255,117,21,.78),transparent_54%)] mix-blend-screen animate-plasma-flow-fast motion-off:animate-none ${currentTheme === "morning" ? "opacity-[.55]" : ""}`}/>
          </span>
        )}
      </button>
      <button type="button" aria-label={systemReduced ? "Motion reduced by system preference" : enabled ? "Turn motion effects off" : "Turn motion effects on"} title={systemReduced ? "Motion reduced by system preference" : enabled ? "Turn motion effects off" : "Turn motion effects on"} aria-pressed={enabled} disabled={systemReduced} onClick={() => setEnabled(!enabled)} className="grid size-9 place-items-center rounded-full text-[var(--page-muted)] transition hover:bg-[var(--page-accent-soft)] hover:text-[var(--page-fg)] disabled:opacity-50">
        {enabled ? <Pause size={15} aria-hidden="true"/> : <Play size={15} aria-hidden="true"/>}
      </button>
    </div>);
}
