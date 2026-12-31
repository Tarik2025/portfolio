import { AdminAdd, AdminControls } from "../components/AdminControls";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Award, BriefcaseBusiness, Frame, Target } from "lucide-react";
import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";
import ApiResourceView from "../components/ApiResourceView";
import { getAchievements } from "../../services/portfolioApi";
import { useApiResource } from "../hooks/useApiResource";
import type { Achievement } from "../data/types";
import { heroImages } from "../data/heroImages";
import { fallbackAchievements } from "../data/apiFallbacks";

const icons = [Target, Frame, Award, BriefcaseBusiness];

function AchievementCard({ achievement, index }: { achievement: Achievement; index: number }) {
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
      <div className="mt-3"><AdminControls section="achievements" id={achievement.id} /></div>
    </motion.article>
  );
}

export default function AchievementsPage() {
  const { state, retry } = useApiResource(getAchievements, fallbackAchievements);

  return (
    <main>
      <PageHero eyebrow="Achievements and results" title="Selected achievements" accent="and outcomes." visual="sun" image={heroImages.achievements} description="Selected results from research, projects, and professional experience." />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <AdminAdd section="achievements" />
        <SectionHeading eyebrow="Results and recognition" title="Selected" accent="results." />
        <ApiResourceView
          state={state}
          resource="achievements"
          isEmpty={(achievements) => achievements.length === 0}
          emptyMessage="No achievements are available yet."
          onRetry={retry}
        >
          {(achievements) => (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {achievements.map((achievement, index) => <AchievementCard key={achievement.id ?? achievement.label} achievement={achievement} index={index} />)}
            </div>
          )}
        </ApiResourceView>
      </section>
      <section className="border-t border-[var(--page-border)] bg-[var(--page-panel)]/50">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-4 py-10 sm:px-6 md:flex-row md:items-center lg:px-8"><p className="text-sm font-medium">Review the projects behind these results.</p><a href="/projects" className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--page-accent)]">View case studies <ArrowUpRight size={13} /></a></div>
      </section>
    </main>
  );
}
