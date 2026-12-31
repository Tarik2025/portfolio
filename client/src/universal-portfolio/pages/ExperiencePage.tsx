import { AdminAdd, AdminControls } from "../components/AdminControls";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";
import ApiResourceView from "../components/ApiResourceView";
import { getExperiences } from "../../services/portfolioApi";
import { useApiResource } from "../hooks/useApiResource";
import { getExperienceImageFallback, heroImages } from "../data/heroImages";
import PortfolioImage from "../components/PortfolioImage";
import { fallbackExperiences } from "../data/apiFallbacks";

export default function ExperiencePage() {
  const { state, retry } = useApiResource(getExperiences, fallbackExperiences);

  return (
    <main>
      <PageHero eyebrow="Professional experience" title="Experience shaped" accent="by applied work." visual="grid" image={heroImages.experience} description="Experience across data analytics, research, and clinical technology, with a focus on practical engineering outcomes." />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <AdminAdd section="internships" />
        <SectionHeading eyebrow="Experience timeline" title="Roles and" accent="key contributions." description="Review responsibilities, context, and technologies for each role." />
        <ApiResourceView
          state={state}
          resource="experience"
          isEmpty={(experiences) => experiences.length === 0}
          emptyMessage="No experience records are available yet."
          onRetry={retry}
        >
          {(experiences) => (
            <div className="grid gap-12 py-8 [grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr))]">
              {experiences.map((experience, index) => (
                <div key={experience.slug} className="flex flex-col items-center gap-3">
                <Link to={`/experience/${experience.slug}`} className="group flex flex-col items-center gap-2 text-center animate-float motion-off:animate-none" style={{ animationDelay: `${index * -.8}s` }}>
                  <span className="relative mb-4 aspect-square w-[min(75%,210px)] overflow-hidden rounded-full border border-[var(--page-border)] bg-[var(--page-panel)] shadow-[inset_-22px_-24px_35px_rgba(2,6,23,.4),0_0_40px_var(--page-accent-soft)] transition-[transform,box-shadow] duration-300 group-hover:scale-[1.08] group-hover:shadow-[inset_-22px_-24px_35px_rgba(2,6,23,.4),0_0_65px_var(--page-accent-soft)] group-focus-visible:scale-[1.08]" aria-hidden="true">
                    <PortfolioImage className={`size-full ${experience.company.toLowerCase().includes("emmes") ? "bg-white object-contain p-4" : "object-cover"}`} src={experience.image} fallbackSrc={getExperienceImageFallback(experience.company)} alt="" />
                    <span className="pointer-events-none absolute inset-0 bg-gradient-to-br from-transparent to-slate-950/60" />
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-[.2em] text-[var(--page-accent)]">{experience.period}</span>
                  <span className="text-xl font-semibold">{experience.company}</span>
                  <span className="text-xs text-[var(--page-muted)]">{experience.role}</span>
                  <span className="mt-2 text-xs font-semibold text-[var(--page-accent)]">View role details ↗</span>
                </Link>
                <AdminControls section="internships" id={experience.slug} />
                </div>
              ))}
            </div>
          )}
        </ApiResourceView>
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
