import { ArrowUpRight, BriefcaseBusiness, CodeXml, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import { contact, navigation } from "../data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--page-border)] bg-[var(--page-bg)]/75">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-10 sm:px-6 md:grid-cols-[1fr_auto] md:items-end lg:px-8">
        <div>
          <Link to="/" className="text-sm font-bold tracking-tight">Mahammad Tarik <span className="text-[var(--page-accent)]">✳</span></Link>
          <p className="mt-2 max-w-md text-xs leading-6 text-[var(--page-muted)]">Focused on building reliable, accessible software for complex workflows.</p>
        </div>
        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-[var(--page-muted)]">
          {navigation.slice(1).map((item) => <Link key={item.to} to={item.to} className="hover:text-[var(--page-accent)]">{item.label}</Link>)}
        </nav>
        <div className="flex items-center gap-3 md:col-span-2 md:justify-between">
          <span className="text-[10px] text-[var(--page-muted)]">© {new Date().getFullYear()} Mahammad Tarik</span>
          <div className="flex gap-2">
            <a className="grid size-9 place-items-center rounded-full border border-[var(--page-border)]" href={`mailto:${contact.email}`} aria-label="Email Mahammad Tarik"><Mail size={15} /></a>
            <a className="grid size-9 place-items-center rounded-full border border-[var(--page-border)]" href={contact.github} target="_blank" rel="noreferrer" aria-label="GitHub profile"><CodeXml size={15} /></a>
            <a className="grid size-9 place-items-center rounded-full border border-[var(--page-border)]" href={contact.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile"><BriefcaseBusiness size={15} /></a>
            <Link className="grid size-9 place-items-center rounded-full border border-[var(--page-border)]" to="/contact" aria-label="Contact page"><ArrowUpRight size={15} /></Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
