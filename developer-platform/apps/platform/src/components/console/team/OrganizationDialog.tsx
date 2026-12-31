import { useText } from "@repo/shared/content/text";
import { OptionSelect } from "@repo/shared/OptionSelect";
import { DAY_MS } from "@repo/shared/sim/keys";
import {
  changeOrganization,
  organizationOf,
  ownerOf,
  peopleOf,
  TRANSFER_DAYS,
  type Transfer,
  takeOver,
  transferOf,
} from "@repo/shared/sim/organization";
import { balance, type DemoState } from "@repo/shared/sim/store";
import { updateDemo } from "@repo/shared/sim/use-demo";
import { Button } from "@repo/shared/ui/button";
import { Choices } from "@repo/shared/ui/choices";
import { Dialog, type DialogStep } from "@repo/shared/ui/dialog";
import { Field, Input } from "@repo/shared/ui/field";
import { useState } from "react";
import { useOnline } from "../../playground/hooks";
import { Facts } from "../Facts";
import { Failure, useSave } from "../settings/use-save";
import { roleName } from "./roles";

const MAX_NAME = 64;

export type OrganizationStep =
  | "rename"
  | "needs-owner"
  | "transfer"
  | "cancel"
  | "accept";
export type OrganizationDone =
  | "renamed"
  | "sent"
  | "cancelled"
  | "accepted"
  | "declined";

