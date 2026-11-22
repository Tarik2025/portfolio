import { ArrowLeft, ArrowUpRight, ExternalLink } from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";
import PageHero from "../components/PageHero";
import { Button } from "../components/ui/button";
import { getProject, getExperience } from "../data/portfolio";
import { heroImages } from "../data/heroImages";

export default function ProjectDetailPage() {
  const { slug = "" } = useParams();
  const project = getProject(slug);
  if (!project) return <Navigate to="/not-found" replace />;
  const relatedExperiences = project.experienceSlugs.map(getExperience).filter((experience) => experience !== undefined);

  return (
    <main>
      <PageHero
        eyebrow={`${project.kind} · Case study`}
        title={project.title}
        accent="The process."
        description={project.summary}
        visual="grid"
        image={project.slug === "clinical-systems" ? heroImages.clinical : project.slug === "optical-flow-research" ? heroImages.water : project.slug === "antenna-optimization" ? heroImages.antenna : heroImages.computing}
        breadcrumbs={[{ label: "Projects", to: "/projects" }]}
      />
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 md:grid-cols-[.72fr_1.28fr] lg:px-8">
        <aside className="h-fit rounded-3xl border border-[var(--page-border)] bg-[var(--page-panel)] p-6">
          <img className="mb-5 aspect-video w-full rounded-2xl object-cover" src={project.image} alt={project.imageAlt} />
          <p className="text-[9px] font-bold uppercase tracking-widest text-[var(--page-accent)]">Built with</p>
          <div className="mt-3 flex flex-wrap gap-2">{project.stack.map((item) => <span key={item} className="rounded-full border border-[var(--page-border)] px-3 py-1.5 text-[10px]">{item}</span>)}</div>
          {relatedExperiences.length > 0 && <div className="mt-5"><p className="text-[9px] font-bold uppercase tracking-widest text-[var(--page-muted)]">Related experience</p>{relatedExperiences.map((experience) => <Link key={experience.slug} className="mt-2 flex items-center justify-between rounded-xl bg-[var(--page-accent-soft)] p-3 text-xs font-semibold text-[var(--page-accent)]" to={`/experience/${experience.slug}`}>{experience.company}<ArrowUpRight size={14} /></Link>)}</div>}
          <Button asChild variant="soft" className="mt-6 w-full"><Link to="/projects"><ArrowLeft size={14} /> All projects</Link></Button>
        </aside>
        <div className="space-y-8">
          <article><p className="text-[9px] font-bold uppercase tracking-widest text-[var(--page-accent)]">The challenge</p><h2 className="mt-2 text-xl font-semibold">What needed solving</h2><p className="mt-3 text-sm leading-7 text-[var(--page-muted)]">{project.problem}</p></article>
          <article><p className="text-[9px] font-bold uppercase tracking-widest text-[var(--page-accent)]">Approach</p><h2 className="mt-2 text-xl font-semibold">How I approached it</h2><ol className="mt-4 space-y-3">{project.approach.map((item, index) => <li key={item} className="flex gap-4 rounded-2xl border border-[var(--page-border)] bg-[var(--page-panel)] p-4"><span className="grid size-7 shrink-0 place-items-center rounded-full bg-[var(--page-accent-soft)] text-[10px] font-bold text-[var(--page-accent)]">{String(index + 1).padStart(2, "0")}</span><span className="text-sm leading-6 text-[var(--page-muted)]">{item}</span></li>)}</ol></article>
          <article><p className="text-[9px] font-bold uppercase tracking-widest text-[var(--page-accent)]">Outcome</p><h2 className="mt-2 text-xl font-semibold">What came out of it</h2><ul className="mt-4 space-y-2">{project.results.map((item) => <li key={item} className="flex gap-3 text-sm leading-6"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-[var(--page-accent)]" />{item}</li>)}</ul></article>
          <article><p className="text-[9px] font-bold uppercase tracking-widest text-[var(--page-accent)]">Reflection</p><h2 className="mt-2 text-xl font-semibold">What I learned</h2><ul className="mt-4 space-y-2">{project.lessons.map((item) => <li key={item} className="text-sm leading-6 text-[var(--page-muted)]">{item}</li>)}</ul></article>
          <Link to="/contact" className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--page-accent)]">Talk about this work <ExternalLink size={13} /></Link>
        </div>
      </section>
    </main>
  );
}
