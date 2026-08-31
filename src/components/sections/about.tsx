import { GraduationCap, Briefcase, BrainCircuit, Rocket } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { AboutPortrait } from "./about-portrait";

type Highlight = {
  icon: LucideIcon;
  label: string;
  title: string;
  lines: string[];
};

const highlights: Highlight[] = [
  {
    icon: GraduationCap,
    label: "Education",
    title: "Information Technology",
    lines: ["Engineering graduate"],
  },
  {
    icon: Briefcase,
    label: "Internship",
    title: "Python Developer Intern",
    lines: ["MotionCut"],
  },
  {
    icon: BrainCircuit,
    label: "Interests",
    title: "Artificial Intelligence",
    lines: ["Machine Learning", "Full Stack"],
  },
  {
    icon: Rocket,
    label: "Goal",
    title: "Intelligent software",
    lines: ["Built for real-world impact"],
  },
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="relative overflow-hidden py-20 sm:py-28">
      {/* subtle background pattern */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="hero-grid absolute inset-0" />
      </div>

      <Container>
        <div className="grid items-center gap-12 lg:items-start lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] lg:gap-16 xl:gap-20">
          <Reveal className="order-1 lg:sticky lg:top-28">
            <AboutPortrait />
          </Reveal>

          <div className="order-2 min-w-0">
            <Reveal>
              <p className="text-eyebrow mb-3 flex items-center gap-2.5">
                <span aria-hidden="true" className="h-px w-6 bg-hairline-strong" />
                About
              </p>
              <h2 id="about-heading" className="text-headline">
                Who I Am
              </h2>
              <p className="mt-3 text-title font-normal text-muted-foreground">
                Building software that solves real-world problems.
              </p>
            </Reveal>

            <RevealGroup className="mt-6 max-w-[60ch] space-y-4" stagger={0.07}>
              <RevealItem as="p" className="text-body-lg">
                I&rsquo;m an engineering graduate in Information Technology who spends most of
                his time between two things: teaching machines to be useful, and making the
                software around them feel effortless to use.
              </RevealItem>
              <RevealItem as="p" className="text-body-lg">
                My work sits across full stack development and machine learning &mdash; APIs and
                data models on one side, interfaces people actually enjoy on the other. I like
                problems that have a concrete answer at the end, and I care about the last ten
                percent of polish that usually gets skipped.
              </RevealItem>
              <RevealItem as="p" className="text-body-lg">
                What keeps me going is fairly simple: shipping something that someone uses, then
                going back and making it better.
              </RevealItem>
            </RevealGroup>

            <RevealGroup
              className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4"
              stagger={0.07}
            >
              {highlights.map(({ icon: Icon, label, title, lines }) => (
                <RevealItem
                  key={label}
                  className="surface-card card-interactive flex min-w-0 flex-col gap-3 p-5"
                >
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl border border-hairline bg-surface-gradient elevation-1">
                    <Icon aria-hidden="true" className="size-[1.125rem] text-brand" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-eyebrow">{label}</p>
                    <p className="mt-1.5 font-medium tracking-tight text-foreground">{title}</p>
                    {lines.map((line) => (
                      <p key={line} className="text-sm leading-relaxed text-muted-foreground">
                        {line}
                      </p>
                    ))}
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </div>
      </Container>
    </section>
  );
}
