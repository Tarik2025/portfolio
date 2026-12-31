import { AdminControls } from "../components/AdminControls";
import { ArrowLeft } from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";
import PageHero from "../components/PageHero";
import { Button } from "../components/ui/button";
import ApiResourceView from "../components/ApiResourceView";
import { getExperiences } from "../../services/portfolioApi";
import { heroImages } from "../data/heroImages";
import { useApiResource } from "../hooks/useApiResource";
import { fallbackExperiences } from "../data/apiFallbacks";
export default function ExperienceDetailPage() {
    const { slug = "" } = useParams();
    const { state, retry } = useApiResource(getExperiences, fallbackExperiences);
    if (state.status === "loading" || state.status === "error") {
        return (
          <main>
            <PageHero eyebrow="Experience · Work in context" title="Experience" accent="details." visual="grid" image={heroImages.experience} description="Details from the portfolio record." />
            <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
              <ApiResourceView state={state} resource="experience" isEmpty={() => false} emptyMessage="No experience records are available yet." onRetry={retry}>{() => null}</ApiResourceView>
            </section>
          </main>
        );
    }
    const experience = state.data.find((item) => item.slug === slug);
    if (!experience) return <Navigate to="/experience" replace />;
    return (<main>
      {state.status === "fallback" && <ApiResourceView state={state} resource="experience" isEmpty={() => false} emptyMessage="" onRetry={retry}>{() => null}</ApiResourceView>}
      <PageHero eyebrow={`${experience.period}${experience.location ? ` · ${experience.location}` : ""}`} title={experience.company} accent={experience.role} description={experience.summary} visual="wave" image={experience.company.toLowerCase().includes("emmes") ? heroImages.emmes : heroImages.experience} breadcrumbs={[{ label: "Experience", to: "/experience" }]}/>
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 md:grid-cols-[.72fr_1.28fr] lg:px-8">
        <aside className="h-fit rounded-3xl border border-[var(--page-border)] bg-[var(--page-panel)] p-6">
          <div className="mb-4"><AdminControls section="internships" id={experience.slug} /></div>
          <p className="text-[9px] font-bold uppercase tracking-widest text-[var(--page-accent)]">Role details</p>
          <h2 className="mt-3 text-lg font-semibold">{experience.role}</h2>
          <p className="mt-1 text-xs text-[var(--page-muted)]">{experience.period}</p>
          <div className="mt-5 flex flex-wrap gap-2">{experience.stack.map((item) => <span key={item} className="rounded-full border border-[var(--page-border)] px-3 py-1.5 text-[10px]">{item}</span>)}</div>
          <Button asChild variant="soft" className="mt-6 w-full"><Link to="/experience"><ArrowLeft size={14}/> All experience</Link></Button>
        </aside>
        <div>
          <p className="text-[9px] font-bold uppercase tracking-widest text-[var(--page-accent)]">Contribution highlights</p>
          <ul className="mt-4 space-y-3">{experience.contributions.map((item) => <li key={item} className="flex gap-3 rounded-2xl border border-[var(--page-border)] bg-[var(--page-panel)] p-4 text-sm leading-6"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-[var(--page-accent)]"/>{item}</li>)}</ul>
        </div>
      </section>
    </main>);
}
