import { ArrowDownToLine, ExternalLink } from "lucide-react";
import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";
import ApiResourceView from "../components/ApiResourceView";
import { contact } from "../data/portfolio";
import { getSkills } from "../../services/portfolioApi";
import { useApiResource } from "../hooks/useApiResource";
import { heroImages } from "../data/heroImages";
import { fallbackSkills } from "../data/apiFallbacks";

export default function ResumePage() {
  const { state, retry } = useApiResource(getSkills, fallbackSkills);

  return (
    <main>
      <PageHero
        eyebrow="Resume · Experience at a glance"
        title="Professional"
        accent="experience at a glance."
        visual="grid"
        image={heroImages.resume}
        description="View or download my current resume for an overview of my experience, education, and skills."
      />
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 md:grid-cols-[.8fr_1.2fr] lg:px-8">
        <div className="h-fit rounded-3xl border border-[var(--page-border)] bg-[var(--page-panel)] p-7">
          <p className="text-[9px] font-bold uppercase tracking-widest text-[var(--page-accent)]">Resume PDF</p>
          <h2 className="mt-3 text-2xl font-semibold">Mahammad Tarik</h2>
          <p className="mt-3 text-sm leading-6 text-[var(--page-muted)]">Review my current experience, education, and technical skills in the resume.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={contact.resume} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--page-fg)] px-5 text-xs font-semibold text-[var(--page-bg)]">
              View resume <ExternalLink size={14} />
            </a>
            <a href={contact.resume} download className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--page-border)] px-5 text-xs font-semibold">
              Download PDF <ArrowDownToLine size={14} />
            </a>
          </div>
        </div>
        <div>
          <SectionHeading eyebrow="Technical skills" title="Skills included in" accent="the portfolio." />
          <ApiResourceView
            state={state}
            resource="skills"
            isEmpty={(skills) => skills.length === 0}
            emptyMessage="No skills have been added to the portfolio yet."
            onRetry={retry}
          >
            {(skills) => (
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span key={skill.slug} className="rounded-full border border-[var(--page-border)] bg-[var(--page-panel)] px-3 py-2 text-xs">
                    {skill.name} <span className="text-[var(--page-muted)]">· {skill.category}</span>
                  </span>
                ))}
              </div>
            )}
          </ApiResourceView>
        </div>
      </section>
    </main>
  );
}
