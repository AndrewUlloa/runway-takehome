import { capitalize } from "@repo/shared/content/format";
import { ROUTES } from "@repo/shared/content/links";
import { useText } from "@repo/shared/content/text";
import { capUse } from "@repo/shared/sim/console/ledger";
import {
  activityOf,
  type KeyExample,
  type ListExampleId,
} from "@repo/shared/sim/key-activity";
import { type ApiKey, isReported, isUnusual } from "@repo/shared/sim/keys";
import type { Capped } from "@repo/shared/sim/limits";
import { isTeam, keeperOf, may, viewerOf } from "@repo/shared/sim/organization";
import { FIRST_PROJECT } from "@repo/shared/sim/projects";
import {
  changeKey,
  daysUntil,
  dismissReport,
  keepLonger,
  longerUntil,
  rotationOf,
} from "@repo/shared/sim/rotation";
import { environmentName } from "@repo/shared/sim/settings";
import type { DemoState } from "@repo/shared/sim/store";
import { Badge } from "@repo/shared/ui/badge";
import { buttonVariants } from "@repo/shared/ui/button-variants";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@repo/shared/ui/dropdown-menu";
import {
  Ban,
  ChartColumn,
  Copy,
  Ellipsis,
  Pencil,
  RefreshCw,
} from "lucide-react";
import {
  type ReactNode,
  type RefObject,
  useEffect,
  useRef,
  useState,
} from "react";
import { useOnline } from "../../playground/hooks";
import type { Update } from "../billing/words";
import { CapDialog } from "../limits/CapDialog";
import { Offline } from "../Offline";
import { takeFlag } from "../use-account";
import { useClock } from "../use-console";
import { setQuery } from "../use-query";
import { DisableDialog } from "./DisableDialog";
import { ExpiryDialog } from "./ExpiryDialog";
import { KeyHours } from "./KeyHours";
import { KeyNotice, type News } from "./KeyNotice";
import { KeySettings } from "./KeySettings";
import { NameDialog } from "./NameDialog";
import { RotateDialog } from "./RotateDialog";
import { Switching } from "./Switching";
import { YourTraffic } from "./UnusualUse";
import { type Problem, useAnswer } from "./use-answer";
import { hasExpired, statusOf } from "./words";

type Kind = "rename" | "rotate" | "expiry" | "cap" | "disable" | "disable-old";

const icon = { "aria-hidden": true, size: 16, strokeWidth: 1.5 } as const;

