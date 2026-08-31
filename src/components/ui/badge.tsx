import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium tracking-[-0.005em] transition-colors [&_svg]:size-3",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground",
        secondary: "border-hairline bg-secondary text-secondary-foreground",
        outline: "border-hairline text-muted-foreground",
        brand: "border-transparent bg-brand-muted text-brand",
        success: "border-transparent bg-chart-3/15 text-chart-3",
        destructive: "border-transparent bg-destructive/15 text-destructive",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

/** Status dot + label, used for availability / build states. */
function StatusBadge({
  className,
  children,
  tone = "success",
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & { tone?: "success" | "warning" | "neutral" }) {
  const dot = {
    success: "bg-chart-3",
    warning: "bg-chart-4",
    neutral: "bg-muted-foreground",
  }[tone];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-hairline bg-surface px-3 py-1 text-xs text-muted-foreground",
        className,
      )}
      {...props}
    >
      <span aria-hidden="true" className={cn("size-1.5 rounded-full", dot)} />
      {children}
    </span>
  );
}

export { Badge, StatusBadge, badgeVariants };
