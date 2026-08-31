import { Terminal, GraduationCap } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Tag } from "@/components/ui/chip";

type TimelineEntry = {
  icon: LucideIcon;
  period: string;
  role: string;
  org: string;
  meta?: string;
  description: string;
  highlights?: string[];
  stack?: string[];
};

const entries: TimelineEntry[] = [
  {
    icon: Terminal,
    period: "Jan 2025 — Feb 2025",
    role: "Python Developer Intern",
    org: "MotionCut",
    description:
      "Worked on Python-based applications while improving problem-solving skills and writing clean, maintainable code.",
    highlights: [
      "Built practical Python applications",
      "Improved debugging skills",
      "Worked with structured project development",
      "Strengthened software engineering fundamentals",
    ],
    stack: ["Python", "Git", "GitHub", "VS Code"],
  },
  {
    icon: GraduationCap,
    period: "Graduated",
    role: "Information Technology Graduate",
    org: "Bachelor of Technology",
    meta: "CGPA 8.5",
    description:
      "Four years spent moving from fundamentals to full systems — data structures and algorithms early on, then databases, networks and machine learning, with most of the learning happening in side projects.",
  },
];

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative overflow-hidden py-20 sm:py-28"
    >
      <Container>
        <Reveal className="mb-12 max-w-2xl sm:mb-16">
          <p className="text-eyebrow mb-3 flex items-center gap-2.5">
            <span aria-hidden="true" className="h-px w-6 bg-hairline-strong" />
            Journey
          </p>
          <h2 id="experience-heading" className="text-headline">
            Experience
          </h2>
          <p className="text-body-lg mt-4">
            My journey of learning, building, and solving problems through software
            engineering.
          </p>
        </Reveal>

        <RevealGroup
          as="ol"
          stagger={0.12}
          className="relative ml-0 max-w-4xl list-none space-y-8 sm:space-y-10"
        >
          {/* connector rail */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-[1.125rem] top-2 bottom-2 w-px bg-gradient-to-b from-transparent via-hairline-strong to-transparent sm:left-[1.375rem]"
          />

          {entries.map((entry) => (
            <RevealItem
              as="li"
              key={entry.role}
              className="relative grid grid-cols-[2.25rem_minmax(0,1fr)] gap-x-4 sm:grid-cols-[2.75rem_minmax(0,1fr)] sm:gap-x-6"
            >
              {/* node */}
              <div className="relative flex justify-center pt-5">
                <span
                  aria-hidden="true"
                  className="absolute top-3.5 size-10 rounded-full bg-brand/12 blur-md sm:size-11"
                />
                <span className="relative inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-hairline bg-surface-gradient elevation-1 sm:size-11">
                  <entry.icon aria-hidden="true" className="size-4 text-brand sm:size-[1.125rem]" />
                </span>
              </div>

              <article className="surface-card card-interactive min-w-0 p-5 sm:p-7">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  <p className="text-eyebrow">{entry.period}</p>
                  {entry.meta && (
                    <span className="rounded-full border border-hairline px-2.5 py-0.5 text-xs font-medium text-foreground">
                      {entry.meta}
                    </span>
                  )}
                </div>

                <h3 className="mt-2.5 text-title font-semibold tracking-tight text-balance">
                  {entry.role}
                </h3>
                <p className="mt-1 text-sm font-medium text-brand">{entry.org}</p>

                <p className="mt-4 max-w-[62ch] text-[0.9375rem] leading-relaxed text-muted-foreground">
                  {entry.description}
                </p>

                {entry.highlights && (
                  <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                    {entry.highlights.map((h) => (
                      <li key={h} className="flex min-w-0 items-start gap-2.5 text-sm text-muted-foreground">
                        <span
                          aria-hidden="true"
                          className="mt-[0.45rem] size-1.5 shrink-0 rounded-full bg-brand/70"
                        />
                        <span className="min-w-0">{h}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {entry.stack && (
                  <div className="mt-6 flex flex-wrap gap-2 border-t border-hairline pt-5">
                    {entry.stack.map((tech) => (
                      <Tag key={tech}>{tech}</Tag>
                    ))}
                  </div>
                )}
              </article>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
