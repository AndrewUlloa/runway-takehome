import { CodeBlock } from "@repo/shared/CodeBlock";
import { useText } from "@repo/shared/content/text";
import { Alert } from "@repo/shared/ui/alert";
import { Button } from "@repo/shared/ui/button";
import { Choices } from "@repo/shared/ui/choices";
import { Dialog } from "@repo/shared/ui/dialog";
import { type ReactNode, useRef, useState } from "react";
import { useOnline } from "../../playground/hooks";
import { Failure, useSave } from "../settings/use-save";

const SPECIFICATION =
  "https://github.com/standard-webhooks/standard-webhooks/blob/main/spec/standard-webhooks.md";

interface Shared {
  open: boolean;
  onClose: () => void;
  returnTo: () => HTMLElement | null;
}

/** Asks before a change, and starts on the safe answer. */
export function Confirm({
  title,
  description,
  action,
  busyAction,
  danger,
  failedTitle,
  failedBody,
  onDone,
  children,
  open,
  onClose,
  returnTo,
}: Shared & {
  title: string;
  description: string;
  action: string;
  busyAction: string;
  danger?: boolean;
  failedTitle: string;
  failedBody: string;
  onDone: () => void;
  children?: ReactNode;
}) {
  const { t } = useText();
  const online = useOnline();
  const { busy, failed, failure, save } = useSave();
  const close = () => {
    if (!busy) onClose();
  };
  return (
    <Dialog
      actions={
        <>
          <Button
            blocked={busy}
            data-autofocus
            onClick={close}
            size="lg"
            variant="secondary"
          >
            {t("Cancel")}
          </Button>
          <Button
            blocked={busy || !online}
            busy={busy}
            busyLabel={busyAction}
            onClick={() => save(onDone)}
            size="lg"
            variant={danger ? "danger" : "primary"}
          >
            {failed ? t("Try again") : action}
          </Button>
        </>
      }
      description={description}
      keepOpenOutside={busy}
      offline={!online}
      onClose={close}
      open={open}
      returnTo={returnTo}
      size="small"
      status={busy ? busyAction : ""}
      title={title}
    >
      {failed && (
        <Failure ref={failure} title={failedTitle}>
          {`${t("The connection dropped.")} ${failedBody}`}
        </Failure>
      )}
      {children}
    </Dialog>
  );
}

export function RotateDialog({
  onDone,
  ...shared
}: Shared & { onDone: (keepOld: boolean) => void }) {
  const { t } = useText();
  const [old, setOld] = useState<"day" | "now">("day");
  return (
    <Confirm
      {...shared}
      action={t("Make new secret")}
      busyAction={t("Making…")}
      description={`${t("You'll see the new secret once.")} ${t("Then add it to your server.")}`}
      failedBody={t("Your current secret still works.")}
      failedTitle={t("The new secret wasn't made")}
      onDone={() => onDone(old === "day")}
      title={t("Make a new signing secret?")}
    >
      <Choices
        hint={`${t("Until it stops, we sign each delivery with both secrets.")} ${t("If the old one leaked, stop it now.")}`}
        label={t("Old secret")}
        onChange={setOld}
        options={[
          { value: "day", label: t("Works for 24 hours") },
          { value: "now", label: t("Stops now") },
        ]}
        value={old}
      />
    </Confirm>
  );
}

/** Shows the secret once, and asks before closing without a copy. */
export function SecretDialog({
  secret,
  description,
  onDone,
  open,
  returnTo,
}: {
  secret: string;
  description: string;
  onDone: (test: boolean) => void;
  open: boolean;
  returnTo: () => HTMLElement | null;
}) {
  const { t } = useText();
  const [copied, setCopied] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const finish = (test: boolean) => {
    if (copied) onDone(test);
    else setLeaving(true);
  };
  const onCopied = () => {
    setCopied(true);
    setBlocked(false);
  };
  const shared = { open, returnTo };
  if (leaving)
    return (
      <Dialog
        {...shared}
        actions={
          <>
            <Button onClick={() => onDone(false)} size="lg" variant="secondary">
              {t("Close anyway")}
            </Button>
            <Button
              data-autofocus
              onClick={() => setLeaving(false)}
              size="lg"
              variant="primary"
            >
              {t("Go back and copy")}
            </Button>
          </>
        }
        description={t(
          "You won't be able to see it again, but you can make a new one.",
        )}
        onClose={() => setLeaving(false)}
        size="small"
        title={t("Close without copying the secret?")}
      />
    );
  return (
    <Dialog
      {...shared}
      actions={
        <>
          <Button onClick={() => finish(false)} size="lg" variant="secondary">
            {t("Done")}
          </Button>
          <Button onClick={() => finish(true)} size="lg" variant="primary">
            {t("Send a test")}
          </Button>
        </>
      }
      description={description}
      keepOpenOutside
      onClose={() => finish(false)}
      title={t("Copy the signing secret now")}
    >
      {blocked && (
        <Alert live title={t("Your browser blocked the copy")} tone="warning">
          {t(
            "The secret is selected, so copy it from the keyboard or the menu.",
          )}
        </Alert>
      )}
      {/* Copying the selected text by hand counts too. */}
      <div onCopy={onCopied} ref={panel}>
        <CodeBlock
          code={secret}
          copyLabel={t("Copy secret")}
          copyText={t("Copy secret")}
          onCopied={onCopied}
          onFailed={() => {
            setBlocked(true);
            const code = panel.current?.querySelector("code");
            if (code) getSelection()?.selectAllChildren(code);
          }}
          title={t("Sample signing secret")}
          wrap
        />
      </div>
      <Alert title={t("Use it to check each delivery")} tone="info">
        {t(
          "Your server uses the secret to check our signature, so it knows the delivery came from Runway.",
        )}{" "}
        {t("Keep it on your server.")}{" "}
        <a href={SPECIFICATION} rel="noreferrer" target="_blank">
          {t("Read how")}
          <span className="visually-hidden"> {t("(opens in a new tab)")}</span>
        </a>
      </Alert>
    </Dialog>
  );
}
