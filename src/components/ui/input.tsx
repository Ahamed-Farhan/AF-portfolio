import * as React from "react";

import { cn } from "@/lib/utils";

export interface InputProps extends React.ComponentProps<"input"> {
  invalid?: boolean;
}

const fieldBase = [
  "flex w-full rounded-lg border border-input bg-surface px-3 text-sm text-foreground",
  "placeholder:text-muted-foreground",
  "transition-[border-color,box-shadow,background-color] duration-200 ease-[var(--ease-swift)]",
  "hover:border-hairline-strong",
  "focus-visible:outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/25",
  "disabled:cursor-not-allowed disabled:bg-muted disabled:opacity-60",
  "aria-[invalid=true]:border-destructive aria-[invalid=true]:ring-destructive/25",
];

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, invalid, ...props }, ref) => (
    <input
      type={type}
      ref={ref}
      aria-invalid={invalid || undefined}
      className={cn(fieldBase, "h-10 py-2 file:border-0 file:bg-transparent file:text-sm", className)}
      {...props}
    />
  ),
);
Input.displayName = "Input";

export { Input, fieldBase };
