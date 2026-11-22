import { motion } from "framer-motion";
import { useTheme } from "./ThemeProvider";

const stars = Array.from({ length: 34 }, (_, index) => ({
  left: `${(index * 37 + 13) % 100}%`,
  top: `${(index * 61 + 9) % 100}%`,
  delay: `${(index % 7) * 0.3}s`,
}));

export default function ThemeAtmosphere() {
  const { theme } = useTheme();
  const glowByTheme = {
    morning: "from-sky-200/70 via-blue-100/20 to-transparent",
    afternoon: "from-amber-200/70 via-orange-100/25 to-transparent",
    night: "from-cyan-500/15 via-indigo-500/10 to-transparent",
  };

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <motion.div
        key={theme}
        initial={{ opacity: 0.25, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
        className={`absolute -right-36 -top-40 size-[min(70vw,760px)] rounded-full bg-radial from-[var(--page-accent-soft)] via-transparent to-transparent blur-3xl`}
      />
      <div className={`absolute inset-0 bg-gradient-to-br ${glowByTheme[theme]} transition-colors duration-[1500ms]`} />
      {theme === "morning" && (
        <>
          <div className="absolute -bottom-36 left-[-10%] h-[38vh] w-[120%] rounded-[50%] bg-gradient-to-t from-sky-300/35 to-transparent blur-2xl" />
          <div className="absolute right-[12%] top-[18%] size-40 rounded-full bg-amber-200/35 blur-3xl" />
          <div className="absolute left-[13%] top-[22%] h-10 w-40 animate-drift rounded-full bg-white/50 blur-xl" />
          <div className="absolute right-[15%] top-[32%] h-8 w-32 animate-drift rounded-full bg-white/45 blur-xl [animation-delay:-8s]" />
          <svg className="absolute right-[28%] top-[23%] w-20 text-slate-600/50" viewBox="0 0 120 40">
            <path d="M4 20q10-13 20 0 10-13 20 0M55 11q8-10 16 0 8-10 16 0M88 25q7-9 14 0 7-9 14 0" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="2" />
          </svg>
        </>
      )}
      {theme === "afternoon" && (
        <div className="absolute inset-0 opacity-30">
          {stars.slice(0, 18).map((star, index) => (
            <span key={index} className="absolute size-1 rounded-full bg-orange-500 animate-float" style={{ left: star.left, top: star.top, animationDelay: star.delay }} />
          ))}
          <svg className="absolute right-[8%] top-[18%] h-64 w-64 text-orange-500/30" viewBox="0 0 256 256">
            <path d="M20 130h75l30-65 35 120 27-55h49" fill="none" stroke="currentColor" strokeDasharray="5 7" strokeWidth="2" />
            <circle cx="20" cy="130" r="4" fill="currentColor" /><circle cx="95" cy="130" r="4" fill="currentColor" /><circle cx="125" cy="65" r="4" fill="currentColor" /><circle cx="160" cy="185" r="4" fill="currentColor" /><circle cx="187" cy="130" r="4" fill="currentColor" /><circle cx="236" cy="130" r="4" fill="currentColor" />
          </svg>
        </div>
      )}
      {theme === "night" && (
        <>
          {stars.map((star, index) => (
            <span key={index} className="absolute size-1 rounded-full bg-slate-100/80 shadow-[0_0_10px_rgba(165,243,252,.75)] animate-twinkle" style={{ left: star.left, top: star.top, animationDelay: star.delay }} />
          ))}
          <motion.div
            initial={{ x: "110vw", y: "-10vh", opacity: 0 }}
            animate={{ x: "-20vw", y: "40vh", opacity: [0, 1, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 11, ease: "linear" }}
            className="absolute right-0 top-0 h-px w-32 rotate-[28deg] bg-gradient-to-r from-transparent via-cyan-200 to-transparent shadow-[0_0_16px_2px_rgba(34,211,238,.5)]"
          />
        </>
      )}
    </div>
  );
}
