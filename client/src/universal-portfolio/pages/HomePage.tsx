import { AdminControls } from "../components/AdminControls";
import { motion } from "framer-motion";
import SkillIcon from "../components/SkillIcon";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { ArrowDown, ArrowRight, ArrowUpRight, Code2, Download, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { contact } from "../data/portfolio";
import ApiResourceView from "../components/ApiResourceView";
import ExperienceCard from "../components/ExperienceCard";
import ProjectCard from "../components/ProjectCard";
import SectionHeading from "../components/SectionHeading";
import TerminalCard from "../components/TerminalCard";
import { Button } from "../components/ui/button";
import PortfolioImage from "../components/PortfolioImage";
import { useMotionSettings } from "../components/MotionProvider";
import { getAchievements, getEducation, getExperiences, getHomeContent, getProjects, getSkills } from "../../services/portfolioApi";
import { useApiResource } from "../hooks/useApiResource";
import {
  fallbackAchievements,
  fallbackEducation,
  fallbackExperiences,
  fallbackHomeContent,
  fallbackProjects,
  fallbackSkills,
} from "../data/apiFallbacks";
gsap.registerPlugin(SplitText);

export default function HomePage() {
    const heading = useRef<HTMLHeadingElement | null>(null);
    const { enabled } = useMotionSettings();
    const home = useApiResource(getHomeContent, fallbackHomeContent);
    const skills = useApiResource(getSkills, fallbackSkills);
    const experiences = useApiResource(getExperiences, fallbackExperiences);
    const projects = useApiResource(getProjects, fallbackProjects);
    const education = useApiResource(getEducation, fallbackEducation);
    const achievements = useApiResource(getAchievements, fallbackAchievements);
    const profileImage = home.state.status === "success" || home.state.status === "fallback"
      ? home.state.data?.profileImage
      : undefined;
    useLayoutEffect(() => {
        if (!enabled || !heading.current)
            return;
        const split = SplitText.create(heading.current, { type: "chars", aria: "none" });
        const timeline = gsap.timeline();
        timeline.from(split.chars, {
            x: (index) => (index % 2 ? 1 : -1) * (25 + index % 5 * 9),
            y: (index) => (index % 3 - 1) * 40,
            rotation: (index) => (index % 2 ? 1 : -1) * 18,
            duration: 1.1,
            ease: "power3.out",
            stagger: 0.025,
        });
        return () => { timeline.kill(); split.revert(); };
    }, [enabled]);
    return (<main>
      <section className="relative mx-auto grid min-h-[calc(100svh-64px)] max-w-7xl items-center gap-8 overflow-hidden px-4 py-14 sm:px-6 md:grid-cols-[1.05fr_.95fr] md:py-20 lg:px-8">
        <div className="relative z-10">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--page-border)] bg-[var(--page-panel)] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[var(--page-muted)]">
            <span className="size-1.5 animate-pulse rounded-full bg-emerald-500"/> Software Development Intern · Emmes Group
          </motion.div>
          <h1 ref={heading} aria-label="Mahammad Tarik." className="max-w-3xl text-[clamp(2.5rem,14vw,3.75rem)] font-semibold leading-[.92] tracking-[-.08em] sm:text-7xl lg:text-[6.6rem]">
            <span className="font-editorial font-normal italic text-[var(--page-accent)]">Mahammad</span><br />Tarik.
          </h1>
          <div className="mt-7 max-w-lg">
            <ApiResourceView state={home.state} resource="home profile" isEmpty={(content) => content === null} emptyMessage="Home profile content has not been configured yet." onRetry={home.retry}>
              {(content) => content && <motion.p initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .16 }} className="text-sm leading-7 text-[var(--page-muted)] sm:text-base">{content.description}</motion.p>}
            </ApiResourceView>
          </div>
          <div className="mt-4"><AdminControls section="home" id="current" label="home text" canDelete={false} /></div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild><Link to="/about">About me <ArrowDown size={15}/></Link></Button>
            <Button asChild variant="soft"><a href={contact.resume} download>View resume <Download size={15}/></a></Button>
          </div>
          <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-[10px] font-medium uppercase tracking-widest text-[var(--page-muted)]">
            <span className="inline-flex items-center gap-2"><Code2 size={13} className="text-[var(--page-accent)]"/> Full-stack engineering</span>
            <span className="inline-flex items-center gap-2"><Sparkles size={13} className="text-[var(--page-accent)]"/> AI & automation</span>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-[610px]">
          <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} className="mx-auto w-full max-w-[380px] overflow-hidden rounded-[28px] border border-[rgba(222,235,255,.24)] bg-[var(--page-panel)] p-2 shadow-[0_24px_70px_rgba(11,24,53,.35)]">
            <PortfolioImage className="block aspect-[.82] w-full rounded-[22px] object-cover object-[center_38%]" src={profileImage} fallbackSrc="/images/Profile.jpg" alt="Mahammad Tarik" fetchPriority="high"/>
          </motion.div>
        </div>
        <a href="#quick-intro" className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-[9px] uppercase tracking-[.18em] text-[var(--page-muted)] md:flex">View portfolio <ArrowDown size={12}/></a>
      </section>

      <section id="quick-intro" className="border-y border-[var(--page-border)] bg-[var(--page-panel)]/60">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1fr_.8fr] md:items-center lg:px-8">
          <div>
            <p className="mb-3 text-[10px] font-bold uppercase tracking-[.2em] text-[var(--page-accent)]">PROFILE</p>
            <h2 className="max-w-xl text-3xl font-semibold tracking-[-.06em] sm:text-4xl">Software engineer.<br /><span className="font-editorial font-normal italic text-[var(--page-accent)]">Focused on practical solutions.</span></h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-[var(--page-muted)]">I work on clinical software, automated testing, and computer-vision research, translating complex requirements into reliable, accessible experiences.</p>
            <Link to="/about" className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-[var(--page-accent)]">About me <ArrowRight size={14}/></Link>
          </div>
          <TerminalCard />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Technical skills" title="Engineering tools" accent="and technologies." description="A practical skill set developed through product engineering, research, and applied learning."/>
        <ApiResourceView state={skills.state} resource="skills" isEmpty={(items) => items.length === 0} emptyMessage="No skills have been added to the portfolio yet." onRetry={skills.retry}>
          {(items) => <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {items.slice(0, 8).map((skill, index) => (<Link key={skill.slug} to="/skills" className="group rounded-2xl border border-[var(--page-border)] bg-[var(--page-panel)] p-4 transition hover:-translate-y-1 hover:shadow-lg">
                <div className="flex items-center justify-between"><SkillIcon name={skill.name} category={skill.category} color={skill.color} /><span className="text-[9px] uppercase tracking-widest text-[var(--page-muted)]">{skill.category}</span></div>
                <p className="mt-4 text-sm font-semibold">{skill.name}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-[10px] font-semibold text-[var(--page-accent)]">View skills <ArrowUpRight size={12}/></span>
                {index === 0 && <span className="sr-only">Featured</span>}
              </Link>))}
          </div>}
        </ApiResourceView>
        <div className="mt-5"><Button asChild variant="soft"><Link to="/skills">View all skills <ArrowRight size={14}/></Link></Button></div>
      </section>

      <section className="border-y border-[var(--page-border)] bg-[var(--page-panel)]/50">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <SectionHeading eyebrow="Professional experience" title="Experience across" accent="product and research."/>
            <Link to="/experience" className="mb-8 inline-flex items-center gap-1 text-xs font-semibold text-[var(--page-accent)]">All experience <ArrowUpRight size={14}/></Link>
          </div>
          <ApiResourceView state={experiences.state} resource="experience" isEmpty={(items) => items.length === 0} emptyMessage="No experience records are available yet." onRetry={experiences.retry}>
            {(items) => <div className="grid gap-4 md:grid-cols-3">{items.map((experience, index) => <ExperienceCard key={experience.slug} experience={experience} index={index}/>)}</div>}
          </ApiResourceView>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <SectionHeading eyebrow="Selected work" title="Projects and" accent="research."/>
          <Link to="/projects" className="mb-8 inline-flex items-center gap-1 text-xs font-semibold text-[var(--page-accent)]">All projects <ArrowUpRight size={14}/></Link>
        </div>
        <ApiResourceView state={projects.state} resource="projects" isEmpty={(items) => items.length === 0} emptyMessage="No projects are available yet." onRetry={projects.retry}>
          {(items) => <div className="grid gap-4 md:grid-cols-3">{items.slice(0, 3).map((project, index) => <ProjectCard key={project.slug} project={project} index={index}/>)}</div>}
        </ApiResourceView>
      </section>

      <section className="border-y border-[var(--page-border)] bg-[var(--page-panel)]/60">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
          <div>
            <p className="text-[9px] font-bold uppercase tracking-widest text-[var(--page-muted)]">Education</p>
            <ApiResourceView state={education.state} resource="education" isEmpty={(items) => items.length === 0} emptyMessage="No education records are available yet." onRetry={education.retry}>
              {(items) => <div className="mt-2">{items.slice(0, 1).map((item) => <div key={item.id}><p className="text-sm font-semibold">{item.school}</p><p className="mt-1 text-xs text-[var(--page-muted)]">{item.degree} · {item.cgpa}</p></div>)}</div>}
            </ApiResourceView>
          </div>
          <div>
            <p className="text-[9px] font-bold uppercase tracking-widest text-[var(--page-muted)]">Achievements</p>
            <ApiResourceView state={achievements.state} resource="achievements" isEmpty={(items) => items.length === 0} emptyMessage="No achievements are available yet." onRetry={achievements.retry}>
              {(items) => <div className="mt-2 space-y-2">{items.slice(0, 2).map((item) => <p key={item.id ?? item.label} className="text-xs leading-5 text-[var(--page-muted)]">{item.label}</p>)}</div>}
            </ApiResourceView>
          </div>
        </div>
      </section>
      <section className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-16 sm:px-6 md:flex-row md:items-center lg:px-8">
        <div><p className="text-[10px] font-bold uppercase tracking-[.18em] text-[var(--page-accent)]">Open to opportunities</p><h2 className="mt-3 text-3xl font-semibold tracking-[-.06em] sm:text-4xl">Discuss a <em className="font-editorial font-normal text-[var(--page-accent)]">project.</em></h2></div>
        <Button asChild><Link to="/contact">Contact me <ArrowUpRight size={15}/></Link></Button>
      </section>
    </main>);
}
