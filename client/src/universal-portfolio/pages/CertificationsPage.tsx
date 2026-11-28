import { useState } from "react";
import { ArrowUpRight, Award, ExternalLink } from "lucide-react";
import CertificateDialog from "../components/CertificateDialog";
import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";
import ApiResourceView from "../components/ApiResourceView";
import { getCertifications } from "../../services/portfolioApi";
import type { Certification } from "../data/types";
import { useApiResource } from "../hooks/useApiResource";
import { heroImages } from "../data/heroImages";
import { fallbackCertifications } from "../data/apiFallbacks";

export default function CertificationsPage() {
  const [selectedCertification, setSelectedCertification] = useState<Certification | null>(null);
  const { state, retry } = useApiResource(getCertifications, fallbackCertifications);

  return (
    <main>
      <PageHero
        eyebrow="Certifications and training"
        title="Professional development"
        accent="and certifications."
        visual="wave"
        image={heroImages.certifications}
        description="A curated set of course completions across software engineering, cloud, testing, data, security, and AI—each connected to skills I use in practice."
      />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <ApiResourceView
          state={state}
          resource="certifications"
          isEmpty={(certifications) => certifications.length === 0}
          emptyMessage="No certifications are available yet."
          onRetry={retry}
        >
          {(certifications) => (
            <>
              <SectionHeading
                eyebrow={`${certifications.length} certifications`}
                title="Professional learning"
                accent="and credentials."
                description="Open a certificate to view its available document and details."
              />
              <div className="mb-7 rounded-2xl border border-[var(--page-border)] bg-[var(--page-accent-soft)] p-4 text-xs leading-6 text-[var(--page-muted)]">
                Review certification details, associated skills, and available verification documents.
              </div>
              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {certifications.map((certification) => {
                  const certificateHref = certification.verificationHref ?? certification.image;
                  const certificateImage = certification.image;
                  const certificateImageAlt = certification.imageAlt ?? certification.title;
                  return (
                    <article key={certification.id ?? certification.title} className="flex flex-col overflow-hidden rounded-3xl border border-[var(--page-border)] bg-[var(--page-panel)]">
                {certificateHref ? (
                    <button
                      type="button"
                      onClick={() => setSelectedCertification(certification)}
                      className="group relative block h-48 w-full overflow-hidden bg-[var(--page-accent-soft)] text-left"
                      aria-label={`View ${certification.title} certificate`}
                    >
                    {certificateImage ? (
                      <img src={certificateImage} alt={certificateImageAlt} loading="lazy" className="size-full object-cover transition duration-500 group-hover:scale-105" />
                    ) : (
                      <div className="flex size-full flex-col items-center justify-center gap-3 bg-[radial-gradient(circle_at_50%_0%,var(--page-accent-soft),transparent_72%)] text-[var(--page-accent)]">
                        <span className="grid size-14 place-items-center rounded-2xl border border-[var(--page-border)] bg-[var(--page-bg)]/80 shadow-sm"><Award size={25} /></span>
                        <span className="text-[9px] font-bold uppercase tracking-[.2em]">LinkedIn Learning · Certificate</span>
                      </div>
                    )}
                    <span className="absolute right-3 top-3 grid size-8 place-items-center rounded-full bg-slate-950/60 text-white backdrop-blur"><ExternalLink size={13} /></span>
                  </button>
                ) : (
                  <div className="grid h-48 place-items-center bg-[var(--page-accent-soft)] text-[var(--page-accent)]"><Award size={28} /></div>
                )}
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-[9px] font-bold uppercase tracking-widest text-[var(--page-accent)]">
                    {certification.issuer}{certification.period ? ` · ${certification.period}` : ""}
                  </p>
                  <h3 className="mt-2 text-lg font-semibold leading-snug">{certification.title}</h3>
                  <p className="mt-3 text-xs leading-6 text-[var(--page-muted)]">{certification.summary}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5" aria-label={`Skills associated with ${certification.title}`}>
                    {certification.skills.map((skill) => <span key={skill} className="rounded-full border border-[var(--page-border)] px-2.5 py-1 text-[9px]">{skill}</span>)}
                  </div>
                  {certificateHref && <button type="button" onClick={() => setSelectedCertification(certification)} className="mt-5 inline-flex items-center gap-1 text-[10px] font-semibold text-[var(--page-accent)] hover:underline">View certificate <ArrowUpRight size={13} /></button>}
                </div>
                    </article>
                  );
                })}
              </div>
            </>
          )}
        </ApiResourceView>
      </section>
      <CertificateDialog certification={selectedCertification} onClose={() => setSelectedCertification(null)} />
    </main>
  );
}
