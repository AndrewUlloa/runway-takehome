import { cva, type VariantProps } from "class-variance-authority";
import {
  CircleAlert,
  CircleCheck,
  Info,
  type LucideIcon,
  TriangleAlert,
} from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "../../lib/utils";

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
  /** Puts the action beside the text. Phones have it below, at full width. */
  beside?: boolean;
  /** Set when it appears after an action, so a screen reader reads it out. */
  live?: boolean;
  /** On its words, for what they describe. */
  id?: string;
}

export function Alert({
  tone,
  title,
  children,
  action,
  beside,
  live,
  id,
}: Props) {
  const Icon = ICONS[tone];
  return (
    <div
      className={cn(
        alertVariants({ tone }),
        beside && "max-md:flex-wrap md:items-center",
      )}
      data-slot="alert"
      role={live ? "alert" : undefined}
    >
      <Icon
        aria-hidden
        className="mt-[3px] flex-none self-start"
        size={16}
        strokeWidth={1.5}
      />
      <div className="grid flex-1 gap-1" id={id}>
        <p className="font-medium">{title}</p>
        {children && <p className="text-secondary">{children}</p>}
        {action && !beside && <div className="mt-2">{action}</div>}
      </div>
      {action && beside && (
        <div className="flex-none max-md:basis-full max-md:[&>[data-slot=button]]:w-full max-md:[&>[data-slot=button]]:px-2 md:ms-2">
          {action}
        </div>
      )}
    </div>
  );
}
