import * as React from "react";
import { X } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

/**
 * Chip — compact, often interactive (filters, selectable tech tags).
 * Tag — static, quiet label used inside cards and lists.
 */
const chipVariants = cva(
  [
    "inline-flex items-center gap-1.5 rounded-full border px-3 text-xs font-medium",
    "transition-[background-color,border-color,color,transform] duration-200 ease-[var(--ease-swift)]",
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
    "disabled:pointer-events-none disabled:opacity-45",
    "[&_svg]:size-3",
  ].join(" "),
  {
    variants: {
      selected: {
        true: "border-transparent bg-primary text-primary-foreground",
        false:
          "border-hairline bg-surface text-muted-foreground hover:border-hairline-strong hover:text-foreground",
      },
      size: { sm: "h-7", default: "h-8" },
      clickable: { true: "cursor-pointer active:scale-[0.97]", false: "" },
    },
    defaultVariants: { selected: false, size: "default", clickable: false },
  },
);

export interface ChipProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onSelect">,
    VariantProps<typeof chipVariants> {
  onRemove?: () => void;
}

const Chip = React.forwardRef<HTMLButtonElement, ChipProps>(
  ({ className, selected, size, children, onRemove, ...props }, ref) => (
    <button
      ref={ref}
      type="button"
      aria-pressed={selected ?? false}
      className={cn(chipVariants({ selected, size, clickable: true }), className)}
      {...props}
    >
      {children}
      {onRemove && (
        <span
          role="button"
          tabIndex={-1}
          aria-label="Remove"
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          className="-mr-1 inline-flex size-4 items-center justify-center rounded-full opacity-60 transition-opacity hover:opacity-100"
        >
          <X aria-hidden="true" />
        </span>
      )}
    </button>
  ),
);
Chip.displayName = "Chip";

function Tag({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border border-hairline bg-muted/60 px-2 py-0.5 font-mono text-[0.6875rem] tracking-tight text-muted-foreground",
        className,
      )}
      {...props}
    />
  );
}

export { Chip, Tag, chipVariants };
