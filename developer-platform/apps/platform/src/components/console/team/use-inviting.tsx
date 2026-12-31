import { ROUTES } from "@repo/shared/content/links";
import { localized, useText, type Words } from "@repo/shared/content/text";
import { DAY_MS } from "@repo/shared/sim/keys";
import {
  changeOrganization,
  endOf,
  type Invitation,
  invitationsOf,
  nextGuest,
  saveInvitation,
} from "@repo/shared/sim/organization";
import { projectsOf } from "@repo/shared/sim/projects";
import type { DemoState } from "@repo/shared/sim/store";
import { updateDemo } from "@repo/shared/sim/use-demo";
import { Badge } from "@repo/shared/ui/badge";
import { Button, ButtonLink } from "@repo/shared/ui/button";
import { Clock } from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { useOnline } from "../../playground/hooks";
import { Notice } from "../Notice";
import { useQuery } from "../use-query";
import { InviteDialog, type InviteStep } from "./InviteDialog";
import { projectsFor, roleName } from "./roles";

const REQUEST_MS = 900;

/** Gives what is inside words of its own, when the page has others. */
const Speak = localized(({ children }: { children: ReactNode }) => children);

type Sent = { id: string; how: "new" | "again" };

/** Everything about invitations: the notice at the top of a page, the rows, and
 * the dialogs. Members uses it, and so do the settings of someone on their own.
 * `?example=ended` shows an invitation nobody answered. */
