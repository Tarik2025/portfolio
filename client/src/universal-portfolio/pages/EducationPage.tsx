import { AdminAdd, AdminControls } from "../components/AdminControls";
import { BookOpen } from "lucide-react";
import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";
import ApiResourceView from "../components/ApiResourceView";
import { getEducation } from "../../services/portfolioApi";
import { useApiResource } from "../hooks/useApiResource";
import { heroImages } from "../data/heroImages";
import { fallbackEducation } from "../data/apiFallbacks";

export default function EducationPage() {
  const { state, retry } = useApiResource(getEducation, fallbackEducation);

  return (
    <main>
      <PageHero
        eyebrow="Education and training"
        title="Academic foundations"
        accent="for engineering."
        visual="wave"
        image={heroImages.education}
        description="Education and technical projects that shaped my approach to engineering."
      />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <AdminAdd section="education" />
        <SectionHeading eyebrow="Education" title="Academic" accent="background." />
        <ApiResourceView
          state={state}
          resource="education"
          isEmpty={(records) => records.length === 0}
          emptyMessage="No education records are available yet."
          onRetry={retry}
        >
          {(records) => (
            <div className="grid gap-5 md:grid-cols-2">
              {records.map((record) => (
                <article key={record.id} className="rounded-3xl border border-[var(--page-border)] bg-[var(--page-panel)] p-6">
                  <span className="grid size-11 place-items-center rounded-2xl bg-[var(--page-accent-soft)] text-[var(--page-accent)]"><BookOpen size={19} /></span>
                  <div className="mt-4"><AdminControls section="education" id={record.id} /></div>
                  <p className="mt-5 text-[9px] font-bold uppercase tracking-widest text-[var(--page-accent)]">{record.period}</p>
                  <h2 className="mt-2 text-xl font-semibold">{record.school}</h2>
                  <p className="mt-2 text-sm leading-6 text-[var(--page-muted)]">{record.degree}</p>
                  {record.cgpa && <p className="mt-3 text-xs text-[var(--page-muted)]">CGPA {record.cgpa}</p>}
                  {record.highlights.length > 0 && (
                    <ul className="mt-5 space-y-2 border-t border-[var(--page-border)] pt-4">
                      {record.highlights.map((highlight) => <li key={highlight} className="text-xs leading-5 text-[var(--page-muted)]">{highlight}</li>)}
                    </ul>
                  )}
                  {record.coursework.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {record.coursework.map((course) => <span key={course} className="rounded-full border border-[var(--page-border)] px-2.5 py-1 text-[9px]">{course}</span>)}
                    </div>
                  )}
                </article>
              ))}
            </div>
          )}
        </ApiResourceView>
      </section>
    </main>
  );
}
