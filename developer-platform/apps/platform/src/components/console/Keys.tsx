"use client";

import { CodeBlock } from "@repo/shared/CodeBlock";
import { ROUTES } from "@repo/shared/content/links";
import { localized, useText } from "@repo/shared/content/text";
import { lastUpdate } from "@repo/shared/sim/console/ledger";
import {
  activityOf,
  type KeyExample,
  type ListExampleId,
  spentByKey,
} from "@repo/shared/sim/key-activity";
import {
  type ApiKey,
  createKey,
  DAY_MS,
  type Environment,
  isReported,
  isUnusual,
  keyNameError,
  MAX_KEY_NAME_LENGTH,
} from "@repo/shared/sim/keys";
import { cappedOf } from "@repo/shared/sim/limits";
import {
  keeperOf,
  leavers,
  may,
  viewerOf,
} from "@repo/shared/sim/organization";
import { API_BASE_URL, API_VERSION } from "@repo/shared/sim/request";
import {
  changeKey,
  dismissReport,
  latestExpiry,
} from "@repo/shared/sim/rotation";
import {
  environmentName,
  environmentsOf,
  isArchived,
} from "@repo/shared/sim/settings";
import { balance, type DemoState, needsTerms } from "@repo/shared/sim/store";
import { updateDemo } from "@repo/shared/sim/use-demo";
import { Alert } from "@repo/shared/ui/alert";
import { Badge } from "@repo/shared/ui/badge";
import { Button, ButtonLink } from "@repo/shared/ui/button";
import { Choices } from "@repo/shared/ui/choices";
import { Dialog, type DialogStep } from "@repo/shared/ui/dialog";
import { Input } from "@repo/shared/ui/field";
import { CircleCheck, Plus } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useOnline } from "../playground/hooks";
import { termsStep } from "../terms";
import type { Update } from "./billing/words";
import { DisableDialog } from "./keys/DisableDialog";
import { ExpiryFields, useExpiry } from "./keys/Expiry";
import { KeyFilters, matches } from "./keys/KeyFilters";
import { canRotate } from "./keys/KeyMenu";
import { describe, KeyTable } from "./keys/KeyTable";
import { Leaked } from "./keys/Leaked";
import { FalseAlarm, MayBeLeaked } from "./keys/MayBeLeaked";
import { NameDialog } from "./keys/NameDialog";
import { Secret } from "./keys/Secret";
import { Unanswered } from "./keys/Unanswered";
import { UnusualNotice } from "./keys/UnusualUse";
import { KEY_STATUSES, NEEDS_ATTENTION } from "./keys/words";
import { Message } from "./Message";
import { Offline } from "./Offline";
import { RoleNote } from "./RoleNote";
import {
  takeFlag,
  takeParam,
  useAccount,
  useWholeAccount,
} from "./use-account";
import { openInPlace, setQuery, useEnvironment, useQuery } from "./use-query";

const REQUEST_MS = 900;
const DEFAULT_NAME = "Local development";

const CHECK_REQUEST = `curl ${API_BASE_URL}/v1/organization \\
  -H "Authorization: Bearer $RUNWAYML_API_SECRET" \\
  -H "X-Runway-Version: ${API_VERSION}"`;

type Step = "terms" | "form" | "copy" | "leave" | "check";

export const Keys = localized(function Keys() {
  const state = useAccount();
  const whole = useWholeAccount();
  return (
    state &&
    whole && (
      <KeysPage
        // The notice about them has the main button.
        left={may(viewerOf(whole), "keys") && leavers(whole).length > 0}
        state={state}
        update={updateDemo}
      />
    )
  );
});