export function useInviting({
  state,
  now,
  solo = false,
  canInvite,
  words,
}: {
  state: DemoState;
  now: number;
  solo?: boolean;
  canInvite: boolean;
  words?: Words;
}) {
  const text = useText(words);
  const { t, to, count, list, monthDay } = text;
  const online = useOnline();
  const late = useQuery().get("example") === "ended";
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<InviteStep>("invite");
  const [chosen, setChosen] = useState<Invitation | null>(null);
  const [guest, setGuest] = useState(() => nextGuest(state));
  /** A new number starts the dialog again with nothing left over. */
  const [visit, setVisit] = useState(0);
  const [sent, setSent] = useState<Sent | null>(null);
  const [status, setStatus] = useState("");
  /** The row whose button is working. */
  const [busy, setBusy] = useState("");
  const [failed, setFailed] = useState(false);
  const opener = useRef("");
  const notice = useRef<HTMLElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const changed = useRef<"notice" | "list" | null>(null);

  const all = invitationsOf(state)
    .filter((one) => one.state === "open")
    .map((one) =>
      late && !one.again && one.sentAt > now - DAY_MS
        ? { ...one, sentAt: one.sentAt - 8 * DAY_MS }
        : one,
    );
  const over = all.filter((one) => endOf(one) <= now);
  const last = all.find(({ id }) => id === sent?.id);

  const show = (id: string, next: InviteStep, invitation?: Invitation) => {
    opener.current = id;
    changed.current = null;
    setStatus("");
    setFailed(false);
    setGuest(nextGuest(state));
    setChosen(invitation ?? null);
    setVisit((current) => current + 1);
    setStep(next);
    setOpen(true);
  };

  // A notice that is already open has new words, so it takes focus again.
  useEffect(() => {
    if (sent?.how === "again" || failed) notice.current?.focus();
  }, [sent, failed]);

  const work = (id: string, change: () => void) => {
    if (busy) return;
    setBusy(id);
    setFailed(false);
    setTimeout(() => {
      setBusy("");
      if (navigator.onLine) change();
      else setFailed(true);
    }, REQUEST_MS);
  };
  const again = (one: Invitation) =>
    work(one.id, () => {
      updateDemo((before) =>
        changeOrganization(
          before,
          saveInvitation(before, { ...one, sentAt: Date.now(), again: true }),
          [{ what: "invited", name: one.email, role: one.role }],
        ),
      );
      setSent({ id: one.id, how: "again" });
    });
  const forget = (one: Invitation) =>
    work(one.id, () => {
      updateDemo((before) =>
        changeOrganization(
          before,
          saveInvitation(before, { ...one, state: "withdrawn" }),
          [{ what: "withdrew", name: one.email }],
        ),
      );
      setSent(null);
      setStatus(t("The invitation was removed."));
      heading.current?.focus();
    });

  const wrap = (part: ReactNode) => <Speak words={words}>{part}</Speak>;

  const shownNotice = failed ? (
    <Notice
      ref={notice}
      title={t("The invitation wasn't changed")}
      tone="danger"
    >
      {t("The connection dropped.")} {t("Try again in a moment.")}
    </Notice>
  ) : sent && last ? (
    <Notice
      action={
        <ButtonLink
          href={`${to(ROUTES.join)}?invitation=${last.id}`}
          size="page"
          variant="secondary"
        >
          {t("Open the invitation")}
        </ButtonLink>
      }
      ref={notice}
      title={
        sent.how === "new" ? t("Invitation sent") : t("Invitation sent again")
      }
      tone="success"
    >
      {sent.how === "new"
        ? t("{email} has until {date} to join.", {
            email: last.email,
            date: monthDay(endOf(last)),
          })
        : t("The old link no longer works. The new one ends on {date}.", {
            date: monthDay(endOf(last)),
          })}{" "}
      {t("No email is sent in this demo, so open it from here.")}
    </Notice>
  ) : canInvite && over.length > 0 ? (
    <Notice
      quiet
      title={count(
        over.length,
        "{count} invitation ended",
        "{count} invitations ended",
      )}
      tone="warning"
    >
      {t("{people} didn't join within 7 days.", {
        people: list(over.map(({ email }) => email)),
      })}
    </Notice>
  ) : null;

  const rows = all.map((one) => {
    const ended = endOf(one) <= now;
    const projects = one.projects
      ? list(projectsFor(one, projectsOf(state)).map(({ name }) => name))
      : t("All projects");
    const role = roleName(one.role, text);
    return (
      <li className="invitation" key={one.id}>
        <div>
          <p className="row-title">
            <span className="font-medium">{one.email}</span>
            <Badge Icon={Clock} plain tone={ended ? "neutral" : "info"}>
              {ended ? t("Ended") : t("Waiting")}
            </Badge>
          </p>
          <p className="row-body">
            {solo
              ? `${role}. `
              : `${role}, ${projects}. ${t("Invited by {name}.", { name: one.by })} `}
            {ended
              ? t("Ended {date}", { date: monthDay(endOf(one)) })
              : t("Ends {date}", { date: monthDay(endOf(one)) })}
          </p>
        </div>
        {canInvite && (
          <div className="row-actions">
            <Button
              aria-label={t("Send again to {email}", { email: one.email })}
              blocked={!online || busy !== ""}
              busy={busy === one.id && !ended}
              busyLabel={ended ? undefined : t("Send again")}
              onClick={() => again(one)}
              size="page"
              variant={ended ? "primary" : "secondary"}
            >
              {t("Send again")}
            </Button>
            <Button
              aria-label={
                ended
                  ? t("Remove the invitation for {email}", {
                      email: one.email,
                    })
                  : t("Withdraw the invitation for {email}", {
                      email: one.email,
                    })
              }
              blocked={!online || busy !== ""}
              id={`withdraw-${one.id}`}
              onClick={() =>
                ended
                  ? forget(one)
                  : show(`withdraw-${one.id}`, "withdraw", one)
              }
              size="page"
            >
              {ended ? t("Remove") : t("Withdraw")}
            </Button>
          </div>
        )}
      </li>
    );
  });

  return {
    count: all.length,
    ended: over.length > 0,
    heading,
    rows,
    /** Null leaves room for a notice of the page's own. */
    notice: shownNotice && wrap(shownNotice),
    /** Hides what the last action said. */
    clear: () => {
      setSent(null);
      setFailed(false);
    },
    invite: (opener: string) => show(opener, "invite"),
    dialog: wrap(
      <>
        <p className="visually-hidden" role="status">
          {status}
        </p>
        <InviteDialog
          guest={guest}
          invitation={chosen}
          key={visit}
          onClose={() => setOpen(false)}
          onSent={(id) => {
            changed.current = "notice";
            setSent({ id, how: "new" });
            setOpen(false);
          }}
          onWithdrawn={() => {
            changed.current = "list";
            setSent(null);
            setStatus(t("The invitation was withdrawn."));
            setOpen(false);
          }}
          open={open}
          returnTo={() =>
            (changed.current === "notice" ? notice.current : null) ??
            (changed.current === "list" ? heading.current : null) ??
            document.getElementById(opener.current) ??
            heading.current
          }
          solo={solo}
          state={state}
          step={step}
        />
      </>,
    ),
  };
}
