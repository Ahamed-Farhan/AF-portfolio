import { Github, Sparkles, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tag } from "@/components/ui/chip";
import { ProjectMedia } from "./project-media";
import type { Project } from "@/config/projects";
import { cn } from "@/lib/utils";

function StackList({ stack }: { stack: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {stack.map((tech) => (
        <li key={tech}>
          <Tag>{tech}</Tag>
        </li>
      ))}
    </ul>
  );
}

function Actions({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button asChild variant="secondary" size="default" className="min-h-11">
        <a href={project.github} target="_blank" rel="noreferrer noopener">
          <Github aria-hidden="true" />
          GitHub
          <span className="sr-only"> repository for {project.title}</span>
        </a>
      </Button>
    </div>
  );
}

/** Wide, alternating case-study card for the featured project. */
export function FeaturedProjectCard({ project }: { project: Project }) {
  return (
    <article className="group gradient-frame card-interactive relative overflow-hidden rounded-3xl">
      <div className="grid items-center gap-8 p-5 sm:p-7 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-12 lg:p-9">
        <div className="min-w-0 order-2 lg:order-1">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-brand-muted/40 px-3 py-1 font-mono text-[0.625rem] uppercase tracking-[0.16em] text-foreground">
              <Sparkles aria-hidden="true" className="size-3 text-brand" />
              Featured
            </span>
            <span className="text-eyebrow">{project.kicker}</span>
          </div>

          <h3 className="mt-4 text-headline">{project.title}</h3>
          <p className="mt-4 max-w-[54ch] text-body-lg">{project.description}</p>

          {project.features && (
            <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {project.features.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                  <span className="mt-0.5 inline-flex size-4 shrink-0 items-center justify-center rounded-full border border-hairline bg-surface">
                    <Check aria-hidden="true" className="size-2.5 text-brand" />
                  </span>
                  {f}
                </li>
              ))}
            </ul>
          )}

          <div className="mt-7">
            <StackList stack={project.stack} />
          </div>
          <div className="mt-7">
            <Actions project={project} />
          </div>
        </div>

        <div className="order-1 min-w-0 lg:order-2">
          <ProjectMedia label={project.title} image={project.image} ratio="aspect-[16/11]" />
        </div>
      </div>
    </article>
  );
}

/** Standard case-study card, used in the secondary grid. */
export function ProjectCard({
  project,
  className,
}: {
  project: Project;
  className?: string;
}) {
  return (
    <article
      className={cn(
        "group gradient-frame card-interactive flex h-full flex-col overflow-hidden rounded-3xl p-4 sm:p-5",
        className,
      )}
    >
      <ProjectMedia label={project.title} image={project.image} />
      <div className="flex min-w-0 flex-1 flex-col p-2 pt-6 sm:p-3 sm:pt-6">
        <p className="text-eyebrow">{project.kicker}</p>
        <h3 className="mt-2 text-title">{project.title}</h3>
        <p className="mt-3 max-w-[46ch] text-sm leading-relaxed text-muted-foreground">
          {project.description}
        </p>
        <div className="mt-5">
          <StackList stack={project.stack} />
        </div>
        <div className="mt-auto pt-6">
          <Actions project={project} />
        </div>
      </div>
    </article>
  );
}
