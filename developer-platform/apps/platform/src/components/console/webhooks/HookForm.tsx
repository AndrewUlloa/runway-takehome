import { useText } from "@repo/shared/content/text";
import type { Environment } from "@repo/shared/sim/keys";
import { Button } from "@repo/shared/ui/button";
import { Checkbox } from "@repo/shared/ui/checkbox";
import { Choices } from "@repo/shared/ui/choices";
import { Input } from "@repo/shared/ui/field";
import { CircleAlert } from "lucide-react";
import { useEffect, useState } from "react";
import { useOnline } from "../../playground/hooks";
import { Failure, useSave } from "../settings/use-save";
import { EVENTS, type Hook, type TaskEvent } from "./model";

/** Its address is fixed, because a demo shouldn't collect a real one. */
export function HookForm({
  url,
  hook,
  onSave,
  onCancel,
}: {
  url: string;
  /** Left out for a new webhook. */
  hook?: Hook;
  onSave: (environment: Environment, events: TaskEvent[]) => void;
  onCancel: () => void;
}) {
  const { t } = useText();
  const online = useOnline();
  const { busy, failed, failure, save } = useSave();
  const [environment, setEnvironment] = useState<Environment>(
    hook?.environment ?? "production",
  );
  const [events, setEvents] = useState<TaskEvent[]>(
    hook?.events ?? ["task.succeeded", "task.failed"],
  );
  const [empty, setEmpty] = useState(false);
  useEffect(() => document.getElementById("endpoint")?.focus(), []);

  const names: Record<TaskEvent, string> = {
    "task.succeeded": t("A task succeeds"),
    "task.failed": t("A task fails"),
    "task.cancelled": t("A task is canceled"),
  };
  const busyLabel = hook ? t("Saving…") : t("Creating…");
  const submit = () => {
    if (busy || !online) return;
    if (events.length === 0) {
      setEmpty(true);
      document.getElementById(`event-${EVENTS[0]}`)?.focus();
      return;
    }
    save(() => onSave(environment, events));
  };

  return (
    <form
      aria-labelledby="page-title"
      className="grid gap-6"
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        submit();
      }}
    >
      {failed && (
        <Failure
          ref={failure}
          title={
            hook
              ? t("Your changes weren't saved")
              : t("The webhook wasn't created")
          }
        >
          {`${t("The connection dropped.")} ${
            hook
              ? t("The webhook still works as it did before.")
              : t("Your choices are still here, so you can try again.")
          }`}
        </Failure>
      )}
      <Input
        hint={`${t("We send a POST request to this address each time.")} ${t("This is a fixed example, so you can't edit it.")}`}
        id="endpoint"
        label={t("Endpoint URL")}
        mono
        readOnly
        value={url}
      />
      {!hook && (
        <Choices
          disabled={busy}
          hint={`${t("It hears about tasks from keys in this environment only.")} ${t("You can't change this later.")}`}
          label={t("Environment")}
          onChange={setEnvironment}
          options={[
            { value: "production", label: t("Production") },
            { value: "staging", label: t("Staging") },
            { value: "development", label: t("Development") },
          ]}
          value={environment}
        />
      )}
      <fieldset
        aria-describedby={empty ? "events-error" : undefined}
        className="check-rows"
      >
        <legend>{t("Send a delivery when")}</legend>
        {EVENTS.map((id) => (
          <div key={id}>
            <Checkbox
              aria-describedby={`event-${id}-note`}
              aria-invalid={empty || undefined}
              aria-labelledby={`event-${id}-label`}
              checked={events.includes(id)}
              disabled={busy}
              id={`event-${id}`}
              onCheckedChange={(on) => {
                setEmpty(false);
                setEvents(
                  EVENTS.filter((one) =>
                    one === id ? on : events.includes(one),
                  ),
                );
              }}
            />
            <label htmlFor={`event-${id}`}>
              <span id={`event-${id}-label`}>{names[id]}</span>
              <small className="font-mono" id={`event-${id}-note`}>
                {id}
              </small>
            </label>
          </div>
        ))}
        {empty && (
          <p className="check-error" id="events-error" role="alert">
            <CircleAlert aria-hidden size={16} strokeWidth={1.5} />
            {t("Choose at least one.")}
          </p>
        )}
      </fieldset>
      <div className="flex gap-2 max-md:flex-col">
        <Button
          blocked={!online || busy}
          busy={busy}
          size="page"
          type="submit"
          variant="primary"
        >
          {busy
            ? busyLabel
            : failed
              ? t("Try again")
              : hook
                ? t("Save changes")
                : t("Create webhook")}
        </Button>
        <Button blocked={busy} onClick={onCancel} size="page" variant="ghost">
          {t("Cancel")}
        </Button>
      </div>
      <p className="visually-hidden" role="status">
        {busy ? busyLabel : ""}
      </p>
    </form>
  );
}
