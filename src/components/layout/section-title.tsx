import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/reveal";

/** Eyebrow + headline + lede, used at the top of every section. */
export function SectionTitle({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: {
  eyebrow?: string | undefined;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center" | undefined;
  className?: string | undefined;
}) {
  return (
    <Reveal
      className={cn(
        "mb-10 max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow && (
        <p className="text-eyebrow mb-3 flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className={cn("h-px w-6 bg-hairline-strong", align === "center" && "hidden")}
          />
          {eyebrow}
        </p>
      )}
      <h2 className="text-headline">{title}</h2>
      {description && <p className="text-body-lg mt-4">{description}</p>}
    </Reveal>
  );
}
