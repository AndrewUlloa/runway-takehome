import { cn } from "@repo/shared/lib/utils";
import {
  CircleAlert,
  CircleCheck,
  type LucideIcon,
  TriangleAlert,
} from "lucide-react";
import type { ReactNode } from "react";

const ICONS: Record<Tone, LucideIcon> = {
  success: CircleCheck,
  warning: TriangleAlert,
  danger: CircleAlert,
};
type Tone = "success" | "warning" | "danger";

/** A message across the top of a page. A danger is read out right away. */
export function Notice({
  tone,
  title,
  children,
  action,
  className,
}: {
  tone: Tone;
  title: string;
  children: ReactNode;
  action?: ReactNode;
  className?: string;
}) {
  const Icon = ICONS[tone];
  return (
    <section
      aria-label={title}
      className={cn("notice", className)}
      data-tone={tone}
    >
      <Icon aria-hidden size={16} strokeWidth={1.5} />
      <div role={tone === "danger" ? "alert" : "status"}>
        <p className="font-medium">{title}</p>
        <p className="text-secondary">{children}</p>
      </div>
      {action}
    </section>
  );
}
