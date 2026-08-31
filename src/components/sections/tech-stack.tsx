import { Container } from "@/components/layout/container";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { techCategories, type Tech } from "@/config/tech";

function iconUrl(slug: string, color: string) {
  return `https://cdn.simpleicons.org/${slug}/${color}`;
}

function TechChip({ tech }: { tech: Tech }) {
  const tooltipId = `tech-${tech.slug}`;
  return (
    <li className="group/tech relative min-w-0">
      <div
        tabIndex={0}
        aria-describedby={tooltipId}
        className={[
          "relative flex min-h-11 min-w-0 items-center gap-2.5 rounded-xl border border-hairline bg-surface-gradient px-3 py-2.5",
          "transition-[transform,border-color,box-shadow] duration-300 ease-[var(--ease-swift)]",
          "hover:-translate-y-0.5 hover:border-hairline-strong hover:elevation-2",
          "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        ].join(" ")}
      >
        {/* soft glow */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 rounded-xl bg-brand/12 opacity-0 blur-lg transition-opacity duration-300 group-hover/tech:opacity-100"
        />
        <span className="relative inline-flex size-6 shrink-0 items-center justify-center">
          {tech.icon ? (
            <tech.icon
              aria-hidden="true"
              className="size-5 text-brand transition-transform duration-300 ease-[var(--ease-swift)] group-hover/tech:scale-110"
            />
          ) : (
          <>
          <img
            src={iconUrl(tech.slug, tech.light)}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            width={20}
            height={20}
            className="size-5 transition-transform duration-300 ease-[var(--ease-swift)] group-hover/tech:scale-110 dark:hidden"
          />
          <img
            src={iconUrl(tech.slug, tech.dark)}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            width={20}
            height={20}
            className="hidden size-5 transition-transform duration-300 ease-[var(--ease-swift)] group-hover/tech:scale-110 dark:block"
          />
          </>
          )}
        </span>
        <span className="truncate text-sm font-medium tracking-tight text-foreground">
          {tech.name}
        </span>
      </div>

      {/* tooltip */}
      <span
        id={tooltipId}
        role="tooltip"
        className={[
          "pointer-events-none absolute bottom-[calc(100%+0.5rem)] left-1/2 z-20 hidden w-max max-w-[14rem] -translate-x-1/2",
          "rounded-lg border border-hairline bg-popover px-2.5 py-1.5 text-xs text-popover-foreground elevation-3",
          "opacity-0 transition-opacity duration-200 group-hover/tech:opacity-100 group-focus-within/tech:opacity-100 sm:block",
        ].join(" ")}
      >
        {tech.note}
      </span>
    </li>
  );
}

export function TechStack() {
  return (
    <section
      id="stack"
      aria-labelledby="stack-heading"
      className="relative overflow-hidden py-20 sm:py-28"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="hero-grid absolute inset-0" />
      </div>

      <Container>
        <Reveal className="mb-12 max-w-2xl sm:mb-16">
          <p className="text-eyebrow mb-3 flex items-center gap-2.5">
            <span aria-hidden="true" className="h-px w-6 bg-hairline-strong" />
            Toolbox
          </p>
          <h2 id="stack-heading" className="text-headline">
            Tech Stack
          </h2>
          <p className="text-body-lg mt-4">
            The tools and technologies I use to design, develop, and deploy software.
          </p>
        </Reveal>

        <RevealGroup stagger={0.09} className="grid gap-x-10 gap-y-10 md:grid-cols-2 xl:grid-cols-3">
          {techCategories.map((category) => (
            <RevealItem key={category.label} className="min-w-0">
              <div className="flex min-w-0 items-baseline justify-between gap-3 border-b border-hairline pb-3">
                <h3 className="truncate text-sm font-semibold tracking-tight text-foreground">
                  {category.label}
                </h3>
                <span className="shrink-0 font-mono text-xs text-muted-foreground">
                  {String(category.items.length).padStart(2, "0")}
                </span>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{category.caption}</p>

              <ul className="mt-4 flex flex-wrap gap-2.5">
                {category.items.map((tech) => (
                  <TechChip key={tech.name} tech={tech} />
                ))}
              </ul>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