export function KeyPage({
  item,
  state,
  update,
  example,
  first = example?.first,
  stay = null,
  back,
  title,
}: {
  item: ApiKey;
  state: DemoState;
  update: Update;
  /** Set when these aren't the visitor's own keys. */
  example?: KeyExample;
  /** What happens to the first try of a change. */
  first?: Problem;
  /** The example that the list keeps when a replacement is made there. */
  stay?: ListExampleId | null;
  back: ReactNode;
  title: RefObject<HTMLHeadingElement | null>;
}) {
  const text = useText();
  const { t, to, clock, day, number, sinceDay, ago } = text;
  const tick = useClock(30_000);
  const online = useOnline();
  const [opened, setOpened] = useState<{ kind: Kind; visit: number } | null>(
    null,
  );
  const [open, setOpen] = useState(false);
  const [news, setNews] = useState<News | null>(null);
  const [said, setSaid] = useState("");
  const longer = useAnswer();
  const more = useRef<HTMLButtonElement>(null);
  const notice = useRef<HTMLElement>(null);
  const report = useRef<HTMLElement>(null);
  const switching = useRef<HTMLHeadingElement>(null);
  const traffic = useRef<HTMLHeadingElement>(null);
  /** The button that opened the dialog. */
  const opener = useRef<HTMLElement | null>(null);

  /** The answer came while the page was open. */
  const waited = useRef(item.unanswered !== undefined);
  useEffect(() => {
    if (item.unanswered !== undefined) waited.current = true;
    else if (waited.current && item.disabledAt !== null) {
      waited.current = false;
      if (news) return;
      setNews({ kind: "disabled" });
      requestAnimationFrame(() => {
        // "Try again" can go away while it has the focus.
        if (document.activeElement === document.body) notice.current?.focus();
        else setSaid(t("{name} is disabled", { name: item.name }));
      });
    }
  }, [item, news, t]);

  // A change can be newer than the last tick.
  const now = Math.max(
    tick,
    item.rotation?.at ?? 0,
    item.rotation?.copiedAt ?? 0,
    item.caps?.at(-1)?.at ?? 0,
    news?.kind === "old-disabled" ? (item.rotation?.until ?? 0) : 0,
  );
  const projectId = item.projectId ?? FIRST_PROJECT;
  const activity = example?.activity ?? activityOf(state, item, now);
  const { lastUsedAt } = activity;
  const use = capUse(state, projectId, now, item.id);
  const made = example?.used[item.id];
  const capped: Capped = {
    id: item.id,
    projectId,
    keyId: item.id,
    name: item.name,
    project: "",
    use:
      made === undefined
        ? use
        : {
            ...use,
            used: made,
            stoppedAt: use.cap !== null && made >= use.cap ? now : null,
          },
  };
  const rotation = rotationOf(item, now);
  const shown = statusOf(
    item,
    {
      now,
      used: lastUsedAt > 0,
      capped: capped.use.stoppedAt !== null,
      rotating: rotation !== null,
    },
    text,
  );
  const disabled = item.disabledAt !== null;
  const expired = !disabled && hasExpired(item, now);
  const failing =
    expired && item.expiresAt !== null && lastUsedAt > item.expiresAt;
  const viewer = viewerOf(state);
  const allowed = may(viewer, "keys");
  const changes = allowed && !disabled && !expired;
  const caps = may(viewer, "credits") && !disabled && !expired;
  // While an app moves between two keys, a third would stop the first.
  const canRotate =
    changes && (rotation === null || rotation.copiedAt === null);

  const show = (kind: Kind) => {
    const from = document.activeElement;
    opener.current =
      from instanceof HTMLElement &&
      // Nothing has the focus when the dialog opens on arrival.
      from !== document.body &&
      from.closest("[role=menu]") === null
        ? from
        : null;
    setNews(null);
    setSaid("");
    setOpened((last) => ({ kind, visit: (last?.visit ?? 0) + 1 }));
    setOpen(true);
  };
  const close = () => setOpen(false);
  const done = (what: News | null) => {
    setNews(what);
    setOpen(false);
  };
  const returnTo = () =>
    notice.current ??
    (opener.current?.isConnected ? opener.current : null) ??
    more.current ??
    title.current;

  // The list and the emails link straight to rotating.
  // biome-ignore lint/correctness/useExhaustiveDependencies: only on arrival
  useEffect(() => {
    if (takeFlag("rotate") && canRotate) show("rotate");
  }, []);

  const copyId = async () => {
    try {
      await navigator.clipboard.writeText(item.id);
      setSaid(t("Key ID copied"));
    } catch {
      setSaid("");
    }
  };
  const keepOld = () =>
    longer.send(() => {
      update((current) => changeKey(current, item.id, keepLonger));
      setNews({ kind: "longer" });
    });

  const replace = allowed
    ? () =>
        setQuery(
          { key: null, example: stay, create: "", replace: item.id },
          true,
        )
    : undefined;
  const setExpected = (expected: boolean) =>
    update((current) =>
      changeKey(current, item.id, (key) => ({
        ...key,
        unusual: key.unusual && { ...key.unusual, expected },
      })),
    );
  const setDismissed = (dismissed: boolean) =>
    update((current) => dismissReport(current, item.id, dismissed));
  const undo = () => {
    const alarm = news?.kind === "false-alarm";
    if (alarm) setDismissed(false);
    else setExpected(false);
    setNews(null);
    // The button goes away with its message.
    requestAnimationFrame(() => (alarm ? report : traffic).current?.focus());
  };

  // A dialog moves focus to its message by itself. This one has no dialog.
  useEffect(() => {
    if (
      news?.kind === "longer" ||
      news?.kind === "expected" ||
      news?.kind === "false-alarm"
    )
      notice.current?.focus();
  }, [news]);

  const facts: [string, string][] = [
    [
      t("Environment"),
      environmentName(state, state.projectId, item.environment, t),
    ],
  ];
  if (isTeam(state)) facts.push([t("Belongs to"), keeperOf(state, item)]);
  const disabledOn = {
    day: capitalize(sinceDay(item.disabledAt ?? now)),
    time: clock(item.disabledAt ?? now),
  };
  if (item.disabledAt !== null)
    facts.push([
      t("Disabled"),
      item.leak
        ? t("{day}, {time}, by Runway", disabledOn)
        : t("{day} at {time}, by you", disabledOn),
    ]);
  facts.push(
    [
      failing ? t("Last tried") : t("Last used"),
      !lastUsedAt
        ? t("Never")
        : daysUntil(lastUsedAt, now) < -1
          ? day(lastUsedAt, true)
          : capitalize(ago(lastUsedAt)),
    ],
    [
      t("Created"),
      item.rotation
        ? t("{date}, by rotating", { date: day(item.createdAt, true) })
        : day(item.createdAt, true),
    ],
    [t("Credits, last 24 hours"), number(activity.spent)],
  );
  const usageLink = `${to(ROUTES.usage)}?key=${encodeURIComponent(item.id)}`;
  const act = (kind: Kind, when: boolean) =>
    when ? () => show(kind) : undefined;
  const dialog = { item, open, onClose: close, returnTo, update };

  return (
    <>
      <KeyNotice
        activity={activity}
        capped={capped}
        item={item}
        news={news}
        noticeRef={notice}
        now={now}
        onCap={act("cap", caps)}
        onExpiry={act("expiry", changes)}
        onConfirmed={() => {
          setNews({ kind: "disabled" });
          // The button goes away with its message.
          requestAnimationFrame(() => notice.current?.focus());
        }}
        onDisable={act("disable", changes)}
        onDismiss={() => {
          setDismissed(true);
          setNews({ kind: "false-alarm" });
        }}
        onReplace={replace}
        onUndo={undo}
        reportRef={report}
        state={state}
        update={update}
        online={online}
        onRotate={act("rotate", canRotate)}
      />
      <Offline>
        {t("You can't change this key until you're connected.")}
      </Offline>
      <div className="console-head" data-key>
        <div>
          {back}
          <div className="request-title">
            <h1 ref={title} tabIndex={-1}>
              {item.name}
            </h1>
            <Badge tone={shown.tone}>{shown.label}</Badge>
          </div>
          <p>
            <code>key_…{item.last4}</code>
          </p>
        </div>
        {!disabled && (
          <DropdownMenu>
            <DropdownMenuTrigger
              aria-label={t("More actions for {name}", { name: item.name })}
              className={buttonVariants({
                size: "page-icon",
                variant: "secondary",
              })}
              data-slot="button"
              ref={more}
            >
              <Ellipsis {...icon} />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => location.assign(usageLink)}>
                <ChartColumn {...icon} />
                {t("See usage")}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={copyId}>
                <Copy {...icon} />
                {t("Copy key ID")}
              </DropdownMenuItem>
              {allowed && (
                <>
                  <DropdownMenuItem
                    disabled={!online}
                    onClick={() => show("rename")}
                  >
                    <Pencil {...icon} />
                    {t("Rename")}
                  </DropdownMenuItem>
                  {canRotate && (
                    <DropdownMenuItem
                      disabled={!online}
                      onClick={() => show("rotate")}
                    >
                      <RefreshCw {...icon} />
                      {t("Rotate")}
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuItem
                    disabled={!online}
                    onClick={() => show("disable")}
                    variant="destructive"
                  >
                    <Ban {...icon} />
                    {t("Disable")}
                  </DropdownMenuItem>
                </>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>
      <p className="visually-hidden" role="status">
        {said}
      </p>
      {rotation && (
        <Switching
          activity={activity}
          blocked={!online}
          busy={longer.busy}
          from={example?.from}
          item={item}
          onDisable={act("disable-old", changes && rotation.copiedAt !== null)}
          onLonger={
            changes &&
            longerUntil(rotation) > rotation.until &&
            (activity.old.hour > 0 || rotation.copiedAt === null)
              ? keepOld
              : undefined
          }
          onRotate={act("rotate", changes && rotation.copiedAt === null)}
          problem={longer.problem !== null}
          problemRef={longer.failure}
          reported={isReported(item, now)}
          rotation={rotation}
          titleRef={switching}
        />
      )}
      {item.unusual &&
        isUnusual(item) &&
        item.unanswered === undefined &&
        !expired && (
          <YourTraffic
            onDisable={() => show("disable")}
            onExpected={() => {
              setExpected(true);
              setNews({ kind: "expected" });
            }}
            onReplace={changes ? replace : undefined}
            state={state}
            online={online}
            titleRef={traffic}
            unusual={item.unusual}
          />
        )}
      <div className="key-body">
        <KeyHours
          failing={failing}
          hours={activity.hours}
          href={usageLink}
          usual={isUnusual(item) ? item.unusual?.usual : undefined}
        />
        <div className="key-side">
          <KeySettings
            capped={capped}
            item={item}
            now={now}
            onCap={act("cap", caps)}
            onExpiry={act("expiry", changes)}
            onWarn={changes ? undo : undefined}
            online={online}
          />
          <section aria-labelledby="key-details" className="key-section">
            <h2 id="key-details">{t("Details")}</h2>
            <dl className="facts">
              {facts.map(([term, value]) => (
                <div key={term}>
                  <dt>{term}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </div>
      {opened?.kind === "rename" && (
        <NameDialog
          {...dialog}
          first={first === "failed" ? "failed" : undefined}
          key={opened.visit}
          onDone={() => {
            done(null);
            setSaid(t("Name saved"));
          }}
          state={state}
        />
      )}
      {opened?.kind === "rotate" && (
        <RotateDialog
          {...dialog}
          first={first}
          key={opened.visit}
          now={now}
          returnTo={() => switching.current ?? returnTo()}
          state={state}
        />
      )}
      {opened?.kind === "expiry" && (
        <ExpiryDialog
          {...dialog}
          first={first}
          key={opened.visit}
          now={now}
          onDone={() => done({ kind: "expiry" })}
          onRotate={() => show("rotate")}
          state={state}
        />
      )}
      {opened?.kind === "cap" && (
        <CapDialog
          capped={capped}
          key={opened.visit}
          now={now}
          onClose={close}
          onDone={done}
          open={open}
          returnTo={returnTo}
          update={update}
        />
      )}
      {(opened?.kind === "disable" || opened?.kind === "disable-old") && (
        <DisableDialog
          {...dialog}
          key={opened.visit}
          activity={activity}
          now={now}
          old={opened.kind === "disable-old"}
          onDone={() =>
            done({
              kind: opened.kind === "disable" ? "disabled" : "old-disabled",
            })
          }
          first={
            opened.kind === "disable" && item.unanswered === undefined
              ? first
              : undefined
          }
          onReplace={replace}
          shown={shown}
          onRotate={act("rotate", canRotate)}
        />
      )}
    </>
  );
}
