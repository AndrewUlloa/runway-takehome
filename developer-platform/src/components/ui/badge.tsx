import { cva, type VariantProps } from "class-variance-authority";
import {
  CircleAlert,
  CircleCheck,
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
  neutral: Minus,
};

export function Badge({
  tone = "success",
  children,
  plainOnPhones,
}: {
  tone?: Tone;
  children: string;
  /** Drops the tint on phones, where a list has many. */
  plainOnPhones?: boolean;
}) {
  const Icon = ICONS[tone];
  return (
    <span
      className={cn(
        badgeVariants({ tone }),
        plainOnPhones && "max-md:bg-transparent max-md:px-0",
      )}
      data-slot="badge"
    >
      <Icon aria-hidden size={14} strokeWidth={1.5} />
      {children}
    </span>
  );
}
