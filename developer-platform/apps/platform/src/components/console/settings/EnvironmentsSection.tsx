import { ROUTES } from "@repo/shared/content/links";
import { useText } from "@repo/shared/content/text";
import type { ApiKey } from "@repo/shared/sim/keys";
import type { Project } from "@repo/shared/sim/projects";
import {
  type EnvironmentOption,
  environmentNameError,
  environmentsOf,
  FIXED_ENVIRONMENT,
  MAX_ENVIRONMENT_NAME_LENGTH,
  saveEnvironment,
} from "@repo/shared/sim/settings";
import type { DemoState } from "@repo/shared/sim/store";
import { updateDemo } from "@repo/shared/sim/use-demo";
import { Alert } from "@repo/shared/ui/alert";
import { Button, ButtonLink } from "@repo/shared/ui/button";
import { buttonVariants } from "@repo/shared/ui/button-variants";
import { Dialog, type DialogStep } from "@repo/shared/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@repo/shared/ui/dropdown-menu";
import { Input } from "@repo/shared/ui/field";
import { Ellipsis, Eye, Pencil, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { Failure, useSave } from "./use-save";

type Step = "add" | "rename" | "remove" | "inUse";
type Done =
  | { kind: "added" | "removed"; name: string }
  | { kind: "renamed"; name: string; from: string };

const ADD = "add-environment";
const NAME = "environment-name";
const icon = { "aria-hidden": true, size: 16, strokeWidth: 1.5 } as const;

/** Production first, then the ones that lead up to it, then any others. */
const ORDER = ["production", "staging", "development"];
const placeOf = ({ id }: EnvironmentOption) =>
  ORDER.includes(id) ? ORDER.indexOf(id) : ORDER.length;

export function EnvironmentsSection({
  state,
  project,
  keys,
  lastUsed,
  archived,
  online,
  allowed,
}: {
  state: DemoState;
  project: Project;
  keys: readonly ApiKey[];
  /** When each key was last used. */
  lastUsed: Map<string, number>;
  archived: boolean;
  online: boolean;
  /** Their role can change them. */
  allowed: boolean;
}) {
  const { t, to, count, ago } = useText();
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<Step>("add");
  const [chosen, setChosen] = useState<EnvironmentOption | null>(null);
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState<Done | null>(null);
  const { busy, failed, failure, save, clear } = useSave();

  const environments = environmentsOf(state, project.id, t).sort(
    (a, b) => placeOf(a) - placeOf(b),
  );
  const kept = (id: string) =>
    keys.filter((key) => key.environment === id && key.disabledAt === null);

  const noteOf = ({ id }: EnvironmentOption) => {
    const own = kept(id);
    const all = keys.filter((key) => key.environment === id);
    if (own.length === 0 && (archived || all.length > 0))
      return t("No working keys");
    const amount =
      own.length === 0
        ? t("No keys yet")
        : count(own.length, "{count} key", "{count} keys");
    const used = Math.max(0, ...own.map((key) => lastUsed.get(key.id) ?? 0));
    const more =
      id === FIXED_ENVIRONMENT
        ? t("Can't be renamed or removed")
        : used
          ? t("Used {time}", { time: ago(used) })
          : null;
    return more ? t("{one}. {two}", { one: amount, two: more }) : amount;
  };

  const show = (next: Step, environment: EnvironmentOption | null) => {
    setStep(next);
    setChosen(environment);
    setName(environment?.name ?? "");
    setError("");
    setDone(null);
    clear();
    setOpen(true);
  };
  const close = () => {
    if (!busy) setOpen(false);
  };

  const submit = () => {
    if (!online) return;
    const others = environments.filter(({ id }) => id !== chosen?.id);
    const problem = environmentNameError(name, others, t) ?? "";
    setError(problem);
    if (problem) {
      document.getElementById(NAME)?.focus();
      return;
    }
    const next = { id: chosen?.id ?? crypto.randomUUID(), name: name.trim() };
    save(() => {
      updateDemo((current) => saveEnvironment(current, project.id, next));
      setDone(
        chosen
          ? { kind: "renamed", name: next.name, from: chosen.name }
          : { kind: "added", name: next.name },
      );
      setOpen(false);
    });
  };
  const remove = () =>
    chosen &&
    save(() => {
      updateDemo((current) =>
        saveEnvironment(current, project.id, { ...chosen, removed: true }),
      );
      setDone({ kind: "removed", name: chosen.name });
      setOpen(false);
    });

  const cancel = (first?: boolean) => (
    <Button
      blocked={busy}
      data-autofocus={first || undefined}
      onClick={close}
      size="lg"
      variant="secondary"
    >
      {t("Cancel")}
    </Button>
  );
  const problem = (title: string, body: string) =>
    failed && (
      <Failure ref={failure} title={title}>
        {body}
      </Failure>
    );
  const named = (
    { title, description }: Pick<DialogStep, "title" | "description">,
    [idle, working]: [string, string],
    hint: string | undefined,
    message: ReturnType<typeof problem>,
  ): DialogStep => ({
    title,
    description,
    status: busy ? working : "",
    actions: (
      <>
        {cancel()}
        <Button
          blocked={busy || !online}
          busy={busy}
          form="environment-form"
          size="lg"
          type="submit"
          variant="primary"
        >
          {busy ? working : failed ? t("Try again") : idle}
        </Button>
      </>
    ),
    children: (
      <form
        className="form"
        id="environment-form"
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          if (!busy) submit();
        }}
      >
        {message}
        <Input
          data-autofocus
          error={error}
          hint={hint}
          id={NAME}
          label={t("Name")}
          maxLength={MAX_ENVIRONMENT_NAME_LENGTH}
          onChange={(event) => {
            setName(event.target.value);
            setError("");
          }}
          onFocus={(event) => event.target.select()}
          readOnly={busy}
          value={name}
        />
      </form>
    ),
  });

  const old = chosen?.name ?? "";
  const keysLink = `${to(ROUTES.keys)}?environment=${encodeURIComponent(chosen?.id ?? "")}`;
  const steps: Record<Step, () => DialogStep> = {
    add: () =>
      named(
        {
          title: t("Add an environment"),
          description: `${t("Use environments to keep keys, usage and tests apart.")} ${t("Credits and limits are still shared.")}`,
        },
        [t("Add environment"), t("Adding…")],
        `${t("Up to {count} characters.", { count: String(MAX_ENVIRONMENT_NAME_LENGTH) })} ${t("You can change it later.")}`,
        problem(
          t("The environment wasn't added"),
          `${t("The connection dropped.")} ${t("The name is still here, so you can try again.")}`,
        ),
      ),
    rename: () =>
      named(
        {
          title: t("Rename {name}", { name: old }),
          description: `${t("Keys and usage stay with it.")} ${t("Nothing changes in your code.")}`,
        },
        [t("Save name"), t("Saving…")],
        undefined,
        problem(
          t("The name wasn't saved"),
          t("The connection dropped. It's still called {name}.", { name: old }),
        ),
      ),
    remove: () => ({
      title: t("Remove {name}?", { name: old }),
      status: busy ? t("Removing…") : "",
      description: `${t("It has no working keys, so nothing stops working.")} ${t("Its past usage stays in your totals.")}`,
      size: "small",
      actions: (
        <>
          {cancel(true)}
          <Button
            blocked={busy || !online}
            busy={busy}
            onClick={remove}
            size="lg"
            variant="danger"
          >
            {busy ? t("Removing…") : failed ? t("Try again") : t("Remove")}
          </Button>
        </>
      ),
      children: problem(
        t("{name} wasn't removed", { name: old }),
        `${t("The connection dropped.")} ${t("It's still in your list.")}`,
      ),
    }),
    inUse: () => ({
      title: t("{name} still has keys", { name: old }),
      description: `${t("Disable its keys first, or keep the environment.")} ${t("Keys can't move to another environment.")}`,
      actions: (
        <>
          <Button onClick={close} size="lg" variant="secondary">
            {t("Close")}
          </Button>
          <ButtonLink href={keysLink} size="lg" variant="primary">
            {t("See these keys")}
          </ButtonLink>
        </>
      ),
      children: (
        <dl className="facts" data-boxed>
          {kept(chosen?.id ?? "").map((key) => {
            const used = lastUsed.get(key.id);
            return (
              <div key={key.id}>
                <dt>
                  {t("{name}, ending {last4}", {
                    name: key.name,
                    last4: key.last4,
                  })}
                </dt>
                <dd>
                  {used
                    ? t("Used {time}", { time: ago(used) })
                    : t("Never used")}
                </dd>
              </div>
            );
          })}
        </dl>
      ),
    }),
  };

  return (
    <section aria-labelledby="environments-title" className="setting">
      <div className="setting-head">
        <div>
          <h2 id="environments-title">{t("Environments")}</h2>
          <p>{t("Each key stays in the environment it was created in.")}</p>
        </div>
        {allowed && (
          <Button
            blocked={archived || !online}
            id={ADD}
            onClick={() => show("add", null)}
            size="page"
            variant="secondary"
          >
            <Plus {...icon} />
            {t("Add")}
            <span className="visually-hidden">{t("environment")}</span>
          </Button>
        )}
      </div>
      {done?.kind === "added" && (
        <Alert title={t("{name} is ready", { name: done.name })} tone="success">
          {t("Choose it when you create a key.")}
        </Alert>
      )}
      {done?.kind === "renamed" && (
        <Alert
          title={t("{from} is now {name}", {
            from: done.from,
            name: done.name,
          })}
          tone="success"
        >
          {t("Its keys and usage stayed with it.")}
        </Alert>
      )}
      <ul className="console-rows" data-list>
        {environments.map((environment) => (
          <li key={environment.id}>
            <div>
              <p className="font-medium">{environment.name}</p>
              <p className="row-body">{noteOf(environment)}</p>
            </div>
            {environment.id !== FIXED_ENVIRONMENT && !archived && (
              <DropdownMenu>
                <DropdownMenuTrigger
                  aria-label={t("More actions for {name}", {
                    name: environment.name,
                  })}
                  className={buttonVariants({ size: "icon" })}
                  data-slot="button"
                  id={`environment-${environment.id}`}
                >
                  <Ellipsis {...icon} />
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem
                    onClick={() =>
                      location.assign(
                        `${to(ROUTES.keys)}?environment=${encodeURIComponent(environment.id)}`,
                      )
                    }
                  >
                    <Eye {...icon} />
                    {t("See keys")}
                  </DropdownMenuItem>
                  {allowed && (
                    <>
                      <DropdownMenuItem
                        disabled={!online}
                        onClick={() => show("rename", environment)}
                      >
                        <Pencil {...icon} />
                        {t("Rename")}
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        disabled={!online}
                        onClick={() =>
                          show(
                            kept(environment.id).length ? "inUse" : "remove",
                            environment,
                          )
                        }
                        variant="destructive"
                      >
                        <Trash2 {...icon} />
                        {t("Remove")}
                      </DropdownMenuItem>
                    </>
                  )}
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </li>
        ))}
      </ul>
      <p className="visually-hidden" role="status">
        {done?.kind === "added"
          ? t("{name} is ready", { name: done.name })
          : done?.kind === "renamed"
            ? t("{from} is now {name}", { from: done.from, name: done.name })
            : done
              ? t("{name} was removed", { name: done.name })
              : ""}
      </p>
      <Dialog
        {...steps[step]()}
        keepOpenOutside={busy}
        offline={!online}
        onClose={close}
        open={open}
        returnTo={() =>
          (chosen && document.getElementById(`environment-${chosen.id}`)) ||
          document.getElementById(ADD)
        }
      />
    </section>
  );
}
