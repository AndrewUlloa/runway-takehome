import { useText } from "@repo/shared/content/text";
import {
  type ApiKey,
  keyNameError,
  MAX_KEY_NAME_LENGTH,
} from "@repo/shared/sim/keys";
import { changeKey } from "@repo/shared/sim/rotation";
import { environmentName } from "@repo/shared/sim/settings";
import type { DemoState } from "@repo/shared/sim/store";
import { Button } from "@repo/shared/ui/button";
import { Dialog } from "@repo/shared/ui/dialog";
import { Input } from "@repo/shared/ui/field";
import { useState } from "react";
import type { Update } from "../billing/words";
import { Failure } from "../settings/use-save";
import { type Problem, useAnswer } from "./use-answer";

export function NameDialog({
  item,
  state,
  first,
  open,
  onClose,
  onDone,
  returnTo,
  update,
}: {
  item: ApiKey;
  state: DemoState;
  first?: Problem;
  open: boolean;
  onClose: () => void;
  onDone: () => void;
  returnTo: () => HTMLElement | null;
  update: Update;
}) {
  const { t } = useText();
  const [name, setName] = useState(item.name);
  const [error, setError] = useState("");
  const { busy, problem, failure, send } = useAnswer(first);
  const submit = () => {
    const wrong =
      keyNameError(
        name,
        item.environment,
        state.keys.filter(({ id }) => id !== item.id),
        t,
        environmentName(state, state.projectId, item.environment, t),
      ) ?? "";
    setError(wrong);
    if (wrong) document.getElementById("key-new-name")?.focus();
    else
      send(() => {
        update((current) =>
          changeKey(current, item.id, (key) => ({ ...key, name: name.trim() })),
        );
        onDone();
      });
  };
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
            busy={busy}
            busyLabel={t("Saving…")}
            form="rename-key"
            size="lg"
            type="submit"
            variant="primary"
          >
            {problem ? t("Try again") : t("Save name")}
          </Button>
        </>
      }
      keepOpenOutside={busy}
      locked={busy}
      onClose={onClose}
      open={open}
      returnTo={returnTo}
      status={busy ? t("Saving…") : ""}
      title={t("Rename key")}
    >
      <form
        className="form"
        id="rename-key"
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          if (!busy) submit();
        }}
      >
        {problem && (
          <Failure ref={failure} title={t("The name wasn't changed")}>
            {t("The connection dropped. Your key still works.")}
          </Failure>
        )}
        <Input
          data-autofocus
          error={error}
          hint={t("Only the name changes. The key keeps working.")}
          id="key-new-name"
          label={t("Name")}
          maxLength={MAX_KEY_NAME_LENGTH}
          onChange={(event) => {
            setName(event.target.value);
            setError("");
          }}
          onFocus={(event) => event.target.select()}
          readOnly={busy}
          value={name}
        />
      </form>
    </Dialog>
  );
}
