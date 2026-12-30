import { useText } from "@repo/shared/content/text";
import { Button } from "@repo/shared/ui/button";
import { Dialog } from "@repo/shared/ui/dialog";
import { useOnline } from "../../playground/hooks";
import { Failure, useSave } from "../settings/use-save";
import { KEY } from "./examples";

/** Part of the example, so the key in API keys stays as it is. */
export function DisableKey({
  open,
  onClose,
  onDone,
  returnTo,
}: {
  open: boolean;
  onClose: () => void;
  onDone: () => void;
  returnTo: () => HTMLElement | null;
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
            onClick={() => save(onDone)}
            size="lg"
            variant="danger"
          >
            {busy
              ? t("Disabling…")
              : failed
                ? t("Try again")
                : t("Disable key")}
          </Button>
        </>
      }
      description={`${t("Anything that uses this key stops getting results right away.")} ${t("You can't turn it back on, but you can create a new key.")}`}
      keepOpenOutside={busy}
      offline={!online}
      onClose={close}
      open={open}
      returnTo={returnTo}
      size="small"
      status={busy ? t("Disabling…") : ""}
      title={t("Disable {name}?", { name: KEY })}
    >
      {failed && (
        <Failure ref={failure} title={t("The key wasn't disabled")}>
          {`${t("The connection dropped.")} ${t("It still works, so requests can still be blocked.")}`}
        </Failure>
      )}
      <dl className="facts" data-boxed>
        <div>
          <dt>{t("Ends in")}</dt>
          <dd data-code>4f2a</dd>
        </div>
        <div>
          <dt>{t("Last used")}</dt>
          <dd>{t("2 minutes ago")}</dd>
        </div>
        <div>
          <dt>{t("Running tasks")}</dt>
          <dd>{t("{amount}, and they will finish", { amount: "3" })}</dd>
        </div>
      </dl>
    </Dialog>
  );
}
