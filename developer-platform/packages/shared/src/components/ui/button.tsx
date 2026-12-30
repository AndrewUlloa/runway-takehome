import type { VariantProps } from "class-variance-authority";
import { LoaderCircle } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "../../lib/utils";
import { buttonVariants } from "./button-variants";

interface Props
  extends ComponentProps<"button">,
    VariantProps<typeof buttonVariants> {
  /** Keeps focus and the button's place while its work runs. */
  busy?: boolean;
  /** Looks and acts disabled, but keyboard users can still reach it. */
  blocked?: boolean;
}

export function Button({
  variant,
  size,
  className,
  busy,
  blocked = busy,
  onClick,
  children,
  ...props
}: Props) {
  return (
    <button
      aria-disabled={blocked || undefined}
      className={cn(buttonVariants({ variant, size }), className)}
      data-slot="button"
      onClick={(event) => {
        if (blocked) event.preventDefault();
        else onClick?.(event);
      }}
      type="button"
      {...props}
    >
      {busy && (
        <LoaderCircle
          aria-hidden
          className="animate-spin motion-reduce:animate-none"
          size={16}
          strokeWidth={1.5}
        />
      )}
      {children}
    </button>
  );
}

export function ButtonLink({
  variant,
  size,
  className,
  ...props
}: ComponentProps<"a"> & VariantProps<typeof buttonVariants>) {
  return (
    <a
      className={cn(buttonVariants({ variant, size }), className)}
      data-slot="button"
      {...props}
    />
  );
}
