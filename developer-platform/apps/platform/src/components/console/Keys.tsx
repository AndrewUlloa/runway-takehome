"use client";

import { CodeBlock } from "@repo/shared/CodeBlock";
import {
  capitalize,
  dateFormat,
  parseDate,
  typedDate,
} from "@repo/shared/content/format";
import { ROUTES } from "@repo/shared/content/links";
import { localized, type Text, useText } from "@repo/shared/content/text";
import {
  type ApiKey,
  createKey,
  DAY_MS,
  type Environment,
  keyNameError,
  MAX_KEY_NAME_LENGTH,
} from "@repo/shared/sim/keys";
import {
  isTeam,
  keeperOf,
  may,
  viewerOf,
  whoMay,
} from "@repo/shared/sim/organization";
import { API_BASE_URL, API_VERSION } from "@repo/shared/sim/request";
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
import { buttonVariants } from "@repo/shared/ui/button-variants";
import { Calendar } from "@repo/shared/ui/calendar";
import { Choices } from "@repo/shared/ui/choices";
import { Dialog, type DialogStep } from "@repo/shared/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@repo/shared/ui/dropdown-menu";
import { Input } from "@repo/shared/ui/field";
import { Ban, CircleCheck, Ellipsis, Plus } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useOnline } from "../playground/hooks";
import { termsStep } from "../terms";
import { EnvironmentFilter } from "./Filter";
import { Message } from "./Message";
import { Offline } from "./Offline";
import { takeFlag, takeParam, useAccount } from "./use-account";
import { openInPlace, setQuery, useEnvironment, useQuery } from "./use-query";

const REQUEST_MS = 900;
const EXPIRING_DAYS = 14;
const DEFAULT_NAME = "Local development";

const EXPIRY = ["never", "30", "60", "90", "date"] as const;
type Expiry = (typeof EXPIRY)[number];

const CHECK_REQUEST = `curl ${API_BASE_URL}/v1/organization \\
  -H "Authorization: Bearer $RUNWAYML_API_SECRET" \\
  -H "X-Runway-Version: ${API_VERSION}"`;

const tomorrow = () => {
  const date = new Date();
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1);
};

function dateError(text: string, { lang, t, day }: Text) {
  const date = parseDate(text, lang);
  if (!date)
    return t("Enter a date as {format}.", { format: dateFormat(lang) });
  return date < tomorrow()
    ? t("That date has passed. Enter {date} or later.", {
        date: day(tomorrow().getTime(), true),
      })
    : "";
}

/** The badge, and the two lines under "Expires". `phone` is the one line that
 * phones have room for. */
function describe(key: ApiKey, { t, day, daysLeft, sinceDay }: Text) {
  const { createdAt, disabledAt, expiresAt, lastUsedAt } = key;
  const created = t("Created {time}", { time: sinceDay(createdAt) });
  if (disabledAt !== null) {
    const title = t("Disabled {time}", { time: sinceDay(disabledAt) });
    return {
      tone: "neutral",
      status: t("Disabled"),
      expiry: title,
      detail: t("by you"),
      phone: title,
    } as const;
  }
  const active =
    lastUsedAt === null
      ? ({ tone: "neutral", status: t("Unused") } as const)
      : ({ tone: "success", status: t("Active") } as const);
  if (expiresAt === null) {
    const expiry = t("No expiry");
    return { ...active, expiry, detail: created, phone: expiry };
  }
  const left = Math.ceil((expiresAt - Date.now()) / DAY_MS);
  const detail = left > 0 ? daysLeft(left) : capitalize(sinceDay(expiresAt));
  const lines = { expiry: day(expiresAt), detail, phone: detail };
  if (left <= 0)
    return { ...lines, tone: "danger", status: t("Expired") } as const;
  if (left <= EXPIRING_DAYS)
    return { ...lines, tone: "warning", status: t("Expiring") } as const;
  return { ...lines, ...active };
}

/** Brings the calendar into view when it opens below the fold. */
const showDate = (dates: HTMLElement | null) =>
  dates?.scrollIntoView({ block: "nearest" });

type Step = "terms" | "form" | "copy" | "leave" | "check" | "disable";

export const Keys = localized(function Keys() {
  const state = useAccount();
  return state && <KeysPage state={state} />;
});

