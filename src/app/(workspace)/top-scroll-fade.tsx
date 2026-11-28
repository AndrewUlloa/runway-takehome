"use client";

import { useEffect, useRef } from "react";
import { cn } from "../../lib/cn";

export function TopScrollFade({ surface }: { surface: "page" | "sidebar" }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fade = ref.current;
    const scroller = fade?.parentElement;
    if (!fade || !scroller) return;

    let distance = 1;
    const update = () => {
      const opacity = Math.min(1, Math.max(0, scroller.scrollTop / distance));
      fade.style.opacity = String(opacity);
    };
    const measure = () => {
      distance = fade.offsetHeight || 1;
      update();
    };
    const observer = new ResizeObserver(measure);

    measure();
    observer.observe(scroller);
    observer.observe(fade);
    scroller.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      scroller.removeEventListener("scroll", update);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className={cn(
        "workspace-top-scroll-fade",
        surface === "sidebar" && "workspace-top-scroll-fade-sidebar",
      )}
      data-slot="top-scroll-fade"
      ref={ref}
    />
  );
}
