import { useText } from "@repo/shared/content/text";
import { Button } from "@repo/shared/ui/button";
import { Dialog } from "@repo/shared/ui/dialog";
import { useOnline } from "../../playground/hooks";
import { Failure, useSave } from "../settings/use-save";

export function CancelDialog({
  name,
  amount,
  open,
  onClose,
  onDone,
  returnTo,
}: {
  name: string;
  amount: number;
  open: boolean;
  onClose: () => void;
  onDone: () => void;
  returnTo: () => HTMLElement | null;
}) {
  const { t, count } = useText();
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
            {t("Keep them")}
          </Button>
          <Button
            blocked={busy || !online}
            busy={busy}
            onClick={() => save(onDone)}
            size="lg"
            variant="danger"
          >
            {busy
              ? t("Canceling…")
              : failed
                ? t("Try again")
                : t("Cancel tasks")}
          </Button>
        </>
      }
      description={`${t("They were sent by {key} and haven't started.", { key: name })} ${t("Your app will see them as canceled.")}`}
      keepOpenOutside={busy}
      offline={!online}
      onClose={close}
      open={open}
      returnTo={returnTo}
      size="small"
      status={busy ? t("Canceling…") : ""}
      title={count(
        amount,
        "Cancel {count} waiting task?",
        "Cancel {count} waiting tasks?",
      )}
    >
      {failed && (
        <Failure ref={failure} title={t("They weren't canceled")}>
          {`${t("The connection dropped.")} ${t("The tasks will still run unless you cancel them.")}`}
        </Failure>
      )}
    </Dialog>
  );
}
