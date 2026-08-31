import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Quiet, centered placeholder for lists with nothing in them yet. */
export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  className,
}: {
  icon?: LucideIcon;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-2xl border border-dashed border-hairline bg-surface/40 px-6 py-16 text-center",
        className,
      )}
    >
      {Icon && (
        <span className="mb-5 inline-flex size-12 items-center justify-center rounded-xl border border-hairline bg-surface elevation-1">
          <Icon aria-hidden="true" className="size-5 text-muted-foreground" />
        </span>
      )}
      <p className="font-display text-base font-semibold tracking-tight">{title}</p>
      {description && (
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">{description}</p>
      )}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
