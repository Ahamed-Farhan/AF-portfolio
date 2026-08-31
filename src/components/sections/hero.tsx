import { motion, useReducedMotion, type Variants } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, Download } from "lucide-react";

import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/ui/badge";
import { Magnetic } from "@/components/motion/magnetic";
import { HeroPortrait } from "./hero-portrait";
import { HeroBackdrop } from "./hero-backdrop";
import { easing } from "@/lib/animations";

const rise: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.42, ease: easing.premium } },
};

const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.04 } },
};

const roles = ["Software Engineer", "AI Enthusiast", "Full Stack Developer"];

export function Hero() {
  const reduced = useReducedMotion();

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden border-b border-hairline"
    >

      <HeroBackdrop />

      <Container
        className="flex flex-col pb-[clamp(4rem,9vw,7.5rem)] pl-[max(1.25rem,env(safe-area-inset-left))] pr-[max(1.25rem,env(safe-area-inset-right))] pt-[clamp(3rem,7vw,6.5rem)] sm:pl-[max(2rem,env(safe-area-inset-left))] sm:pr-[max(2rem,env(safe-area-inset-right))] lg:grid lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] lg:items-center lg:gap-x-[clamp(3rem,5vw,5.5rem)] lg:gap-y-0"
      >
        {/* ---------- Intro: badge, greeting, name ---------- */}
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="visible"
          className="order-1 min-w-0 lg:col-start-1 lg:row-start-1"
        >
          <motion.div variants={rise}>
            <StatusBadge>Open to new opportunities</StatusBadge>
          </motion.div>

          <motion.p
            variants={rise}
            className="mt-8 font-mono text-sm tracking-tight text-muted-foreground"
          >
            Hi, I&apos;m
          </motion.p>

          <motion.h1 variants={rise} id="hero-heading" className="hero-name mt-2 text-foreground">
            Ahamed Farhan
          </motion.h1>
        </motion.div>

        {/* ---------- Portrait (after the name on mobile/tablet) ---------- */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: easing.premium, delay: 0.14 }}
          className="order-2 mt-10 w-full min-w-0 sm:mt-12 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0 lg:self-center"
        >
          <HeroPortrait />
        </motion.div>

        {/* ---------- Roles, description, CTAs ---------- */}
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="visible"
          className="order-3 mt-10 min-w-0 sm:mt-12 lg:col-start-1 lg:row-start-2 lg:mt-0"
        >
          <motion.ul
            variants={rise}
            className="hero-eyebrow flex flex-wrap items-center gap-x-3 gap-y-2 font-mono uppercase text-muted-foreground lg:mt-6"
          >
            {roles.map((role, i) => (
              <li key={role} className="flex items-center gap-3 whitespace-nowrap">
                {i > 0 && (
                  <span
                    aria-hidden="true"
                    className="size-1 shrink-0 rounded-full bg-hairline-strong"
                  />
                )}
                <span>{role}</span>
              </li>
            ))}
          </motion.ul>

          <motion.p
            variants={rise}
            className="mt-8 max-w-[44ch] text-[clamp(1rem,1.05vw,1.125rem)] leading-[1.72] text-muted-foreground"
          >
            I build intelligent software — AI-powered applications and scalable web systems,
            engineered end to end from the data layer to the last pixel.
          </motion.p>

          <motion.div
            variants={stagger}
            className="mt-10 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
          >
            <motion.div variants={rise} className="sm:w-auto">
              <Magnetic strength={0.22} className="block">
                <Button asChild size="lg" variant="brand" className="min-h-11 w-full sm:w-auto">
                  <a href="#work">
                    View My Work
                    <ArrowRight aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-0.5" />
                  </a>
                </Button>
              </Magnetic>
            </motion.div>

            <motion.div variants={rise} className="sm:w-auto">
              <Button asChild size="lg" variant="secondary" className="min-h-11 w-full sm:w-auto">
                <a href="/resume.pdf" download>
                  <Download aria-hidden="true" />
                  Download Resume
                </a>
              </Button>
            </motion.div>

            <motion.div variants={rise} className="flex items-center sm:ms-1">
              <Link
                to="/"
                hash="contact"
                className="link-underline focus-ring inline-flex min-h-11 items-center gap-1.5 rounded-md text-sm font-medium text-foreground"
              >
                Let&apos;s Connect
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>
      </Container>


      {/* ---------- Scroll indicator ---------- */}
      <motion.a
        href="#about"
        aria-label="Scroll to the next section"

        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.4 }}
        className="focus-ring absolute inset-x-0 bottom-6 mx-auto hidden w-fit items-center gap-2 rounded-full px-3 py-2 font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-foreground lg:flex"
      >
        <motion.span
          animate={reduced ? {} : { y: [0, 5, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="inline-flex"
        >
          <ArrowDown aria-hidden="true" className="size-3.5" />
        </motion.span>
        Scroll
      </motion.a>
    </section>
  );
}
