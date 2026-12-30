"use client";

import { ROUTES } from "@repo/shared/content/links";
import { localized, useText, type Words } from "@repo/shared/content/text";
import {
  addDays,
  capUse,
  lastUpdate,
  requestsOf,
} from "@repo/shared/sim/console/ledger";
import { lastDays } from "@repo/shared/sim/console/usage";
import { DAY_MS } from "@repo/shared/sim/keys";
import { may, viewerOf } from "@repo/shared/sim/organization";
import { projectsOf } from "@repo/shared/sim/projects";
import { changeSettings, settingsOf } from "@repo/shared/sim/settings";
import { updateDemo } from "@repo/shared/sim/use-demo";
import { Button, ButtonLink } from "@repo/shared/ui/button";
import { Dialog, type DialogStep } from "@repo/shared/ui/dialog";
import { Input } from "@repo/shared/ui/field";
import { useRef, useState } from "react";
import { useOnline } from "../../playground/hooks";
import { Loading } from "../Message";
import { Notice } from "../Notice";
import { Offline } from "../Offline";
import { RoleNote } from "../RoleNote";
import { usePeople } from "../team/People";
import { type Console, useClock, useConsole } from "../use-console";
import { CapSection } from "./CapSection";
import { EnvironmentsSection } from "./EnvironmentsSection";
import { NameSection } from "./NameSection";
import { Failure, useSave } from "./use-save";

const PACE_DAYS = 7;
const NEAR = 0.8;

export const ProjectSettings = localized(function ProjectSettings({
  teamWords,
}: {
  teamWords?: Words;
}) {
  const { t } = useText();
  const view = useConsole();
  return view ? (
    <SettingsPage key={view.project.id} {...view} teamWords={teamWords} />
  ) : (
    <Loading label={t("Loading settings")} />
  );
});

