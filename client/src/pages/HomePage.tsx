import { motion } from "framer-motion";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { ArrowDown, ArrowRight, ArrowUpRight, Code2, Download, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { achievements, contact, education, experiences, projects, skills } from "../data/portfolio";
import ExperienceCard from "../components/ExperienceCard";
import ProjectCard from "../components/ProjectCard";
import SectionHeading from "../components/SectionHeading";
import TerminalCard from "../components/TerminalCard";
import { Button } from "../components/ui/button";
import { useMotionSettings } from "../components/MotionProvider";

gsap.registerPlugin(SplitText);

export default function HomePage() {
  const heading = useRef<HTMLHeadingElement>(null);
  const { enabled } = useMotionSettings();
  useLayoutEffect(() => {
    if (!enabled || !heading.current) return;
    const split = SplitText.create(heading.current, { type: "chars", aria: "none" });
    const timeline = gsap.timeline();
    timeline.from(split.chars, {
      x: (index: number) => (index % 2 ? 1 : -1) * (25 + index % 5 * 9),
      y: (index: number) => (index % 3 - 1) * 40,
      rotation: (index: number) => (index % 2 ? 1 : -1) * 18,
      duration: 1.1,
      ease: "power3.out",
      stagger: 0.025,
    });
    return () => { timeline.kill(); split.revert(); };
  }, [enabled]);

  return (
    <main>
      <section className="relative mx-auto grid min-h-[calc(100svh-64px)] max-w-7xl items-center gap-8 overflow-hidden px-4 py-14 sm:px-6 md:grid-cols-[1.05fr_.95fr] md:py-20 lg:px-8">
        <div className="relative z-10">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--page-border)] bg-[var(--page-panel)] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[var(--page-muted)]">
            <span className="size-1.5 animate-pulse rounded-full bg-emerald-500" /> Software Engineer Intern · Emmes Group
          </motion.div>
          <h1 ref={heading} aria-label="Hello, I'm Mahammad Tarik." className="max-w-3xl text-[clamp(2.5rem,14vw,3.75rem)] font-semibold leading-[.92] tracking-[-.08em] sm:text-7xl lg:text-[6.6rem]">
            Hello,<br />I&apos;m <span className="font-editorial font-normal italic text-[var(--page-accent)]">Mahammad</span><br />Tarik.
          </h1>
          <motion.p initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .16 }} className="mt-7 max-w-lg text-sm leading-7 text-[var(--page-muted)] sm:text-base">
            I build thoughtful software for real-world workflows—across full-stack products, automation, and applied AI.
          </motion.p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild><Link to="/about">Explore my journey <ArrowDown size={15} /></Link></Button>
            <Button asChild variant="soft"><a href={contact.resume} download>View resume <Download size={15} /></a></Button>
          </div>
          <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-[10px] font-medium uppercase tracking-widest text-[var(--page-muted)]">
            <span className="inline-flex items-center gap-2"><Code2 size={13} className="text-[var(--page-accent)]" /> Full-stack engineering</span>
            <span className="inline-flex items-center gap-2"><Sparkles size={13} className="text-[var(--page-accent)]" /> AI & automation</span>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-[500px]">
          <motion.div initial={{ opacity: 0, scale: .85, rotate: -6 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: .8 }} className="relative mx-auto aspect-square max-h-[460px] max-w-[460px]">
            <div className="absolute inset-2 rounded-full border border-[var(--page-border)]" />
            <div className="absolute inset-[12%] rounded-full border border-dashed border-[var(--page-border)]" />
            <div className="absolute inset-[23%] rounded-full bg-gradient-to-br from-amber-100 via-amber-300 to-orange-400 shadow-[0_0_100px_rgba(245,158,11,.3)]" />
            <div className="absolute inset-x-[-8%] bottom-[10%] h-[28%] rounded-[50%] bg-gradient-to-t from-sky-500/45 to-transparent blur-2xl" />
            <div className="absolute left-1/2 top-[16%] z-10 aspect-square w-[68%] -translate-x-1/2 overflow-hidden rounded-full border-4 border-white/65 bg-[var(--page-bg)] shadow-2xl shadow-slate-950/25">
              <img src="/images/Profile.jpg" alt="Mahammad Tarik by a lakeside at dusk" className="size-full object-cover object-[center_42%]" fetchPriority="high" />
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-slate-950/55 to-transparent" />
              <span className="absolute bottom-4 left-0 right-0 text-center text-[9px] font-semibold uppercase tracking-[.2em] text-white">Mahammad Tarik</span>
            </div>
            <div className="absolute left-[5%] top-[15%] h-10 w-32 animate-drift rounded-full bg-white/70 blur-lg" />
            <div className="absolute right-[5%] top-[38%] h-8 w-28 animate-drift rounded-full bg-white/60 blur-lg [animation-delay:-8s]" />
            <div className="absolute left-1/2 top-[24%] h-[50%] w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-white/65 to-transparent" />
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 35, repeat: Infinity, ease: "linear" }} className="absolute inset-[5%]">
              <span className="absolute left-1/2 top-0 size-3 -translate-x-1/2 rounded-full bg-white shadow-[0_0_20px_8px_rgba(255,255,255,.55)]" />
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .4 }} className="absolute bottom-4 right-0 z-20 max-w-[220px] rounded-2xl border border-[var(--page-border)] bg-[var(--page-bg)]/80 p-4 shadow-xl backdrop-blur-xl">
              <p className="text-[9px] font-bold uppercase tracking-[.15em] text-[var(--page-accent)]">A day in the life</p>
              <p className="mt-1 text-xs font-medium">Curiosity in. Better systems out.</p>
            </motion.div>
          </motion.div>
          <p className="mt-1 text-center text-[9px] font-semibold uppercase tracking-[.2em] text-[var(--page-muted)]">Sunrise · Start with a question</p>
        </div>
        <a href="#quick-intro" className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-[9px] uppercase tracking-[.18em] text-[var(--page-muted)] md:flex">Scroll to explore <ArrowDown size={12} /></a>
      </section>

      <section id="quick-intro" className="border-y border-[var(--page-border)] bg-[var(--page-panel)]/60">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1fr_.8fr] md:items-center lg:px-8">
          <div>
            <p className="mb-3 text-[10px] font-bold uppercase tracking-[.2em] text-[var(--page-accent)]">08:15 · MORNING BRIEF</p>
            <h2 className="max-w-xl text-3xl font-semibold tracking-[-.06em] sm:text-4xl">Engineer by practice.<br /><span className="font-editorial font-normal italic text-[var(--page-accent)]">Curious by default.</span></h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-[var(--page-muted)]">From clinical software and automated testing to computer-vision research, I enjoy turning complex ideas into useful, dependable experiences.</p>
            <Link to="/about" className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-[var(--page-accent)]">A little more about me <ArrowRight size={14} /></Link>
          </div>
          <TerminalCard />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="What I work with" title="Tools for making" accent="things work." description="A practical toolkit shaped by real product work, research, and a lot of learning by building." />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {skills.slice(0, 8).map((skill, index) => (
            <Link key={skill.slug} to="/skills" className="group rounded-2xl border border-[var(--page-border)] bg-[var(--page-panel)] p-4 transition hover:-translate-y-1 hover:shadow-lg">
              <div className="flex items-center justify-between"><span className="grid size-9 place-items-center rounded-xl text-sm font-bold" style={{ backgroundColor: `${skill.color}20`, color: skill.color }}>{skill.name.slice(0, 2)}</span><span className="text-[9px] uppercase tracking-widest text-[var(--page-muted)]">{skill.category}</span></div>
              <p className="mt-4 text-sm font-semibold">{skill.name}</p>
              <p className="mt-1 line-clamp-2 text-[10px] leading-5 text-[var(--page-muted)]">{skill.context}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-[10px] font-semibold text-[var(--page-accent)]">Explore skills <ArrowUpRight size={12} /></span>
              {index === 0 && <span className="sr-only">Featured</span>}
            </Link>
          ))}
        </div>
        <div className="mt-5"><Button asChild variant="soft"><Link to="/skills">View all skills <ArrowRight size={14} /></Link></Button></div>
      </section>

      <section className="border-y border-[var(--page-border)] bg-[var(--page-panel)]/50">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <SectionHeading eyebrow="Work in context" title="Where the work" accent="happened." />
            <Link to="/experience" className="mb-8 inline-flex items-center gap-1 text-xs font-semibold text-[var(--page-accent)]">All experience <ArrowUpRight size={14} /></Link>
          </div>
          <div className="grid gap-4 md:grid-cols-3">{experiences.map((experience, index) => <ExperienceCard key={experience.slug} experience={experience} index={index} />)}</div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <SectionHeading eyebrow="Selected work" title="A few things I" accent="built." />
          <Link to="/projects" className="mb-8 inline-flex items-center gap-1 text-xs font-semibold text-[var(--page-accent)]">All projects <ArrowUpRight size={14} /></Link>
        </div>
        <div className="grid gap-4 md:grid-cols-3">{projects.slice(0, 3).map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}</div>
      </section>

      <section className="border-y border-[var(--page-border)] bg-[var(--page-panel)]/60">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
          <div><p className="text-[9px] font-bold uppercase tracking-widest text-[var(--page-muted)]">Education</p><p className="mt-2 text-sm font-semibold">{education.school}</p><p className="mt-1 text-xs text-[var(--page-muted)]">{education.degree} · {education.cgpa}</p></div>
          {achievements.slice(0, 2).map((item) => <div key={item.label}><p className="text-[9px] font-bold uppercase tracking-widest text-[var(--page-muted)]">A research milestone</p><p className="mt-2 text-2xl font-semibold tracking-tight text-[var(--page-accent)]">{item.value?.toLocaleString()}{item.suffix}</p><p className="mt-1 text-xs text-[var(--page-muted)]">{item.label}</p></div>)}
        </div>
      </section>
      <section className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-16 sm:px-6 md:flex-row md:items-center lg:px-8">
        <div><p className="text-[10px] font-bold uppercase tracking-[.18em] text-[var(--page-accent)]">Nightfall · Open to good conversations</p><h2 className="mt-3 text-3xl font-semibold tracking-[-.06em] sm:text-4xl">What shall we <em className="font-editorial font-normal text-[var(--page-accent)]">make next?</em></h2></div>
        <Button asChild><Link to="/contact">Get in touch <ArrowUpRight size={15} /></Link></Button>
      </section>
    </main>
  );
}
