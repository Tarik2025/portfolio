import { Pause, Play } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { useMotionSettings } from "./MotionProvider";

const themes = [
  { id: "morning", label: "Morning" },
  { id: "afternoon", label: "Afternoon" },
  { id: "night", label: "Night" },
];
const nextTheme = {
  morning: "afternoon",
  afternoon: "night",
  night: "morning",
} as const;
const themeLabels = {
  morning: "Morning",
  afternoon: "Afternoon",
  night: "Night",
} as const;

export default function ThemeSwitcher() {
  const { theme, cycleTheme, transitioning } = useTheme();
  const { enabled, systemReduced, setEnabled } = useMotionSettings();
  const currentTheme = themes.find((item) => item.id === theme)?.id ?? "morning";
  const nextThemeLabel = themeLabels[nextTheme[theme]];

  return (
    <div className="flex items-center gap-1 rounded-full border border-[var(--page-border)] bg-[var(--page-panel)] p-1 shadow-sm" role="group" aria-label="Theme and motion controls">
      <button
        type="button"
        aria-label={`Switch theme to ${nextThemeLabel}`}
        title={`Switch theme to ${nextThemeLabel}`}
        aria-busy={transitioning}
        disabled={transitioning}
        onClick={() => { void cycleTheme(); }}
        className="grid size-11 place-items-center rounded-full transition hover:scale-105 disabled:opacity-70"
      >
        <span className={`theme-switch-orb ${currentTheme === "night" ? "theme-switch-orb--moon" : currentTheme === "morning" ? "theme-switch-orb--sunrise" : "theme-switch-orb--afternoon-sun"}`} />
      </button>
      <button type="button" aria-label={systemReduced ? "Motion reduced by system preference" : enabled ? "Turn motion effects off" : "Turn motion effects on"} title={systemReduced ? "Motion reduced by system preference" : enabled ? "Turn motion effects off" : "Turn motion effects on"} aria-pressed={enabled} disabled={systemReduced} onClick={() => setEnabled(!enabled)} className="grid size-9 place-items-center rounded-full text-[var(--page-muted)] transition hover:bg-[var(--page-accent-soft)] hover:text-[var(--page-fg)] disabled:opacity-50">
        {enabled ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
      </button>
    </div>
  );
}
