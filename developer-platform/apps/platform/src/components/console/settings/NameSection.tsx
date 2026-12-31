import { useText } from "@repo/shared/content/text";
import {
  FIRST_PROJECT,
  MAX_PROJECT_NAME_LENGTH,
  type Project,
  projectNameError,
} from "@repo/shared/sim/projects";
import { updateDemo } from "@repo/shared/sim/use-demo";
import { Alert } from "@repo/shared/ui/alert";
import { Button } from "@repo/shared/ui/button";
import { Input } from "@repo/shared/ui/field";
import { useState } from "react";
import { Failure, useSave } from "./use-save";

export function NameSection({
  project,
  projects,
  archived,
  online,
}: {
  project: Project;
  projects: readonly Project[];
  archived: boolean;
  online: boolean;
}) {
  const { t } = useText();
  const [draft, setDraft] = useState(project.name);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const { busy, failed, failure, save, clear } = useSave();
  const name = draft.trim();
  const edited = name !== project.name;
  const off = archived || !online;

  const submit = () => {
    if (!edited || busy || off) return;
    const others = projects.filter(({ id }) => id !== project.id);
    const problem = projectNameError(name, others, t) ?? "";
    setError(problem);
    if (problem) {
      document.getElementById("settings-name")?.focus();
      return;
    }
    setDone(false);
    save(() => {
      updateDemo((state) =>
        project.id === FIRST_PROJECT
          ? { ...state, account: { ...state.account, project: name } }
          : {
              ...state,
              projects: state.projects.map((one) =>
                one.id === project.id ? { ...one, name } : one,
              ),
            },
      );
      setDraft(name);
      setDone(true);
    });
  };
  const success = done && !edited && !busy && !archived;

  return (
    <section aria-labelledby="settings-name-title" className="setting">
      <div>
        <h2 id="settings-name-title">{t("Project name")}</h2>
        {archived && <p>{t("Restore the project to rename it.")}</p>}
      </div>
      {success && (
        <Alert title={t("Name saved")} tone="success">
          {t("Keys, usage and your code stay the same.")}
        </Alert>
      )}
      {failed && (
        <Failure ref={failure} title={t("The name wasn't saved")}>
          {t("The connection dropped. It's still called {name}.", {
            name: project.name,
          })}
        </Failure>
      )}
      <form
        className="form"
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          submit();
        }}
      >
        <Input
          aria-labelledby="settings-name-title"
          disabled={off}
          error={error}
          id="settings-name"
          maxLength={MAX_PROJECT_NAME_LENGTH}
          onChange={(event) => {
            setDraft(event.target.value);
            setError("");
          }}
          readOnly={busy}
          value={archived ? project.name : draft}
        />
        <div className="setting-actions">
          <Button
            blocked={busy || !edited || off}
            busy={busy}
            busyLabel={t("Saving…")}
            size="page"
            type="submit"
            variant={edited && !off ? "primary" : "secondary"}
          >
            {failed ? t("Try again") : t("Save name")}
          </Button>
          {edited && !busy && !off && (
            <Button
              onClick={() => {
                setDraft(project.name);
                setError("");
                clear();
                document.getElementById("settings-name")?.focus();
              }}
              size="page"
              variant="ghost"
            >
              {t("Undo")}
            </Button>
          )}
        </div>
      </form>
      <p className="visually-hidden" role="status">
        {busy ? t("Saving…") : success ? t("Name saved") : ""}
      </p>
    </section>
  );
}
