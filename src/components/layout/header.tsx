import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { mainNav, sectionIds, siteConfig } from "@/config/site";
import { Container } from "./container";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { cn } from "@/lib/utils";
import { fadeInDown } from "@/lib/animations";
import { useScrollSpy } from "@/hooks/use-scroll-spy";

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth",
    block: "start",
  });
  history.replaceState(null, "", `#${id}`);
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();
  const active = useScrollSpy(sectionIds);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 180, damping: 30, mass: 0.3 });

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      setScrolled(window.scrollY > 8);
    };
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);


  // Close the mobile menu on Escape or when the viewport grows to desktop.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onChange);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onChange);
    };
  }, [open]);

  function go(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
    if (!href.startsWith("#")) return;
    e.preventDefault();
    setOpen(false);
    scrollToId(href.slice(1));
  }

  return (
    <motion.header
      variants={fadeInDown}
      initial="hidden"
      animate="visible"
      className={cn(
        "sticky top-0 z-50 w-full transition-[background-color,border-color,box-shadow] duration-300",
        scrolled ? "surface-glass" : "border-b border-transparent",
      )}
    >
      <Container className="flex h-16 items-center justify-between gap-3">
        <a
          href="#home"
          onClick={(e) => go(e, "#home")}
          className="focus-ring group flex items-center gap-2 rounded-md font-display text-sm font-semibold tracking-tight"
          aria-label={`${siteConfig.name} — back to top`}
        >
          <span className="inline-flex size-7 items-center justify-center rounded-md bg-primary text-[11px] font-bold text-primary-foreground transition-transform duration-300 ease-[var(--ease-premium)] group-hover:-translate-y-0.5">
            {siteConfig.initials}
          </span>
          <span className="hidden sm:inline">{siteConfig.name}</span>
        </a>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-0.5">
            {mainNav.map((item) => {
              const id = item.to.slice(1);
              const isActive = active === id;
              return (
                <li key={item.to}>
                  <a
                    href={item.to}
                    onClick={(e) => go(e, item.to)}
                    aria-current={isActive ? "true" : undefined}
                    className={cn(
                      "focus-ring relative inline-flex items-center rounded-full px-3 py-2 text-sm transition-colors duration-300",
                      isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={
                          reduced
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 420, damping: 34 }
                        }
                        className="absolute inset-0 -z-10 rounded-full bg-accent"
                      />
                    )}
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            onClick={(e) => go(e, "#contact")}
            className="focus-ring press-soft group hidden h-9 items-center gap-1.5 rounded-full bg-primary px-4 text-sm font-medium text-primary-foreground elevation-1 transition-[box-shadow,transform] duration-300 ease-[var(--ease-premium)] hover:elevation-2 lg:inline-flex"
          >
            Let&rsquo;s talk
            <ArrowUpRight
              aria-hidden="true"
              className="size-3.5 transition-transform duration-300 ease-[var(--ease-premium)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="focus-ring inline-flex size-11 items-center justify-center rounded-md text-foreground md:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </Container>

      {/* Scroll progress hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progress }}
        className={cn(
          "absolute inset-x-0 bottom-0 h-px origin-left bg-brand-gradient transition-opacity duration-300",
          scrolled ? "opacity-90" : "opacity-0",
        )}
      />

      <AnimatePresence initial={false}>
        {open && (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-hairline bg-background/95 backdrop-blur-xl md:hidden"
          >
            <Container className="py-3">
              <ul className="flex flex-col">
                {mainNav.map((item) => {
                  const isActive = active === item.to.slice(1);
                  return (
                    <li key={item.to}>
                      <a
                        href={item.to}
                        onClick={(e) => go(e, item.to)}
                        aria-current={isActive ? "true" : undefined}
                        className={cn(
                          "focus-ring flex min-h-11 items-center justify-between rounded-lg px-3 text-base transition-colors",
                          isActive
                            ? "bg-accent text-foreground"
                            : "text-muted-foreground hover:text-foreground",
                        )}
                      >
                        {item.label}
                        <ArrowUpRight aria-hidden="true" className="size-4 opacity-50" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </Container>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
