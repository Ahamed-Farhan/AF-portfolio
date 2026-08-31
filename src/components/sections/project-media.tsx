import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export function ProjectMedia({
  label,
  image,
  className,
  ratio = "aspect-[16/10]",
}: {
  label: string;
  image?: string | undefined;
  className?: string | undefined;
  ratio?: string | undefined;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const rawY = useTransform(scrollYProgress, [0, 1], ["-2.5%", "2.5%"]);
  const y = useSpring(rawY, { stiffness: 90, damping: 26, mass: 0.5 });

  return (
    <div
      ref={ref}
      className={cn(
        "relative w-full overflow-hidden rounded-2xl border border-hairline bg-muted",
        ratio,
        className,
      )}
    >
      <motion.div
        style={reduced ? {} : { y }}
        className="absolute -inset-y-[3%] inset-x-0 transition-transform duration-700 ease-[var(--ease-premium)] group-hover:scale-[1.045]"
      >
        {image ? (
          <>
            <img
              src={image}
              alt={`Screenshot of ${label}`}
              loading="lazy"
              className="size-full object-cover object-top"
            />
            {/* subtle top gradient to keep chrome readable */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black/20 to-transparent"
            />
          </>
        ) : (
          <div className="size-full bg-[radial-gradient(120%_110%_at_20%_0%,var(--surface-elevated),var(--muted))]">
            {/* window chrome */}
            <div className="flex items-center gap-1.5 border-b border-hairline px-4 py-3">
              {[0, 1, 2].map((i) => (
                <span key={i} className="size-2 rounded-full bg-hairline-strong" />
              ))}
              <span className="ml-2 truncate font-mono text-[0.625rem] uppercase tracking-[0.16em] text-muted-foreground">
                {label}
              </span>
            </div>
            {/* abstract content lines */}
            <div className="grid gap-3 p-4 sm:p-6">
              <div className="h-2.5 w-1/3 rounded-full bg-hairline-strong/70" />
              <div className="h-2 w-2/3 rounded-full bg-hairline" />
              <div className="grid grid-cols-3 gap-3 pt-2">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="h-12 rounded-lg border border-hairline bg-surface/70 sm:h-16"
                  />
                ))}
              </div>
            </div>
          </div>
        )}
      </motion.div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(150deg,oklch(1_0_0/0.1),transparent_45%)]"
      />
    </div>
  );
}
