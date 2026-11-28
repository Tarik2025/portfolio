interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  accent?: string;
  description?: string;
  center?: boolean;
}

export default function SectionHeading({
  eyebrow,
  title,
  accent,
  description,
  center = false,
}: SectionHeadingProps) {
  return (
    <div className={`mb-8 max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      <p className={`mb-3 text-[10px] font-bold uppercase tracking-[.18em] text-[var(--page-accent)] ${center ? "justify-center" : ""}`}>
        {eyebrow}
      </p>
      <h2 className="text-3xl font-semibold leading-tight tracking-[-.055em] sm:text-4xl">
        {title} {accent && <em className="font-editorial font-normal text-[var(--page-accent)]">{accent}</em>}
      </h2>
      {description && <p className="mt-4 text-sm leading-7 text-[var(--page-muted)]">{description}</p>}
    </div>
  );
}
