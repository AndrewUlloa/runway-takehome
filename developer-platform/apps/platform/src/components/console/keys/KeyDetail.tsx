import { capitalize } from "@repo/shared/content/format";
import { ROUTES } from "@repo/shared/content/links";
import { localized, type Text, useText } from "@repo/shared/content/text";
import { lastUpdate, requestsOf } from "@repo/shared/sim/console/ledger";
import {
  type ApiKey,
  DAY_MS,
  keyNameError,
  MAX_KEY_NAME_LENGTH,
} from "@repo/shared/sim/keys";
import { isTeam, keeperOf, may, viewerOf } from "@repo/shared/sim/organization";
import { environmentName } from "@repo/shared/sim/settings";
import type { DemoState } from "@repo/shared/sim/store";
import { updateDemo } from "@repo/shared/sim/use-demo";
import { Alert } from "@repo/shared/ui/alert";
import { Badge } from "@repo/shared/ui/badge";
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
import {
  Ban,
  ChartColumn,
  ChevronLeft,
  Copy,
  Ellipsis,
  Pencil,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useOnline } from "../../playground/hooks";
import { Notice } from "../Notice";
import { Offline } from "../Offline";
import { useClock } from "../use-console";
import { setQuery } from "../use-query";

const REQUEST_MS = 900;
const HOUR_MS = 60 * 60 * 1000;
const HOURS = 6;
const EXPIRING_DAYS = 14;

/** The badge, and how many days are left. */
function statusOf(key: ApiKey, used: boolean, now: number, { t }: Text) {
  if (key.disabledAt !== null)
    return { tone: "neutral", label: t("Disabled") } as const;
  const left =
    key.expiresAt === null
      ? undefined
      : Math.ceil((key.expiresAt - now) / DAY_MS);
  if (left !== undefined && left <= 0)
    return { tone: "danger", label: t("Expired") } as const;
  if (left !== undefined && left <= EXPIRING_DAYS)
    return { tone: "warning", label: t("Expiring"), left } as const;
  return used
    ? ({ tone: "success", label: t("Active") } as const)
    : ({ tone: "neutral", label: t("Unused") } as const);
}

export const KeyDetail = localized(function KeyDetail({
  id,
  state,
}: {
  id: string;
  state: DemoState;
}) {
  const text = useText();
  const { t, to } = text;
  const title = useRef<HTMLHeadingElement>(null);
  useEffect(() => title.current?.focus(), []);
  const key = state.keys.find((one) => one.id === id);
  const back = (
    <button
      className="back"
      onClick={() => setQuery({ key: null }, true)}
      type="button"
    >
      <ChevronLeft aria-hidden size={16} strokeWidth={1.5} />
      {t("API keys")}
    </button>
  );
  if (key)
    return <KeyPage back={back} item={key} state={state} title={title} />;
  return (
    <div className="console-stack" data-one-key>
      <div>{back}</div>
      <section className="empty">
        <h1 ref={title} tabIndex={-1}>
          {t("We can't find this key")}
        </h1>
        <p>
          {t(
            "It may belong to another project, or the link may be incomplete.",
          )}
        </p>
        <div className="empty-actions">
          <ButtonLink href={to(ROUTES.keys)} size="lg" variant="secondary">
            {t("See all keys")}
          </ButtonLink>
        </div>
      </section>
    </div>
  );
});

type Open = "rename" | "disable";

