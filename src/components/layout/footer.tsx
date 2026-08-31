import { Github, Linkedin, Mail, ArrowUp } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Container } from "./container";
import { WhatsappIcon } from "@/components/icons/whatsapp";

const socials = [
  { href: siteConfig.social.github, label: "GitHub", Icon: Github },
  { href: siteConfig.social.whatsapp, label: "WhatsApp", Icon: WhatsappIcon },
  { href: siteConfig.social.linkedin, label: "LinkedIn", Icon: Linkedin },
  { href: siteConfig.social.email, label: "Email", Icon: Mail },
];

const quickLinks = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Tech stack", href: "#stack" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  function toTop() {
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  }

  return (
    <footer className="relative border-t border-hairline">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-brand-gradient opacity-40"
      />
      <Container className="py-14 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_auto] lg:gap-12">
          <div className="max-w-sm">
            <p className="font-display text-lg font-semibold tracking-tight text-foreground">
              {siteConfig.name}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Building practical AI solutions and modern web experiences.
            </p>
            <ul className="mt-5 flex items-center gap-1">
              {socials.map(({ href, label, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(href.startsWith("mailto:")
                      ? {}
                      : { target: "_blank", rel: "noreferrer noopener" })}
                    aria-label={label}
                    className="focus-ring inline-flex size-11 items-center justify-center rounded-xl border border-hairline bg-surface text-muted-foreground elevation-1 transition-[color,border-color,transform,box-shadow] duration-300 ease-[var(--ease-premium)] hover:-translate-y-0.5 hover:border-hairline-strong hover:text-foreground hover:elevation-2"
                  >
                    <Icon aria-hidden="true" className="size-[1.05rem]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Footer">
            <p className="text-eyebrow mb-4">Quick links</p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 sm:grid-cols-1">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="link-underline focus-ring inline-block text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="sm:col-span-2 lg:col-span-1 lg:justify-self-end">
            <button
              type="button"
              onClick={toTop}
              className="focus-ring press-soft group inline-flex h-11 items-center gap-2 rounded-full border border-hairline bg-surface px-4 text-sm font-medium text-foreground elevation-1 transition-[border-color,box-shadow] duration-300 hover:border-hairline-strong hover:elevation-2"
            >
              <ArrowUp
                aria-hidden="true"
                className="size-4 transition-transform duration-300 ease-[var(--ease-premium)] group-hover:-translate-y-0.5"
              />
              Back to top
            </button>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-hairline pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} {siteConfig.name}</p>
          <p>Designed &amp; Developed by {siteConfig.name}</p>
        </div>
      </Container>
    </footer>
  );
}
