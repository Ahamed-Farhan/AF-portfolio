import {
  memo,
  useMemo,
  type ComponentPropsWithoutRef,
  type ComponentType,
  type ElementType,
  type ReactNode,
} from "react";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer, revealOnScroll } from "@/lib/animations";
import { cn } from "@/lib/utils";

/**
 * Motion components are cached per element type. Calling `motion(tag)` during
 * render creates a brand new component identity every time, which forces React
 * to unmount/remount the whole subtree on each parent re-render.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyMotion = ComponentType<any>;
const motionCache = new Map<ElementType, AnyMotion>();

function motionFor(as: ElementType): AnyMotion {
  let Comp = motionCache.get(as);
  if (!Comp) {
    // For intrinsic tags prefer the pre-built proxy component (motion.div etc.);
    // fall back to motion.create() for custom components.
    const proxied =
      typeof as === "string"
        ? ((motion as unknown as Record<string, AnyMotion>)[as] as AnyMotion | undefined)
        : undefined;
    Comp = proxied ?? (motion.create(as as never) as AnyMotion);
    motionCache.set(as, Comp);
  }
  return Comp;
}


type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: ElementType;
};

/** Single element that fades/slides in once when scrolled into view. */
export const Reveal = memo(function Reveal({
  children,
  className,
  delay = 0,
  as = "div",
}: RevealProps) {
  const Comp = motionFor(as);
  const transition = useMemo(() => ({ delay }), [delay]);
  return (
    <Comp variants={fadeInUp} {...revealOnScroll} transition={transition} className={className}>
      {children}
    </Comp>
  );
});

/** Parent that staggers direct <RevealItem> children into view. */
export const RevealGroup = memo(function RevealGroup({
  children,
  className,
  stagger = 0.08,
  as = "div",
  ...props
}: RevealProps & { stagger?: number } & Omit<ComponentPropsWithoutRef<"div">, "children">) {
  const Comp = motionFor(as);
  const variants = useMemo(() => staggerContainer(stagger), [stagger]);
  return (
    <Comp variants={variants} {...revealOnScroll} className={cn(className)} {...props}>
      {children}
    </Comp>
  );
});

/** Child of RevealGroup — inherits the parent's stagger timing. */
export const RevealItem = memo(function RevealItem({
  children,
  className,
  as = "div",
  ...props
}: RevealProps & Omit<ComponentPropsWithoutRef<"div">, "children">) {
  const Comp = motionFor(as);
  return (
    <Comp variants={fadeInUp} className={className} {...props}>
      {children}
    </Comp>
  );
});
