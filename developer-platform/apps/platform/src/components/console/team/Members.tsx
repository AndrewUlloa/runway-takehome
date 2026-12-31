"use client";

import { capitalize } from "@repo/shared/content/format";
import { ROUTES } from "@repo/shared/content/links";
import { localized, type Text, useText } from "@repo/shared/content/text";
import { DAY_MS } from "@repo/shared/sim/keys";
import {
  firstName,
  isTeam,
  may,
  organizationOf,
  type Person,
  peopleOf,
  viewerOf,
  workingKeysOf,
} from "@repo/shared/sim/organization";
import { projectsOf } from "@repo/shared/sim/projects";
import { Button, ButtonLink } from "@repo/shared/ui/button";
import { buttonVariants } from "@repo/shared/ui/button-variants";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@repo/shared/ui/dropdown-menu";
import {
  Ellipsis,
  KeyRound,
  LogOut,
  Plus,
  RefreshCw,
  Trash2,
  Users,
} from "lucide-react";
import { useRef, useState } from "react";
import { useOnline } from "../../playground/hooks";
import { Loading, Message } from "../Message";
import { Notice } from "../Notice";
import { Offline } from "../Offline";
import { RoleNote } from "../RoleNote";
import { SampleButton } from "../SampleButton";
import { type Console, useClock, useConsole } from "../use-console";
import { setQuery, useQuery } from "../use-query";
import { MemberDialog, type MemberDone, type MemberStep } from "./MemberDialog";
import { projectsFor, roleName } from "./roles";
import { useInviting } from "./use-inviting";

const icon = { "aria-hidden": true, size: 16, strokeWidth: 1.5 } as const;

/** `?example=error` shows the page when its list can't load. */
export const Members = localized(function Members() {
  const { t, to } = useText();
  const view = useConsole();
  const example = useQuery().get("example");
  if (!view) return <Loading label={t("Loading members")} />;
  const team = isTeam(view.state);
  if (team && example !== "error") return <Team {...view} />;
  return (
    <>
      <div className="console-head">
        <div>
          <h1>{t("Members")}</h1>
        </div>
      </div>
      {team ? (
        <Message
          actions={
            <>
              <Button
                onClick={() => {
                  setQuery({ example: null });
                  document.getElementById("main")?.focus();
                }}
                size="lg"
                variant="primary"
              >
                <RefreshCw {...icon} />
                {t("Try again")}
              </Button>
              <ButtonLink href={to(ROUTES.status)} size="lg" variant="ghost">
                {t("View status")}
              </ButtonLink>
            </>
          }
          title={t("We couldn't load your members")}
        >
          {t("Nobody's access has changed.")}{" "}
          {t(
            "If it happens again, check the status page or contact support with request {id}.",
            { id: "8e30-1ba9" },
          )}
        </Message>
      ) : (
        <Message
          actions={
            <>
              <ButtonLink
                href={`${to(ROUTES.settings)}#people`}
                size="lg"
                variant="primary"
              >
                {t("Invite people")}
              </ButtonLink>
              <SampleButton state={view.state} />
            </>
          }
          title={t("You're the only person here")}
        >
          {t(
            "Members and roles appear once someone joins. You can also load the example organization, which has 6 people.",
          )}
        </Message>
      )}
    </>
  );
});

/** Such as "Yesterday". The last week goes by name, and older days by date. */
export function seenText({ seen }: Person, now: number, text: Text) {
  return seen < 7
    ? capitalize(text.sinceDay(now - seen * DAY_MS))
    : text.monthDay(now - seen * DAY_MS);
}

