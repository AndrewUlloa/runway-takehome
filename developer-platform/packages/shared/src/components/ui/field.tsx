import { cva } from "class-variance-authority";
import { CircleAlert } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "../../lib/utils";

// iOS zooms the page when a focused field is smaller than 16 px.
const inputVariants = cva(
  "w-full rounded-lg border bg-control-bg px-3 text-text-primary placeholder:text-text-placeholder placeholder:opacity-100 disabled:border-border-strong disabled:bg-action-disabled disabled:text-text-tertiary max-lg:text-title pointer-coarse:text-title",
  {
    variants: {
      invalid: {
        true: "border-text-danger",
        false: "border-control-border-accessible",
      },
      multiline: {
        true: "min-h-24 resize-none field-sizing-content py-2",
        false: "min-h-10 max-lg:min-h-11 pointer-coarse:min-h-11",
      },
    },
    defaultVariants: { invalid: false, multiline: false },
  },
);

interface FieldProps {
  id: string;
  /** Leave this out only when `aria-labelledby` names a heading. */
  label?: string;
  hint?: ReactNode;
  /** Takes the hint's place. */
  error?: string;
}

export function Field({
  id,
  label,
  hint,
  error,
  children,
}: FieldProps & { children: ReactNode }) {
  return (
    <div className="grid content-start gap-1.5" data-slot="field">
      {label && (
        <label className="justify-self-start font-medium" htmlFor={id}>
          {label}
        </label>
      )}
      {children}
      {(error || hint) && (
        <Hint id={`${id}-hint`} tone={error ? "danger" : undefined}>
          {error || hint}
        </Hint>
      )}
    </div>
  );
}

export function Hint({
  tone,
  children,
  ...props
}: ComponentProps<"p"> & { tone?: "danger" }) {
  return (
    <p
      className={
        tone
          ? "flex gap-1.5 text-secondary text-text-danger"
          : "text-secondary text-text-secondary"
      }
      {...props}
    >
      {tone && (
        <CircleAlert
          aria-hidden
          className="mt-0.5 flex-none"
          size={16}
          strokeWidth={1.5}
        />
      )}
      {tone ? <span>{children}</span> : children}
    </p>
  );
}

export function Input({
  id,
  label,
  hint,
  error,
  suffix,
  mono,
  ...props
}: FieldProps & {
  /** A unit inside the end of the field. Say it in the label or hint too. */
  suffix?: string;
  /** For IDs and code. */
  mono?: boolean;
} & Omit<ComponentProps<"input">, "id" | "className">) {
  const input = (
    <input
      aria-describedby={error || hint ? `${id}-hint` : undefined}
      aria-invalid={error ? true : undefined}
      autoComplete="off"
      className={cn(
        inputVariants({ invalid: Boolean(error) }),
        suffix && "pe-17",
        mono && "font-mono",
      )}
      id={id}
      {...props}
    />
  );
  return (
    <Field error={error} hint={hint} id={id} label={label}>
      {suffix ? (
        <div className="relative">
          {input}
          <span
            aria-hidden
            className="pointer-events-none absolute inset-y-0 end-3 flex items-center text-secondary text-text-secondary"
          >
            {suffix}
          </span>
        </div>
      ) : (
        input
      )}
    </Field>
  );
}

export function Textarea({
  id,
  label,
  hint,
  error,
  invalid = Boolean(error),
  rows = 2,
  ...props
}: FieldProps & {
  /** False when the error isn't about the text, such as a lost connection. */
  invalid?: boolean;
} & Omit<ComponentProps<"textarea">, "id" | "className">) {
  return (
    <Field error={error} hint={hint} id={id} label={label}>
      <textarea
        aria-describedby={error || hint ? `${id}-hint` : undefined}
        aria-invalid={invalid || undefined}
        className={inputVariants({ invalid, multiline: true })}
        id={id}
        rows={rows}
        // The field grows with its text, and starts at this many lines.
        style={{ minHeight: `calc(${rows}lh + 18px)` }}
        {...props}
      />
    </Field>
  );
}
