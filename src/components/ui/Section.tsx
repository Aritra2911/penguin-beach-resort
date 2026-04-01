import { cn } from "@/lib/cn";

export function Section({
  id,
  eyebrow,
  title,
  description,
  className,
  children
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={cn("section scroll-mt-24", className)}>
      <div className="container-padded">
        <header className="max-w-3xl">
          {eyebrow ? (
            <p className="text-xs font-semibold tracking-[0.24em] text-ocean-700">
              {eyebrow.toUpperCase()}
            </p>
          ) : null}
          <h2 className="section-title [font-family:var(--font-poppins)]">
            {title}
          </h2>
          {description ? <p className="section-subtitle">{description}</p> : null}
        </header>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}

