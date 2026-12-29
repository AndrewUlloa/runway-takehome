import { cva, type VariantProps } from "class-variance-authority";
import { CircleAlert, CircleCheck } from "lucide-react";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 justify-self-start rounded-sm px-2 py-0.5 text-secondary font-medium",
  {
    variants: {
      tone: {
        success: "bg-bg-success-subtle text-text-success",
        danger: "bg-bg-danger-subtle text-text-danger",
      },
    },
    defaultVariants: { tone: "success" },
  },
);

export function Badge({
  tone,
  children,
}: VariantProps<typeof badgeVariants> & { children: string }) {
  const Icon = tone === "danger" ? CircleAlert : CircleCheck;
  return (
    <span className={badgeVariants({ tone })} data-slot="badge">
      <Icon aria-hidden size={14} strokeWidth={1.5} />
      {children}
    </span>
  );
}
