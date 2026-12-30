import { useText } from "@repo/shared/content/text";
import {
  CONSOLE_MODELS,
  type ConsoleModel,
  requestsOf,
} from "@repo/shared/sim/console/ledger";
import { typicalTime } from "@repo/shared/sim/console/usage";
import { currentProject, keysOf } from "@repo/shared/sim/projects";
import type { DemoState } from "@repo/shared/sim/store";
import { Button } from "@repo/shared/ui/button";
import { Choices } from "@repo/shared/ui/choices";
import { Dialog } from "@repo/shared/ui/dialog";
import { Field, Input } from "@repo/shared/ui/field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@repo/shared/ui/select";
import { useMemo, useState } from "react";
import { useOnline } from "../../playground/hooks";
import { Failure, useSave } from "../settings/use-save";

export interface SlowAlert {
  model: ConsoleModel;
  /** A key, or "all". */
  key: string;
  /** Seconds. */
  over: number;
  minutes: number;
}

const MINUTES = [5, 15, 60];

export function SlowDialog({
  state,
  alert,
  editing,
  open,
  onClose,
  onSave,
  returnTo,
}: {
  state: DemoState;
  alert: SlowAlert;
  /** It is on already. */
  editing: boolean;
  open: boolean;
  onClose: () => void;
  onSave: (alert: SlowAlert) => void;
  returnTo: () => HTMLElement | null;
}) {
  const { t, count, number } = useText();
  const online = useOnline();
  const { busy, failed, failure, save } = useSave();
  const [model, setModel] = useState<ConsoleModel>(alert.model);
  const [key, setKey] = useState(alert.key);
  const [over, setOver] = useState(String(alert.over));
  const [minutes, setMinutes] = useState(String(alert.minutes));
  const [error, setError] = useState("");

  const { id } = currentProject(state);
  const requests = useMemo(
    () => (open ? requestsOf(state, id, Date.now()) : []),
    [open, state, id],
  );
  const used = new Set<ConsoleModel>(["gen4.5"]);
  for (const request of requests) used.add(request.model);
  const models = [...used].map((value) => ({
    value,
    label: CONSOLE_MODELS[value].name,
  }));
  const keys = [
    { value: "all", label: t("All keys") },
    ...keysOf(state, id)
      .filter(({ disabledAt }) => disabledAt === null)
      .map(({ id, name }) => ({ value: id, label: name })),
  ];
  const typical = typicalTime(
    requests.filter(
      (request) =>
        request.model === model && (key === "all" || request.keyId === key),
    ),
  );
  const usual = typical ? Math.round(typical.ms / 1000) : 0;
  const values = { model: CONSOLE_MODELS[model].name, usual: number(usual) };

  const submit = () => {
    if (busy || !online) return;
    const amount = Number(over);
    const wrong = !/^\d+$/.test(over.trim()) || amount === 0 || amount > 3600;
    if (wrong || amount <= usual) {
      setError(
        wrong
          ? t("Enter a whole number of seconds, up to {max}.", {
              max: number(3600),
            })
          : `${t("It usually takes {usual} seconds, so this would email you all the time.", values)} ${t("Enter more than {usual}.", values)}`,
      );
      document.getElementById("slow-over")?.focus();
      return;
    }
    save(() => onSave({ model, key, over: amount, minutes: Number(minutes) }));
  };

  const picker = <Value extends string>(
    id: string,
    label: string,
    options: { value: Value; label: string }[],
    value: Value,
    onChange: (value: Value) => void,
  ) => (
    <Field id={id} label={label}>
      <Select
        disabled={busy}
        items={options}
        onValueChange={(next) => {
          if (!next) return;
          onChange(next);
          setError("");
        }}
        value={value}
      >
        <SelectTrigger id={id} variant="field">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </Field>
  );
  const main = editing ? t("Save changes") : t("Turn on");

  return (
    <Dialog
      actions={
        <>
          <Button
            blocked={busy}
            onClick={onClose}
            size="lg"
            variant="secondary"
          >
            {t("Cancel")}
          </Button>
          <Button
            blocked={busy || !online}
            busy={busy}
            form="slow-requests"
            size="lg"
            type="submit"
            variant="primary"
          >
            {busy ? t("Saving…") : failed ? t("Try again") : main}
          </Button>
        </>
      }
      description={t(
        "We compare with how long your requests usually take, and email you once each time it's slow.",
      )}
      keepOpenOutside={busy}
      offline={!online}
      onClose={() => {
        if (!busy) onClose();
      }}
      open={open}
      pinned
      returnTo={returnTo}
      status={busy ? t("Saving…") : ""}
      title={t("Slow request emails")}
    >
      <form
        className="form"
        id="slow-requests"
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          submit();
        }}
      >
        {failed && (
          <Failure ref={failure} title={t("Your changes weren't saved")}>
            {`${t("The connection dropped.")} ${t("Nothing has changed.")}`}
          </Failure>
        )}
        <div className="emails-pair">
          {picker("slow-model", t("Model"), models, model, setModel)}
          {picker("slow-key", t("Key"), keys, key, setKey)}
        </div>
        <Input
          data-autofocus
          error={error}
          hint={
            usual
              ? t("{model} usually takes you {usual} seconds.", values)
              : t(
                  "You haven't used it enough to say how long it usually takes.",
                )
          }
          id="slow-over"
          inputMode="numeric"
          label={t("Typical time is over, in seconds")}
          maxLength={4}
          onChange={(event) => {
            setOver(event.target.value);
            setError("");
          }}
          readOnly={busy}
          value={over}
        />
        <Choices
          disabled={busy}
          label={t("For at least")}
          onChange={setMinutes}
          options={MINUTES.map((value) => ({
            value: String(value),
            label:
              value === 60
                ? t("1 hour")
                : count(value, "{count} minute", "{count} minutes"),
          }))}
          value={minutes}
        />
      </form>
    </Dialog>
  );
}