function SettingsPage({
  state,
  project,
  keys,
  teamWords,
}: Console & { teamWords?: Words }) {
  const { t, to, count, ago, monthDay } = useText();
  const clock = useClock(10_000);
  const online = useOnline();
  const [step, setStep] = useState<"archive" | "restore">("archive");
  const [open, setOpen] = useState(false);
  const [typed, setTyped] = useState("");
  const [restored, setRestored] = useState(false);
  const notice = useRef<HTMLElement>(null);
  const { busy, failed, failure, save, clear } = useSave();
  const { id, name } = project;
  const allowed = may(viewerOf(state), "projects");
  const capper = may(viewerOf(state), "credits");
  const people = usePeople(state, clock, teamWords);

  const { caps, archivedAt } = settingsOf(state, id);
  const archived = archivedAt !== null;
  // A cap that was just saved counts right away.
  const now = Math.max(clock, caps.at(-1)?.at ?? 0);
  const use = capUse(state, id, now);
  const requests = requestsOf(state, id, now);
  const lastUsed = new Map(
    keys.flatMap((key) =>
      key.lastUsedAt === null ? [] : [[key.id, key.lastUsedAt]],
    ),
  );
  for (const { keyId, sentAt } of requests)
    if (sentAt > (lastUsed.get(keyId) ?? 0)) lastUsed.set(keyId, sentAt);

  // The same pace as the credits notice, for this project alone.
  const from = lastDays(PACE_DAYS, now).from;
  const perDay =
    requests
      .filter(
        ({ trial, sentAt }) =>
          !trial && sentAt >= from && sentAt < lastUpdate(now),
      )
      .reduce((sum, { charged }) => sum + charged, 0) / PACE_DAYS;
  const full =
    use.cap !== null && perDay > 0
      ? now + ((use.cap - use.used) / perDay) * DAY_MS
      : null;
  const reachedAt = full !== null && full < use.resetsAt ? full : null;
  const near = use.cap !== null && use.used >= use.cap * NEAR;

  const working = keys.filter(
    ({ disabledAt, expiresAt }) =>
      disabledAt === null && (expiresAt === null || expiresAt > now),
  );
  const usedToday = working.filter(
    (key) => (lastUsed.get(key.id) ?? 0) >= addDays(now, 0),
  ).length;

  const show = (next: typeof step) => {
    setStep(next);
    setTyped("");
    setRestored(false);
    clear();
    setOpen(true);
  };
  const close = () => {
    if (!busy) setOpen(false);
  };
  const matches = typed.trim() === name;
  const archive = () => {
    if (!matches || !online) return;
    save(() => {
      const at = Date.now();
      const own = new Set(keys.map((key) => key.id));
      updateDemo((current) => ({
        ...changeSettings(current, id, { archivedAt: at }),
        keys: current.keys.map((key) =>
          own.has(key.id) && key.disabledAt === null
            ? { ...key, disabledAt: at, disabledBy: viewerOf(current).name }
            : key,
        ),
      }));
      setOpen(false);
    });
  };
  const restore = () =>
    save(() => {
      updateDemo((current) =>
        changeSettings(current, id, { archivedAt: null }),
      );
      setRestored(true);
      setOpen(false);
    });

  const cancel = (
    <Button
      blocked={busy}
      data-autofocus
      onClick={close}
      size="lg"
      variant="secondary"
    >
      {t("Cancel")}
    </Button>
  );
  const steps: Record<typeof step, () => DialogStep> = {
    archive: () => ({
      title: t("Archive {project}?", { project: name }),
      status: busy ? t("Archiving…") : "",
      description:
        working.length === 0
          ? t("It has no working keys, so nothing stops working.")
          : `${
              usedToday === 0
                ? count(
                    working.length,
                    "{count} key still works.",
                    "{count} keys still work.",
                  )
                : count(
                    working.length,
                    "{count} key still works, and it was used today.",
                    usedToday === 1
                      ? "{count} keys still work, and 1 was used today."
                      : "{count} keys still work, and {used} were used today.",
                    { used: String(usedToday) },
                  )
            } ${t("Archiving turns off every key for good, so apps that use them stop getting results.")}`,
      actions: (
        <>
          {cancel}
          <Button
            blocked={busy || !matches || !online}
            busy={busy}
            form="archive-form"
            size="lg"
            type="submit"
            variant="danger"
          >
            {busy
              ? t("Archiving…")
              : failed
                ? t("Try again")
                : t("Archive project")}
          </Button>
        </>
      ),
      children: (
        <form
          className="form"
          id="archive-form"
          noValidate
          onSubmit={(event) => {
            event.preventDefault();
            if (!busy) archive();
          }}
        >
          {failed && (
            <Failure ref={failure} title={t("The project wasn't archived")}>
              {`${t("The connection dropped.")} ${t("Your keys still work.")}`}
            </Failure>
          )}
          {working.length > 0 && (
            <dl className="facts" data-boxed>
              {working.map((key) => {
                const used = lastUsed.get(key.id);
                return (
                  <div key={key.id}>
                    <dt>{key.name}</dt>
                    <dd>
                      {used
                        ? t("Used {time}", { time: ago(used) })
                        : t("Never used")}
                    </dd>
                  </div>
                );
              })}
            </dl>
          )}
          <Input
            hint={`${t("Tasks already running will finish.")} ${t("You can restore the project at any time, but you'll need to create new keys.")} ${t("Usage and saved creations are kept.")}`}
            id="archive-name"
            label={t("Type {project} to confirm", { project: name })}
            onChange={(event) => setTyped(event.target.value)}
            readOnly={busy}
            value={typed}
          />
        </form>
      ),
    }),
    restore: () => ({
      title: t("Restore {project}?", { project: name }),
      status: busy ? t("Restoring…") : "",
      description: `${t("The project, its settings and its history come back.")} ${t("Its old keys stay off, so you'll need to create new ones.")}`,
      size: "small",
      actions: (
        <>
          {cancel}
          <Button
            blocked={busy || !online}
            busy={busy}
            onClick={restore}
            size="lg"
            variant="primary"
          >
            {busy
              ? t("Restoring…")
              : failed
                ? t("Try again")
                : t("Restore project")}
          </Button>
        </>
      ),
      children: failed && (
        <Failure ref={failure} title={t("The project wasn't restored")}>
          {`${t("The connection dropped.")} ${t("It's still archived, and nothing was lost.")}`}
        </Failure>
      ),
    }),
  };

  return (
    <>
      {people.notice ? (
        people.notice
      ) : archived ? (
        <Notice
          action={
            allowed && (
              <Button
                blocked={!online}
                onClick={() => show("restore")}
                size="page"
                variant="secondary"
              >
                {t("Restore project")}
              </Button>
            )
          }
          ref={notice}
          title={t("{project} is archived", { project: name })}
          tone="neutral"
        >
          {t("Its keys are off for good.")}{" "}
          {t("Its usage and saved creations are still here.")}{" "}
          {t("You can restore the project at any time, then create new keys.")}
        </Notice>
      ) : restored ? (
        <Notice
          action={
            <ButtonLink
              href={`${to(ROUTES.keys)}?create`}
              size="page"
              variant="secondary"
            >
              {t("Create API key")}
            </ButtonLink>
          }
          ref={notice}
          title={t("{project} is restored", { project: name })}
          tone="success"
        >
          {t(
            "Its old keys stay off for good, so create a new key before you use it.",
          )}
        </Notice>
      ) : use.stoppedAt !== null ? (
        <Notice
          title={t("{project} has stopped because it reached its cap", {
            project: name,
          })}
          tone="danger"
        >
          {t("New requests with every key in this project are failing.")}{" "}
          {t(
            "Tasks already running will finish, and your other projects still work.",
          )}
        </Notice>
      ) : (
        near && (
          <Notice
            title={t("{project} has used {percent} of its monthly cap", {
              project: name,
              percent: `${Math.floor((use.used / (use.cap || 1)) * 100)}%`,
            })}
            tone="warning"
          >
            {reachedAt !== null &&
              `${t("At this pace it stops around {date}.", { date: monthDay(reachedAt) })} `}
            {t("Raise the cap, or wait for it to reset on {date}.", {
              date: monthDay(use.resetsAt),
            })}
          </Notice>
        )
      )}
      <Offline>
        {t("You can't change these settings until you're connected again.")}
      </Offline>
      <div className="console-head">
        <div>
          <h1>{t("Project settings")}</h1>
          <p>{t("These apply to {project} only.", { project: name })}</p>
          <RoleNote ability="projects" state={state}>
            {capper && !archived
              ? (people) =>
                  t(
                    "You can change the monthly cap here. {people} can change the rest.",
                    { people },
                  )
              : undefined}
          </RoleNote>
        </div>
      </div>
      <div className="settings">
        {!archived && (
          <CapSection
            allowed={capper}
            now={now}
            online={online}
            project={project}
            reachedAt={reachedAt}
            use={use}
          />
        )}
        <EnvironmentsSection
          allowed={allowed}
          archived={archived}
          keys={keys}
          lastUsed={lastUsed}
          online={online}
          project={project}
          state={state}
        />
        {allowed && (
          <NameSection
            archived={archived}
            online={online}
            project={project}
            projects={projectsOf(state)}
          />
        )}
        {people.section}
        {!archived && allowed && (
          <section aria-labelledby="archive-title" className="setting">
            <div>
              <h2 id="archive-title">{t("Archive project")}</h2>
              <p>
                {t("Turns off every key for good.")}{" "}
                {t("You can restore the project at any time.")}
              </p>
            </div>
            <div className="setting-actions">
              <Button
                blocked={!online}
                id="archive"
                onClick={() => show("archive")}
                size="page"
                variant="secondary"
              >
                {t("Archive project")}
              </Button>
            </div>
          </section>
        )}
        {people.account}
      </div>
      <Dialog
        {...steps[step]()}
        keepOpenOutside={busy}
        offline={!online}
        onClose={close}
        open={open}
        returnTo={() => notice.current ?? document.getElementById("archive")}
      />
    </>
  );
}
