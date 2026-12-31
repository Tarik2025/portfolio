import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { HeroImage } from "../data/heroImages";
import { useThemeName } from "./ThemeProvider";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  accent: string;
  description: string;
  breadcrumbs?: readonly { label: string; to: string }[];
  visual?: "sun" | "orbit" | "wave" | "grid";
  image?: HeroImage;
}

const visuals: Record<NonNullable<PageHeroProps["visual"]>, string> = {
  sun: "bg-[radial-gradient(circle_at_50%_50%,rgba(246,224,94,.8)_0_17%,rgba(246,224,94,.2)_18%_35%,transparent_66%)]",
  orbit: "bg-[radial-gradient(ellipse_at_center,rgba(6,182,212,.23),transparent_64%)]",
  wave: "bg-[radial-gradient(ellipse_at_55%_80%,rgba(37,99,235,.24),transparent_58%)]",
  grid: "bg-[radial-gradient(circle_at_50%_40%,rgba(249,115,22,.18),transparent_65%)]",
};

export default function PageHero({ eyebrow, title, accent, description, breadcrumbs, visual = "sun", image }: PageHeroProps) {
  const theme = useThemeName();
  return (
    <section className="relative isolate overflow-hidden border-b border-[var(--page-border)]">
      <div className={`absolute inset-0 -z-10 ${visuals[visual]}`} aria-hidden="true" />
      <div className={`mx-auto grid min-h-[420px] max-w-7xl items-center gap-8 px-4 py-16 sm:px-6 md:py-24 lg:px-8 ${image ? "md:grid-cols-[1.1fr_.9fr]" : "md:grid-cols-1"}`}>
        <div>
          {breadcrumbs && (
            <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1 text-[11px] text-[var(--page-muted)]">
              {breadcrumbs.map((crumb) => (
                <span key={`${crumb.to}-${crumb.label}`} className="inline-flex items-center gap-1">
                  <Link to={crumb.to} className="hover:text-[var(--page-accent)]">{crumb.label}</Link>
                  <ChevronRight size={13} aria-hidden="true" />
                </span>
              ))}
              <span aria-current="page" className="font-medium text-[var(--page-fg)]">{title}</span>
            </nav>
          )}
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-4 text-[10px] font-bold uppercase tracking-[.2em] text-[var(--page-accent)]">{eyebrow}</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }} className="max-w-3xl text-5xl font-semibold leading-[.98] tracking-[-.07em] sm:text-6xl lg:text-7xl">
            {title}<br /><span className="font-editorial font-normal italic text-[var(--page-accent)]">{accent}</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.16 }} className="mt-6 max-w-xl text-sm leading-7 text-[var(--page-muted)] sm:text-base">{description}</motion.p>
        </div>
        {image && (
          <motion.figure initial={{ opacity: 0, scale: 0.92, rotate: -3 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 0.7, delay: 0.18 }} className="group relative mx-auto w-full max-w-[420px] overflow-hidden rounded-[2rem] border border-[var(--page-border)] bg-[var(--page-panel)] shadow-2xl shadow-slate-900/10">
            <div className="overflow-hidden">
              <img src={image.themed?.[theme] ?? image.src} alt={image.alt} width={840} height={840} className="aspect-square w-full object-cover object-[center_42%] transition-transform duration-700 group-hover:scale-105" />
            </div>
            <figcaption className="px-5 py-4 text-[10px] leading-5 text-[var(--page-muted)]">
              {image.caption}
              {image.credit && <> <a href={image.credit.href} target="_blank" rel="noreferrer" className="font-semibold text-[var(--page-accent)] underline underline-offset-2">{image.credit.label}</a></>}
            </figcaption>
          </motion.figure>
        )}
      </div>
    </section>
  );
}
