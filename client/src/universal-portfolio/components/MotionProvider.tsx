import { MotionConfig, useReducedMotion } from "framer-motion";
import { createContext, useContext, useState, type ReactNode } from "react";

type MotionContextValue = {
  enabled: boolean;
  systemReduced: boolean;
  setEnabled: (enabled: boolean) => void;
};

const MotionContext = createContext<MotionContextValue | null>(null);

export function MotionProvider({ children }: { children: ReactNode }) {
  const reducedMotion = useReducedMotion();
  const [preference, setPreference] = useState(() => localStorage.getItem("tarik-motion") !== "off");
  const enabled = preference && !reducedMotion;

  function setEnabled(value: boolean) {
    localStorage.setItem("tarik-motion", value ? "on" : "off");
    setPreference(value);
  }

  return (
    <MotionContext.Provider value={{ enabled, systemReduced: Boolean(reducedMotion), setEnabled }}>
      <MotionConfig reducedMotion={enabled ? "never" : "always"}>
        <div data-motion={enabled ? "on" : "off"}>{children}</div>
      </MotionConfig>
    </MotionContext.Provider>
  );
}

export function useMotionSettings() {
  const context = useContext(MotionContext);
  if (!context) throw new Error("useMotionSettings must be used within MotionProvider");
  return context;
}
