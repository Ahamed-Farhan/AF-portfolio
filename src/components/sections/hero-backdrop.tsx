import { motion, useReducedMotion, type TargetAndTransition } from "framer-motion";

type Shape = {
  className: string;
  size: string;
  delay: number;
  duration: number;
  drift: [number, number];
};

const shapes: Shape[] = [
  { className: "left-[2%] top-[14%] rounded-2xl rotate-12", size: "size-12 sm:size-16", delay: 0, duration: 12, drift: [-14, 10] },
  { className: "right-[6%] top-[10%] rounded-full", size: "size-10 sm:size-14", delay: 1.2, duration: 14, drift: [12, -12] },
  { className: "left-[1%] bottom-[4%] rounded-[38%] -rotate-6", size: "size-16 sm:size-24", delay: 0.6, duration: 16, drift: [10, 14] },
  { className: "right-[4%] bottom-[16%] rounded-xl rotate-45", size: "size-8 sm:size-12", delay: 1.8, duration: 13, drift: [-10, -10] },
];

/** Layered aurora gradient, grid lines and slow floating geometry. */
export function HeroBackdrop() {
  const reduced = useReducedMotion();

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-hero" />
      <div className="hero-aurora absolute inset-x-[-20%] -top-1/3 h-[120%]" />
      <div className="hero-grid absolute inset-0" />

      {shapes.map((s, i) => {
        const anim: TargetAndTransition = reduced
          ? {}
          : {
              x: [0, s.drift[0], 0],
              y: [0, s.drift[1], 0],
              transition: {
                duration: s.duration,
                repeat: Infinity,
                ease: "easeInOut",
                delay: s.delay,
              },
            };
        return (
          <motion.span
            key={i}
            animate={anim}
            className={`absolute hidden border border-hairline/70 bg-surface/30 backdrop-blur-[2px] sm:block ${s.size} ${s.className}`}
          />
        );
      })}

      <div className="absolute inset-x-0 bottom-0 h-32 bg-linear-to-b from-transparent to-background" />
    </div>
  );
}