function KeysPage({ state }: { state: DemoState }) {
  const text = useText();
  const { lang, t, to, ago, credits, day, list } = text;
  const online = useOnline();
  const [step, setStep] = useState<Step | null>(null);
  const [agreed, setAgreed] = useState(false);
  const [name, setName] = useState(DEFAULT_NAME);
  const [environment, setEnvironment] = useState<Environment>("development");
  const [expiry, setExpiry] = useState<Expiry>("never");
  const [date, setDate] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  /** The key that was just made, or the one about to be disabled. */
  const [key, setKey] = useState<ApiKey | null>(null);
  /** Kept in memory while the modal is open, and never saved. */
  const [secret, setSecret] = useState("");
  /** Where "Close anyway" goes when the key hasn't been copied. */
  const next = useRef<string>(undefined);
  /** The id of the button that opened the modal. */
  const opener = useRef("create-key");
  const secretPanel = useRef<HTMLDivElement>(null);

  /** Says which key was just disabled, and takes focus from the modal. */
  const [disabled, setDisabled] = useState<ApiKey | null>(null);
  const notice = useRef<HTMLElement>(null);

  const { keys } = state;
  const only = useEnvironment();
  const team = isTeam(state);
  const allowed = may(viewerOf(state), "keys");
  const person = useQuery().get("person");
  const listed = keys.filter(
    (item) =>
      (!only || item.environment === only) &&
      (!person || keeperOf(state, item) === person),
  );
  const usable = keys.some(({ disabledAt }) => disabledAt === null);
  const paid = balance(state).paid;

  const nameOf = (id: string) => environmentName(state, state.projectId, id, t);
  const environments = environmentsOf(state, state.projectId, t);

  /** A replacement starts from the old key's settings. */
  const open = (from?: ApiKey) => {
    const suggested = from?.name ?? DEFAULT_NAME;
    // The usual first choice, unless this project removed it.
    const wanted = from?.environment ?? "development";
    const where = environments.some(({ id }) => id === wanted)
      ? wanted
      : "production";
    opener.current = "create-key";
    setName(keyNameError(suggested, where, keys) ? "" : suggested);
    setEnvironment(where);
    setExpiry("never");
    setDate("");
    setAgreed(false);
    setSubmitted(false);
    setFailed(false);
    setCopied(false);
    setCopyFailed(false);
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
  const expiryError = expiry === "date" ? dateError(date, text) : "";

  const create = () => {
    setSubmitted(true);
    setFailed(false);
    if (nameError || expiryError) {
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
      const expiresAt =
        expiry === "never"
          ? null
          : expiry === "date"
            ? (parseDate(date, lang) as Date).setHours(23, 59, 59)
            : Date.now() + Number(expiry) * DAY_MS;
      const made = createKey({ name, environment, expiresAt }, keys);
      updateDemo((current) => ({
        ...current,
        keys: [made.key, ...current.keys],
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
        updateDemo((current) => ({
          ...current,
          keys: current.keys.map((item) =>
            item.id === key?.id ? { ...item, lastUsedAt: Date.now() } : item,
          ),
        }));
      }
      setStep("check");
    }, REQUEST_MS);
  };

  const onCopied = () => {
    setCopied(true);
    setCopyFailed(false);
  };

  const onCopyFailed = () => {
    setCopyFailed(true);
    const code = secretPanel.current?.querySelector("code");
    if (code) getSelection()?.selectAllChildren(code);
  };

  const disable = () => {
    setDisabled(key);
    updateDemo((current) => ({
      ...current,
      keys: current.keys.map((item) =>
        item.id === key?.id ? { ...item, disabledAt: Date.now() } : item,
      ),
    }));
    setStep(null);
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
      pinned: expiry === "date",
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
          <Choices
            disabled={busy}
            hint={
              expiry === "never"
                ? t("It works until you disable it.")
                : expiry === "date"
                  ? undefined
                  : t("It stops working on {date}.", {
                      date: day(Date.now() + Number(expiry) * DAY_MS),
                    })
            }
            label={t("Expires")}
            onChange={setExpiry}
            options={EXPIRY.map((value) => ({
              value,
              label:
                value === "never"
                  ? t("Never")
                  : value === "date"
                    ? t("Pick a date")
                    : t("{count} days", { count: value }),
            }))}
            value={expiry}
          />
          {expiry === "date" && (
            <div
              className="grid items-start gap-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-6"
              ref={showDate}
            >
              <Input
                error={submitted ? expiryError : ""}
                hint={t(
                  "The key stops working at the end of this day, in your time zone.",
                )}
                id="key-date"
                inputMode="numeric"
                label={t("Expiry date ({format})", {
                  format: dateFormat(lang),
                })}
                onChange={(event) => setDate(event.target.value)}
                placeholder={typedDate(tomorrow(), lang)}
                readOnly={busy}
                value={date}
              />
              <Calendar
                disabled={busy || { before: tomorrow() }}
                onSelect={(picked) => setDate(typedDate(picked, lang))}
                selected={parseDate(date, lang)}
                startMonth={tomorrow()}
              />
            </div>
          )}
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
          {copyFailed && (
            <Alert
              live
              title={t("Your browser blocked the copy")}
              tone="warning"
            >
              {matchMedia("(pointer: coarse)").matches
                ? t(
                    "The full key is selected below. Touch and hold it, then choose Copy.",
                  )
                : t("The full key is selected below. Copy it from there.")}
            </Alert>
          )}
          {/* Copying the selected text by hand counts too. */}
          <div onCopy={onCopied} ref={secretPanel}>
            <CodeBlock
              autofocusCopy
              code={secret}
              copyLabel={t("Copy key")}
              copyText={t("Copy key")}
              onCopied={onCopied}
              onFailed={onCopyFailed}
              title={t("Sample API key")}
              wrap
            />
          </div>
          <CodeBlock
            code={`RUNWAYML_API_SECRET=${secret.slice(0, 13)}…${secret.slice(-4)}`}
            copyLabel={t("Copy line")}
            copyText={t("Copy line")}
            copyValue={`RUNWAYML_API_SECRET=${secret}`}
            onCopied={onCopied}
            onFailed={onCopyFailed}
            title={t("For your .env file")}
            wrap
          />
          {!copyFailed && (
            <Alert title={t("Keep it on your server")} tone="warning">
              {t(
                "Anyone with a real key can spend your credits. Don't put it in a browser, a mobile app or a public repository.",
              )}
            </Alert>
          )}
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
    disable: () => ({
      title: t("Disable {name}?", { name: key?.name ?? "" }),
      description: `${
        key?.lastUsedAt
          ? t("Your app used this key {time}.", { time: ago(key.lastUsedAt) })
          : t("Nothing has used this key yet.")
      } ${t("Requests that use it will fail right away with a 401 error. You can't turn it back on.")}`,
      size: "small",
      actions: (
        <>
          <Button
            size="lg"
            data-autofocus
            onClick={() => setStep(null)}
            variant="secondary"
          >
            {t("Cancel")}
          </Button>
          <Button size="lg" onClick={disable} variant="danger">
            {t("Disable key")}
          </Button>
        </>
      ),
      children: key?.lastUsedAt && (
        <p>
          {t("To avoid downtime, switch your app to a new key first.")}{" "}
          <button
            className="cursor-pointer font-medium underline underline-offset-2"
            onClick={() => open(key)}
            type="button"
          >
            {t("Create a replacement key")}
          </button>
        </p>
      ),
    }),
  };

  const createButton = (
    <Button
      size="lg"
      blocked={isArchived(state, state.projectId)}
      id="create-key"
      onClick={() => open()}
      variant={disabled ? "secondary" : "primary"}
    >
      <Plus aria-hidden size={16} strokeWidth={1.5} />
      {t("Create API key")}
    </Button>
  );

  return (
    <>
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
      <div className="console-head">
        <div>
          <h1>{t("API keys")}</h1>
          <p>
            {t(
              "Each key works in one environment. You see the full key once, when you create it.",
            )}
          </p>
          {!allowed && (
            <p className="text-secondary">
              {t(
                "You can see keys, but not change them. {people} can create them.",
                {
                  people: list(whoMay(state, "keys").map(({ name }) => name)),
                },
              )}{" "}
              <a href={`${to(ROUTES.approvals)}?ask=role`}>
                {t("Ask for another role")}
              </a>
            </p>
          )}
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
          <div className="filters md:hidden">
            <EnvironmentFilter />
          </div>
          {person && listed.length > 0 && (
            <div className="keys-of">
              <p>{t("Keys that belong to {name}", { name: person })}</p>
              <Button
                onClick={() => {
                  setQuery({ person: null });
                  // This button goes away with the filter.
                  document.getElementById("create-key")?.focus();
                }}
                size="page"
                variant="secondary"
              >
                {t("Show every key")}
              </Button>
            </div>
          )}
          {listed.length === 0 ? (
            <Message
              actions={
                <Button
                  onClick={() => {
                    setQuery({ environment: null, person: null });
                    // This button goes away with the filter.
                    document.getElementById("create-key")?.focus();
                  }}
                  size="lg"
                  variant="secondary"
                >
                  {t("Clear filters")}
                </Button>
              }
              title={t("No keys match these filters")}
            >
              {person
                ? t("No keys here belong to {name}.", { name: person })
                : t("No keys use {environment}.", {
                    environment: nameOf(only ?? ""),
                  })}
            </Message>
          ) : (
            <table className="keys">
              <caption className="visually-hidden">{t("API keys")}</caption>
              <thead>
                <tr>
                  <th scope="col">{t("Name")}</th>
                  <th data-wide scope="col">
                    {t("Environment")}
                  </th>
                  {team && (
                    <th data-keeper scope="col">
                      {t("Belongs to")}
                    </th>
                  )}
                  <th scope="col">{t("Status")}</th>
                  <th scope="col">{t("Expires")}</th>
                  <th scope="col">{t("Last used")}</th>
                  <th scope="col">
                    <span className="visually-hidden">{t("Actions")}</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {listed.map((item) => {
                  const shown = describe(item, text);
                  const where = nameOf(item.environment);
                  const used = item.lastUsedAt && ago(item.lastUsedAt);
                  return (
                    <tr key={item.id}>
                      <th scope="row">
                        <a
                          className="key-name"
                          href={`${to(ROUTES.keys)}?key=${encodeURIComponent(item.id)}`}
                          id={`key-${item.id}`}
                          onClick={(event) =>
                            openInPlace(event, { key: item.id })
                          }
                        >
                          {item.name}
                        </a>
                        <span className="key-id">
                          <span>{where}</span> <code>key_…{item.last4}</code>
                        </span>
                        {team && (
                          <small data-keeper>{keeperOf(state, item)}</small>
                        )}
                      </th>
                      <td data-cell="where">{where}</td>
                      {team && (
                        <td data-cell="keeper" data-keeper>
                          {keeperOf(state, item)}
                        </td>
                      )}
                      <td data-cell="status">
                        <Badge plainOnPhones tone={shown.tone}>
                          {shown.status}
                        </Badge>
                      </td>
                      <td data-cell="expires" data-tone={shown.tone}>
                        <span className="max-md:hidden">{shown.expiry}</span>
                        <small className="max-md:hidden">{shown.detail}</small>
                        <small className="md:hidden">{shown.phone}</small>
                      </td>
                      <td data-cell="used">
                        <span className="max-md:hidden">
                          {used ? capitalize(used) : t("Never")}
                        </span>
                        <small className="md:hidden">
                          {used
                            ? t("Used {time}", { time: used })
                            : t("Never used")}
                        </small>
                      </td>
                      <td data-cell="more">
                        {item.disabledAt === null && allowed && (
                          <DropdownMenu>
                            <DropdownMenuTrigger
                              aria-label={t("More actions for {name}", {
                                name: item.name,
                              })}
                              className={buttonVariants({ size: "icon" })}
                              data-slot="button"
                              id={`more-${item.id}`}
                            >
                              <Ellipsis
                                aria-hidden
                                size={16}
                                strokeWidth={1.5}
                              />
                            </DropdownMenuTrigger>
                            <DropdownMenuContent>
                              <DropdownMenuItem
                                onClick={() => {
                                  opener.current = `more-${item.id}`;
                                  setDisabled(null);
                                  setKey(item);
                                  setStep("disable");
                                }}
                                variant="destructive"
                              >
                                <Ban aria-hidden size={16} strokeWidth={1.5} />
                                {t("Disable")}
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </>
      )}
      <Dialog
        {...steps[step ?? "form"]()}
        keepOpenOutside={busy || step === "copy" || step === "check"}
        onClose={close}
        open={step !== null}
        returnTo={() =>
          notice.current ??
          document.getElementById(opener.current) ??
          document.getElementById("create-key")
        }
        status={
          busy ? (step === "form" ? t("Creating key…") : t("Checking…")) : ""
        }
      />
    </>
  );
}
