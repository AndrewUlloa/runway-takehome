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
import { cappedOf } from "@repo/shared/sim/limits";
import {
  isTeam,
  keeperOf,
  may,
  viewerOf,
  whoMay,
} from "@repo/shared/sim/organization";
import { API_BASE_URL, API_VERSION } from "@repo/shared/sim/request";
import { daysUntil, latestExpiry, rotationOf } from "@repo/shared/sim/rotation";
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
import { Ban, CircleCheck, Ellipsis, Plus, RefreshCw } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useOnline } from "../playground/hooks";
import { termsStep } from "../terms";
import { EnvironmentFilter } from "./Filter";
import { DisableDialog } from "./keys/DisableDialog";
import { ExpiryFields, useExpiry } from "./keys/Expiry";
import { Secret } from "./keys/Secret";
import { hasExpired, statusOf } from "./keys/words";
import { Message } from "./Message";
import { Offline } from "./Offline";
import { takeFlag, takeParam, useAccount } from "./use-account";
import { openInPlace, setQuery, useEnvironment, useQuery } from "./use-query";

const REQUEST_MS = 900;
const DEFAULT_NAME = "Local development";

const CHECK_REQUEST = `curl ${API_BASE_URL}/v1/organization \\
  -H "Authorization: Bearer $RUNWAYML_API_SECRET" \\
  -H "X-Runway-Version: ${API_VERSION}"`;

/** The badge, and the two lines under "Expires". `phone` is the one line that
 * phones have room for. */
function describe(key: ApiKey, capped: boolean, text: Text) {
  const { t, day, daysLeft, sinceDay } = text;
  const { createdAt, disabledAt, expiresAt, lastUsedAt } = key;
  const now = Date.now();
  const shown = statusOf(
    key,
    {
      now,
      used: lastUsedAt !== null,
      capped,
      rotating: rotationOf(key, now) !== null,
    },
    text,
  );
  const badge = { tone: shown.tone, status: shown.label };
  const created = t("Created {time}", { time: sinceDay(createdAt) });
  if (disabledAt !== null) {
    const title = t("Disabled {time}", { time: sinceDay(disabledAt) });
    return {
      ...badge,
      expiry: title,
      detail: t("by you"),
      phone: title,
    };
  }
  if (expiresAt === null) {
    const expiry = t("No expiry");
    return { ...badge, expiry, detail: created, phone: expiry };
  }
  const detail = hasExpired(key, now)
    ? capitalize(sinceDay(expiresAt))
    : daysLeft(Math.max(1, daysUntil(expiresAt, now)));
  return { ...badge, expiry: day(expiresAt), detail, phone: detail };
}

type Step = "terms" | "form" | "copy" | "leave" | "check";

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

  /** Says which key was just disabled, and takes focus from the modal. */
  const [disabled, setDisabled] = useState<ApiKey | null>(null);
  /** The key in the dialog that disables it. */
  const [stopping, setStopping] = useState<{ item: ApiKey; open: boolean }>();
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
  const stopped = new Set(
    cappedOf(state, Date.now())
      .filter(({ use }) => use.stoppedAt !== null)
      .map(({ id }) => id),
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

  /** Not while it already has two keys that someone may use. */
  const canRotate = (item: ApiKey) => {
    const now = Date.now();
    const rotation = rotationOf(item, now);
    return !hasExpired(item, now) && (!rotation || rotation.copiedAt === null);
  };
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
                  const shown = describe(item, stopped.has(item.id), text);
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
                              {canRotate(item) && (
                                <DropdownMenuItem
                                  disabled={!online}
                                  onClick={() =>
                                    setQuery({ key: item.id, rotate: "" }, true)
                                  }
                                >
                                  <RefreshCw
                                    aria-hidden
                                    size={16}
                                    strokeWidth={1.5}
                                  />
                                  {t("Rotate")}
                                </DropdownMenuItem>
                              )}
                              <DropdownMenuItem
                                disabled={!online}
                                onClick={() => {
                                  opener.current = `more-${item.id}`;
                                  setDisabled(null);
                                  setStopping({ item, open: true });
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
        returnTo={returnTo}
        status={
          busy ? (step === "form" ? t("Creating key…") : t("Checking…")) : ""
        }
      />
      {stopping && (
        <DisableDialog
          item={stopping.item}
          key={stopping.item.id}
          lastUsedAt={stopping.item.lastUsedAt ?? 0}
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
          open={stopping.open}
          returnTo={returnTo}
          update={updateDemo}
        />
      )}
    </>
  );
}
