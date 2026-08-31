import { createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense } from "react";
import { Hero } from "@/components/sections/hero";

/**
 * Only the hero is part of the initial bundle — everything below the fold is
 * code-split and streamed in behind Suspense, which keeps the first paint and
 * hydration payload small without hurting SSR/SEO.
 */
const About = lazy(() =>
  import("@/components/sections/about").then((m) => ({ default: m.About })),
);
const Work = lazy(() => import("@/components/sections/work").then((m) => ({ default: m.Work })));
const Experience = lazy(() =>
  import("@/components/sections/experience").then((m) => ({ default: m.Experience })),
);
const TechStack = lazy(() =>
  import("@/components/sections/tech-stack").then((m) => ({ default: m.TechStack })),
);
const Contact = lazy(() =>
  import("@/components/sections/contact").then((m) => ({ default: m.Contact })),
);

const title = "Ahamed Farhan — Software Engineer & AI Developer";
const description =
  "Ahamed Farhan builds intelligent software: AI-powered applications and scalable full stack web systems, engineered end to end.";

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Ahamed Farhan",
  jobTitle: "Software Engineer & AI Developer",
  description,
  knowsAbout: [
    "Software Engineering",
    "Artificial Intelligence",
    "Machine Learning",
    "Full Stack Development",
    "Python",
    "React",
  ],
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "theme-color", content: "#0a0a0a" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(personSchema),
      },
    ],
  }),
  component: Index,
});

/** Reserves vertical space so lazy sections don't cause layout shift. */
function SectionFallback() {
  return <div aria-hidden="true" className="min-h-[60vh]" />;
}

function Index() {
  return (
    <>
      <Hero />
      <Suspense fallback={<SectionFallback />}>
        <About />
        <Work />
        <Experience />
        <TechStack />
        <Contact />
      </Suspense>
    </>
  );
}
