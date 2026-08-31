import { cn } from "@/lib/utils";
import type { HTMLAttributes, ReactNode } from "react";
import { Container } from "./container";
import { SectionTitle } from "./section-title";

type SectionProps = HTMLAttributes<HTMLElement> & {
  eyebrow?: string;
  title?: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  size?: "sm" | "md" | "lg" | "full";
};

/** Vertical rhythm wrapper used by every page section (8px scale: 64 / 80px). */
export function Section({
  eyebrow,
  title,
  description,
  align = "left",
  size = "lg",
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <section className={cn("py-16 sm:py-20", className)} {...props}>
      <Container size={size}>
        {(eyebrow || title || description) && (
          <SectionTitle
            eyebrow={eyebrow}
            title={title}
            description={description}
            align={align}
          />
        )}
        {children}
      </Container>
    </section>
  );
}
