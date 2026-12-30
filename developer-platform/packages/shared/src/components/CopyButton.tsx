import { Check, CircleAlert, Copy } from "lucide-react";
import {
  AnimatePresence,
  domAnimation,
  LazyMotion,
  useReducedMotion,
} from "motion/react";
import * as m from "motion/react-m";
import {
  type ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { useText, type Words } from "../content/text";
import { cn } from "../lib/utils";
import { buttonVariants } from "./ui/button-variants";

interface Props {
  text: string;
  /** Names what is copied, such as "Copy Python code". Start it with the visible label. */
  label: string;
  /** The visible label before copying. */
  children?: string;
  /** Shows icons without a visible label, for tight spots. */
  iconOnly?: boolean;
  /** Leaves out the icon until the text is copied, and never gets narrower, so
   * text beside it stays still. */
  plain?: boolean;
  variant?: "primary" | "secondary" | "outline" | "attached";
  size?: "md" | "lg" | "page" | "split-start" | "attached";
  /** Gets focus when its dialog opens. */
  autofocus?: boolean;
  words?: Words;
  onCopied?: () => void;
  onFailed?: () => void;
}

/** The pop layout swap from the Install button in Side Glance's header. */
export const COPY_MOTION = {
  hidden: { opacity: 0, scale: 0.94, filter: "blur(2px)" },
  shown: { opacity: 1, scale: 1, filter: "blur(0px)" },
  /** The design system token spring.swap. CSS cannot hold it, so it is copied here. */
  spring: { type: "spring", visualDuration: 0.22, bounce: 0.12 },
  reduced: { duration: 0 },
  copiedFor: 1400,
  /** Longer, because the person has to act on it. */
  failedFor: 3000,
} as const;

const COPY_ICONS = { idle: Copy, copied: Check, failed: CircleAlert };

export type CopyStatus = keyof typeof COPY_ICONS;

/** The icon and words of one state. They swap in place, wherever something is
 * copied. */
export function CopyState({
  state,
  plain = false,
  children,
}: {
  state: CopyStatus;
  /** Leaves out the icon until something is copied. */
  plain?: boolean;
  children: ReactNode;
}) {
  const reduceMotion = useReducedMotion();
  const Icon = COPY_ICONS[state];
  return (
    <LazyMotion features={domAnimation} strict>
      <AnimatePresence initial={false} mode="popLayout">
        <m.span
          animate={COPY_MOTION.shown}
          className="copy-state"
          exit={reduceMotion ? undefined : COPY_MOTION.hidden}
          initial={reduceMotion ? false : COPY_MOTION.hidden}
          key={state}
          transition={reduceMotion ? COPY_MOTION.reduced : COPY_MOTION.spring}
        >
          {!(plain && state === "idle") && (
            <Icon aria-hidden size={16} strokeWidth={1.5} />
          )}
          {children}
        </m.span>
      </AnimatePresence>
    </LazyMotion>
  );
}

export function CopyButton({
  text,
  label,
  words,
  children,
  iconOnly = false,
  plain,
  variant,
  size = "md",
  autofocus,
  onCopied,
  onFailed,
}: Props) {
  const { t } = useText(words);
  const [state, setState] = useState<CopyStatus>("idle");
  const [width, setWidth] = useState<number | "auto">("auto");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const reduceMotion = useReducedMotion();

  useEffect(() => () => clearTimeout(timer.current), []);

  const measure = useCallback(
    (node: HTMLSpanElement | null) => {
      if (!node) return;
      const observer = new ResizeObserver(([entry]) => {
        const next = Math.ceil(entry.contentRect.width);
        setWidth((before) =>
          plain && before !== "auto" ? Math.max(before, next) : next,
        );
      });
      observer.observe(node);
      return () => observer.disconnect();
    },
    [plain],
  );

  const show = (next: "copied" | "failed", duration: number) => {
    clearTimeout(timer.current);
    setState(next);
    timer.current = setTimeout(() => setState("idle"), duration);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      show("failed", COPY_MOTION.failedFor);
      onFailed?.();
      return;
    }
    show("copied", COPY_MOTION.copiedFor);
    onCopied?.();
  };

  const visible = {
    idle: children ?? t("Copy"),
    copied: t("Copied"),
    failed: t("Couldn't copy"),
  };
  const transition = reduceMotion ? COPY_MOTION.reduced : COPY_MOTION.spring;

  return (
    <LazyMotion features={domAnimation} strict>
      <button
        aria-label={state === "idle" || iconOnly ? label : visible[state]}
        className={cn(
          buttonVariants({
            variant,
            size: iconOnly && size === "md" ? "icon" : size,
          }),
          "copy-button data-[state=copied]:bg-bg-success-subtle data-[state=copied]:text-text-success",
          // Red can't be read on the main button's blue.
          variant !== "primary" && "data-[state=failed]:text-text-danger",
        )}
        data-autofocus={autofocus}
        data-slot="button"
        data-state={state}
        onClick={copy}
        type="button"
      >
        <m.span
          animate={{ width }}
          className={cn("copy-clip", plain && "justify-center")}
          initial={false}
          transition={transition}
        >
          <span className="copy-measure" ref={measure}>
            <CopyState plain={plain} state={state}>
              {!iconOnly && <span>{visible[state]}</span>}
            </CopyState>
          </span>
        </m.span>
      </button>
      <span className="visually-hidden" role="status">
        {state === "copied" && t("Copied")}
        {state === "failed" && t("Couldn't copy. Select the text instead.")}
      </span>
    </LazyMotion>
  );
}
