import { cva, type VariantProps } from "class-variance-authority";
import {
  CircleAlert,
  CircleCheck,
  Info,
  type LucideIcon,
  TriangleAlert,
} from "lucide-react";
import type { ReactNode } from "react";

const alertVariants = cva("flex gap-2 rounded-lg px-3 py-2.5", {
  variants: {
    tone: {
      info: "bg-bg-info-subtle [&>svg]:text-text-info",
      success: "bg-bg-success-subtle [&>svg]:text-text-success",
      warning: "bg-bg-warning-subtle [&>svg]:text-text-warning",
      danger: "bg-bg-danger-subtle [&>svg]:text-text-danger",
      neutral: "bg-bg-inset [&>svg]:text-text-secondary",
    },
  },
});

type Tone = NonNullable<VariantProps<typeof alertVariants>["tone"]>;

const ICONS: Record<Tone, LucideIcon> = {
  info: Info,
  success: CircleCheck,
  warning: TriangleAlert,
  danger: CircleAlert,
  neutral: Info,
};

interface Props {
  tone: Tone;
  title: string;
  children?: ReactNode;
  action?: ReactNode;
  /** Set when it appears after an action, so a screen reader reads it out. */
  live?: boolean;
}

export function Alert({ tone, title, children, action, live }: Props) {
  const Icon = ICONS[tone];
  return (
    <div
      className={alertVariants({ tone })}
      data-slot="alert"
      role={live ? "alert" : undefined}
    >
      <Icon
        aria-hidden
        className="mt-[3px] flex-none"
        size={16}
        strokeWidth={1.5}
      />
      <div className="grid flex-1 gap-1">
        <p className="font-medium">{title}</p>
        {children && <p className="text-secondary">{children}</p>}
        {action && <div className="mt-2">{action}</div>}
      </div>
    </div>
  );
}