function Team({ state }: Console) {
  const text = useText();
  const { t, to, count, list } = text;
  const online = useOnline();
  const now = useClock(30_000);
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<MemberStep>("change");
  const [chosen, setChosen] = useState<Person | null>(null);
  /** A new number starts the dialog again with nothing left over. */
  const [visit, setVisit] = useState(0);
  const [done, setDone] = useState<MemberDone | null>(null);
  const changed = useRef(false);
  const notice = useRef<HTMLElement>(null);

  const { name: organization } = organizationOf(state);
  const people = peopleOf(state);
  const projects = projectsOf(state);
  const viewer = viewerOf(state);
  const manages = may(viewer, "people");
  const inviting = useInviting({ state, now, canInvite: manages });

  const show = (person: Person, next: MemberStep) => {
    changed.current = false;
    setDone(null);
    inviting.clear();
    setChosen(person);
    setVisit((current) => current + 1);
    setStep(next);
    setOpen(true);
  };
  const finish = (next: MemberDone) => {
    changed.current = true;
    if (next.what === "left") location.assign(to(ROUTES.left));
    else if (next.what === "review")
      location.assign(`${to(ROUTES.keys)}?review`);
    // With one person left, there are no team pages.
    else if (next.what === "removed" && people.length <= 2)
      location.assign(`${to(ROUTES.settings)}?alone`);
    else setDone(next);
    setOpen(false);
  };
  const invite = () => {
    setDone(null);
    inviting.invite("invite");
  };

  /** `inside` a sentence, it starts in lower case. */
  const access = (person: Person, inside = false) => {
    const own = projectsFor(person, projects);
    return person.projects === null
      ? inside
        ? t("all projects")
        : t("All projects")
      : own.length === 1
        ? t("{project} only", { project: own[0].name })
        : own.length === 0
          ? t("No projects")
          : count(own.length, "{count} project", "{count} projects");
  };

  const after =
    done && "email" in done
      ? people.find(({ email }) => email === done.email)
      : undefined;
  const first = done && "name" in done ? firstName(done.name) : "";
  const kept = after ? workingKeysOf(state, after.name).length : 0;
  const locked = after && viewer.email === after.email && !may(after, "people");

  const menu = (person: Person) => {
    const mine = person.email === viewer.email;
    if (!(mine || manages)) return null;
    // Only the owner hands the role over, so nobody else changes the owner.
    const editable = manages && (mine || person.role !== "owner");
    const owner = person.role === "owner";
    return (
      <DropdownMenu>
        <DropdownMenuTrigger
          aria-label={t("More actions for {name}", { name: person.name })}
          className={buttonVariants({ size: "page-icon" })}
          data-slot="button"
          disabled={!online}
          id={`more-${person.email}`}
        >
          <Ellipsis {...icon} />
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          {editable && (
            <DropdownMenuItem
              onClick={() => show(person, owner ? "only-owner" : "change")}
            >
              <Users {...icon} />
              {t("Change role or projects")}
            </DropdownMenuItem>
          )}
          <DropdownMenuItem
            render={
              // biome-ignore lint/a11y/useAnchorContent: the item fills it
              <a
                href={`${to(ROUTES.keys)}?person=${encodeURIComponent(person.name)}`}
              />
            }
          >
            <KeyRound {...icon} />
            {mine ? t("See your keys") : t("See their keys")}
          </DropdownMenuItem>
          {mine ? (
            <DropdownMenuItem
              onClick={() => show(person, owner ? "only-owner" : "leave")}
              variant="destructive"
            >
              <LogOut {...icon} />
              {t("Leave {organization}", { organization })}
            </DropdownMenuItem>
          ) : (
            editable && (
              <DropdownMenuItem
                onClick={() => show(person, "remove")}
                variant="destructive"
              >
                <Trash2 {...icon} />
                {t("Remove")}
              </DropdownMenuItem>
            )
          )}
        </DropdownMenuContent>
      </DropdownMenu>
    );
  };

  return (
    <>
      {done?.what === "role" && after ? (
        <Notice
          ref={notice}
          title={t("{name}'s role is now {role}", {
            name: after.name,
            role: roleName(after.role, text),
          })}
          tone="success"
        >
          {locked
            ? t("You can't change roles anymore.")
            : kept > 0 && !may(after, "keys")
              ? `${count(kept, "Their {count} key still works.", "Their {count} keys still work.")} ${t("An owner, admin or developer can change them.")}`
              : t("It works right away.")}
        </Notice>
      ) : done?.what === "projects" && after ? (
        <Notice
          ref={notice}
          title={t("{name}'s projects have changed", { name: after.name })}
          tone="success"
        >
          {after.projects === null
            ? t("{name} can use every project.", { name: first })
            : t("{name} can use {projects}.", {
                name: first,
                projects: list(
                  projectsFor(after, projects).map(({ name }) => name),
                ),
              })}
        </Notice>
      ) : done?.what === "removed" ? (
        <Notice
          ref={notice}
          title={t("{name} was removed", { name: done.name })}
          tone="success"
        >
          {t("{name} can't open {organization} anymore.", {
            name: first,
            organization,
          })}
        </Notice>
      ) : (
        inviting.notice
      )}
      <Offline>
        {t("You can't change anything until you're connected again.")}
      </Offline>
      <div className="console-head">
        <div>
          <h1>{t("Members")}</h1>
          <p>
            {t("People who can use {organization}, and what each one can do.", {
              organization,
            })}
          </p>
          <RoleNote ability="people" state={state}>
            {(people) =>
              t("{people} can invite people and change roles.", { people })
            }
          </RoleNote>
        </div>
        {manages && (
          <Button
            blocked={!online}
            className="max-md:w-full"
            id="invite"
            onClick={invite}
            size="page"
            variant={inviting.ended ? "secondary" : "primary"}
          >
            <Plus {...icon} />
            {t("Invite people")}
          </Button>
        )}
      </div>
      <table className="members">
        <caption className="visually-hidden">{t("Members")}</caption>
        <thead>
          <tr>
            <th scope="col">{t("Name")}</th>
            <th data-cell="role" scope="col">
              {t("Role")}
            </th>
            <th data-cell="projects" scope="col">
              {t("Projects")}
            </th>
            <th data-cell="seen" scope="col">
              {t("Last active")}
            </th>
            <th data-cell="more" scope="col">
              <span className="visually-hidden">{t("Actions")}</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {people.map((person) => {
            const mine = person.email === viewer.email;
            const role = roleName(person.role, text);
            return (
              <tr key={person.email}>
                <th scope="row">
                  <span aria-hidden className="avatar" data-size="lg">
                    {person.name.split(" ").map(([initial]) => initial)}
                  </span>
                  <span>
                    <span className="font-medium">
                      {mine
                        ? t("{name} (you)", { name: person.name })
                        : person.name}
                    </span>
                    <small>{person.email}</small>
                    <small className="text-text-primary md:hidden">
                      {`${role}, ${access(person, true)}`}
                    </small>
                  </span>
                </th>
                <td data-cell="role">{role}</td>
                <td data-cell="projects">{access(person)}</td>
                <td data-cell="seen">
                  {mine ? t("Active now") : seenText(person, now, text)}
                </td>
                <td data-cell="more">{menu(person)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <section aria-labelledby="invitations-title" className="setting">
        <h2
          className="outline-none"
          id="invitations-title"
          ref={inviting.heading}
          tabIndex={-1}
        >
          {t("Invitations")}
        </h2>
        {inviting.count > 0 ? (
          <ul className="console-rows">{inviting.rows}</ul>
        ) : (
          <p className="text-text-secondary">
            {t("No invitations are waiting.")}
          </p>
        )}
      </section>
      {inviting.dialog}
      {chosen && (
        <MemberDialog
          key={visit}
          onClose={() => setOpen(false)}
          onDone={finish}
          open={open}
          person={chosen}
          returnTo={() =>
            (changed.current ? notice.current : null) ??
            document.getElementById(`more-${chosen.email}`) ??
            document.getElementById("invite")
          }
          state={state}
          step={step}
        />
      )}
    </>
  );
}
