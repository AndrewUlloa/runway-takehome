import { Plus } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { dateFormat, parseDate, typedDate } from "../../docs/format";
import { ROUTES } from "../../docs/links";
import { localized, type Text, useText } from "../../docs/text";
import {
  type ApiKey,
  createKey,
  DAY_MS,
  ENVIRONMENT_NAMES,
  ENVIRONMENTS,
  type Environment,
  keyNameError,
  MAX_KEY_NAME_LENGTH,
} from "../../sim/keys";
import { API_BASE_URL, API_VERSION } from "../../sim/request";
import { balance, type DemoState, needsTerms } from "../../sim/store";
import { updateDemo } from "../../sim/use-demo";
import { CodeBlock } from "../CodeBlock";
import { useOnline } from "../playground/hooks";
import { termsStep } from "../terms";
import { Alert } from "../ui/alert";
import { Badge } from "../ui/badge";
import { Button, ButtonLink } from "../ui/button";
import { Calendar } from "../ui/calendar";
import { Choices } from "../ui/choices";
import { Dialog, type DialogStep } from "../ui/dialog";
import { Input } from "../ui/field";
import { Offline } from "./Offline";
import { takeFlag, useAccount } from "./use-account";

const REQUEST_MS = 900;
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

function expiryText({ expiresAt }: ApiKey, { t, day, daysLeft }: Text) {
  if (expiresAt === null) return t("Never");
  const left = Math.ceil((expiresAt - Date.now()) / DAY_MS);
  if (left <= 0) return t("Expired {date}", { date: day(expiresAt) });
  return left <= 14 ? daysLeft(left) : day(expiresAt);
}

type Step = "terms" | "form" | "copy" | "leave" | "check" | "disable";

export const Keys = localized(function Keys() {
  const state = useAccount();
  return state && <KeysPage state={state} />;
});

function KeysPage({ state }: { state: DemoState }) {
  const text = useText();
  const { lang, t, to, credits, day } = text;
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

  const keys = state.keys.filter(({ disabledAt }) => disabledAt === null);
  const paid = balance(state).paid;

  const open = () => {
    opener.current = "create-key";
    setName(
      keyNameError(DEFAULT_NAME, "development", state.keys) ? "" : DEFAULT_NAME,
    );
    setEnvironment("development");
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
    if (takeFlag("create")) open();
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

  const nameError = keyNameError(name, environment, state.keys, t) ?? "";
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
      const made = createKey({ name, environment, expiresAt }, state.keys);
      updateDemo((current) => ({
        ...current,
        keys: [made.key, ...current.keys],
      }));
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
            options={ENVIRONMENTS.map((value) => ({
              value,
              label: t(ENVIRONMENT_NAMES[value]),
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
            <div className="grid gap-3">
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
                  copyLabel={t("Copy response")}
                  language="javascript"
                  title={t("Response")}
                />
              </>
            ),
          },
    disable: () => ({
      title: t("Disable {name}?", { name: key?.name ?? "" }),
      description: t(
        "Requests with this key will stop working. This is final.",
      ),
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
    }),
  };

  const createButton = (
    <Button size="lg" id="create-key" onClick={open} variant="primary">
      <Plus aria-hidden size={16} strokeWidth={1.5} />
      {t("Create API key")}
    </Button>
  );

  return (
    <>
      <div className="console-head">
        <div>
          <h1>{t("API keys")}</h1>
          <p>
            {t(
              "Each key works in one environment. You see the full key once, when you create it.",
            )}
          </p>
        </div>
        {keys.length > 0 && createButton}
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
            {createButton}
            <ButtonLink size="lg" href={to(ROUTES.quickstart)}>
              {t("Read the quickstart")}
            </ButtonLink>
          </div>
        </section>
      ) : (
        <>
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
          <table className="keys">
            <caption className="visually-hidden">{t("API keys")}</caption>
            <thead>
              <tr>
                <th scope="col">{t("Name")}</th>
                <th scope="col">{t("Key")}</th>
                <th scope="col">{t("Environment")}</th>
                <th scope="col">{t("Expires")}</th>
                <th scope="col">{t("Last used")}</th>
                <th scope="col">
                  <span className="visually-hidden">{t("Actions")}</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {keys.map((item) => (
                <tr key={item.id}>
                  <th scope="row">{item.name}</th>
                  <td data-label={t("Key")}>
                    <code>key_…{item.last4}</code>
                  </td>
                  <td data-label={t("Environment")}>
                    {t(ENVIRONMENT_NAMES[item.environment])}
                  </td>
                  <td data-label={t("Expires")}>{expiryText(item, text)}</td>
                  <td data-label={t("Last used")}>
                    {item.lastUsedAt ? day(item.lastUsedAt) : t("Never")}
                  </td>
                  <td>
                    <Button
                      aria-label={t("Disable {name}", { name: item.name })}
                      id={`disable-${item.id}`}
                      onClick={() => {
                        opener.current = `disable-${item.id}`;
                        setKey(item);
                        setStep("disable");
                      }}
                    >
                      {t("Disable")}
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
      <Dialog
        {...steps[step ?? "form"]()}
        keepOpenOutside={busy || step === "copy" || step === "check"}
        onClose={close}
        open={step !== null}
        returnTo={() =>
          document.getElementById(opener.current) ??
          document.getElementById("create-key")
        }
      />
    </>
  );
}
