"use client";

import Lenis from "lenis";
import { type RefObject, useEffect, useRef } from "react";

export function useWorkspaceScroll(container: RefObject<HTMLElement | null>) {
  const scroll = useRef<Lenis | null>(null);

  useEffect(() => {
    const wrapper = container.current;
    if (!wrapper) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

    function update() {
      scroll.current?.destroy();
      scroll.current = null;
      if (motion.matches || !wrapper) return;

      scroll.current = new Lenis({
        wrapper,
        content: wrapper,
        autoRaf: true,
        autoResize: false,
        naiveDimensions: true,
        allowNestedScroll: true,
        overscroll: false,
        virtualScroll: ({ deltaX, deltaY }) =>
          Math.abs(deltaY) >= Math.abs(deltaX) &&
          wrapper.scrollHeight > wrapper.clientHeight,
      });
    }

    update();
    motion.addEventListener("change", update);
    return () => {
      motion.removeEventListener("change", update);
      scroll.current?.destroy();
      scroll.current = null;
    };
  }, [container]);

  return scroll;
}
