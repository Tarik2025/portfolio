import { motion } from "framer-motion";
import { ArrowUpRight, BookOpen, Compass, Lightbulb, MoveRight } from "lucide-react";
import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";
import TerminalCard from "../components/TerminalCard";
import { education } from "../data/portfolio";
import { heroImages } from "../data/heroImages";

const principles = [
  { title: "Learn the real workflow", text: "Understand who uses a system and what they are trying to accomplish before choosing a technical solution.", Icon: Compass },
  { title: "Make the complex usable", text: "Build clear interfaces and reliable automation around workflows with many moving parts.", Icon: Lightbulb },
  { title: "Keep getting better", text: "Treat feedback, testing, and accessibility as part of engineering—not as a finishing pass.", Icon: BookOpen },
];

export default function AboutPage() {
  return (
    <main>
      <PageHero eyebrow="Morning · A closer introduction" title="The person behind" accent="the pull request." visual="wave" image={heroImages.portrait} description="I’m Mahammad Tarik, an engineer who likes thoughtful products, clear systems, and the satisfaction of making something work better than it did yesterday." />
      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-[1fr_.85fr] lg:px-8">
        <div>
          <SectionHeading eyebrow="My journey" title="Curiosity became" accent="a craft." />
          <p className="text-sm leading-7 text-[var(--page-muted)]">I started in Electronics and Communication Engineering, where problem-solving moved between theory, code, and practical constraints. Over time, software became the place where those interests met: building interfaces, automating repeatable work, and exploring what machine learning can do with real data.</p>
          <p className="mt-4 text-sm leading-7 text-[var(--page-muted)]">Today, I’m a Software Engineer Intern at Emmes Group, contributing to clinical technology workflows. My earlier analytics and research internships introduced me to data work and computer vision; they still shape how I approach software—curious, careful, and focused on the people using it.</p>
          <div className="mt-7 rounded-2xl border border-[var(--page-border)] bg-[var(--page-panel)] p-5">
            <p className="text-[9px] font-bold uppercase tracking-widest text-[var(--page-accent)]">Education</p>
            <h3 className="mt-2 text-lg font-semibold">{education.school}</h3>
            <p className="mt-1 text-xs text-[var(--page-muted)]">{education.degree}</p>
            <p className="mt-3 text-xs text-[var(--page-muted)]">{education.period} <span className="mx-2">·</span> CGPA {education.cgpa}</p>
          </div>
        </div>
        <div className="space-y-5">
          <TerminalCard />
          <div className="flex items-center gap-3 rounded-2xl border border-[var(--page-border)] bg-[var(--page-accent-soft)] p-4 text-xs leading-5 text-[var(--page-muted)]">
            <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[var(--page-bg)] text-[var(--page-accent)]"><MoveRight size={16} /></span>
            <p>From early questions to dependable software—every project is a chance to learn something useful.</p>
          </div>
        </div>
      </section>
      <section className="border-y border-[var(--page-border)] bg-[var(--page-panel)]/50">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Engineering mindset" title="How I like to" accent="work." description="A few principles I try to bring into every collaboration." />
          <div className="grid gap-4 md:grid-cols-3">{principles.map(({ title, text, Icon }, index) => (
            <motion.article key={title} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .1 }} className="rounded-3xl border border-[var(--page-border)] bg-[var(--page-bg)]/70 p-6">
              <span className="grid size-11 place-items-center rounded-2xl bg-[var(--page-accent-soft)] text-[var(--page-accent)]"><Icon size={19} /></span>
              <h3 className="mt-5 font-semibold">{title}</h3><p className="mt-2 text-xs leading-6 text-[var(--page-muted)]">{text}</p>
            </motion.article>
          ))}</div>
          <a href="https://www.linkedin.com/in/shaik-tarik-3a0504237/" target="_blank" rel="noreferrer" className="mt-7 inline-flex items-center gap-1 text-xs font-semibold text-[var(--page-accent)]">Connect on LinkedIn <ArrowUpRight size={13} /></a>
        </div>
      </section>
    </main>
  );
}
