import type { LucideIcon } from "lucide-react";
import { Code2, Database } from "lucide-react";

export type Tech = {
  /** fallback icon when no official logo is available */
  icon?: LucideIcon;
  name: string;
  /** simple-icons slug */
  slug: string;
  /** hex color used in light theme */
  light: string;
  /** hex color used in dark theme */
  dark: string;
  note: string;
};

export type TechCategory = {
  label: string;
  caption: string;
  items: Tech[];
};

export const techCategories: TechCategory[] = [
  {
    label: "Programming",
    caption: "Languages I reach for first",
    items: [
      { name: "Python", slug: "python", light: "3776AB", dark: "6FA8DC", note: "Automation, ML pipelines, backends" },
      { name: "Java", slug: "openjdk", light: "437291", dark: "9FC5D9", note: "OOP fundamentals and DSA" },
      { name: "JavaScript", slug: "javascript", light: "B8930B", dark: "F7DF1E", note: "The language of the browser" },
      { name: "SQL", slug: "postgresql", light: "31648C", dark: "9CC3E0", note: "Joins, indexes, query tuning" },
    ],
  },
  {
    label: "Frontend",
    caption: "Interfaces built to feel fast",
    items: [
      { name: "React", slug: "react", light: "0B93B0", dark: "61DAFB", note: "Component architecture and state" },
      { name: "TypeScript", slug: "typescript", light: "3178C6", dark: "7BB0E8", note: "Types as design documentation" },
      { name: "HTML", slug: "html5", light: "C1440E", dark: "F16529", note: "Semantic, accessible markup" },
      { name: "CSS", slug: "css", light: "1572B6", dark: "7FC0E8", note: "Layout, motion, design systems" },
      { name: "Tailwind CSS", slug: "tailwindcss", light: "0E7490", dark: "38BDF8", note: "Token-driven styling at speed" },
    ],
  },
  {
    label: "Backend",
    caption: "APIs and server-side logic",
    items: [
      { name: "Node.js", slug: "nodedotjs", light: "3C823B", dark: "8CC84B", note: "Event-driven JavaScript runtime" },
      { name: "Express", slug: "express", light: "444444", dark: "E5E5E5", note: "Lightweight REST services" },
      { name: "Flask", slug: "flask", light: "3B3B3B", dark: "E0E0E0", note: "Python APIs for ML models" },
    ],
  },
  {
    label: "Databases",
    caption: "Where the data actually lives",
    items: [
      { name: "MySQL", slug: "mysql", light: "00618A", dark: "6FBFDA", note: "Relational schema design" },
      { name: "PL/SQL", slug: "oracle", icon: Database, light: "B8331F", dark: "F07B6A", note: "Procedures, triggers, cursors" },
    ],
  },
  {
    label: "Artificial Intelligence",
    caption: "Models, data and experiments",
    items: [
      { name: "Scikit-learn", slug: "scikitlearn", light: "C4620B", dark: "F89939", note: "Classical ML and evaluation" },
      { name: "TensorFlow", slug: "tensorflow", light: "C05621", dark: "FF9E4A", note: "Deep learning models" },
      { name: "Pandas", slug: "pandas", light: "5A3E9E", dark: "B39DE8", note: "Data wrangling and analysis" },
      { name: "NumPy", slug: "numpy", light: "3A6BB5", dark: "8FB4E8", note: "Vectorised numerical work" },
    ],
  },
  {
    label: "Tools",
    caption: "The daily workflow",
    items: [
      { name: "Git", slug: "git", light: "C7381E", dark: "F05033", note: "Branching and clean history" },
      { name: "GitHub", slug: "github", light: "24292F", dark: "E6EDF3", note: "Reviews, actions, collaboration" },
      { name: "VS Code", slug: "visualstudiocode", icon: Code2, light: "0065A9", dark: "5BA9E8", note: "Editor, debugger, extensions" },
      { name: "Postman", slug: "postman", light: "D1440A", dark: "FF7A45", note: "API testing and collections" },
    ],
  },
];