/** The name of the organization, and who owns it. */
export function OrganizationDialog({
  state,
  first,
  open,
  onClose,
  onDone,
  returnTo,
}: {
  state: DemoState;
  first: OrganizationStep;
  open: boolean;
  onClose: () => void;
  onDone: (done: OrganizationDone) => void;
  returnTo: () => HTMLElement | null;
}) {
  const text = useText();
  const { t, count, monthDay, number } = text;
  const online = useOnline();
  const { busy, failed, failure, save, clear } = useSave();
  const [step, setStep] = useState(first);
  const [now] = useState(() => Date.now());
  const { name: organization } = organizationOf(state);
  const transfer = transferOf(state, now);
  const [name, setName] = useState(organization);
  // Asking someone again starts with the same answers.
  const [to, setTo] = useState(transfer?.status === "ended" ? transfer.to : "");
  const [becomes, setBecomes] = useState<Transfer["becomes"]>(
    transfer?.becomes ?? "admin",
  );
  const [error, setError] = useState("");
  /** Which button of the request is working. */
  const [declining, setDeclining] = useState(false);

  const people = peopleOf(state);
  const owner = ownerOf(state);
  const others = people.filter(({ email }) => email !== owner.email);
  const admin = others.find(({ role }) => role === "admin");
  const active = state.keys.filter(
    ({ disabledAt, expiresAt }) =>
      disabledAt === null && (expiresAt === null || expiresAt > now),
  );
  const keysText = count(
    new Set(active.map(({ projectId }) => projectId)).size,
    "{keys}, in {count} project",
    "{keys}, in {count} projects",
    { keys: number(active.length) },
  );
  const trimmed = name.trim();

  const close = () => {
    if (!busy) onClose();
  };
  const rename = () => {
    if (busy || !online) return;
    if (!trimmed) {
      setError(t("Enter a name."));
      document.getElementById("organization-name")?.focus();
      return;
    }
    if (trimmed === organization) {
      onClose();
      return;
    }
    save(() => {
      updateDemo((current) =>
        changeOrganization(current, { name: trimmed }, [
          { what: "renamed", name: trimmed },
        ]),
      );
      onDone("renamed");
    });
  };
  const send = () => {
    const person = others.find(({ email }) => email === to);
    if (!person) {
      setError(t("Choose who takes over."));
      document.getElementById("new-owner")?.focus();
      return;
    }
    save(() => {
      updateDemo((current) =>
        changeOrganization(
          current,
          { transfer: { to, becomes, sentAt: Date.now() } },
          [{ what: "transfer-asked", name: person.name }],
        ),
      );
      onDone("sent");
    });
  };
  const cancel = () =>
    save(() => {
      updateDemo((current) =>
        changeOrganization(
          current,
          { transfer: null },
          transfer
            ? [{ what: "transfer-cancelled", name: transfer.person.name }]
            : [],
        ),
      );
      onDone("cancelled");
    });
  const accept = () => {
    setDeclining(false);
    save(() => {
      updateDemo((current) => takeOver(current));
      onDone("accepted");
    });
  };
  const decline = () => {
    setDeclining(true);
    save(() => {
      updateDemo((current) => {
        const { transfer } = organizationOf(current);
        return changeOrganization(
          current,
          { transfer: transfer && { ...transfer, declined: true } },
          [{ what: "transfer-declined", name: owner.name }],
        );
      });
      onDone("declined");
    });
  };

  const cancelButton = (label: string, safe = false) => (
    <Button
      blocked={busy}
      data-autofocus={safe || undefined}
      onClick={close}
      size="lg"
      variant="secondary"
    >
      {label}
    </Button>
  );
  const dropped = (title: string, rest: string) =>
    failed && (
      <Failure ref={failure} title={title}>
        {`${t("The connection dropped.")} ${rest}`}
      </Failure>
    );

  const steps: Record<OrganizationStep, () => DialogStep> = {
    rename: () => ({
      title: t("Rename {organization}", { organization }),
      description: t("People see the name on invitations and invoices."),
      status: busy ? t("Saving…") : "",
      actions: (
        <>
          {cancelButton(t("Cancel"))}
          <Button
            blocked={busy || !online}
            busy={busy}
            busyLabel={t("Saving…")}
            form="rename-form"
            size="lg"
            type="submit"
            variant="primary"
          >
            {failed ? t("Try again") : t("Save name")}
          </Button>
        </>
      ),
      children: (
        <form
          className="form"
          id="rename-form"
          noValidate
          onSubmit={(event) => {
            event.preventDefault();
            rename();
          }}
        >
          {dropped(
            t("The name wasn't saved"),
            t("It's still called {name}.", { name: organization }),
          )}
          <Input
            data-autofocus
            error={error}
            id="organization-name"
            label={t("Name")}
            maxLength={MAX_NAME}
            onChange={(event) => {
              setName(event.target.value);
              setError("");
            }}
            readOnly={busy}
            value={name}
          />
        </form>
      ),
    }),
    "needs-owner": () => ({
      title: t("{organization} needs an owner", { organization }),
      description: t(
        "You're the only one, so you can't leave yet. Make someone else the owner first, or close {organization}.",
        { organization },
      ),
      actions: (
        <>
          {cancelButton(t("Cancel"), true)}
          <Button
            onClick={() => {
              clear();
              setStep("transfer");
            }}
            size="lg"
            variant="primary"
          >
            {t("Choose a new owner")}
          </Button>
        </>
      ),
      children: (
        <Facts
          rows={[
            [
              t("People"),
              admin
                ? t("{count}, with {name} as Admin", {
                    count: number(people.length),
                    name: admin.name,
                  })
                : number(people.length),
            ],
            [t("Active keys"), keysText],
          ]}
        />
      ),
    }),
    transfer: () => ({
      title: t("Choose a new owner"),
      description: t(
        "They become responsible for billing, terms and people. Nothing changes until they accept.",
      ),
      status: busy ? t("Sending…") : "",
      actions: (
        <>
          {cancelButton(t("Cancel"))}
          <Button
            blocked={busy || !online}
            busy={busy}
            busyLabel={t("Sending…")}
            onClick={send}
            size="lg"
            variant="primary"
          >
            {failed ? t("Try again") : t("Send request")}
          </Button>
        </>
      ),
      children: (
        <>
          {dropped(t("Your request wasn't sent"), t("Nothing changed."))}
          <Field error={error} id="new-owner" label={t("New owner")}>
            <OptionSelect
              aria-describedby={error ? "new-owner-hint" : undefined}
              aria-invalid={error ? true : undefined}
              disabled={busy}
              id="new-owner"
              onChange={(next) => {
                setTo(next);
                setError("");
              }}
              options={others.map((person) => ({
                value: person.email,
                label: person.name,
                detail: roleName(person.role, text),
              }))}
              placeholder={t("Choose a person")}
              value={to}
              variant="field"
            />
          </Field>
          <Choices
            disabled={busy}
            hint={
              {
                admin: t(
                  "Admins can do everything except transfer or close {organization}.",
                  { organization },
                ),
                developer: t(
                  "Developers can create keys and see usage and requests.",
                ),
                leave: t(
                  "You lose access once they accept. They manage your keys from then on.",
                ),
              }[becomes]
            }
            label={t("Your role afterwards")}
            onChange={setBecomes}
            options={[
              { value: "admin", label: t("Admin") },
              { value: "developer", label: t("Developer") },
              {
                value: "leave",
                label: t("Leave {organization}", { organization }),
              },
            ]}
            value={becomes}
          />
          <p className="text-secondary text-text-secondary">
            {t("If they don't answer by {date}, the request ends.", {
              date: monthDay(now + TRANSFER_DAYS * DAY_MS),
            })}
          </p>
        </>
      ),
    }),
    cancel: () => ({
      title: t("Cancel this request?"),
      description: t("{name} can no longer accept it. You stay the owner.", {
        name: transfer?.person.name ?? "",
      }),
      size: "small",
      status: busy ? t("Canceling…") : "",
      actions: (
        <>
          {cancelButton(t("Keep it"), true)}
          <Button
            blocked={busy || !online}
            busy={busy}
            busyLabel={t("Canceling…")}
            onClick={cancel}
            size="lg"
            variant="danger"
          >
            {failed ? t("Try again") : t("Cancel request")}
          </Button>
        </>
      ),
      children: dropped(
        t("The request wasn't canceled"),
        t("They can still accept it."),
      ),
    }),
    accept: () => ({
      title: t("Become the owner of {organization}", { organization }),
      description: t(
        "{name} asked you to take over. You'd be responsible for its billing, terms and people.",
        { name: owner.name },
      ),
      status: busy ? t("Saving…") : "",
      actions: (
        <>
          <Button
            blocked={busy || !online}
            busy={busy && declining}
            busyLabel={t("Decline")}
            onClick={decline}
            size="lg"
            variant="secondary"
          >
            {t("Decline")}
          </Button>
          <Button
            blocked={busy || !online}
            busy={busy && !declining}
            busyLabel={t("Become the owner")}
            onClick={accept}
            size="lg"
            variant="primary"
          >
            {t("Become the owner")}
          </Button>
        </>
      ),
      children: (
        <>
          {dropped(
            t("Your answer wasn't saved"),
            t("The request is still open."),
          )}
          <Facts
            rows={[
              [t("Credits left"), number(balance(state, now).paid)],
              [t("Active keys"), keysText],
              [t("People"), number(people.length)],
              transfer?.becomes === "leave"
                ? [owner.name, t("Leaves {organization}", { organization })]
                : [
                    t("{name} becomes", { name: owner.name }),
                    roleName(transfer?.becomes ?? "admin", text),
                  ],
            ]}
          />
          {transfer && (
            <p className="text-secondary text-text-secondary">
              {t(
                "The request ends on {date}. Nothing changes until you accept.",
                { date: monthDay(transfer.endsAt) },
              )}
            </p>
          )}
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
