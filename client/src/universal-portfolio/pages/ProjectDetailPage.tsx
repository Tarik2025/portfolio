import { AdminControls } from "../components/AdminControls";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";
import PageHero from "../components/PageHero";
import { Button } from "../components/ui/button";
import { getProjects } from "../../services/portfolioApi";
import { useApiResource } from "../hooks/useApiResource";
import ApiResourceView from "../components/ApiResourceView";
import PortfolioImage from "../components/PortfolioImage";
import { heroImages } from "../data/heroImages";
import { fallbackProjects } from "../data/apiFallbacks";

export default function ProjectDetailPage() {
  const { slug = "" } = useParams();
  const { state, retry } = useApiResource(getProjects, fallbackProjects);
  if (state.status === "loading" || state.status === "error") {
    return (
      <main>
        <PageHero eyebrow="Projects · Case study" title="Project" accent="details." visual="grid" image={heroImages.projects} description="Details from the portfolio record." />
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <ApiResourceView state={state} resource="projects" isEmpty={() => false} emptyMessage="No projects are available yet." onRetry={retry}>{() => null}</ApiResourceView>
        </section>
      </main>
    );
  }
  const project = state.data.find((item) => item.slug === slug);
  if (!project) return <Navigate to="/projects" replace />;

  return (
    <main>
      {state.status === "fallback" && <ApiResourceView state={state} resource="projects" isEmpty={() => false} emptyMessage="" onRetry={retry}>{() => null}</ApiResourceView>}
      <PageHero
        eyebrow={`${project.kind} · Case study`}
        title={project.title}
        accent="The process."
        description={project.summary}
        visual="grid"
        image={heroImages.projects}
        breadcrumbs={[{ label: "Projects", to: "/projects" }]}
      />
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 md:grid-cols-[.72fr_1.28fr] lg:px-8">
        <aside className="h-fit rounded-3xl border border-[var(--page-border)] bg-[var(--page-panel)] p-6">
          <div className="mb-4"><AdminControls section="projects" id={project.slug} /></div>
          <PortfolioImage className="mb-5 aspect-video w-full rounded-2xl object-cover" src={project.image} fallbackSrc={heroImages.computing.src} alt={project.imageAlt} />
          <p className="text-[9px] font-bold uppercase tracking-widest text-[var(--page-accent)]">Built with</p>
          <div className="mt-3 flex flex-wrap gap-2">{project.stack.map((item) => <span key={item} className="rounded-full border border-[var(--page-border)] px-3 py-1.5 text-[10px]">{item}</span>)}</div>
          {(project.githubUrl || project.liveUrl) && <div className="mt-5 flex flex-wrap gap-3">
            {project.githubUrl && <a className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--page-accent)] hover:underline" href={project.githubUrl} target="_blank" rel="noreferrer">GitHub <ExternalLink size={13} /></a>}
            {project.liveUrl && <a className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--page-accent)] hover:underline" href={project.liveUrl} target="_blank" rel="noreferrer">Live project <ExternalLink size={13} /></a>}
          </div>}
          <Button asChild variant="soft" className="mt-6 w-full"><Link to="/projects"><ArrowLeft size={14} /> All projects</Link></Button>
        </aside>
        <div className="space-y-8">
          <article><p className="text-[9px] font-bold uppercase tracking-widest text-[var(--page-accent)]">The challenge</p><h2 className="mt-2 text-xl font-semibold">What needed solving</h2><p className="mt-3 text-sm leading-7 text-[var(--page-muted)]">{project.problem}</p></article>
          {project.approach.length > 0 && <article><p className="text-[9px] font-bold uppercase tracking-widest text-[var(--page-accent)]">Approach</p><h2 className="mt-2 text-xl font-semibold">Implementation approach</h2><ol className="mt-4 space-y-3">{project.approach.map((item, index) => <li key={item} className="flex gap-4 rounded-2xl border border-[var(--page-border)] bg-[var(--page-panel)] p-4"><span className="grid size-7 shrink-0 place-items-center rounded-full bg-[var(--page-accent-soft)] text-[10px] font-bold text-[var(--page-accent)]">{String(index + 1).padStart(2, "0")}</span><span className="text-sm leading-6 text-[var(--page-muted)]">{item}</span></li>)}</ol></article>}
          {project.results.length > 0 && <article><p className="text-[9px] font-bold uppercase tracking-widest text-[var(--page-accent)]">Results</p><h2 className="mt-2 text-xl font-semibold">Project results</h2><ul className="mt-4 space-y-2">{project.results.map((item) => <li key={item} className="flex gap-3 text-sm leading-6"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-[var(--page-accent)]" />{item}</li>)}</ul></article>}
          {project.lessons.length > 0 && <article><p className="text-[9px] font-bold uppercase tracking-widest text-[var(--page-accent)]">Key learnings</p><h2 className="mt-2 text-xl font-semibold">Lessons learned</h2><ul className="mt-4 space-y-2">{project.lessons.map((item) => <li key={item} className="text-sm leading-6 text-[var(--page-muted)]">{item}</li>)}</ul></article>}
          <Link to="/contact" className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--page-accent)]">Discuss this project <ExternalLink size={13} /></Link>
        </div>
      </section>
    </main>
  );
}
