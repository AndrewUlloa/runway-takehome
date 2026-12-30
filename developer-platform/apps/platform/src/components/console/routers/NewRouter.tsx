import { useText } from "@repo/shared/content/text";
import type { Project } from "@repo/shared/sim/projects";
import {
  addRouter,
  MAX_ROUTER_ID_LENGTH,
  NEW_RULES,
  type Router,
  routerIdError,
  routerIdFrom,
} from "@repo/shared/sim/routers";
import { Button } from "@repo/shared/ui/button";
import { Input } from "@repo/shared/ui/field";
import { type ReactNode, useState } from "react";
import { useOnline } from "../../playground/hooks";
import type { Update } from "../billing/words";
import { Offline } from "../Offline";
import { Failure, useSave } from "../settings/use-save";
import { type Errors, focusFirst, readDraft, toDraft } from "./draft";
import { RulesFields } from "./RulesFields";

export function NewRouter({
  project,
  routers,
  back,
  onCancel,
  onCreated,
  update,
}: {
  project: Project;
  routers: readonly Router[];
  back: ReactNode;
  onCancel: () => void;
  onCreated: (id: string) => void;
  update: Update;
}) {
  const text = useText();
  const { t } = text;
  const online = useOnline();
  const [draft, setDraft] = useState(() => toDraft(NEW_RULES, text));
  /** Null while it follows the name. */
  const [typedId, setTypedId] = useState<string | null>(null);
  const [errors, setErrors] = useState<Errors>({});
  const { busy, failed, failure, save } = useSave();
  const id = typedId ?? routerIdFrom(draft.name);

  const submit = () => {
    if (busy || !online) return;
    const { rules, errors: found } = readDraft(draft, text);
    const taken = routers.map((router) => router.id);
    const problem = routerIdError(id, taken, t);
    // Without a name there is no ID yet, so one error is enough.
    if (problem && (id || !found["router-name"])) found["router-id"] = problem;
    setErrors(found);
    if (Object.keys(found).length > 0) {
      focusFirst(found);
      return;
    }
    save(() => {
      update((state) => addRouter(state, project.id, id, rules));
      onCreated(id);
    });
  };

  return (
    <>
      <Offline>
        {t("You can't create a router until you're connected again.")}
      </Offline>
      <div className="console-head">
        <div>
          {back}
          <h1>{t("New router")}</h1>
          <p>{t("You can change everything later except the ID.")}</p>
        </div>
      </div>
      <form
        className="router-form"
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          submit();
        }}
      >
        {failed && (
          <Failure ref={failure} title={t("The router wasn't created")}>
            {`${t("The connection dropped.")} ${t("Your choices are still here, so you can try again.")}`}
          </Failure>
        )}
        <RulesFields
          autofocus
          busy={busy}
          draft={draft}
          errors={errors}
          onChange={(change) => {
            setDraft({ ...draft, ...change });
            setErrors({});
          }}
        >
          <Input
            autoCapitalize="none"
            error={errors["router-id"]}
            hint={t(
              "You'll use this in your code. It can't be changed after you create the router.",
            )}
            id="router-id"
            label={t("Router ID")}
            maxLength={MAX_ROUTER_ID_LENGTH}
            mono
            onChange={(event) => {
              setTypedId(event.target.value || null);
              setErrors({});
            }}
            placeholder="preview-fast"
            readOnly={busy}
            spellCheck={false}
            value={id}
          />
        </RulesFields>
        <div className="setting-actions">
          <Button
            blocked={busy || !online}
            busy={busy}
            size="lg"
            type="submit"
            variant="primary"
          >
            {busy
              ? t("Creating…")
              : failed
                ? t("Try again")
                : t("Create router")}
          </Button>
          <Button blocked={busy} onClick={onCancel} size="lg" variant="ghost">
            {t("Cancel")}
          </Button>
        </div>
      </form>
      <p className="visually-hidden" role="status">
        {busy ? t("Creating…") : ""}
      </p>
    </>
  );
}
