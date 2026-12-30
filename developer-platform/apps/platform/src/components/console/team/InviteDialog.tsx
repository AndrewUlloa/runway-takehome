import { useText } from "@repo/shared/content/text";
import {
  changeOrganization,
  type Invitation,
  type Organization,
  organizationOf,
  saveInvitation,
  viewerOf,
} from "@repo/shared/sim/organization";
import { currentProject, projectsOf } from "@repo/shared/sim/projects";
import type { DemoState } from "@repo/shared/sim/store";
import { updateDemo } from "@repo/shared/sim/use-demo";
import { Button } from "@repo/shared/ui/button";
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
import { useState } from "react";
import { useOnline } from "../../playground/hooks";
import { Failure, useSave } from "../settings/use-save";
import { type GivenRole, ROLES, roleName } from "./roles";

const MAX_NAME = 64;

export type InviteStep = "invite" | "withdraw";

/** Invites someone, or takes an invitation back. */
export function InviteDialog({
  state,
  solo,
  guest,
  invitation,
  step,
  open,
  onClose,
  onSent,
  onWithdrawn,
  returnTo,
}: {
  state: DemoState;
  /** Nobody else is here yet, so this also names the team. */
  solo: boolean;
  /** Who gets it. Nobody can type an address in this demo. */
  guest: Pick<Invitation, "name" | "email">;
  /** The one to withdraw. */
  invitation: Invitation | null;
  step: InviteStep;
  open: boolean;
  onClose: () => void;
  onSent: (id: string) => void;
  onWithdrawn: () => void;
  returnTo: () => HTMLElement | null;
}) {
  const text = useText();
  const { t } = text;
  const online = useOnline();
  const { busy, failed, failure, save } = useSave();
  const { name: current } = organizationOf(state);
  const [team, setTeam] = useState(current);
  const [role, setRole] = useState<GivenRole>(solo ? "developer" : "viewer");
  const projects = projectsOf(state);
  const [chosen, setChosen] = useState<readonly string[]>(
    solo ? projects.map(({ id }) => id) : [currentProject(state).id],
  );
  const [submitted, setSubmitted] = useState(false);

  const close = () => {
    if (!busy) onClose();
  };
  const nameError =
    submitted && solo && team.trim() === "" ? t("Enter a team name.") : "";
  const pick = !solo && role !== "admin" && projects.length > 1;
  const projectError =
    submitted && pick && chosen.length === 0
      ? t("Choose at least one project.")
      : "";

  const send = () => {
    setSubmitted(true);
    if (solo && team.trim() === "") {
      document.getElementById("team-name")?.focus();
      return;
    }
    if (pick && chosen.length === 0) {
      document.getElementById("invite-projects")?.focus();
      return;
    }
    save(() => {
      const id = crypto.randomUUID();
      updateDemo((before) => {
        const change: Partial<Organization> = saveInvitation(before, {
          ...guest,
          id,
          role,
          projects:
            !pick || chosen.length === projects.length ? null : [...chosen],
          by: viewerOf(before).name,
          sentAt: Date.now(),
          state: "open",
        });
        if (solo) change.name = team.trim();
        return changeOrganization(before, change, [
          { what: "invited", name: guest.email, role },
        ]);
      });
      onSent(id);
    });
  };
  const withdraw = () =>
    save(() => {
      if (!invitation) return;
      updateDemo((before) =>
        changeOrganization(
          before,
          saveInvitation(before, { ...invitation, state: "withdrawn" }),
          [{ what: "withdrew", name: invitation.email }],
        ),
      );
      onWithdrawn();
    });

  const hints: Record<GivenRole, string> = {
    admin: t("Can do everything except transfer or close the organization."),
    billing: t(
      "Can buy credits, set caps and see invoices. Can't create keys.",
    ),
    developer: t(
      "Can create keys and see usage and requests. Can't buy credits.",
    ),
    viewer: t(
      "Can see usage, performance and requests. Can't change anything.",
    ),
  };
  const details: Record<GivenRole, string> = {
    admin: t("Everything except closing"),
    billing: t("Credits, caps and invoices"),
    developer: t("Keys, usage and requests"),
    viewer: t("Looks, can't change"),
  };
  const roles = ROLES.map((value) => ({ value, label: roleName(value, text) }));
  const names = projects.filter(({ id }) => chosen.includes(id));

  const steps: Record<InviteStep, () => DialogStep> = {
    invite: () => ({
      title: t("Invite people"),
      description: t(
        "Each person logs in with their own account, and sees only what their role allows.",
      ),
      pinned: true,
      status: busy ? t("Sending…") : "",
      actions: (
        <>
          <Button blocked={busy} onClick={close} size="lg" variant="secondary">
            {t("Cancel")}
          </Button>
          <Button
            blocked={busy || !online}
            busy={busy}
            form="invite-form"
            size="lg"
            type="submit"
            variant="primary"
          >
            {busy
              ? t("Sending…")
              : failed
                ? t("Try again")
                : t("Send invitation")}
          </Button>
        </>
      ),
      children: (
        <form
          className="form"
          id="invite-form"
          noValidate
          onSubmit={(event) => {
            event.preventDefault();
            if (!busy && online) send();
          }}
        >
          {failed && (
            <Failure ref={failure} title={t("We couldn't send the invitation")}>
              {`${t("The connection dropped.")} ${t("Nothing was sent.")}`}
            </Failure>
          )}
          {solo && (
            <Input
              data-autofocus
              error={nameError}
              hint={t("People see it on invitations and invoices.")}
              id="team-name"
              label={t("Team name")}
              maxLength={MAX_NAME}
              onChange={(event) => setTeam(event.target.value)}
              readOnly={busy}
              value={team}
            />
          )}
          <Input
            hint={t(
              "A sample address. You can't type your own in this demo, and no email is sent.",
            )}
            id="invite-email"
            label={t("Email")}
            readOnly
            type="email"
            value={guest.email}
          />
          <Field hint={hints[role]} id="invite-role" label={t("Role")}>
            <Select
              disabled={busy}
              items={roles}
              onValueChange={(next) => {
                if (next) setRole(next);
              }}
              value={role}
            >
              <SelectTrigger
                aria-describedby="invite-role-hint"
                id="invite-role"
                variant="field"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {roles.map(({ value, label }) => (
                  <SelectItem key={value} value={value}>
                    <span className="flex items-center justify-between gap-4">
                      {label}
                      <span className="text-end font-normal text-secondary text-text-secondary">
                        {details[value]}
                      </span>
                    </span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
          {pick && (
            <Field
              error={projectError}
              hint={t("They can't see the other projects.")}
              id="invite-projects"
              label={t("Projects")}
            >
              <MultiCombobox
                chosen={t("{count} chosen", { count: String(chosen.length) })}
                describedBy="invite-projects-hint"
                disabled={busy}
                empty={(query) => t("No projects match “{query}”.", { query })}
                filled={chosen.length > 0}
                heading={t("Projects")}
                id="invite-projects"
                invalid={Boolean(projectError)}
                label={
                  chosen.length === projects.length
                    ? t("All projects")
                    : names.map(({ name }) => name).join(", ") ||
                      t("Choose projects")
                }
                onChange={setChosen}
                options={projects.map(({ id, name }) => ({
                  value: id,
                  label: name,
                }))}
                placeholder={t("Search projects")}
                values={chosen}
              />
            </Field>
          )}
        </form>
      ),
    }),
    withdraw: () => ({
      title: t("Withdraw this invitation?"),
      description: `${t("The link sent to {email} stops working.", { email: invitation?.email ?? "" })} ${t("You can invite them again at any time.")}`,
      size: "small",
      status: busy ? t("Withdrawing…") : "",
      actions: (
        <>
          <Button
            blocked={busy}
            data-autofocus
            onClick={close}
            size="lg"
            variant="secondary"
          >
            {t("Keep it")}
          </Button>
          <Button
            blocked={busy || !online}
            busy={busy}
            onClick={withdraw}
            size="lg"
            variant="danger"
          >
            {busy ? t("Withdrawing…") : failed ? t("Try again") : t("Withdraw")}
          </Button>
        </>
      ),
      children: failed && (
        <Failure ref={failure} title={t("The invitation wasn't withdrawn")}>
          {`${t("The connection dropped.")} ${t("Its link still works.")}`}
        </Failure>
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