export function KeysPage({
  state,
  update,
  left = false,
  example,
}: {
  state: DemoState;
  update: Update;
  /** Someone left, and their keys still work. */
  left?: boolean;
  /** Set when these aren't the visitor's own keys. */
  example?: KeyExample & { id: ListExampleId };
}) {
  const text = useText();
  const { lang, t, to, ago, count, clock, credits, day, number, timeZone } =
    text;
  const online = useOnline();
  const [step, setStep] = useState<Step | null>(null);
  const [agreed, setAgreed] = useState(false);
  const [name, setName] = useState(DEFAULT_NAME);
  const [environment, setEnvironment] = useState<Environment>("development");
  const expiry = useExpiry("never", latestExpiry(state, Date.now()));
  const [submitted, setSubmitted] = useState(false);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const [copied, setCopied] = useState(false);
  /** The key that was just made. */
  const [key, setKey] = useState<ApiKey | null>(null);
  /** Kept in memory while the modal is open, and never saved. */
  const [secret, setSecret] = useState("");
  /** Where "Close anyway" goes when the key hasn't been copied. */
  const next = useRef<string>(undefined);
  /** The id of the button that opened the modal. */
  const opener = useRef("create-key");
  /** The key that the new one replaces. */
  const replacing = useRef<string>(undefined);

  /** Says which key was just disabled, and takes focus from the modal. */
  const [disabled, setDisabled] = useState<ApiKey | null>(null);
  /** The key in the dialog that disables it. */
  const [stopping, setStopping] = useState<{
    item: ApiKey;
    open: boolean;
    visit: number;
  }>();
  /** The key in the dialog that renames it. */
  const [naming, setNaming] = useState<{
    item: ApiKey;
    open: boolean;
    visit: number;
  }>();
  const notice = useRef<HTMLElement>(null);
  /** A possible leak that someone just called a false alarm. */
  const [dismissed, setDismissed] = useState<ApiKey | null>(null);
  const report = useRef<HTMLElement>(null);

  const { keys } = state;
  const only = useEnvironment();
  const allowed = may(viewerOf(state), "keys");
  const query = useQuery();
  const person = query.get("person");
  const status = KEY_STATUSES.find((name) => name === query.get("status"));
  const [search, setSearch] = useState("");
  /** Changes when the filters are cleared, which closes the search. */
  const [cleared, setCleared] = useState(0);
  const now = Date.now();
  const stopped = new Set(
    cappedOf(state, now)
      .filter(({ use }) => use.stoppedAt !== null)
      .map(({ id }) => id),
  );
  const read = (item: ApiKey) => describe(item, stopped.has(item.id), text);
  const listed = keys.filter(
    (item) =>
      (!only || item.environment === only) &&
      (!person || keeperOf(state, item) === person) &&
      (!status || read(item).status === status) &&
      matches(item, search),
  );
  /** A key was last used longer ago than Runway's real list looks back. */
  const beyond = listed.some(
    ({ lastUsedAt }) => lastUsedAt && now - lastUsedAt > 30 * DAY_MS,
  );
  const attention = keys.filter(
    (item) =>
      NEEDS_ATTENTION.includes(read(item).status) ||
      (item.leak && !item.leak.settled),
  ).length;
  const filtered = Boolean(only || person || status || search.trim());
  const found = !filtered
    ? attention > 0
      ? `${count(keys.length, "{count} key.", "{count} keys.")} ${count(attention, "{count} needs attention", "{count} need attention")}`
      : count(keys.length, "{count} key", "{count} keys")
    : listed.length === 0
      ? t("No keys match")
      : count(
          listed.length,
          "{count} of {total} keys matches",
          "{count} of {total} keys match",
          { total: number(keys.length) },
        );
  const spent = spentByKey(state, state.projectId, now);
  if (example) spent.set(example.keyId, example.activity.spent);
  const leaked = keys.find(({ leak }) => leak && !leak.settled);
  const unusual = keys.find(isUnusual);
  const reported = keys.find((item) => isReported(item, now));
  const unanswered = keys.find((item) => item.unanswered !== undefined);
  const waited = useRef<string>(undefined);
  /** Read out when an answer comes by itself. */
  const [said, setSaid] = useState("");
  useEffect(() => {
    if (unanswered) waited.current = unanswered.id;
    else if (waited.current) {
      // The answer came.
      const id = waited.current;
      waited.current = undefined;
      const item = keys.find((one) => one.id === id);
      if (disabled || !item || item.disabledAt === null) return;
      setDisabled(item);
      requestAnimationFrame(() => {
        // "Try again" can go away while it has the focus.
        if (document.activeElement === document.body) notice.current?.focus();
        else setSaid(t("{name} is disabled", { name: item.name }));
      });
    }
  }, [unanswered, keys, disabled, t]);
  const usable = keys.some(({ disabledAt }) => disabledAt === null);
  const paid = balance(state).paid;

  const nameOf = (id: string) => environmentName(state, state.projectId, id, t);
  /** Only when one filter is on, so it's clear which. */
  const on = [only, person, status, search.trim()].filter(Boolean).length;
  const why =
    on !== 1
      ? ""
      : person
        ? t("No keys here belong to {name}.", { name: person })
        : only
          ? t("No keys use {environment}.", { environment: nameOf(only) })
          : status
            ? ""
            : t("No key has “{query}” in its name or ending.", {
                query: search.trim(),
              });
  const environments = environmentsOf(state, state.projectId, t);

  const stop = (item: ApiKey, from: string) => {
    opener.current = from;
    setDisabled(null);
    setStopping((last) => ({
      item,
      open: true,
      visit: (last?.visit ?? 0) + 1,
    }));
  };

  const rename = (item: ApiKey) => {
    setSaid("");
    setNaming((last) => ({ item, open: true, visit: (last?.visit ?? 0) + 1 }));
  };

  /** A replacement starts from the old key's settings. */
  const open = (from?: ApiKey, button = "create-key") => {
    // The usual first choice, unless this project removed it.
    const wanted = from?.environment ?? "development";
    const where = environments.some(({ id }) => id === wanted)
      ? wanted
      : "production";
    const names = from ? [from.name, `${from.name} 2`] : [DEFAULT_NAME];
    opener.current = button;
    replacing.current = from?.id;
    setName(names.find((one) => !keyNameError(one, where, keys)) ?? "");
    setEnvironment(where);
    expiry.reset("never");
    setAgreed(false);
    setSubmitted(false);
    setFailed(false);
    setCopied(false);
    setStep(needsTerms(state) ? "terms" : "form");
  };

  // biome-ignore lint/correctness/useExhaustiveDependencies: only on arrival
  useEffect(() => {
    const replaced = takeParam("replace");
    if (takeFlag("create") && allowed && !isArchived(state, state.projectId))
      open(keys.find(({ id }) => id === replaced));
  }, []);

  const finish = () => {
    setSecret("");
    setStep(null);
    if (next.current) location.assign(next.current);
    next.current = undefined;
  };

  /** Asks once before a key nobody copied is lost. */
  const leave = (href?: string) => {
    next.current = href;
    if (copied) finish();
    else setStep("leave");
  };

  const close = () => {
    if (busy) return;
    if (step === "copy" || step === "check") leave();
    else if (step === "leave") setStep("copy");
    else setStep(null);
  };

  const nameError =
    keyNameError(name, environment, keys, t, nameOf(environment)) ?? "";

  const create = () => {
    setSubmitted(true);
    setFailed(false);
    if (nameError || expiry.value === undefined) {
      document.getElementById(nameError ? "key-name" : "key-date")?.focus();
      return;
    }
    setBusy(true);
    setTimeout(() => {
      setBusy(false);
      if (!navigator.onLine) {
        setFailed(true);
        return;
      }
      const expiresAt = expiry.value ?? null;
      const made = createKey({ name, environment, expiresAt }, keys);
      update((current) => ({
        ...current,
        keys: [
          made.key,
          ...current.keys.map((item) =>
            item.id === replacing.current
              ? {
                  ...item,
                  leak: item.leak && { ...item.leak, settled: true },
                  unusual: item.unusual && { ...item.unusual, replaced: true },
                }
              : item,
          ),
        ],
      }));
      // The list shows the new key when the modal closes.
      if (only && only !== environment) setQuery({ environment: null });
      setDisabled(null);
      setKey(made.key);
      setSecret(made.secret);
      setStep("copy");
    }, REQUEST_MS);
  };

  const check = () => {
    setBusy(true);
    setTimeout(() => {
      setBusy(false);
      setFailed(!navigator.onLine);
      if (navigator.onLine) {
        update((current) => ({
          ...current,
          keys: current.keys.map((item) =>
            item.id === key?.id ? { ...item, lastUsedAt: Date.now() } : item,
          ),
        }));
      }
      setStep("check");
    }, REQUEST_MS);
  };

  const later = (
    <Button
      size="lg"
      blocked={busy}
      onClick={() => leave()}
      variant="secondary"
    >
      {t("Do this later")}
    </Button>
  );
  const requestBlock = (
    <CodeBlock
      code={CHECK_REQUEST}
      copyLabel={t("Copy cURL")}
      copyText={t("Copy cURL")}
      language="curl"
      title={t("Request")}
      wrap
    />
  );

  const returnTo = () =>
    notice.current ??
    document.getElementById(opener.current) ??
    document.getElementById("create-key");

  const steps: Record<Step, () => DialogStep> = {
    terms: () =>
      termsStep({
        text,
        title: t("Before your first key"),
        agreed,
        setAgreed,
        onAgree: () => setStep("form"),
        onDecline: close,
      }),
    form: () => ({
      title: t("Create API key"),
      saysOffline: true,
      pinned: expiry.choice === "date",
      actions: (
        <>
          <Button size="lg" blocked={busy} onClick={close} variant="secondary">
            {t("Cancel")}
          </Button>
          <Button
            size="lg"
            blocked={busy || !online}
            busy={busy}
            form="key-form"
            type="submit"
            variant="primary"
          >
            {busy
              ? t("Creating key…")
              : failed
                ? t("Try again")
                : t("Create key")}
          </Button>
        </>
      ),
      children: (
        <form
          className="form"
          id="key-form"
          noValidate
          onSubmit={(event) => {
            event.preventDefault();
            if (!busy && online) create();
          }}
        >
          {failed && online && (
            <Alert live title={t("The key wasn't created")} tone="danger">
              {t(
                "The connection dropped. Your choices are still here, so you can try again.",
              )}
            </Alert>
          )}
          <Offline>
            {t("Your choices are still here. Reconnect to create the key.")}
          </Offline>
          <Input
            data-autofocus
            error={submitted ? nameError : ""}
            hint={t("Name it after the app or machine that will use it.")}
            id="key-name"
            label={t("Name")}
            maxLength={MAX_KEY_NAME_LENGTH}
            onChange={(event) => setName(event.target.value)}
            readOnly={busy}
            value={name}
          />
          <Choices
            disabled={busy}
            hint={t("A key can't move to another environment later.")}
            label={t("Environment")}
            onChange={setEnvironment}
            options={environments.map(({ id, name: label }) => ({
              value: id,
              label,
            }))}
            value={environment}
          />
          <ExpiryFields
            busy={busy}
            expiry={expiry}
            hint={
              expiry.value
                ? t("It stops working on {date}.", { date: day(expiry.value) })
                : t("It works until you disable it.")
            }
            label={t("Expires")}
            tried={submitted}
          />
        </form>
      ),
    }),
    copy: () => ({
      title: t("Copy your key now"),
      description: t(
        "{name} is ready. This is the only time you'll see the full key.",
        { name: key?.name ?? "" },
      ),
      actions: (
        <>
          <Button
            size="lg"
            blocked={busy}
            onClick={() => leave()}
            variant="secondary"
          >
            {t("Done")}
          </Button>
          <Button size="lg" busy={busy} onClick={check} variant="primary">
            {busy ? t("Checking…") : t("Check that it works")}
          </Button>
        </>
      ),
      children: (
        <>
          <Secret
            onCopied={() => setCopied(true)}
            secret={secret}
            title={t("Sample API key")}
          >
            <Alert title={t("Keep it on your server")} tone="warning">
              {t(
                "Anyone with a real key can spend your credits. Don't put it in a browser, a mobile app or a public repository.",
              )}
            </Alert>
          </Secret>
        </>
      ),
    }),
    leave: () => ({
      title: t("Close without copying the key?"),
      description: t("You won't be able to see it again."),
      size: "small",
      actions: (
        <>
          <Button size="lg" onClick={finish} variant="secondary">
            {t("Close anyway")}
          </Button>
          <Button
            size="lg"
            data-autofocus
            onClick={() => setStep("copy")}
            variant="primary"
          >
            {t("Go back and copy")}
          </Button>
        </>
      ),
      children: (
        <p>
          {t(
            "If you close now, you'll need to disable this key and create another.",
          )}
        </p>
      ),
    }),
    check: () =>
      failed
        ? {
            title: t("We couldn't check your key"),
            description: t(
              "Your key was created. Only the check failed, and it was free.",
            ),
            actions: (
              <>
                {later}
                <Button size="lg" busy={busy} onClick={check} variant="primary">
                  {busy ? t("Checking…") : t("Check again")}
                </Button>
              </>
            ),
            children: (
              <>
                {requestBlock}
                <Badge tone="danger">{t("No response")}</Badge>
                <p>
                  {t("You seem to be offline. Reconnect, then check again.")}
                </p>
              </>
            ),
          }
        : {
            title: t("Your key works"),
            description: paid
              ? t(
                  "This check was free. You have {credits}, so you can make something now.",
                  { credits: credits(paid) },
                )
              : t(
                  "This check was free. To make something with the API, add credits. $10 buys 1,000.",
                ),
            actions: (
              <>
                {later}
                <Button
                  size="lg"
                  onClick={() =>
                    leave(
                      paid
                        ? `${to(ROUTES.quickstart)}#send-a-prompt`
                        : `${to(ROUTES.credits)}?add`,
                    )
                  }
                  variant="primary"
                >
                  {paid ? t("Make your first request") : t("Add credits")}
                </Button>
              </>
            ),
            children: (
              <>
                {requestBlock}
                <Badge tone="success">200 OK</Badge>
                <CodeBlock
                  code={`{\n  "creditBalance": ${paid},\n  …\n}`}
                  language="javascript"
                  title={t("Response")}
                />
              </>
            ),
          },
  };

  const createButton = (
    <Button
      size={keys.length > 0 ? "page" : "lg"}
      blocked={isArchived(state, state.projectId)}
      id="create-key"
      onClick={() => open()}
      variant={
        disabled || left || leaked || unusual || reported || unanswered
          ? "secondary"
          : "primary"
      }
    >
      <Plus aria-hidden size={16} strokeWidth={1.5} />
      {t("Create API key")}
    </Button>
  );

  return (
    <>
      {leaked?.leak && (
        <Leaked
          item={leaked}
          leak={leaked.leak}
          online={online}
          onDismiss={
            allowed
              ? () => {
                  update((current) =>
                    changeKey(current, leaked.id, (item) => ({
                      ...item,
                      leak: item.leak && { ...item.leak, settled: true },
                    })),
                  );
                  // The button goes away with its message.
                  document.getElementById("create-key")?.focus();
                }
              : undefined
          }
          onReplace={allowed ? () => open(leaked, "replace-leaked") : undefined}
          replaceId="replace-leaked"
          spent={spent.get(leaked.id) ?? 0}
        />
      )}
      {reported?.report && (
        <MayBeLeaked
          disableId="disable-reported"
          item={reported}
          noticeRef={report}
          now={now}
          onDismiss={() => {
            update((current) => dismissReport(current, reported.id, true));
            setDismissed(reported);
            // The button goes away with its message.
            requestAnimationFrame(() => report.current?.focus());
          }}
          onDisable={
            allowed ? () => stop(reported, "disable-reported") : undefined
          }
          onRotate={
            allowed && canRotate(reported)
              ? () => setQuery({ key: reported.id, rotate: "" }, true)
              : undefined
          }
          online={online}
          report={reported.report}
          review={
            <Button
              onClick={() => setQuery({ key: reported.id }, true)}
              size="page"
              variant="secondary"
            >
              {t("Review")}
            </Button>
          }
          state={state}
        />
      )}
      {dismissed && !reported && !disabled && !unanswered && (
        <FalseAlarm
          name={dismissed.name}
          noticeRef={report}
          online={online}
          onUndo={() => {
            update((current) => dismissReport(current, dismissed.id, false));
            setDismissed(null);
            requestAnimationFrame(() => report.current?.focus());
          }}
        />
      )}
      {unanswered && (
        <Unanswered
          item={unanswered}
          noticeRef={notice}
          onDone={() => {
            setDisabled(unanswered);
            // The button goes away with its message.
            requestAnimationFrame(() => notice.current?.focus());
          }}
          online={online}
          update={update}
        />
      )}
      {unusual?.unusual && (
        <UnusualNotice
          action={
            <Button
              onClick={() => setQuery({ key: unusual.id }, true)}
              size="page"
              variant="secondary"
            >
              {t("Review")}
            </Button>
          }
          item={unusual}
          unusual={unusual.unusual}
        />
      )}
      {disabled && (
        <section
          aria-labelledby="disabled-title"
          className="notice"
          ref={notice}
          tabIndex={-1}
        >
          <CircleCheck aria-hidden size={16} strokeWidth={1.5} />
          <div>
            <p className="font-medium" id="disabled-title">
              {t("{name} is disabled", { name: disabled.name })}
            </p>
            <p className="text-secondary">
              {t("Requests that use it now fail with a 401 error.")}
            </p>
          </div>
          <Button
            onClick={() => open(disabled)}
            size="page"
            variant="secondary"
          >
            {t("Create a replacement key")}
          </Button>
        </section>
      )}
      <p className="visually-hidden" role="status">
        {said}
      </p>
      <div className="console-head">
        <div>
          <h1>{t("API keys")}</h1>
          <p className={keys.length > 0 ? "max-md:hidden" : undefined}>
            {t(
              "Each key works in one environment. You see the full key once, when you create it.",
            )}
          </p>
          {keys.length > 0 && (
            <p className="md:hidden" role="status">
              {found}
            </p>
          )}
          <RoleNote ability="keys" state={state}>
            {(people) =>
              t(
                "You can see keys, but not change them. {people} can create them.",
                { people },
              )
            }
          </RoleNote>
        </div>
        {keys.length > 0 && allowed && createButton}
      </div>
      {keys.length === 0 ? (
        <section aria-labelledby="first-key" className="empty">
          <h2 id="first-key">{t("Create a key to connect your app")}</h2>
          <p>
            {t(
              "Your app sends the key with every request. Creating one is free.",
            )}{" "}
            {paid
              ? t("You have {credits} ready to use.", {
                  credits: credits(paid),
                })
              : t(
                  "You'll need at least $10 in credits before you can use the API.",
                )}
          </p>
          <div className="empty-actions">
            {allowed && createButton}
            <ButtonLink size="lg" href={to(ROUTES.quickstart)}>
              {t("Read the quickstart")}
            </ButtonLink>
          </div>
        </section>
      ) : (
        <>
          {usable && !disabled && !state?.sample && (
            <Alert
              action={
                <ButtonLink
                  size="lg"
                  variant="secondary"
                  href={
                    paid
                      ? `${to(ROUTES.quickstart)}#send-a-prompt`
                      : `${to(ROUTES.credits)}?add`
                  }
                >
                  {paid ? t("Send a prompt") : t("Add credits")}
                </ButtonLink>
              }
              title={
                paid
                  ? t("You're ready for your first request")
                  : t("Add credits before your first request")
              }
              tone="info"
            >
              {paid
                ? t("The quickstart has the code. It uses 60 credits.")
                : t(
                    "Keys are free, but making something uses credits. $10 buys 1,000.",
                  )}
            </Alert>
          )}
          <div className="key-list">
            <KeyFilters
              found={found}
              has={(wanted) =>
                keys.some((item) => read(item).status === wanted)
              }
              key={cleared}
              onSearch={setSearch}
              person={person}
              search={search}
              state={state}
              status={status}
            />
            {listed.length === 0 ? (
              <Message
                actions={
                  <Button
                    onClick={() => {
                      setQuery({
                        environment: null,
                        person: null,
                        status: null,
                      });
                      setSearch("");
                      setCleared((current) => current + 1);
                      // This button goes away with the filters.
                      requestAnimationFrame(() =>
                        document.getElementById("search-keys")?.focus(),
                      );
                    }}
                    size="lg"
                    variant="secondary"
                  >
                    {t("Clear filters")}
                  </Button>
                }
                title={t("No keys match these filters")}
              >
                {why && `${why} `}
                {count(
                  keys.length,
                  "Clear the filters to see your key.",
                  "Clear the filters to see all {count} keys.",
                )}
              </Message>
            ) : (
              <>
                <KeyTable
                  example={example?.id}
                  keys={listed}
                  onSay={setSaid}
                  onRename={allowed ? rename : undefined}
                  onDisable={
                    allowed
                      ? (item) => stop(item, `more-${item.id}`)
                      : undefined
                  }
                  read={read}
                  spent={spent}
                  state={state}
                />
                <p className="text-secondary text-text-secondary">
                  {t("Times are in {zone}.", { zone: timeZone() })}{" "}
                  {t("Credits update hourly, last at {time}.", {
                    time: clock(lastUpdate(now)),
                  })}
                </p>
                {beyond && (
                  <p className="demo-note">
                    {t(
                      "In Runway's own console, Last used only covers the past 30 days. This concept also shows older dates.",
                    )}
                  </p>
                )}
                {!example && (
                  <p className="demo-note">
                    {t("A key can also be made public by mistake.")}{" "}
                    <a
                      href="?example=leaked"
                      onClick={(event) => {
                        openInPlace(event, { example: "leaked" });
                        // This link goes away.
                        if (event.defaultPrevented)
                          requestAnimationFrame(() =>
                            document.getElementById("example")?.focus(),
                          );
                      }}
                    >
                      {t("See what happens then")}
                    </a>
                    .
                  </p>
                )}
              </>
            )}
          </div>
        </>
      )}
      <Dialog
        {...steps[step ?? "form"]()}
        keepOpenOutside={busy || step === "copy" || step === "check"}
        onClose={close}
        open={step !== null}
        returnTo={returnTo}
        status={
          busy ? (step === "form" ? t("Creating key…") : t("Checking…")) : ""
        }
      />
      {naming && (
        <NameDialog
          first={example?.first === "failed" ? "failed" : undefined}
          item={naming.item}
          key={naming.visit}
          onClose={() => setNaming({ ...naming, open: false })}
          onDone={() => {
            setNaming({ ...naming, open: false });
            setSaid(t("Name saved"));
          }}
          open={naming.open}
          returnTo={() => document.getElementById(`more-${naming.item.id}`)}
          state={state}
          update={update}
        />
      )}
      {stopping && (
        <DisableDialog
          item={stopping.item}
          key={stopping.visit}
          activity={
            stopping.item.id === example?.keyId
              ? example.activity
              : activityOf(state, stopping.item, Date.now())
          }
          now={Date.now()}
          onClose={() => setStopping({ ...stopping, open: false })}
          onDone={() => {
            setDisabled(stopping.item);
            setStopping({ ...stopping, open: false });
          }}
          onRotate={
            canRotate(stopping.item)
              ? () => setQuery({ key: stopping.item.id, rotate: "" }, true)
              : undefined
          }
          onReplace={() => {
            setStopping(undefined);
            open(stopping.item);
          }}
          first={
            stopping.item.unanswered === undefined ? example?.first : undefined
          }
          open={stopping.open}
          returnTo={returnTo}
          shown={read(stopping.item)}
          update={update}
        />
      )}
    </>
  );
}
