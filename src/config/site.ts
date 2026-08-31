/**
 * Central site configuration: identity, navigation and social links.
 * Sections/pages get added here once they exist — nav renders from this list.
 */
export type NavItem = {
  label: string;
  to: string;
};

export const siteConfig = {
  name: "Ahamed Farhan",
  initials: "AF",
  role: "Software Engineer & AI Developer",
  description:
    "Ahamed Farhan — Software Engineer & AI Developer building AI-powered applications and full stack web systems.",
  url: "https://project--97e22164-e165-409c-9573-a41b98551ced.lovable.app",
  social: {
    github: "https://github.com/Ahamed-Farhan",
    whatsapp: "https://wa.me/919789701882",
    linkedin: "https://www.linkedin.com/in/ahamed-farhan",
    email: "mailto:ahamedfarhan155@gmail.com",
  },
};

/** In-page section navigation (order matches the page composition). */
export const mainNav: NavItem[] = [
  { label: "About", to: "#about" },
  { label: "Work", to: "#work" },
  { label: "Experience", to: "#experience" },
  { label: "Stack", to: "#stack" },
  { label: "Contact", to: "#contact" },
];

/** Section ids used by the scroll-spy, in document order. */
export const sectionIds = ["home", "about", "work", "experience", "stack", "contact"];

