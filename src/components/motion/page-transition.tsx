import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useRouterState } from "@tanstack/react-router";
import { transitions } from "@/lib/animations";

/**
 * Page transition — a short, quiet fade + 6px lift between routes.
 * Keyed on pathname so each route mounts its own animation.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const reduced = useReducedMotion();

  if (reduced) return <>{children}</>;

  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={transitions.base}
    >
      {children}
    </motion.div>
  );
}
