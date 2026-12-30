import { useText } from "@repo/shared/content/text";
import {
  changeOrganization,
  creatorOf,
  firstName,
  may,
  organizationOf,
  type Person,
  peopleOf,
  type Role,
  remove,
  viewerOf,
  workingKeysOf,
} from "@repo/shared/sim/organization";
import { keysOf, projectsOf } from "@repo/shared/sim/projects";
import type { DemoState } from "@repo/shared/sim/store";
import { updateDemo } from "@repo/shared/sim/use-demo";
import { Alert } from "@repo/shared/ui/alert";
import { Button } from "@repo/shared/ui/button";
import { Checkbox } from "@repo/shared/ui/checkbox";
import { Choices } from "@repo/shared/ui/choices";
import { Dialog, type DialogStep } from "@repo/shared/ui/dialog";
import { Hint } from "@repo/shared/ui/field";
import { useState } from "react";
import { useOnline } from "../../playground/hooks";
import { Failure, useSave } from "../settings/use-save";
import { ROLES, roleName } from "./roles";

export type MemberStep = "change" | "only-owner" | "remove" | "leave";
export type MemberDone =
  | { what: "role" | "projects" | "removed"; name: string; email: string }
  | { what: "review" | "left" };

/** Everything that can happen to one person. */
export function MemberDialog({
  state,
  person,
  step,
  open,
  onClose,
  onDone,
  returnTo,
}: {
  state: DemoState;
  person: Person;
  step: MemberStep;
  open: boolean;
  onClose: () => void;
  onDone: (done: MemberDone) => void;
  returnTo: () => HTMLElement | null;
}) {
  const text = useText();
  const { t, count, list, ago } = text;
  const online = useOnline();
  const { busy, failed, failure, save } = useSave();
  const [role, setRole] = useState<Role>(person.role);
  const [every, setEvery] = useState(person.projects === null);
  const projects = projectsOf(state);
  const [chosen, setChosen] = useState<readonly string[]>(
    person.projects ?? projects.map(({ id }) => id),
  );
  const [noProject, setNoProject] = useState(false);

  const { name: organization, keepers } = organizationOf(state);
  const mine = viewerOf(state).email === person.email;
  const first = firstName(person.name);
  const keys = workingKeysOf(state, person.name);
  const owner = peopleOf(state).find((one) => one.role === "owner");
  const ownerName = owner?.name ?? "";

  const all = every || role === "admin";
  const now = all ? null : chosen;
  const had = person.projects ?? projects.map(({ id }) => id);
  const lost = projects.filter(
    ({ id }) => had.includes(id) && now !== null && !now.includes(id),
  );
  const sameProjects =
    (now === null && person.projects === null) ||
    (now !== null &&
      person.projects !== null &&
      now.length === person.projects.length &&
      lost.length === 0);
  const same = role === person.role && sameProjects;

  const close = () => {
    if (!busy) onClose();
  };
  const change = () => {
    if (now?.length === 0) {
      setNoProject(true);
      document.getElementById("member-projects")?.focus();
      return;
    }
    save(() => {
      updateDemo((current) =>
        changeOrganization(
          current,
          {
            access: {
              ...organizationOf(current).access,
              [person.email]: { role, projects: now && [...now] },
            },
          },
          [
            ...(sameProjects
              ? []
              : [{ what: "projects-changed" as const, name: person.name }]),
            ...(role === person.role
              ? []
              : [
                  {
                    what: "role-changed" as const,
                    name: person.name,
                    from: person.role,
                    to: role,
                  },
                ]),
          ],
        ),
      );
      onDone({
        what: role === person.role ? "projects" : "role",
        name: person.name,
        email: person.email,
      });
    });
  };
  const takeOut = () =>
    save(() => {
      updateDemo((current) => remove(current, person));
      onDone(
        keys.length > 0
          ? { what: "review" }
          : { what: "removed", name: person.name, email: person.email },
      );
    });
  const leave = () =>
    save(() => {
      updateDemo((current) => {
        const after = remove(current, person);
        return {
          ...after,
          organization: {
            ...organizationOf(after),
            // The owner manages their keys from now on.
            keepers: {
              ...keepers,
              ...Object.fromEntries(keys.map(({ id }) => [id, ownerName])),
            },
          },
        };
      });
      onDone({ what: "left" });
    });

  const buttons = (
    safe: string,
    label: string,
    working: string,
    onClick: () => void,
    { danger, off }: { danger?: boolean; off?: boolean } = {},
  ) => (
    <>
      <Button
        blocked={busy}
        data-autofocus={danger || undefined}
        onClick={close}
        size="lg"
        variant="secondary"
      >
        {safe}
      </Button>
      <Button
        blocked={busy || !online || off}
        busy={busy}
        onClick={onClick}
        size="lg"
        variant={danger ? "danger" : "primary"}
      >
        {busy ? working : failed ? t("Try again") : label}
      </Button>
    </>
  );
  const dropped = (title: string, rest: string) =>
    failed && (
      <Failure ref={failure} title={title}>
        {`${t("The connection dropped.")} ${rest}`}
      </Failure>
    );

  const roleHints: Record<Role, string> = {
    owner: "",
    admin: t(
      "Runs everything except transferring or closing the organization. Can invite, remove and change roles.",
    ),
    billing: t(
      "Buys credits, sets caps and sees invoices. Can look at keys and usage, but not change them.",
    ),
    developer: t(
      "Creates and disables keys, and sees usage and requests. Can't buy credits or invite people.",
    ),
    viewer: t("Sees masked keys, usage and requests. Can't change anything."),
  };
  const locked = mine && !may({ role }, "people");

  const steps: Record<MemberStep, () => DialogStep> = {
    change: () => ({
      title: mine
        ? t("Change your own role?")
        : t("Change what {name} can do", { name: first }),
      description: mine ? undefined : `${person.name}, ${person.email}`,
      pinned: true,
      status: busy ? t("Saving…") : "",
      actions: buttons(
        t("Cancel"),
        locked
          ? t("Change my role")
          : role === "admin" && person.role !== "admin"
            ? t("Make {name} an admin", { name: first })
            : t("Save changes"),
        t("Saving…"),
        change,
        { danger: locked, off: same },
      ),
      children: (
        <>
          {dropped(
            t("Nothing was changed"),
            t("{name} can still do what they could before.", { name: first }),
          )}
          <Choices
            disabled={busy}
            hint={roleHints[role]}
            label={t("Role")}
            onChange={setRole}
            options={ROLES.map((value) => ({
              value: value as Role,
              label: roleName(value, text),
            }))}
            value={role}
          />
          <Choices
            disabled={busy}
            hint={
              role === "admin"
                ? t("Admins always have every project.")
                : lost.length > 0
                  ? mine
                    ? t("You lose access to {projects}.", {
                        projects: list(lost.map(({ name }) => name)),
                      })
                    : t("{name} loses access to {projects}.", {
                        name: first,
                        projects: list(lost.map(({ name }) => name)),
                      })
                  : undefined
            }
            label={t("Projects")}
            onChange={(next) => {
              setEvery(next === "all");
              setNoProject(false);
            }}
            options={[
              { value: "all", label: t("All projects") },
              ...(role === "admin"
                ? []
                : [{ value: "some", label: t("Only these") }]),
            ]}
            value={all ? "all" : "some"}
          />
          {!all && (
            <fieldset
              aria-describedby={noProject ? "member-projects-error" : undefined}
              className="pick-list"
              disabled={busy}
              id="member-projects"
              tabIndex={-1}
            >
              <legend className="visually-hidden">{t("Only these")}</legend>
              {projects.map(({ id, name }) => (
                <label htmlFor={`member-${id}`} key={id}>
                  <span>
                    <span className="block font-medium">{name}</span>
                    <span className="row-body">
                      {count(
                        keysOf(state, id).length,
                        "{count} key",
                        "{count} keys",
                      )}
                    </span>
                  </span>
                  <Checkbox
                    checked={chosen.includes(id)}
                    disabled={busy}
                    id={`member-${id}`}
                    onCheckedChange={(checked) => {
                      setNoProject(false);
                      setChosen(
                        checked
                          ? [...chosen, id]
                          : chosen.filter((one) => one !== id),
                      );
                    }}
                  />
                </label>
              ))}
              {noProject && (
                <Hint id="member-projects-error" tone="danger">
                  {t("Choose at least one project.")}
                </Hint>
              )}
            </fieldset>
          )}
          {locked ? (
            <Alert
              live
              title={t("You won't be able to undo this yourself")}
              tone="warning"
            >
              {`${t("You'll lose this page's controls right away.")} ${t("{name} can make you an admin again.", { name: ownerName })}`}
            </Alert>
          ) : role === "admin" && person.role !== "admin" ? (
            <Alert
              live
              title={t("Admins can remove people and buy credits")}
              tone="warning"
            >
              {t("They can change anyone's role except the owner's.")}
            </Alert>
          ) : (
            keys.length > 0 &&
            may(person, "keys") &&
            !may({ role }, "keys") && (
              <Alert
                live
                title={count(
                  keys.length,
                  "{count} key from {name} keeps working",
                  "{count} keys from {name} keep working",
                  { name: first },
                )}
                tone="neutral"
              >
                {t(
                  "They won't be able to change keys, so an owner, admin or developer has to.",
                )}
              </Alert>
            )
          )}
        </>
      ),
    }),
    "only-owner": () => ({
      title: t("You're the only owner"),
      description: `${t("{organization} always needs an owner.", { organization })} ${t("Someone else has to become the owner before you can change your role or leave.")}`,
      size: "small",
      actions: (
        <Button data-autofocus onClick={close} size="lg" variant="secondary">
          {t("Close")}
        </Button>
      ),
    }),
    remove: () => ({
      title: t("Remove {name}?", { name: person.name }),
      size: keys.length > 0 ? "default" : "small",
      status: busy ? t("Removing…") : "",
      description: `${t("{name} loses access to {organization} right away.", { name: first, organization })} ${
        keys.length > 0
          ? count(
              keys.length,
              "Their {count} key keeps working until someone reviews it.",
              "Their {count} keys keep working until someone reviews them.",
            )
          : state.keys.some((key) => creatorOf(key) === person.name)
            ? t("None of their keys still work, so nothing stops working.")
            : t("They haven't created any keys, so nothing stops working.")
      }`,
      actions: buttons(
        t("Cancel"),
        keys.length > 0 ? t("Remove and review keys") : t("Remove"),
        t("Removing…"),
        takeOut,
        { danger: true },
      ),
      children: (failed || keys.length > 0) && (
        <>
          {dropped(
            t("{name} wasn't removed", { name: first }),
            t("They still have access."),
          )}
          {keys.length > 0 && (
            <>
              <dl className="facts" data-boxed>
                {keys.map(({ id, name, last4, lastUsedAt }) => (
                  <div key={id}>
                    <dt>{t("{name}, ending {last4}", { name, last4 })}</dt>
                    <dd>
                      {lastUsedAt
                        ? t("Used {time}", { time: ago(lastUsedAt) })
                        : t("Never used")}
                    </dd>
                  </div>
                ))}
              </dl>
              <p>
                {t("They may still have a copy of these keys.")}{" "}
                {t("Next, choose what to do with each one.")}
              </p>
            </>
          )}
        </>
      ),
    }),
    leave: () => ({
      title: t("Leave {organization}?", { organization }),
      description: t(
        "You lose access at once. To come back, you need a new invitation.",
      ),
      status: busy ? t("Leaving…") : "",
      actions: buttons(t("Stay"), t("Leave"), t("Leaving…"), leave, {
        danger: true,
      }),
      children: (
        <>
          {dropped(
            t("You didn't leave"),
            t("You still have access to {organization}.", { organization }),
          )}
          <dl className="facts">
            {[
              ...(keys.length > 0
                ? [
                    [
                      count(
                        keys.length,
                        "{count} key you manage",
                        "{count} keys you manage",
                      ),
                      t("{name} manages them from now on", {
                        name: ownerName,
                      }),
                    ],
                  ]
                : []),
              [
                t("Your requests and files"),
                t("Stay with {organization}", { organization }),
              ],
              [t("Your own account"), t("Stays open")],
            ].map(([term, value]) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </>
      ),
    }),
  };

  return (
    <Dialog
      {...steps[step]()}
      keepOpenOutside={busy}
      offline={!online}
      onClose={close}
      open={open}
      returnTo={returnTo}
    />
  );
}
