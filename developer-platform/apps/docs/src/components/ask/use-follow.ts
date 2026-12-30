import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

/** Closer to the end than this counts as reading along. */
const NEAR_END = 48;
/** The time in which the list covers about two thirds of the way that is left,
 * in milliseconds. New lines join the same movement. */
const GLIDE = 90;

const isStill = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Keeps the end of a growing list in view until the person scrolls up. */
export function useFollow(count: number, isAsking: boolean) {
  const list = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const following = useRef(true);
  /** Where the list was last, to tell a person's step up from our own way
   * down. */
  const top = useRef(0);
  const frame = useRef(0);
  const [atEnd, setAtEnd] = useState(true);

  const rest = useCallback(() => {
    cancelAnimationFrame(frame.current);
    frame.current = 0;
  }, []);

  /** Someone on a link or button of an answer, by keyboard, keeps it in view. */
  const isHeld = useCallback(() => {
    const focused = document.activeElement;
    return (
      focused?.matches(":focus-visible") &&
      (content.current?.contains(focused) ?? false)
    );
  }, []);

  const snap = useCallback(() => {
    rest();
    const box = list.current;
    if (!box) return;
    box.scrollTop = box.scrollHeight;
    top.current = box.scrollTop;
  }, [rest]);

  const glide = useCallback(() => {
    if (isStill()) {
      snap();
      return;
    }
    // One that is under way finds the new end by itself.
    if (frame.current) return;
    let before = performance.now();
    // The browser rounds the position, so the exact one is kept here.
    let at = list.current?.scrollTop ?? 0;
    const step = (now: number) => {
      frame.current = 0;
      const box = list.current;
      if (!(box && following.current) || isHeld()) return;
      const end = box.scrollHeight - box.clientHeight;
      // A slow device takes larger steps, and arrives in the same time.
      const passed = Math.max(now - before, 0);
      before = now;
      at += (end - at) * (1 - Math.exp(-passed / GLIDE));
      if (end - at < 0.5) {
        snap();
        return;
      }
      box.scrollTop = at;
      top.current = box.scrollTop;
      frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
  }, [isHeld, snap]);

  const toEnd = useCallback((how: () => void) => {
    following.current = true;
    setAtEnd(true);
    how();
  }, []);

  // A new question always shows, wherever the person had scrolled to. A
  // conversation that was already there opens at its end.
  // biome-ignore lint/correctness/useExhaustiveDependencies: runs for each new question
  useLayoutEffect(() => toEnd(isAsking ? glide : snap), [count]);

  useEffect(() => {
    const box = list.current;
    if (!(box && content.current)) return;
    const left = () => box.scrollHeight - box.clientHeight - box.scrollTop;
    const observer = new ResizeObserver((entries) => {
      if (isHeld()) following.current = false;
      if (!following.current) setAtEnd(left() < NEAR_END);
      // The panel itself changed size, for example for a keyboard.
      else if (entries.some(({ target }) => target === box)) snap();
      else glide();
    });
    observer.observe(content.current);
    observer.observe(box);
    const onScroll = () => {
      // Any step up lets go at once, also while an answer is arriving. A list
      // that gets shorter moves up too, but then it is at its end.
      if (left() <= 1) following.current = true;
      else if (box.scrollTop < top.current) following.current = false;
      else if (box.scrollTop > top.current && left() < NEAR_END)
        following.current = true;
      top.current = box.scrollTop;
      setAtEnd(following.current || left() < NEAR_END);
    };
    box.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      rest();
      observer.disconnect();
      box.removeEventListener("scroll", onScroll);
    };
  }, [glide, isHeld, rest, snap]);

  return { list, content, atEnd, glideToEnd: () => toEnd(glide) };
}
