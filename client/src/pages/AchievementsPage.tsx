import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Award, BriefcaseBusiness, Frame, Target } from "lucide-react";
import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";
import { achievements } from "../data/portfolio";

const icons = [Target, Frame, Award, BriefcaseBusiness];

function AchievementCard({ achievement, index }: { achievement: typeof achievements[number]; index: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (achievement.value === null || !ref.current) return;
    const node = ref.current;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      observer.disconnect();
      if (reducedMotion) {
        setCount(achievement.value ?? 0);
        return;
      }
      const start = performance.now();
      const duration = 1400;
      const frame = (now: number) => {
        const progress = Math.min((now - start) / duration, 1);
        setCount(Math.round((achievement.value ?? 0) * (1 - (1 - progress) ** 3)));
        if (progress < 1) requestAnimationFrame(frame);
      };
      requestAnimationFrame(frame);
    }, { threshold: 0.4 });
    observer.observe(node);
    return () => observer.disconnect();
  }, [achievement.value, reducedMotion]);

  const Icon = icons[index % icons.length] ?? Award;
  return (
    <motion.article ref={ref} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .1 }} className="rounded-3xl border border-[var(--page-border)] bg-[var(--page-panel)] p-6">
      <span className="grid size-11 place-items-center rounded-2xl bg-[var(--page-accent-soft)] text-[var(--page-accent)]"><Icon size={19} /></span>
      <p className="mt-6 text-4xl font-semibold tracking-[-.06em] text-[var(--page-accent)]">{achievement.value === null ? "✓" : count.toLocaleString()}{achievement.suffix}</p>
      <h3 className="mt-2 text-sm font-semibold">{achievement.label}</h3>
      <p className="mt-2 text-[10px] leading-5 text-[var(--page-muted)]">{achievement.detail}</p>
    </motion.article>
  );
}

export default function AchievementsPage() {
  return (
    <main>
      <PageHero eyebrow="Sunset · Moments that matter" title="Small wins, real" accent="progress." visual="sun" description="A few milestones from research and product work. Metrics shown here are owner-provided resume figures, with context alongside each one." />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Progress markers" title="Signals of" accent="what’s possible." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{achievements.map((achievement, index) => <AchievementCard key={achievement.label} achievement={achievement} index={index} />)}</div>
        <div className="mt-8 rounded-2xl border border-[var(--page-border)] bg-[var(--page-accent-soft)] p-5 text-xs leading-6 text-[var(--page-muted)]">Accuracy and scale figures reflect the resume/project information provided by Mahammad Tarik; they are not independently benchmarked on this site.</div>
      </section>
      <section className="border-t border-[var(--page-border)] bg-[var(--page-panel)]/50">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-4 py-10 sm:px-6 md:flex-row md:items-center lg:px-8"><p className="text-sm font-medium">Curious about the projects behind these numbers?</p><a href="/projects" className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--page-accent)]">Explore case studies <ArrowUpRight size={13} /></a></div>
      </section>
    </main>
  );
}
