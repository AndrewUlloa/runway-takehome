import { cn } from "@repo/shared/lib/utils";
import {
  CircleAlert,
  CircleCheck,
  Info,
  type LucideIcon,
  TriangleAlert,
} from "lucide-react";
import type { ReactNode, Ref } from "react";

const ICONS: Record<Tone, LucideIcon> = {
  success: CircleCheck,
  warning: TriangleAlert,
  danger: CircleAlert,
  neutral: Info,
};
type Tone = "success" | "warning" | "danger" | "neutral";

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
}: {
  tone: Tone;
  title: string;
  children: ReactNode;
  action?: ReactNode;
  className?: string;
  /** For a message that takes focus, which reads it out. */
  ref?: Ref<HTMLElement>;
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
      <div>
        <p
          className="font-medium"
          role={ref ? undefined : tone === "danger" ? "alert" : "status"}
        >
          {title}
        </p>
        <p className="text-secondary">{children}</p>
      </div>
      {action}
    </section>
  );
}
