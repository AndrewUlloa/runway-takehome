import { useText } from "@repo/shared/content/text";
import type { Project } from "@repo/shared/sim/projects";
import { Button } from "@repo/shared/ui/button";
import { Choices } from "@repo/shared/ui/choices";
import { Dialog } from "@repo/shared/ui/dialog";
import { useState } from "react";
import { useOnline } from "../../playground/hooks";
import { PickField } from "../PickField";
import { Failure, useSave } from "../settings/use-save";
import type { Spec } from "./model";

export type Monthly = Omit<Spec, "range">;

export function MonthlyDialog({
  monthly,
  projects,
  open,
  onClose,
  onSave,
  returnTo,
}: {
  /** Null while it's off. */
  monthly: Monthly | null;
  projects: readonly Project[];
  open: boolean;
  onClose: () => void;
  onSave: (monthly: Monthly | null) => void;
  returnTo: () => HTMLElement | null;
}) {
  const { t } = useText();
  const online = useOnline();
  const { busy, failed, failure, save } = useSave();
  /** The last thing pressed was "Turn off", not the main button. */
  const [stopping, setStopping] = useState(false);
  const send = (next: Monthly | null) => {
    setStopping(next === null);
    save(() => onSave(next));
  };
  const progress = stopping ? t("Turning off…") : t("Saving…");
  const [draft, setDraft] = useState<Monthly>(
    monthly ?? { project: "all", grain: "day", format: "csv" },
  );
  return (
    <Dialog
      actions={
        <>
          <Button
            blocked={busy || (monthly !== null && !online)}
            busy={busy && stopping}
            onClick={() => (monthly ? send(null) : onClose())}
            size="lg"
            variant="secondary"
          >
            {busy && stopping
              ? progress
              : monthly
                ? t("Turn off")
                : t("Cancel")}
          </Button>
          <Button
            blocked={busy || !online}
            busy={busy && !stopping}
            form="monthly-export"
            size="lg"
            type="submit"
            variant="primary"
          >
            {busy && !stopping
              ? progress
              : failed && !stopping
                ? t("Try again")
                : monthly
                  ? t("Save")
                  : t("Turn on")}
          </Button>
        </>
      }
      description={`${t("On the 1st we prepare the month before, and email you when it's ready, or if something goes wrong.")} ${t("We keep each file for 7 days.")}`}
      keepOpenOutside={busy}
      offline={!online}
      onClose={() => {
        if (!busy) onClose();
      }}
      open={open}
      returnTo={returnTo}
      status={busy ? progress : ""}
      title={monthly ? t("Change monthly exports") : t("Export every month")}
    >
      <form
        className="form"
        id="monthly-export"
        onSubmit={(event) => {
          event.preventDefault();
          if (online && !busy) send(draft);
        }}
      >
        {failed && (
          <Failure
            ref={failure}
            title={
              stopping
                ? t("Monthly exports weren't turned off")
                : t("Your changes weren't saved")
            }
          >
            {`${t("The connection dropped.")} ${t("Nothing has changed.")}`}
          </Failure>
        )}
        <PickField
          disabled={busy}
          id="monthly-project"
          label={t("Projects")}
          onChange={(project) => setDraft({ ...draft, project })}
          options={[
            { value: "all", label: t("All projects") },
            ...projects.map(({ id, name }) => ({ value: id, label: name })),
          ]}
          value={draft.project}
        />
        <Choices
          disabled={busy}
          hint={`${t("Each key and model gets its own rows.")} ${t("For a row for each request, make a new export.")}`}
          label={t("One row for each")}
          onChange={(grain) => setDraft({ ...draft, grain })}
          options={[
            { value: "day", label: t("Day") },
            { value: "hour", label: t("Hour") },
          ]}
          value={draft.grain === "hour" ? "hour" : "day"}
        />
        <Choices
          disabled={busy}
          label={t("Format")}
          onChange={(format) => setDraft({ ...draft, format })}
          options={[
            { value: "csv", label: "CSV" },
            { value: "jsonl", label: "JSON Lines" },
          ]}
          value={draft.format}
        />
      </form>
    </Dialog>
  );
}
