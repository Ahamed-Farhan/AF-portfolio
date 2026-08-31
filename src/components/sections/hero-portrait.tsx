import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
  type MotionValue,
  type TargetAndTransition,
} from "framer-motion";
import { cn } from "@/lib/utils";
import portrait from "@/assets/AF.png";

/**
 * Portrait frame with a glowing accent, orbiting hairline rings and a gentle
 * cursor parallax. Swap the inner <img> src for the real photograph.
 */
export function HeroPortrait({ className }: { className?: string }) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 120, damping: 20, mass: 0.5 });
  const sy = useSpring(py, { stiffness: 120, damping: 20, mass: 0.5 });

  const rotateY = useTransform(sx, [-1, 1], [8, -8]);
  const rotateX = useTransform(sy, [-1, 1], [-8, 8]);
  const shiftX = useTransform(sx, [-1, 1], [-14, 14]);
  const shiftY = useTransform(sy, [-1, 1], [-10, 10]);
  const glowX = useTransform(sx, [-1, 1], [24, -24]);
  const glowY = useTransform(sy, [-1, 1], [18, -18]);

  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (reduced || !ref.current || e.pointerType !== "mouse") return;
    const r = ref.current.getBoundingClientRect();
    px.set(((e.clientX - r.left) / r.width) * 2 - 1);
    py.set(((e.clientY - r.top) / r.height) * 2 - 1);
  }

  function reset() {
    px.set(0);
    py.set(0);
  }

  const float: TargetAndTransition = reduced
    ? {}
    : { y: [0, -10, 0], transition: { duration: 7, repeat: Infinity, ease: "easeInOut" } };

  const chipFloat: TargetAndTransition = reduced
    ? {}
    : { y: [0, 8, 0], transition: { duration: 6, repeat: Infinity, ease: "easeInOut" } };

  return (
    <div
      ref={ref}
      onPointerMove={onPointerMove}
      onPointerLeave={reset}
      className={cn(
        "relative mx-auto w-full max-w-[min(23rem,80vw)] lg:max-w-[24rem] [perspective:1200px]",
        className,
      )}
    >
      {/* Glowing accent */}
      <motion.div
        aria-hidden="true"
        style={{ x: reduced ? 0 : glowX, y: reduced ? 0 : glowY }}
        className="pointer-events-none absolute inset-[-18%] -z-10"
      >
        <div className="hero-glow size-full" />
      </motion.div>

      {/* Orbiting hairline rings */}
      <Rings reduced={!!reduced} sx={sx} />

      <motion.div
        style={
          reduced
            ? { rotateX: 0, rotateY: 0, x: 0, y: 0 }
            : { rotateX, rotateY, x: shiftX, y: shiftY }
        }
        animate={float}
        className="relative rounded-[1.75rem] border border-hairline bg-surface-gradient p-2 elevation-3 edge-highlight [transform-style:preserve-3d]"
      >
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.35rem] border border-hairline bg-muted">
          <img
            src={portrait}
            alt="Portrait of Ahamed Farhan"
            width={1024}
            height={1536}
            fetchPriority="high"
            decoding="async"
            className="size-full object-cover object-top"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(160deg,oklch(1_0_0/0.14),transparent_45%)]"
          />
        </div>

        {/* Floating caption chip */}
        <motion.div
          aria-hidden="true"
          animate={chipFloat}
          className="absolute -bottom-4 -left-3 hidden items-center gap-2 rounded-full border border-hairline bg-surface px-3 py-1.5 elevation-2 sm:flex"
          style={{ transform: "translateZ(40px)" }}
        >
          <span className="size-1.5 rounded-full bg-chart-3" />
          <span className="font-mono text-[0.6875rem] tracking-tight text-muted-foreground">
            building · shipping
          </span>
        </motion.div>
      </motion.div>
    </div>
  );
}

function Rings({ reduced, sx }: { reduced: boolean; sx: MotionValue<number> }) {
  const drift = useTransform(sx, [-1, 1], [10, -10]);
  return (
    <motion.div
      aria-hidden="true"
      style={{ x: reduced ? 0 : drift }}
      className="pointer-events-none absolute inset-[-12%] -z-10"
    >
      <motion.span
        animate={reduced ? {} : { rotate: 360 }}
        transition={{ duration: 46, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0 rounded-full border border-hairline/70"
      />
      <motion.span
        animate={reduced ? {} : { rotate: -360 }}
        transition={{ duration: 64, repeat: Infinity, ease: "linear" }}
        className="absolute inset-[9%] rounded-[42%] border border-dashed border-hairline/50"
      />
    </motion.div>
  );
}
