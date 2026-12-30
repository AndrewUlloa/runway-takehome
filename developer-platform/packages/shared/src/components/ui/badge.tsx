import { cva, type VariantProps } from "class-variance-authority";
import {
  CircleAlert,
  CircleCheck,
  Info,
  type LucideIcon,
  Minus,
  TriangleAlert,
} from "lucide-react";
import { cn } from "../../lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 justify-self-start rounded-sm px-2 py-0.5 text-secondary font-medium",
  {
    variants: {
      tone: {
        success: "bg-bg-success-subtle text-text-success",
        warning: "bg-bg-warning-subtle text-text-warning",
        info: "bg-bg-info-subtle text-text-info",
        neutral: "bg-bg-inset text-text-secondary",
        danger: "bg-bg-danger-subtle text-text-danger",
      },
    },
    defaultVariants: { tone: "success" },
  },
);

export type Tone = NonNullable<VariantProps<typeof badgeVariants>["tone"]>;

const ICONS: Record<Tone, LucideIcon> = {
  success: CircleCheck,
  warning: TriangleAlert,
  danger: CircleAlert,
  info: Info,
  neutral: Minus,
};

export function Badge({
  tone = "success",
  children,
  plainOnPhones,
  plain,
  Icon = ICONS[tone],
}: {
  tone?: Tone;
  children: string;
  /** Drops the tint on phones, where a list has many. */
  plainOnPhones?: boolean;
  /** Has no tint at any size, for a long table. */
  plain?: boolean;
  Icon?: LucideIcon;
}) {
  return (
    <span
      className={cn(
        badgeVariants({ tone }),
        plain && "bg-transparent! px-0!",
        plainOnPhones && "max-md:bg-transparent max-md:px-0",
      )}
      data-slot="badge"
    >
      <Icon absoluteStrokeWidth aria-hidden size={14} strokeWidth={1} />
      {children}
    </span>
  );
}
