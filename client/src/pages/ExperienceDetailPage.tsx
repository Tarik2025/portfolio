import { ArrowLeft, ArrowUpRight, ExternalLink, Workflow } from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";
import PageHero from "../components/PageHero";
import { Button } from "../components/ui/button";
import { getExperience, projects } from "../data/portfolio";
import { heroImages } from "../data/heroImages";

export default function ExperienceDetailPage() {
  const { slug = "" } = useParams();
  const experience = getExperience(slug);
  if (!experience) return <Navigate to="/not-found" replace />;
  const relatedProjects = projects.filter((project) => project.experienceSlugs.some((relatedSlug) => relatedSlug === experience.slug));
  const isEmmes = experience.slug === "emmes-group";

  return (
    <main>
      <PageHero
        eyebrow={`${experience.period} · ${experience.location}`}
        title={experience.company}
        accent={experience.role}
        description={experience.summary}
        visual={isEmmes ? "orbit" : "wave"}
        image={isEmmes ? heroImages.clinical : experience.slug === "iit-dharwad" ? heroImages.water : heroImages.computing}
        breadcrumbs={[{ label: "Experience", to: "/experience" }]}
      />
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 md:grid-cols-[.72fr_1.28fr] lg:px-8">
        <aside className="h-fit rounded-3xl border border-[var(--page-border)] bg-[var(--page-panel)] p-6">
          <p className="text-[9px] font-bold uppercase tracking-widest text-[var(--page-accent)]">Role details</p>
          <h2 className="mt-3 text-lg font-semibold">{experience.role}</h2>
          <p className="mt-1 text-xs text-[var(--page-muted)]">{experience.period}</p>
          <div className="mt-5 flex flex-wrap gap-2">{experience.stack.map((item) => <span key={item} className="rounded-full border border-[var(--page-border)] px-3 py-1.5 text-[10px]">{item}</span>)}</div>
          <Button asChild variant="soft" className="mt-6 w-full"><Link to="/experience"><ArrowLeft size={14} /> All experience</Link></Button>
        </aside>
        <div>
          <p className="text-[9px] font-bold uppercase tracking-widest text-[var(--page-accent)]">Contribution highlights</p>
          <ul className="mt-4 space-y-3">{experience.contributions.map((item) => <li key={item} className="flex gap-3 rounded-2xl border border-[var(--page-border)] bg-[var(--page-panel)] p-4 text-sm leading-6"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-[var(--page-accent)]" />{item}</li>)}</ul>
          {isEmmes && experience.companyOverview && (
            <div className="mt-8 rounded-3xl border border-[var(--page-border)] bg-[var(--page-accent-soft)] p-6">
              <div className="flex items-center gap-2 text-[var(--page-accent)]"><Workflow size={16} /><p className="text-[9px] font-bold uppercase tracking-widest">Public company context</p></div>
              <p className="mt-3 text-xs leading-6 text-[var(--page-muted)]">{experience.companyOverview}</p>
              <figure className="mt-5 overflow-hidden rounded-2xl border border-[var(--page-border)]">
                <img src="/images/clinical-research-nih.jpg" alt="A medical laboratory scientist working with laboratory equipment" loading="lazy" className="h-52 w-full object-cover" />
                <figcaption className="bg-[var(--page-bg)]/80 px-3 py-2 text-[10px] text-[var(--page-muted)]">Illustrative research image: <a className="underline" href="https://commons.wikimedia.org/wiki/File:Medical_Laboratory_Scientist_US_NIH.jpg" target="_blank" rel="noreferrer">National Institutes of Health, public domain</a>. Not an Emmes facility.</figcaption>
              </figure>
              <h3 className="mt-6 text-sm font-semibold">A conceptual clinical data journey</h3>
              <ol className="mt-4 grid gap-2 sm:grid-cols-3">
                {["Patient", "Site", "EDC / RTSM", "GraphQL", "AWS", "Database"].map((item, index) => <li key={item} className="flow-node relative flex min-h-16 items-center justify-center overflow-hidden rounded-xl border border-[var(--page-border)] bg-[var(--page-bg)]/70 px-3 text-center text-[10px] font-semibold"><span className="relative z-10">{String(index + 1).padStart(2, "0")} · {item}</span></li>)}
              </ol>
              <p className="mt-3 text-[10px] text-[var(--page-muted)]">Conceptual illustration only; not a representation of Emmes&apos; production architecture or real patient data.</p>
              {experience.sourceLinks?.length ? <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2">{experience.sourceLinks.map((source) => <li key={source.href}><a className="inline-flex items-center gap-1 text-[10px] font-semibold text-[var(--page-accent)] hover:underline" href={source.href} target="_blank" rel="noreferrer">{source.label}<ExternalLink size={11} /></a></li>)}</ul> : null}
            </div>
          )}
          {relatedProjects.length > 0 && <div className="mt-8"><p className="mb-3 text-[9px] font-bold uppercase tracking-widest text-[var(--page-accent)]">Related project</p>{relatedProjects.map((project) => <Link key={project.slug} to={`/projects/${project.slug}`} className="flex items-center justify-between rounded-2xl border border-[var(--page-border)] bg-[var(--page-panel)] p-4 text-sm font-semibold hover:text-[var(--page-accent)]">{project.title}<ArrowUpRight size={15} /></Link>)}</div>}
        </div>
      </section>
    </main>
  );
}
