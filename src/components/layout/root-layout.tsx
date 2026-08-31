import type { ReactNode } from "react";
import { Header } from "./header";
import { Footer } from "./footer";
import { CursorSpotlight } from "@/components/motion/cursor-spotlight";
import { PageTransition } from "@/components/motion/page-transition";

/** App shell: skip link, header, single <main>, footer. */
export function RootLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <CursorSpotlight />
      <a
        href="#main-content"
        className="focus-ring sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <Header />
      <main id="main-content" className="flex-1">
        <PageTransition>{children}</PageTransition>
      </main>
      <Footer />
    </div>
  );
}
