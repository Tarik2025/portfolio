import { AdminAdd, AdminControls } from "../components/AdminControls";
import { useState } from "react";
import ProjectCard from "../components/ProjectCard";
import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";
import ApiResourceView from "../components/ApiResourceView";
import { getProjects } from "../../services/portfolioApi";
import { useApiResource } from "../hooks/useApiResource";
import { heroImages } from "../data/heroImages";
import { fallbackProjects } from "../data/apiFallbacks";

export default function ProjectsPage() {
  const [kind, setKind] = useState("All");
  const { state, retry } = useApiResource(getProjects, fallbackProjects);

  return (
    <main>
      <PageHero eyebrow="Selected projects" title="Projects, research," accent="and applied work." visual="grid" image={heroImages.projects} description="Selected work across software development, research, and problem-solving. Open a case study to review the context, approach, and results." />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <AdminAdd section="projects" />
        <SectionHeading eyebrow="Project portfolio" title="Selected projects" accent="and case studies." />
        <ApiResourceView
          state={state}
          resource="projects"
          isEmpty={(projects) => projects.length === 0}
          emptyMessage="No projects are available yet."
          onRetry={retry}
        >
          {(projects) => {
            const kinds = ["All", ...new Set(projects.map((project) => project.kind))];
            const filtered = kind === "All" ? projects : projects.filter((project) => project.kind === kind);
            return (
              <>
                <div className="mb-7 flex flex-wrap gap-2" role="group" aria-label="Filter projects by type">
                  {kinds.map((item) => <button key={item} type="button" aria-pressed={kind === item} onClick={() => setKind(item)} className={`min-h-9 rounded-full border px-4 text-[10px] font-semibold transition ${kind === item ? "border-[var(--page-accent)] bg-[var(--page-accent)] text-white" : "border-[var(--page-border)] bg-[var(--page-panel)] text-[var(--page-muted)] hover:text-[var(--page-fg)]"}`}>{item}</button>)}
                </div>
                <p className="sr-only" aria-live="polite" aria-atomic="true">
                  Showing {filtered.length} {filtered.length === 1 ? "project" : "projects"}
                </p>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{filtered.map((project, index) => <div key={project.slug} className="flex flex-col gap-2"><ProjectCard project={project} index={index} /><AdminControls section="projects" id={project.slug} /></div>)}</div>
              </>
            );
          }}
        </ApiResourceView>
      </section>
    </main>
  );
}
