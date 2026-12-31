import { CopyButton } from "@repo/shared/CopyButton";
import { useText } from "@repo/shared/content/text";
import {
  type Change,
  changeOrganization,
  DOMAIN,
  isOutside,
  type Organization,
  organizationOf,
  PROVIDERS,
  type Provider,
  peopleOf,
  type Role,
  recoveryCodes,
} from "@repo/shared/sim/organization";
import { projectsOf } from "@repo/shared/sim/projects";
import type { DemoState } from "@repo/shared/sim/store";
import { updateDemo } from "@repo/shared/sim/use-demo";
import { Alert } from "@repo/shared/ui/alert";
import { Button } from "@repo/shared/ui/button";
import { Choices } from "@repo/shared/ui/choices";
import { Dialog, type DialogStep } from "@repo/shared/ui/dialog";
import { Field, Input } from "@repo/shared/ui/field";
import { MultiCombobox } from "@repo/shared/ui/multi-combobox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@repo/shared/ui/select";
import { Clock, Download } from "lucide-react";
import { useState } from "react";
import { useOnline } from "../../playground/hooks";
import { Failure, useSave } from "../settings/use-save";
import { roleName } from "../team/roles";
import { download } from "../usage/csv";
import { CopyLines } from "./CopyLines";

export type SignOnStep =
  | "connect"
  | "domain"
  | "test"
  | "edit"
  | "outside"
  | "codes"
  | "optional"
  | "replace"
  | "newCodes"
  | "leaveCodes"
  | "joinAs";
export type SignOnDone = "tested" | "required" | "optional" | "saved";

const HOSTS: Record<Provider, string> = {
  okta: "northlight.okta.example/metadata",
  entra: "login.entra.example/northlight/metadata",
  google: "accounts.google.example/northlight/metadata",
};
const JOIN_ROLES = ["viewer", "developer", "billing"] as const;

