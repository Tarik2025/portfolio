import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";
import SkillDialog from "../components/SkillDialog";
import { experiences, projects, skills } from "../data/portfolio";
import type { Skill } from "../data/types";
import { useMotionSettings } from "../components/MotionProvider";

const categories = ["All", ...new Set(skills.map((skill) => skill.category))];

export default function SkillsPage() {
  const [category, setCategory] = useState("All");
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null);
  const filteredSkills = useMemo(() => category === "All" ? skills : skills.filter((skill) => skill.category === category), [category]);
  const { enabled } = useMotionSettings();
  const innerSkills = filteredSkills.filter((_, index) => index % 2 === 0);
  const outerSkills = filteredSkills.filter((_, index) => index % 2 !== 0);

  return (
    <main>
      <PageHero eyebrow="Late morning · Tools & techniques" title="A constellation of" accent="useful skills." visual="orbit" description="Skills make more sense in context. Explore the technologies I’ve used, where they show up, and the kind of work they support." />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Interactive skills map" title="Find the right" accent="planet." description="Choose a technology to see how it connects to my projects and experience." />
        <div className="mb-7 flex flex-wrap gap-2" role="group" aria-label="Filter skills by category">
          {categories.map((item) => <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)} className={`min-h-9 rounded-full border px-4 text-[10px] font-semibold transition ${category === item ? "border-[var(--page-accent)] bg-[var(--page-accent)] text-white" : "border-[var(--page-border)] bg-[var(--page-panel)] text-[var(--page-muted)] hover:text-[var(--page-fg)]"}`}>{item}</button>)}
        </div>
        <div className="relative rounded-[2rem] border border-[var(--page-border)] bg-[var(--page-panel)] p-5 sm:p-8">
          <div className="skill-galaxy" aria-label="Skill galaxy">
            <div className="galaxy-center"><span>MAHAMMAD<br />TARIK</span></div>
            {[innerSkills, outerSkills].map((ring, ringIndex) => (
              <div key={ringIndex} className={`galaxy-orbit galaxy-orbit-${ringIndex + 1}`}>
                {ring.map((skill, index) => {
                  const angle = 2 * Math.PI * index / ring.length - Math.PI / 2;
                  return (
                    <div key={skill.slug} className="galaxy-position" style={{ left: `${50 + 50 * Math.cos(angle)}%`, top: `${50 + 50 * Math.sin(angle)}%` }}>
                      <div className="galaxy-counter">
                        <motion.button type="button" drag={enabled} dragMomentum={false} dragElastic={0.15} onClick={() => setSelectedSkill(skill)} className="skill-planet focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--page-accent)]" style={{ borderColor: skill.color, boxShadow: `0 0 24px ${skill.color}55` }}>
                          <span>{skill.name}</span>
                        </motion.button>
                      </div>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
          <p className="mt-4 text-center text-xs text-[var(--page-muted)]">Select a planet to explore its connections. Drag planets to play.</p>
        </div>
      </section>
      <SkillDialog skill={selectedSkill} projects={projects} experiences={experiences} onClose={() => setSelectedSkill(null)} />
    </main>
  );
}
