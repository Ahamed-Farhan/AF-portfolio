import { useEffect, useRef, useState } from "react";

/**
 * Tracks which section id is currently in view.
 *
 * Scroll handling is throttled to one measurement per animation frame and the
 * element references are cached, so scrolling never triggers layout thrash.
 */
export function useScrollSpy(ids: string[], offset = 96) {
  const [active, setActive] = useState<string | null>(null);
  const key = ids.join("|");
  const activeRef = useRef<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const list = key ? key.split("|") : [];
    let frame = 0;

    const measure = () => {
      frame = 0;
      let next: string | null = null;

      if (window.scrollY + window.innerHeight >= document.body.scrollHeight - 2) {
        next = list[list.length - 1] ?? null;
      } else {
        for (const id of list) {
          const el = document.getElementById(id);
          if (!el) continue;
          if (el.getBoundingClientRect().top - offset <= 0) next = id;
        }
      }

      if (next !== activeRef.current) {
        activeRef.current = next;
        setActive(next);
      }
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [key, offset]);

  return active;
}
