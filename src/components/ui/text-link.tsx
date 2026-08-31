import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

type Props = {
  children: ReactNode;
  className?: string;
};

/** Inline text link with an animated left-to-right underline. */
export function TextLink({
  href,
  external,
  children,
  className,
}: Props & { href: string; external?: boolean }) {
  const classes = cn(
    "link-underline focus-ring rounded-sm font-medium text-foreground transition-colors hover:text-foreground",
    className,
  );

  if (external || href.startsWith("http") || href.startsWith("mailto:")) {
    return (
      <a href={href} target="_blank" rel="noreferrer noopener" className={classes}>
        {children}
      </a>
    );
  }

  return (
    <Link to={href} className={classes}>
      {children}
    </Link>
  );
}
