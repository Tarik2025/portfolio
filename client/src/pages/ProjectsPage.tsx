import { useMemo, useState } from "react";
import ProjectCard from "../components/ProjectCard";
import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";
import { projects } from "../data/portfolio";

const kinds = ["All", ...new Set(projects.map((project) => project.kind))];

export default function ProjectsPage() {
  const [kind, setKind] = useState("All");
  const filtered = useMemo(() => kind === "All" ? projects : projects.filter((project) => project.kind === kind), [kind]);

  return (
    <main>
      <PageHero eyebrow="Golden hour · Selected work" title="Experiments, research," accent="real-world work." visual="grid" description="Projects that helped me explore a question, solve a problem, or build something people can use. Open a case study for the details." />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Project gallery" title="The work, in" accent="its own words." />
        <div className="mb-7 flex flex-wrap gap-2" role="group" aria-label="Filter projects by type">
          {kinds.map((item) => <button key={item} type="button" aria-pressed={kind === item} onClick={() => setKind(item)} className={`min-h-9 rounded-full border px-4 text-[10px] font-semibold transition ${kind === item ? "border-[var(--page-accent)] bg-[var(--page-accent)] text-white" : "border-[var(--page-border)] bg-[var(--page-panel)] text-[var(--page-muted)] hover:text-[var(--page-fg)]"}`}>{item}</button>)}
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{filtered.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}</div>
      </section>
    </main>
  );
}
