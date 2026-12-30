import { useText } from "@repo/shared/content/text";
import { SAMPLE_EMAIL } from "@repo/shared/sim/store";
import { Button } from "@repo/shared/ui/button";
import { Checkbox } from "@repo/shared/ui/checkbox";
import { Dialog } from "@repo/shared/ui/dialog";
import { Input } from "@repo/shared/ui/field";
import { CircleAlert } from "lucide-react";
import { useState } from "react";
import { useOnline } from "../../playground/hooks";
import { Failure, useSave } from "../settings/use-save";

export type Topic = "mine" | "others" | "console";

export function UpdatesDialog({
  topics,
  open,
  onClose,
  onSave,
  returnTo,
}: {
  topics: readonly Topic[];
  open: boolean;
  onClose: () => void;
  onSave: (topics: Topic[]) => void;
  returnTo: () => HTMLElement | null;
}) {
  const { t, list } = useText();
  const online = useOnline();
  const { busy, failed, failure, save } = useSave();
  const [chosen, setChosen] = useState<readonly Topic[]>(topics);
  const [empty, setEmpty] = useState(false);
  const rows: { id: Topic; label: string; note?: string }[] = [
    {
      id: "mine",
      label: t("Models I use"),
      note: list(["Gen-4.5", "Aleph 2.0"]),
    },
    { id: "others", label: t("Every other model") },
    { id: "console", label: t("Console and billing") },
  ];
  const close = () => {
    if (!busy) onClose();
  };

  return (
    <Dialog
      actions={
        <>
          <Button blocked={busy} onClick={close} size="lg" variant="secondary">
            {t("Cancel")}
          </Button>
          <Button
            blocked={busy || !online}
            busy={busy}
            form="status-updates"
            size="lg"
            type="submit"
            variant="primary"
          >
            {busy ? t("Saving…") : failed ? t("Try again") : t("Get updates")}
          </Button>
        </>
      }
      description={t(
        "We'll email you when an incident starts, changes or ends.",
      )}
      keepOpenOutside={busy}
      offline={!online}
      onClose={close}
      open={open}
      returnTo={returnTo}
      status={busy ? t("Saving…") : ""}
      title={t("Get status updates")}
    >
      <form
        className="form"
        id="status-updates"
        onSubmit={(event) => {
          event.preventDefault();
          if (busy || !online) return;
          if (chosen.length === 0) {
            setEmpty(true);
            document.getElementById("topic-mine")?.focus();
            return;
          }
          save(() => {
            onSave([...chosen]);
            onClose();
          });
        }}
      >
        {failed && (
          <Failure ref={failure} title={t("We couldn't turn on updates")}>
            {`${t("The connection dropped.")} ${t("Nothing has changed.")}`}
          </Failure>
        )}
        <Input
          hint={t("This is a sample. This demo sends no email.")}
          id="updates-email"
          label={t("Email")}
          readOnly
          type="email"
          value={SAMPLE_EMAIL}
        />
        <fieldset
          aria-describedby={empty ? "topics-error" : undefined}
          className="check-rows"
        >
          <legend>{t("Tell me about")}</legend>
          {rows.map(({ id, label, note }) => (
            <div key={id}>
              <Checkbox
                aria-describedby={note && `topic-${id}-note`}
                aria-invalid={empty || undefined}
                aria-labelledby={`topic-${id}-label`}
                checked={chosen.includes(id)}
                disabled={busy}
                id={`topic-${id}`}
                onCheckedChange={(on) => {
                  setEmpty(false);
                  setChosen(
                    on ? [...chosen, id] : chosen.filter((one) => one !== id),
                  );
                }}
              />
              <label htmlFor={`topic-${id}`}>
                <span id={`topic-${id}-label`}>{label}</span>
                {note && <small id={`topic-${id}-note`}>{note}</small>}
              </label>
            </div>
          ))}
          {empty && (
            <p className="check-error" id="topics-error" role="alert">
              <CircleAlert aria-hidden size={16} strokeWidth={1.5} />
              {t("Choose at least one.")}
            </p>
          )}
        </fieldset>
      </form>
    </Dialog>
  );
}
