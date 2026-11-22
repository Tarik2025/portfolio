import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";
import { experiences } from "../data/portfolio";

export default function ExperiencePage() {
  return (
    <main>
      <PageHero eyebrow="Afternoon · Work in context" title="Experience shaped" accent="by real work." visual="grid" description="From data analytics and research to clinical technology, each role brought a different engineering question—and a new way to answer it." />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="The timeline" title="A path from" accent="curiosity to craft." description="Open each role to see its context, responsibilities, and the technologies involved." />
        <div className="career-universe">
          {experiences.map((experience, index) => (
            <Link key={experience.slug} to={`/experience/${experience.slug}`} className="career-world group" style={{ animationDelay: `${index * -.8}s` }}>
              <span className="career-planet" style={{ backgroundImage: `linear-gradient(145deg, transparent, rgba(2, 6, 23, .6)), url("${experience.slug === "emmes-group" ? "/images/clinical-research-nih.jpg" : experience.image}")` }} aria-hidden="true" />
              <span className="text-[10px] font-bold uppercase tracking-[.2em] text-[var(--page-accent)]">{experience.period}</span>
              <span className="text-xl font-semibold">{experience.company}</span>
              <span className="text-xs text-[var(--page-muted)]">{experience.role}</span>
              <span className="mt-2 text-xs font-semibold text-[var(--page-accent)]">Enter world ↗</span>
            </Link>
          ))}
        </div>
        <p className="text-center text-[10px] text-[var(--page-muted)]">Clinical research image: <a className="underline" href="https://commons.wikimedia.org/wiki/File:Medical_Laboratory_Scientist_US_NIH.jpg" target="_blank" rel="noreferrer">National Institutes of Health</a>; illustrative, not an Emmes facility.</p>
      </section>
      <section className="border-y border-[var(--page-border)] bg-[var(--page-panel)]/60">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 px-4 py-12 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div><p className="text-[9px] font-bold uppercase tracking-widest text-[var(--page-accent)]">From practice to projects</p><h2 className="mt-2 text-2xl font-semibold tracking-tight">Explore the work behind the roles.</h2></div>
          <Link to="/projects" className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--page-accent)]">See projects <ArrowUpRight size={14} /></Link>
        </div>
      </section>
    </main>
  );
}
