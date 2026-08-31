import { useMemo, useState } from "react";
import { Container } from "@/components/layout/container";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Chip } from "@/components/ui/chip";
import { projects, projectFilters, type ProjectFilter } from "@/config/projects";
import { FeaturedProjectCard, ProjectCard } from "./project-card";

export function Work() {
  const [filter, setFilter] = useState<ProjectFilter>("All");

  const visible = useMemo(
    () =>
      filter === "All"
        ? projects
        : projects.filter((p) => p.categories.includes(filter)),
    [filter],
  );

  const featured = visible.filter((p) => p.featured);
  const rest = visible.filter((p) => !p.featured);

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="relative overflow-hidden py-20 sm:py-28"
    >
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal className="max-w-2xl">
            <p className="text-eyebrow mb-3 flex items-center gap-2.5">
              <span aria-hidden="true" className="h-px w-6 bg-hairline-strong" />
              Work
            </p>
            <h2 id="work-heading" className="text-headline">
              Selected Work
            </h2>
            <p className="text-body-lg mt-4">
              A collection of projects that combine software engineering, AI, and user
              experience.
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap gap-2"
            >
              {projectFilters.map((f) => (
                <Chip
                  key={f}
                  role="tab"
                  aria-selected={filter === f}
                  selected={filter === f}
                  onClick={() => setFilter(f)}
                >
                  {f}
                </Chip>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="mt-12 space-y-8 sm:mt-14 lg:space-y-10">
          {featured.map((project) => (
            <Reveal key={project.slug}>
              <FeaturedProjectCard project={project} />
            </Reveal>
          ))}

          {rest.length > 0 && (
            <RevealGroup
              className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10"
              stagger={0.09}
            >
              {rest.map((project) => (
                <RevealItem key={project.slug} className="min-w-0">
                  <ProjectCard project={project} />
                </RevealItem>
              ))}
            </RevealGroup>
          )}

          {visible.length === 0 && (
            <p className="py-12 text-center text-body-lg">
              No projects in this category yet.
            </p>
          )}
        </div>
      </Container>
    </section>
  );
}
