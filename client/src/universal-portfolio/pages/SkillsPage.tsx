import { AdminAdd, AdminControls } from "../components/AdminControls";
import { useState } from "react";
import { motion } from "framer-motion";
import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";
import SkillDialog from "../components/SkillDialog";
import ApiResourceView from "../components/ApiResourceView";
import { getSkills } from "../../services/portfolioApi";
import type { Skill } from "../data/types";
import { useApiResource } from "../hooks/useApiResource";
import { heroImages } from "../data/heroImages";
import { fallbackSkills } from "../data/apiFallbacks";

export default function SkillsPage() {
  const [category, setCategory] = useState("All");
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null);
  const { state, retry } = useApiResource(getSkills, fallbackSkills);

  return (
    <main>
      <PageHero eyebrow="Skills and technologies" title="Technical skills" accent="in practice." visual="orbit" image={heroImages.skills} description="Explore the technologies I’ve used, the projects where they appear, and the work they support." />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Skills by category" title="Browse technologies" accent="by category." description="Select a technology to view related projects and experience." />
        <ApiResourceView
          state={state}
          resource="skills"
          isEmpty={(skills) => skills.length === 0}
          emptyMessage="No skills have been added to the portfolio yet."
          onRetry={retry}
        >
          {(skills) => {
            const categories = ["All", ...new Set(skills.map((skill) => skill.category))];
            const filteredSkills = category === "All" ? skills : skills.filter((skill) => skill.category === category);
            const innerSkills = filteredSkills.filter((_, index) => index % 2 === 0);
            const outerSkills = filteredSkills.filter((_, index) => index % 2 !== 0);

            return (
              <>
                <div className="mb-7 flex flex-wrap gap-2" role="group" aria-label="Filter skills by category">
                  {categories.map((item) => <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)} className={`min-h-9 rounded-full border px-4 text-[10px] font-semibold transition ${category === item ? "border-[var(--page-accent)] bg-[var(--page-accent)] text-white" : "border-[var(--page-border)] bg-[var(--page-panel)] text-[var(--page-muted)] hover:text-[var(--page-fg)]"}`}>{item}</button>)}
                </div>
                <p className="sr-only" aria-live="polite" aria-atomic="true">
                  Showing {filteredSkills.length} {filteredSkills.length === 1 ? "skill" : "skills"}
                </p>
                <AdminAdd section="skills" />
                <div className="mb-5 flex flex-wrap gap-2">{[...new Map(skills.map((skill) => [skill.category, skill.slug.slice(0, skill.slug.lastIndexOf("-"))])).entries()].map(([name, recordId]) => <AdminControls key={recordId} section="skills" id={recordId} label={name} />)}</div>
                <div className="relative rounded-[2rem] border border-[var(--page-border)] bg-[var(--page-panel)] p-5 sm:p-8">
                  <div className="group relative mx-auto my-12 aspect-square w-full max-w-[620px]" role="group" aria-label="Interactive skills diagram" aria-describedby="skills-diagram-help">
                    <div className="absolute left-1/2 top-1/2 grid size-[clamp(72px,16%,110px)] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-[var(--page-accent)] bg-[var(--page-bg)] text-center text-[clamp(8px,1.5vw,11px)] font-extrabold tracking-[.12em] text-[var(--page-accent)] shadow-[0_0_45px_var(--page-accent-soft)]"><span>MAHAMMAD<br />TARIK</span></div>
                    {[innerSkills, outerSkills].map((ring, ringIndex) => (
              <div key={ringIndex} className={`absolute left-1/2 top-1/2 aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[var(--page-border)] group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused] motion-off:animate-none ${ringIndex === 0 ? "w-[43%] animate-galaxy-spin" : "w-[80%] animate-galaxy-spin-slow"}`}>
                {ring.map((skill, index) => {
                  const angle = 2 * Math.PI * index / ring.length - Math.PI / 2;
                  return (
                    <div key={skill.slug} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${50 + 50 * Math.cos(angle)}%`, top: `${50 + 50 * Math.sin(angle)}%` }}>
                      <div className={`group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused] motion-off:animate-none ${ringIndex === 0 ? "animate-galaxy-counter" : "animate-galaxy-counter-slow"}`}>
                        <motion.button type="button" onClick={() => setSelectedSkill(skill)} className="grid size-[clamp(48px,10vw,74px)] aspect-square place-items-center rounded-full border bg-[var(--page-bg)] text-[clamp(8px,1.3vw,11px)] font-bold text-[var(--page-fg)] transition-[filter,box-shadow] duration-200 hover:brightness-125 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--page-accent)]" style={{ borderColor: skill.color, boxShadow: `0 0 24px ${skill.color}55` }}>
                          <span>{skill.name}</span>
                        </motion.button>
                      </div>
                    </div>
                  );
                })}
              </div>
            ))}
                  </div>
                  <p id="skills-diagram-help" className="mt-4 text-center text-xs text-[var(--page-muted)]">Select a skill to view its category.</p>
                </div>
                <SkillDialog skill={selectedSkill} projects={[]} experiences={[]} onClose={() => setSelectedSkill(null)} />
              </>
            );
          }}
        </ApiResourceView>
      </section>
    </main>
  );
}
