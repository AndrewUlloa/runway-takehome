import { useMedia } from "@repo/shared/lib/use-media";
import { cn } from "@repo/shared/lib/utils";
import {
  CircleAlert,
  CircleCheck,
  Info,
  type LucideIcon,
  TriangleAlert,
} from "lucide-react";
import { Children, type ReactNode, type Ref } from "react";

const ICONS: Record<Tone, LucideIcon> = {
  success: CircleCheck,
  warning: TriangleAlert,
  danger: CircleAlert,
  neutral: Info,
  info: Info,
};
export type Tone = "success" | "warning" | "danger" | "neutral" | "info";

/** A message across the top of a page. Only the title is read out when it
 * appears, because the text under it can hold figures that keep changing. A
 * danger is read out right away. */
export function Notice({
  tone,
  title,
  children,
  action,
  className,
  ref,
  quiet,
  id,
}: {
  tone: Tone;
  title: string;
  children: ReactNode;
  action?: ReactNode;
  className?: string;
  /** For a message that takes focus, which reads it out. */
  ref?: Ref<HTMLElement>;
  /** For a message that comes with its page, and is read as part of it. */
  quiet?: boolean;
  /** On its words, for what they describe. */
  id?: string;
}) {
  const Icon = ICONS[tone];
  return (
    <section
      aria-label={title}
      className={cn("notice", className)}
      data-tone={tone}
      ref={ref}
      tabIndex={ref ? -1 : undefined}
    >
      <Icon aria-hidden size={16} strokeWidth={1.5} />
      <div id={id}>
        <p
          className="font-medium"
          role={
            ref || quiet ? undefined : tone === "danger" ? "alert" : "status"
          }
        >
          {title}
        </p>
        <p className="text-secondary">{children}</p>
      </div>
      {action}
    </section>
  );
}

/** Two or more buttons, with the main one last. Phones and tablets show the
 * main one first, and the keyboard follows what is on the screen. */
export function NoticeActions({ children }: { children: ReactNode }) {
  const mainFirst = useMedia("(width < 1024px)");
  // Each button keeps its key, so it stays the same one when the order turns.
  const buttons = Children.toArray(children);
  return (
    <div className="notice-actions">
      {mainFirst ? buttons.reverse() : buttons}
    </div>
  );
}
