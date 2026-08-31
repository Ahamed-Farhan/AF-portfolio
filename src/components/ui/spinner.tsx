import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

const sizes = { sm: "size-4", default: "size-5", lg: "size-7" };

export function Spinner({
  className,
  size = "default",
  label = "Loading",
}: {
  className?: string;
  size?: keyof typeof sizes;
  label?: string;
}) {
  return (
    <span role="status" aria-live="polite" className={cn("inline-flex items-center", className)}>
      <Loader2 aria-hidden="true" className={cn("animate-spin text-muted-foreground", sizes[size])} />
      <span className="sr-only">{label}</span>
    </span>
  );
}

/** Shimmering placeholder block. Prefer this over spinners for content areas. */
export function SkeletonBlock({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("shimmer h-4 w-full rounded-md bg-muted", className)}
    />
  );
}

/** Card-shaped loading state matching the real card metrics. */
export function SkeletonCard({ className }: { className?: string }) {
  return (
    <div className={cn("rounded-2xl border border-hairline bg-card p-6", className)}>
      <SkeletonBlock className="size-10 rounded-lg" />
      <SkeletonBlock className="mt-6 h-5 w-2/5" />
      <SkeletonBlock className="mt-3 w-full" />
      <SkeletonBlock className="mt-2 w-3/5" />
    </div>
  );
}