/** Everything about single sign-on. Its steps change inside one dialog. */
export function SignOnDialog({
  state,
  step,
  onStep,
  open,
  onClose,
  onDone,
  returnTo,
}: {
  state: DemoState;
  step: SignOnStep;
  onStep: (step: SignOnStep) => void;
  open: boolean;
  onClose: () => void;
  onDone: (done: SignOnDone) => void;
  returnTo: () => HTMLElement | null;
}) {
  const text = useText();
  const { t, count } = text;
  const online = useOnline();
  const { busy, failed, failure, save, clear } = useSave();
  const { sso, joinAs, removed } = organizationOf(state);
  const [provider, setProvider] = useState<Provider>(sso?.provider ?? "okta");
  /** What the last check of the record or the login said. The sample finds a
   * problem the first time, and none the second. */
  const [problem, setProblem] = useState<"domain" | "test" | null>(null);
  const [tried, setTried] = useState<readonly string[]>([]);
  const [removing, setRemoving] = useState<readonly string[]>([]);
  const [codes, setCodes] = useState<readonly string[]>([]);
  const [saved, setSaved] = useState(false);
  const [role, setRole] = useState<Role>(joinAs.role);
  const projects = projectsOf(state);
  const every = projects.map(({ id }) => id);
  const [chosen, setChosen] = useState<readonly string[]>(
    joinAs.projects ?? every,
  );

  const [noProject, setNoProject] = useState(false);

  const people = peopleOf(state);
  const outside = people.filter(isOutside);
  const name = PROVIDERS[sso?.provider ?? provider];

  const go = (next: SignOnStep) => {
    clear();
    setProblem(null);
    onStep(next);
  };
  const change = (
    next: Partial<Organization>,
    changes: readonly Change[] = [],
  ) => updateDemo((current) => changeOrganization(current, next, changes));

  const showCodes = (next: "codes" | "newCodes") => {
    setCodes(recoveryCodes());
    setSaved(false);
    go(next);
  };
  const close = () => {
    if (busy) return;
    // The new codes are lost if they aren't saved, so this asks first.
    if (step === "newCodes" && !saved) go("leaveCodes");
    // Escape twice must not lose them.
    else if (step === "leaveCodes") go("newCodes");
    else onClose();
  };

  const connect = () =>
    save(() => {
      change({
        sso: {
          provider,
          step: "domain",
          connectedAt: Date.now(),
          required: false,
        },
      });
      go("domain");
    });
  const check = (what: "domain" | "test") =>
    save(() => {
      if (!tried.includes(what)) {
        setTried([...tried, what]);
        setProblem(what);
        return;
      }
      if (!sso) return;
      if (what === "domain") {
        change({ sso: { ...sso, step: "test" } });
        go("test");
        return;
      }
      change({ sso: { ...sso, step: "done", connectedAt: Date.now() } }, [
        { what: "sso-connected", name },
      ]);
      onDone("tested");
    });
  const requireIt = () =>
    save(() => {
      if (!sso) return;
      const leaving = outside.filter(({ email }) => removing.includes(email));
      change(
        {
          sso: { ...sso, required: true },
          removed: [...removed, ...leaving.map(({ email }) => email)],
        },
        [
          ...leaving.map((person) => ({
            what: "removed" as const,
            name: person.name,
          })),
          { what: "sso-required", name },
        ],
      );
      onDone("required");
    });
  const stopRequiring = () =>
    save(() => {
      if (!sso) return;
      change({ sso: { ...sso, required: false } }, [
        { what: "sso-optional", name },
      ]);
      onDone("optional");
    });
  const saveCodes = () => {
    if (saved) return;
    setSaved(true);
    // The old codes work until this moment.
    if (step === "newCodes") change({}, [{ what: "codes-replaced" }]);
  };
  const saveJoinAs = () => {
    if (chosen.length === 0) {
      setNoProject(true);
      document.getElementById("join-projects")?.focus();
      return;
    }
    save(() => {
      change(
        {
          joinAs: {
            role,
            projects: chosen.length === every.length ? null : [...chosen],
          },
        },
        [{ what: "join-as", role }],
      );
      onDone("saved");
    });
  };

  const cancel = (label: string, first?: boolean, act = close) => (
    <Button
      blocked={busy}
      data-autofocus={first || undefined}
      onClick={act}
      size="lg"
      variant="secondary"
    >
      {label}
    </Button>
  );
  const act = (
    label: string,
    working: string,
    onClick: () => void,
    { danger, off }: { danger?: boolean; off?: boolean } = {},
  ) => (
    <Button
      aria-describedby={off ? "codes-first" : undefined}
      blocked={busy || !online || off}
      busy={busy}
      busyLabel={working}
      onClick={onClick}
      size="lg"
      variant={danger ? "danger" : "primary"}
    >
      {failed ? t("Try again") : label}
    </Button>
  );
  const dropped = (title: string, rest: string) =>
    failed && (
      <Failure ref={failure} title={title}>
        {`${t("The connection dropped.")} ${rest}`}
      </Failure>
    );

  const connection = [
    {
      name: t("Sign-on address"),
      value: "https://dev.runway.example/sso/northlight",
      label: t("Copy sign-on address"),
    },
    {
      name: t("Audience"),
      value: "runway-dev-northlight",
      label: t("Copy audience"),
    },
  ];
  const metadata = (id: Provider, hint: string) => (
    <Input
      hint={hint}
      id="sso-metadata"
      label={t("Metadata link from {provider}", { provider: PROVIDERS[id] })}
      readOnly
      value={`https://${HOSTS[id]}`}
    />
  );
  const codeList = (
    <>
      <ul className="recovery-codes">
        {codes.map((code) => (
          <li key={code}>{code}</li>
        ))}
      </ul>
      <div className="code-buttons">
        <CopyButton
          label={t("Copy codes")}
          onCopied={saveCodes}
          size="lg"
          text={codes.join("\n")}
          variant="secondary"
        >
          {t("Copy codes")}
        </CopyButton>
        <Button
          onClick={() => {
            download("runway-recovery-codes.txt", codes.join("\n"));
            saveCodes();
          }}
          size="lg"
          variant="secondary"
        >
          <Download aria-hidden size={16} strokeWidth={1.5} />
          {t("Download codes")}
        </Button>
      </div>
      <p className="row-body" id="codes-first">
        {t("Copy or download the codes to continue.")}{" "}
        {t("They aren't shown again.")}{" "}
        {t("These are samples and open nothing.")}
      </p>
    </>
  );
  const roleHints: Record<(typeof JOIN_ROLES)[number], string> = {
    viewer: t(
      "Viewers can see usage and requests. They can't change anything.",
    ),
    developer: t(
      "Developers can create keys and see usage and requests. They can't buy credits.",
    ),
    billing: t(
      "Billing admins can buy credits and set caps. They can't create keys.",
    ),
  };
  const checking = t("Checking…");
  const saving = t("Saving…");

  const steps: Record<SignOnStep, () => DialogStep> = {
    connect: () => ({
      step: t("Step {step} of {total}", { step: "1", total: "3" }),
      title: t("Connect your login provider"),
      description: t(
        "Copy these into a new app in your provider, then use its link here.",
      ),
      status: busy ? saving : "",
      pinned: true,
      actions: (
        <>
          {cancel(t("Cancel"))}
          {act(t("Continue"), saving, connect)}
        </>
      ),
      children: (
        <>
          {dropped(
            t("The provider wasn't connected"),
            t("Nothing has changed for anyone."),
          )}
          <Field id="sso-provider" label={t("Login provider")}>
            <Select
              disabled={busy}
              items={Object.entries(PROVIDERS).map(([value, label]) => ({
                value: value as Provider,
                label,
              }))}
              onValueChange={(next) => {
                if (next) setProvider(next);
              }}
              value={provider}
            >
              <SelectTrigger id="sso-provider" variant="field">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(PROVIDERS).map(([value, label]) => (
                  <SelectItem key={value} value={value}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
          <CopyLines lines={connection} />
          {metadata(
            provider,
            t("This is a sample link, and you can't type your own here."),
          )}
        </>
      ),
    }),
    domain: () => ({
      step: t("Step {step} of {total}", { step: "2", total: "3" }),
      title: t("Show that you own {domain}", { domain: DOMAIN }),
      description: `${t("Add this TXT record where you manage the domain.")} ${t("Leave it there after we've found it.")}`,
      status: busy
        ? checking
        : problem === "domain"
          ? t("We can't see the record yet")
          : "",
      actions: (
        <>
          {cancel(t("Finish later"))}
          {act(
            problem === "domain" ? t("Check again") : t("Check record"),
            checking,
            () => check("domain"),
          )}
        </>
      ),
      children: (
        <>
          {dropped(
            t("We couldn't check the record"),
            t("Nothing has changed for anyone."),
          )}
          <CopyLines
            lines={[
              {
                name: t("Name"),
                value: `_runway.${DOMAIN}`,
                label: t("Copy record name"),
              },
              {
                name: t("Value"),
                value: "runway-verify=7f3c9a21",
                label: t("Copy record value"),
              },
            ]}
          />
          {problem === "domain" ? (
            <Alert title={t("We can't see the record yet")} tone="warning">
              {t("New records can take up to 48 hours to show.")}{" "}
              {t("In this demo, the next check finds it.")}
            </Alert>
          ) : (
            <p className="row-body">
              {t(
                "Only people with an address at this domain will use single sign-on.",
              )}
            </p>
          )}
        </>
      ),
    }),
    test: () => ({
      step: t("Step {step} of {total}", { step: "3", total: "3" }),
      title: t("Try it with your own account"),
      description: `${t("Nobody else is affected, and you stay logged in here.")} ${t("In this demo, {provider} doesn't open.", { provider: name })}`,
      status: busy
        ? checking
        : problem === "test"
          ? t("{provider} didn't send your email address", { provider: name })
          : "",
      actions: (
        <>
          {cancel(t("Finish later"))}
          {act(
            problem === "test" ? t("Test again") : t("Test login"),
            checking,
            () => check("test"),
          )}
        </>
      ),
      children: (
        <>
          {dropped(
            t("The test didn't finish"),
            t("Nothing has changed for anyone."),
          )}
          {problem === "test" ? (
            <Alert
              action={
                <CopyButton
                  label={t("Copy details for IT")}
                  plain
                  size="page"
                  text="Runway Dev, single sign-on: map the email attribute to user.email."
                  variant="secondary"
                >
                  {t("Copy details for IT")}
                </CopyButton>
              }
              beside
              title={t("{provider} didn't send your email address", {
                provider: name,
              })}
              tone="danger"
            >
              {t(
                "In {provider}, open the Runway app and map email to user.email. Then test again.",
                { provider: name },
              )}
            </Alert>
          ) : (
            <ul className="waiting-list">
              {[
                t("{provider} accepts the request from Runway", {
                  provider: name,
                }),
                t("Your email address comes back"),
                t("It matches {email}", { email: people[0].email }),
              ].map((line) => (
                <li key={line}>
                  <Clock aria-hidden size={16} strokeWidth={1.5} />
                  {line}
                </li>
              ))}
            </ul>
          )}
        </>
      ),
    }),
    edit: () => ({
      title: t("Edit {provider}", { provider: name }),
      description: t(
        "A new link is tested with your own account before it replaces this one, so nobody is locked out.",
      ),
      actions: cancel(t("Close")),
      children: (
        <>
          {metadata(
            sso?.provider ?? provider,
            `${t("{provider} renews its certificate through this link.", { provider: name })} ${t("This is a sample link, and you can't type your own here.")}`,
          )}
          <CopyLines lines={connection} />
          {sso?.required && (
            <p className="row-body">
              {t("To disconnect {provider}, turn off the requirement first.", {
                provider: name,
              })}
            </p>
          )}
        </>
      ),
    }),
    outside: () => ({
      step: t("Step {step} of {total}", { step: "1", total: "2" }),
      title: count(
        outside.length,
        "{count} person can't use {provider}",
        "{count} people can't use {provider}",
        { provider: name },
      ),
      description: `${t("Their email addresses are outside {domain}.", { domain: DOMAIN })} ${t("Choose what happens when single sign-on is required.")}`,
      actions: (
        <>
          {cancel(t("Cancel"))}
          <Button
            onClick={() => showCodes("codes")}
            size="lg"
            variant="primary"
          >
            {t("Continue")}
          </Button>
        </>
      ),
      children: (
        <>
          {outside.map((person) => (
            <Choices
              key={person.email}
              label={person.name}
              note={`${person.email}, ${roleName(person.role, text)}`}
              onChange={(next) =>
                setRemoving(
                  next === "remove"
                    ? [...removing, person.email]
                    : removing.filter((email) => email !== person.email),
                )
              }
              options={[
                { value: "keep", label: t("Keep as a guest") },
                { value: "remove", label: t("Remove access") },
              ]}
              value={removing.includes(person.email) ? "remove" : "keep"}
            />
          ))}
          <p className="row-body">
            {t("Guests log in with a password and a second step.")}{" "}
            {t("Removing someone doesn't stop the keys they created.")}
          </p>
        </>
      ),
    }),
    codes: () => ({
      step: outside.length
        ? t("Step {step} of {total}", { step: "2", total: "2" })
        : undefined,
      title: t("Save your recovery codes"),
      description: `${t("If {provider} is down or set up wrong, an owner can use one of these to get in.", { provider: name })} ${t("Each works once.")}`,
      status: busy ? saving : "",
      actions: (
        <>
          {outside.length
            ? cancel(t("Back"), false, () => go("outside"))
            : cancel(t("Cancel"))}
          {act(t("Require single sign-on"), saving, requireIt, {
            off: !saved,
          })}
        </>
      ),
      children: (
        <>
          {dropped(
            t("Single sign-on isn't required yet"),
            t("Passwords still work."),
          )}
          {codeList}
        </>
      ),
    }),
    optional: () => ({
      title: t("Let people log in without {provider}?", { provider: name }),
      description: `${t("{provider} stays connected.", { provider: name })} ${t("People can also use a password, Google or Apple.")}`,
      size: "small",
      status: busy ? saving : "",
      actions: (
        <>
          {cancel(t("Keep it required"), true)}
          {act(t("Stop requiring it"), saving, stopRequiring, {
            danger: true,
          })}
        </>
      ),
      children: (
        <>
          {dropped(
            t("Single sign-on is still required"),
            t("Nothing has changed for anyone."),
          )}
          <p>
            {t(
              "People you remove from {provider} could still log in, so remove them here too.",
              { provider: name },
            )}
          </p>
        </>
      ),
    }),
    replace: () => ({
      title: t("Replace the recovery codes?"),
      description: `${t("You get 6 new codes.")} ${t("The old ones keep working until you've saved the new ones.")}`,
      size: "small",
      actions: (
        <>
          {cancel(t("Keep them"), true)}
          <Button
            blocked={!online}
            onClick={() => showCodes("newCodes")}
            size="lg"
            variant="primary"
          >
            {t("Replace codes")}
          </Button>
        </>
      ),
      children: (
        <p>
          {t("Copy or download the new codes when you see them.")}{" "}
          {t("They aren't shown again.")}
        </p>
      ),
    }),
    newCodes: () => ({
      title: t("Save your new recovery codes"),
      description: `${t("If {provider} is down or set up wrong, an owner can use one of these to get in.", { provider: name })} ${t("Each works once.")}`,
      actions: (
        <Button
          aria-describedby={saved ? undefined : "codes-first"}
          blocked={!saved}
          onClick={() => onDone("saved")}
          size="lg"
          variant="primary"
        >
          {t("Done")}
        </Button>
      ),
      children: codeList,
    }),
    leaveCodes: () => ({
      title: t("Close without saving the codes?"),
      description: t("The new codes are dropped, and the old ones still work."),
      size: "small",
      actions: (
        <>
          <Button
            data-autofocus
            onClick={() => go("newCodes")}
            size="lg"
            variant="secondary"
          >
            {t("Go back")}
          </Button>
          <Button onClick={onClose} size="lg" variant="danger">
            {t("Close without saving")}
          </Button>
        </>
      ),
    }),
    joinAs: () => ({
      title: t("New people join as"),
      description: `${t("For everyone who logs in with {provider} for the first time.", { provider: name })} ${t("People already here keep their role.")}`,
      status: busy ? saving : "",
      actions: (
        <>
          {cancel(t("Cancel"))}
          {act(t("Save"), saving, saveJoinAs)}
        </>
      ),
      children: (
        <>
          {dropped(
            t("The change wasn't saved"),
            t("Your choices are still here."),
          )}
          <Choices
            disabled={busy}
            hint={roleHints[role as (typeof JOIN_ROLES)[number]]}
            label={t("Role")}
            onChange={setRole}
            options={JOIN_ROLES.map((value) => ({
              value: value as Role,
              label: roleName(value, text),
            }))}
            value={role}
          />
          <Field
            error={noProject ? t("Choose at least one project.") : undefined}
            id="join-projects"
            label={t("Projects")}
          >
            <MultiCombobox
              chosen={t("{count} chosen", { count: String(chosen.length) })}
              describedBy={noProject ? "join-projects-hint" : undefined}
              disabled={busy}
              filled={chosen.length > 0}
              invalid={noProject}
              empty={(query) => t("No projects match “{query}”.", { query })}
              heading={t("Projects")}
              id="join-projects"
              name={t("Projects")}
              label={
                projects
                  .filter(({ id }) => chosen.includes(id))
                  .map((project) => project.name)
                  .join(", ") || t("Choose projects")
              }
              onChange={(next) => {
                setChosen(next);
                setNoProject(false);
              }}
              options={projects.map(({ id, name: label }) => ({
                value: id,
                label,
              }))}
              placeholder={t("Search projects")}
              values={chosen}
            />
          </Field>
        </>
      ),
    }),
  };

  return (
    <Dialog
      {...steps[step]()}
      keepOpenOutside={busy || step === "newCodes"}
      offline={!online}
      onClose={close}
      open={open}
      returnTo={returnTo}
    />
  );
}