function KeyPage({
  item,
  state,
  back,
  title,
}: {
  item: ApiKey;
  state: DemoState;
  back: React.ReactNode;
  title: React.RefObject<HTMLHeadingElement | null>;
}) {
  const text = useText();
  const { t, to, clock, count, day, number, sinceDay, ago, timeZone } = text;
  const now = useClock(30_000);
  const online = useOnline();
  const [open, setOpen] = useState<Open | null>(null);
  const [name, setName] = useState(item.name);
  const [nameError, setNameError] = useState("");
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const [done, setDone] = useState<"copied" | "renamed" | "disabled" | null>(
    null,
  );
  const more = useRef<HTMLButtonElement>(null);
  const notice = useRef<HTMLElement>(null);
  const failure = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (failed) failure.current?.focus();
  }, [failed]);

  const requests = requestsOf(state, state.projectId, now, 2).filter(
    ({ keyId }) => keyId === item.id,
  );
  const lastUsedAt = Math.max(item.lastUsedAt ?? 0, requests[0]?.sentAt ?? 0);
  const shown = statusOf(item, lastUsedAt > 0, now, text);
  const disabled = item.disabledAt !== null;
  const allowed = may(viewerOf(state), "keys");

  const last = lastUpdate(now);
  const hours = Array.from({ length: HOURS }, (_, index) => {
    const start = last - (index + 1) * HOUR_MS;
    return {
      start,
      made: requests.filter(
        ({ sentAt }) => sentAt >= start && sentAt < start + HOUR_MS,
      ).length,
    };
  });
  const most = Math.max(1, ...hours.map(({ made }) => made));
  const spent = requests
    .filter(({ sentAt, trial }) => !trial && sentAt >= now - DAY_MS)
    .reduce((sum, { charged }) => sum + charged, 0);

  const where = environmentName(state, state.projectId, item.environment, t);
  const facts = [
    [t("Environment"), where],
    ...(isTeam(state) ? [[t("Belongs to"), keeperOf(state, item)]] : []),
    item.disabledAt !== null
      ? [
          t("Disabled"),
          t("{day} at {time}, by you", {
            day: capitalize(sinceDay(item.disabledAt)),
            time: clock(item.disabledAt),
          }),
        ]
      : [
          t("Expires"),
          item.expiresAt === null
            ? t("No expiry")
            : `${day(item.expiresAt, true)}, ${sinceDay(item.expiresAt)}`,
        ],
    [t("Last used"), lastUsedAt ? capitalize(ago(lastUsedAt)) : t("Never")],
    [t("Created"), day(item.createdAt, true)],
    [t("Credits, last 24 hours"), number(spent)],
  ];

  const show = (next: Open) => {
    setName(item.name);
    setNameError("");
    setFailed(false);
    setDone(null);
    setOpen(next);
  };
  const close = () => {
    if (!busy) setOpen(null);
  };
  /** Changes the key after a moment, or says that it didn't work. */
  const save = (change: Partial<ApiKey>, after: typeof done) => {
    setBusy(true);
    setFailed(false);
    setTimeout(() => {
      setBusy(false);
      if (!navigator.onLine) {
        setFailed(true);
        return;
      }
      updateDemo((current) => ({
        ...current,
        keys: current.keys.map((one) =>
          one.id === item.id ? { ...one, ...change } : one,
        ),
      }));
      setDone(after);
      setOpen(null);
    }, REQUEST_MS);
  };
  const rename = () => {
    const others = state.keys.filter((one) => one.id !== item.id);
    const error = keyNameError(name, item.environment, others, t, where) ?? "";
    setNameError(error);
    if (error) document.getElementById("key-new-name")?.focus();
    else save({ name: name.trim() }, "renamed");
  };
  const replace = () =>
    setQuery({ key: null, create: "", replace: item.id }, true);
  const copyId = async () => {
    try {
      await navigator.clipboard.writeText(item.id);
      setDone("copied");
    } catch {
      setDone(null);
    }
  };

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
  const problem = (heading: string, body: string) =>
    failed && (
      <div className="outline-none" ref={failure} tabIndex={-1}>
        <Alert title={heading} tone="danger">
          {body}
        </Alert>
      </div>
    );

  const steps: Record<Open, () => DialogStep> = {
    rename: () => ({
      title: t("Rename key"),
      status: busy ? t("Saving…") : "",
      actions: (
        <>
          {cancel()}
          <Button
            busy={busy}
            form="rename-key"
            size="lg"
            type="submit"
            variant="primary"
          >
            {busy ? t("Saving…") : failed ? t("Try again") : t("Save name")}
          </Button>
        </>
      ),
      children: (
        <form
          className="form"
          id="rename-key"
          noValidate
          onSubmit={(event) => {
            event.preventDefault();
            if (!busy) rename();
          }}
        >
          {problem(
            t("The name wasn't changed"),
            t("The connection dropped. Your key still works."),
          )}
          <Input
            data-autofocus
            error={nameError}
            hint={t("Only the name changes. The key keeps working.")}
            id="key-new-name"
            label={t("Name")}
            maxLength={MAX_KEY_NAME_LENGTH}
            onChange={(event) => {
              setName(event.target.value);
              setNameError("");
            }}
            onFocus={(event) => event.target.select()}
            readOnly={busy}
            value={name}
          />
        </form>
      ),
    }),
    disable: () => ({
      title: t("Disable {name}?", { name: item.name }),
      description: t(
        "Every request that uses it will fail right away with a 401 error, including your own app's. You can't turn it back on.",
      ),
      size: "small",
      status: busy ? t("Disabling key…") : "",
      actions: (
        <>
          {cancel(true)}
          <Button
            busy={busy}
            onClick={() => save({ disabledAt: Date.now() }, "disabled")}
            size="lg"
            variant="danger"
          >
            {busy
              ? t("Disabling key…")
              : failed
                ? t("Try again")
                : t("Disable key")}
          </Button>
        </>
      ),
      children: failed ? (
        problem(
          t("The key wasn't disabled"),
          t("The connection dropped. {name} still works.", {
            name: item.name,
          }),
        )
      ) : (
        <p>
          {t("To avoid downtime, switch your app to a new key first.")}{" "}
          <button
            className="cursor-pointer font-medium underline underline-offset-2"
            disabled={busy}
            onClick={replace}
            type="button"
          >
            {t("Create a replacement key")}
          </button>
        </p>
      ),
    }),
  };

  const replaceButton = allowed && (
    <Button onClick={replace} size="page" variant="secondary">
      {t("Create a replacement key")}
    </Button>
  );
  const usageLink = `${to(ROUTES.usage)}?key=${encodeURIComponent(item.id)}`;

  return (
    <>
      {done === "disabled" ? (
        <Notice
          action={replaceButton}
          ref={notice}
          title={t("{name} is disabled", { name: item.name })}
          tone="success"
        >
          {t("Requests that use it now fail with a 401 error.")}
        </Notice>
      ) : (
        "left" in shown &&
        item.expiresAt !== null && (
          <Notice
            action={replaceButton}
            title={count(
              shown.left ?? 0,
              "{name} expires in {count} day",
              "{name} expires in {count} days",
              { name: item.name },
            )}
            tone="warning"
          >
            {t(
              "It stops working on {date}. Switch your app to a replacement key before then.",
              { date: day(item.expiresAt, true) },
            )}
          </Notice>
        )
      )}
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
              <Ellipsis aria-hidden size={16} strokeWidth={1.5} />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => location.assign(usageLink)}>
                <ChartColumn aria-hidden size={16} strokeWidth={1.5} />
                {t("See usage")}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={copyId}>
                <Copy aria-hidden size={16} strokeWidth={1.5} />
                {t("Copy key ID")}
              </DropdownMenuItem>
              {allowed && (
                <>
                  <DropdownMenuItem
                    disabled={!online}
                    onClick={() => show("rename")}
                  >
                    <Pencil aria-hidden size={16} strokeWidth={1.5} />
                    {t("Rename")}
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    disabled={!online}
                    onClick={() => show("disable")}
                    variant="destructive"
                  >
                    <Ban aria-hidden size={16} strokeWidth={1.5} />
                    {t("Disable")}
                  </DropdownMenuItem>
                </>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>
      <p className="visually-hidden" role="status">
        {done === "copied"
          ? t("Key ID copied")
          : done === "renamed"
            ? t("Name saved")
            : ""}
      </p>
      <div className="key-body">
        <section aria-labelledby="key-hours" className="key-section" data-hours>
          <div>
            <h2 id="key-hours">{t("Requests by hour")}</h2>
            <p className="row-body">
              {t("Hours start at the time shown, {zone}.", {
                zone: timeZone(),
              })}
            </p>
          </div>
          <table aria-labelledby="key-hours" className="key-hours">
            <thead className="visually-hidden">
              <tr>
                <th scope="col">{t("Hour")}</th>
                <td />
                <th scope="col">{t("Requests")}</th>
              </tr>
            </thead>
            <tbody>
              {hours.map(({ start, made }) => (
                <tr key={start}>
                  <th scope="row">{clock(start)}</th>
                  <td aria-hidden>
                    <span style={{ width: `${(made / most) * 100}%` }} />
                  </td>
                  <td>{number(made)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <ButtonLink href={usageLink} size="page" variant="secondary">
            {t("See usage")}
          </ButtonLink>
        </section>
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
      <Dialog
        {...steps[open ?? "rename"]()}
        keepOpenOutside={busy}
        onClose={close}
        open={open !== null}
        returnTo={() => notice.current ?? more.current}
      />
    </>
  );
}
