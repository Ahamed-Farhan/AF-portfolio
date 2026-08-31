import { motion, useReducedMotion, type TargetAndTransition } from "framer-motion";
import { cn } from "@/lib/utils";
import portrait from "@/assets/About me.jpeg";

/** Framed portrait for the "Who I Am" section. */
export function AboutPortrait({ className }: { className?: string }) {
  const reduced = useReducedMotion();

  const float: TargetAndTransition = reduced
    ? {}
    : { y: [0, -8, 0], transition: { duration: 8, repeat: Infinity, ease: "easeInOut" } };

  return (
    <div className={cn("relative mx-auto w-full max-w-[min(26rem,88vw)]", className)}>
      {/* offset hairline frame */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-3 -left-3 h-[92%] w-[92%] rounded-[1.75rem] border border-hairline sm:-bottom-4 sm:-left-4"
      />
      <motion.div
        animate={float}
        className="relative rounded-[1.75rem] border border-hairline bg-surface-gradient p-2 elevation-3 edge-highlight"
      >
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.35rem] border border-hairline bg-muted">
          <img
            src={portrait}
            alt="Ahamed Farhan"
            width={1024}
            height={1536}
            loading="lazy"
            decoding="async"
            className="size-full object-cover object-top"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(160deg,oklch(1_0_0/0.12),transparent_45%)]"
          />
        </div>
      </motion.div>
    </div>
  );
}
