/** Selected Work — case study data. */
export type ProjectCategory = "AI" | "Python" | "Web";

export type Project = {
  slug: string;
  title: string;
  kicker: string;
  description: string;
  features?: string[];
  stack: string[];
  categories: ProjectCategory[];
  featured?: boolean;
  github: string;
  demo?: string;
  image?: string;
};

export const projectFilters = ["All", "AI", "Python", "Web"] as const;
export type ProjectFilter = (typeof projectFilters)[number];

import realityCheckImage from "@/assets/Login.jpeg";
import calculatorImage from "@/assets/calc.png";
import portfolioImage from "@/assets/Portfolio.png";

export const projects: Project[] = [
  {
    slug: "reality-check",
    title: "Reality Check",
    kicker: "AI content authenticity platform",
    description:
      "An AI-powered platform designed to distinguish between human-created and AI-generated content across text, images, and videos using machine learning models and an intuitive web interface.",
    features: [
      "Multi-modal detection",
      "Fast predictions",
      "Clean UI",
      "Scalable architecture",
    ],
    stack: ["Python", "Flask", "Machine Learning", "HTML", "CSS", "JavaScript"],
    categories: ["AI", "Python", "Web"],
    featured: true,
    github: "https://github.com/Ahamed-Farhan/Reality-Check",
    image: realityCheckImage,
  },
  {
    slug: "remastered-calculator",
    title: "Remastered Calculator",
    kicker: "Interface study",
    description:
      "A modern calculator with an improved interface, responsive layout, and enhanced usability.",
    stack: ["JavaScript", "HTML", "CSS"],
    categories: ["Web"],
    github: "https://github.com/Ahamed-Farhan/Remastered_Calc",
    image: calculatorImage,
  },
  {
    slug: "portfolio-website",
    title: "Portfolio Website",
    kicker: "Design system & site",
    description:
      "A handcrafted developer portfolio focused on performance, accessibility, responsiveness, and elegant UI.",
    stack: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    categories: ["Web"],
    github: "https://github.com/Ahamed-Farhan/AF-portfolio",
    image: portfolioImage,
  },
];
