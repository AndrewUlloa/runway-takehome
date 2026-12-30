import { ROUTES } from "@repo/shared/content/links";
import { richParts } from "@repo/shared/content/rich";
import { useText } from "@repo/shared/content/text";
import { cn } from "@repo/shared/lib/utils";
import { SAMPLE_PROJECT } from "@repo/shared/sim/store";
import { updateDemo } from "@repo/shared/sim/use-demo";
import { Alert } from "@repo/shared/ui/alert";
import { buttonVariants } from "@repo/shared/ui/button-variants";
import { Input } from "@repo/shared/ui/field";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";

const SAMPLE_PASSWORD = "sample-password";
export const REQUEST_MS = 900;

/** Logs in to the account in this browser, or to the sample one. False when
 * the browser refuses to save it. */
export const logIn = () =>
  updateDemo((state) => ({
    ...state,
    account: state.account ?? { project: SAMPLE_PROJECT },
  }));

/** A fixed sample, so nobody can enter a real password. */
export function SamplePassword({
  label,
  hint,
}: {
  label: string;
  hint: string;
}) {
  const { t } = useText();
  const [shown, setShown] = useState(false);
  const Icon = shown ? EyeOff : Eye;
  return (
    <div className="password">
      <Input
        data-1p-ignore
        data-lpignore="true"
        hint={hint}
        id="password"
        label={label}
        readOnly
        type={shown ? "text" : "password"}
        value={SAMPLE_PASSWORD}
      />
      <button
        aria-label={t("Show password")}
        aria-pressed={shown}
        className={cn(
          buttonVariants({ size: "icon" }),
          "absolute! end-1 top-8 text-text-secondary! max-lg:top-[34px]",
        )}
        data-slot="button"
        onClick={() => setShown(!shown)}
        type="button"
      >
        <Icon aria-hidden size={16} strokeWidth={1.5} />
      </button>
    </div>
  );
}

export function StorageBlocked() {
  const { t } = useText();
  return (
    <Alert live title={t("Your browser is blocking storage")} tone="warning">
      {t(
        "This demo keeps your steps in this browser. Allow site data for this page, then try again.",
      )}
    </Alert>
  );
}

export function NoEmail() {
  const { t, to } = useText();
  return (
    <p className="muted">
      {richParts(
        t("No email? Check your spam folder, or [contact support]."),
      ).map((part) =>
        part.kind === "link" ? (
          <a
            className="text-link whitespace-nowrap"
            href={to(ROUTES.support)}
            key={part.key}
          >
            {part.text}
          </a>
        ) : (
          part.text
        ),
      )}
    </p>
  );
}
