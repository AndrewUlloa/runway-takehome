import { useText } from "@repo/shared/content/text";
import { Button } from "@repo/shared/ui/button";
import { Dialog } from "@repo/shared/ui/dialog";
import { Hint, Input } from "@repo/shared/ui/field";
import { useState } from "react";
import { useOnline } from "../../playground/hooks";
import { Failure, useSave } from "../settings/use-save";

const CODE = "4082 7715";

/** The new address and the code are samples, because a demo shouldn't collect
 * real ones. */
export function AddressDialog({
  from,
  to,
  open,
  onClose,
  onDone,
  returnTo,
}: {
  from: string;
  to: string;
  open: boolean;
  onClose: () => void;
  onDone: () => void;
  returnTo: () => HTMLElement | null;
}) {
  const { t } = useText();
  const online = useOnline();
  const { busy, failed, failure, save, clear } = useSave();
  const [step, setStep] = useState<"address" | "code">("address");
  const [again, setAgain] = useState(false);
  const code = step === "code";
  const busyLabel = code ? t("Saving…") : t("Sending…");

  return (
    <Dialog
      actions={
        <>
          <Button
            blocked={busy}
            onClick={() => {
              clear();
              if (code) setStep("address");
              else onClose();
            }}
            size="lg"
            variant="secondary"
          >
            {code ? t("Back") : t("Cancel")}
          </Button>
          <Button
            blocked={busy || !online}
            busy={busy}
            data-autofocus
            onClick={() => save(code ? onDone : () => setStep("code"))}
            size="lg"
            variant="primary"
          >
            {busy
              ? busyLabel
              : failed
                ? t("Try again")
                : code
                  ? t("Change email")
                  : t("Send code")}
          </Button>
        </>
      }
      description={
        code
          ? t("We emailed {email}. The code works for 10 minutes.", {
              email: to,
            })
          : `${t("We'll send a code to the new address.")} ${t("Your old address keeps working until you enter it.")}`
      }
      keepOpenOutside={busy || code}
      offline={!online}
      onClose={() => {
        if (!busy) onClose();
      }}
      open={open}
      returnTo={returnTo}
      status={
        busy
          ? busyLabel
          : again && code
            ? t("New code sent. Earlier codes no longer work.")
            : ""
      }
      title={code ? t("Enter the code") : t("Change your email")}
    >
      {failed && (
        <Failure
          ref={failure}
          title={
            code ? t("Your email wasn't changed") : t("The code wasn't sent")
          }
        >
          {`${t("The connection dropped.")} ${t("We still use {email}.", { email: from })}`}
        </Failure>
      )}
      {code ? (
        <>
          <div className="grid gap-1.5">
            <p className="font-medium">{t("8-digit code")}</p>
            <p className="visually-hidden">{CODE}</p>
            <div aria-hidden="true" className="code-boxes">
              {CODE.split(" ").map((group) => (
                <span key={group}>
                  {[...group].map((digit, place) => (
                    <span key={`${group} ${place + 1}`}>{digit}</span>
                  ))}
                </span>
              ))}
            </div>
            <Hint>
              {t("A sample code, filled in for you. No email was sent.")}
            </Hint>
          </div>
          <div>
            <Button
              blocked={busy || !online}
              onClick={() => setAgain(true)}
              size="page"
              variant="secondary"
            >
              {t("Send a new code")}
            </Button>
            {again && (
              <p className="row-body mt-2">
                {t("New code sent. Earlier codes no longer work.")}
              </p>
            )}
          </div>
        </>
      ) : (
        <Input
          hint={t("This is a sample. This demo sends no email.")}
          id="new-email"
          label={t("New email")}
          readOnly
          type="email"
          value={to}
        />
      )}
    </Dialog>
  );
}
