import { ArrowUpRight, BriefcaseBusiness, CodeXml, Mail, MapPin } from "lucide-react";
import PageHero from "../components/PageHero";
import ContactForm from "../components/ContactForm";
import { contact } from "../data/portfolio";

export default function ContactPage() {
  return (
    <main>
      <PageHero eyebrow="Night · The next chapter starts here" title="Have a good problem" accent="to solve together?" visual="orbit" description="I’m open to conversations about software engineering, automation, AI, and building thoughtful products." />
      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-16 sm:px-6 md:grid-cols-[1fr_.8fr] lg:px-8">
        <div className="rounded-3xl border border-[var(--page-border)] bg-[var(--page-panel)] p-6 sm:p-8">
          <p className="mb-6 text-[9px] font-bold uppercase tracking-[.18em] text-[var(--page-accent)]">Send a signal</p>
          <ContactForm />
        </div>
        <aside className="rounded-3xl border border-[var(--page-border)] bg-[var(--page-panel)] p-6 sm:p-8">
          <p className="text-[9px] font-bold uppercase tracking-[.18em] text-[var(--page-accent)]">Connect directly</p>
          <div className="mt-5 space-y-3">
            <a href={`mailto:${contact.email}`} className="flex items-center gap-3 rounded-2xl border border-[var(--page-border)] p-4 transition hover:border-[var(--page-accent)]"><span className="grid size-10 place-items-center rounded-xl bg-[var(--page-accent-soft)] text-[var(--page-accent)]"><Mail size={17} /></span><span className="min-w-0 flex-1"><small className="block text-[9px] font-bold uppercase tracking-widest text-[var(--page-muted)]">Email</small><span className="mt-1 block break-all text-xs font-medium">{contact.email}</span></span><ArrowUpRight size={15} /></a>
            <a href={contact.github} target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-2xl border border-[var(--page-border)] p-4 transition hover:border-[var(--page-accent)]"><span className="grid size-10 place-items-center rounded-xl bg-[var(--page-accent-soft)] text-[var(--page-accent)]"><CodeXml size={17} /></span><span className="min-w-0 flex-1"><small className="block text-[9px] font-bold uppercase tracking-widest text-[var(--page-muted)]">GitHub</small><span className="mt-1 block text-xs font-medium">Tarik2025</span></span><ArrowUpRight size={15} /></a>
            <a href={contact.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-2xl border border-[var(--page-border)] p-4 transition hover:border-[var(--page-accent)]"><span className="grid size-10 place-items-center rounded-xl bg-[var(--page-accent-soft)] text-[var(--page-accent)]"><BriefcaseBusiness size={17} /></span><span className="min-w-0 flex-1"><small className="block text-[9px] font-bold uppercase tracking-widest text-[var(--page-muted)]">LinkedIn</small><span className="mt-1 block text-xs font-medium">Let&apos;s connect</span></span><ArrowUpRight size={15} /></a>
            <a href={contact.mapSearch} target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-2xl border border-[var(--page-border)] p-4 transition hover:border-[var(--page-accent)]"><span className="grid size-10 place-items-center rounded-xl bg-[var(--page-accent-soft)] text-[var(--page-accent)]"><MapPin size={17} /></span><span className="min-w-0 flex-1"><small className="block text-[9px] font-bold uppercase tracking-widest text-[var(--page-muted)]">Based in</small><span className="mt-1 block text-xs font-medium">{contact.location}</span></span><ArrowUpRight size={15} /></a>
          </div>
          <a href={contact.resume} download className="mt-5 flex items-center justify-center gap-2 rounded-full bg-[var(--page-fg)] px-5 py-3 text-xs font-semibold text-[var(--page-bg)] transition hover:opacity-80">Download resume <ArrowUpRight size={14} /></a>
          <p className="mt-5 border-t border-[var(--page-border)] pt-4 text-[10px] leading-5 text-[var(--page-muted)]">Somewhere in India, looking toward what&apos;s next.</p>
        </aside>
      </section>
    </main>
  );
}
