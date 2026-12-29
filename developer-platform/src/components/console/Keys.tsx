import { Plus } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { credits, day } from "../../docs/format";
import { ROUTES } from "../../docs/links";
import {
  type ApiKey,
  createKey,
  DAY_MS,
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

const EXPIRY = [
  { value: "never", label: "Never" },
  { value: "30", label: "30 days" },
  { value: "60", label: "60 days" },
  { value: "90", label: "90 days" },
  { value: "date", label: "Pick a date" },
] as const;
type Expiry = (typeof EXPIRY)[number]["value"];

const title = (text: string) => text[0].toUpperCase() + text.slice(1);
const ENVIRONMENT_OPTIONS = ENVIRONMENTS.map((value) => ({
  value,
  label: title(value),
}));

const CHECK_REQUEST = `curl ${API_BASE_URL}/v1/organization \\
  -H "Authorization: Bearer $RUNWAYML_API_SECRET" \\
  -H "X-Runway-Version: ${API_VERSION}"`;

const tomorrow = () => {
  const date = new Date();
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1);
};

const typedDate = (date: Date) =>
  day(date.getTime(), { month: "2-digit", day: "2-digit", year: "numeric" });

/** Reads MM/DD/YYYY, and turns down days that don't exist. */
function parseDate(text: string) {
  const [, month, date, year] =
    text
      .trim()
      .match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/)
      ?.map(Number) ?? [];
  const parsed = new Date(year, month - 1, date);
  return parsed.getMonth() === month - 1 ? parsed : undefined;
}

function dateError(text: string) {
  const date = parseDate(text);
  if (!date) return "Enter a date as MM/DD/YYYY.";
  return date < tomorrow()
    ? `That date has passed. Enter ${day(tomorrow().getTime(), { month: "long", day: "numeric", year: "numeric" })} or later.`
    : "";
}

function expiryText({ expiresAt }: ApiKey) {
  if (expiresAt === null) return "Never";
  const left = Math.ceil((expiresAt - Date.now()) / DAY_MS);
  if (left <= 0) return `Expired ${day(expiresAt)}`;
  return left <= 14
    ? `${left} ${left === 1 ? "day" : "days"} left`
    : day(expiresAt);
}

type Step = "terms" | "form" | "copy" | "leave" | "check" | "disable";

export function Keys() {
  const state = useAccount();
  return state && <KeysPage state={state} />;
}

function KeysPage({ state }: { state: DemoState }) {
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

  const nameError = keyNameError(name, environment, state.keys) ?? "";
  const expiryError = expiry === "date" ? dateError(date) : "";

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
            ? (parseDate(date) as Date).setHours(23, 59, 59)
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
      Do this later
    </Button>
  );
  const requestBlock = (
    <CodeBlock
      code={CHECK_REQUEST}
      copyLabel="Copy cURL"
      copyText="Copy cURL"
      language="curl"
      title="Request"
      wrap
    />
  );

  const steps: Record<Step, () => DialogStep> = {
    terms: () =>
      termsStep({
        before: "key",
        agreed,
        setAgreed,
        onAgree: () => setStep("form"),
        onDecline: close,
      }),
    form: () => ({
      title: "Create API key",
      actions: (
        <>
          <Button size="lg" blocked={busy} onClick={close} variant="secondary">
            Cancel
          </Button>
          <Button
            size="lg"
            blocked={busy || !online}
            busy={busy}
            form="key-form"
            type="submit"
            variant="primary"
          >
            {busy ? "Creating key…" : failed ? "Try again" : "Create key"}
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
            <Alert live title="The key wasn't created" tone="danger">
              The connection dropped. Your choices are still here, so you can
              try again.
            </Alert>
          )}
          <Offline>
            Your choices are still here. Reconnect to create the key.
          </Offline>
          <Input
            data-autofocus
            error={submitted ? nameError : ""}
            hint="Name it after the app or machine that will use it."
            id="key-name"
            label="Name"
            maxLength={MAX_KEY_NAME_LENGTH}
            onChange={(event) => setName(event.target.value)}
            readOnly={busy}
            value={name}
          />
          <Choices
            disabled={busy}
            hint="A key can't move to another environment later."
            label="Environment"
            onChange={setEnvironment}
            options={ENVIRONMENT_OPTIONS}
            value={environment}
          />
          <Choices
            disabled={busy}
            hint={
              expiry === "never"
                ? "It works until you disable it."
                : expiry === "date"
                  ? undefined
                  : `It stops working on ${day(Date.now() + Number(expiry) * DAY_MS)}.`
            }
            label="Expires"
            onChange={setExpiry}
            options={EXPIRY}
            value={expiry}
          />
          {expiry === "date" && (
            <div className="grid gap-3">
              <Input
                error={submitted ? expiryError : ""}
                hint="The key stops working at the end of this day, in your time zone."
                id="key-date"
                inputMode="numeric"
                label="Expiry date (MM/DD/YYYY)"
                onChange={(event) => setDate(event.target.value)}
                placeholder={typedDate(tomorrow())}
                readOnly={busy}
                value={date}
              />
              <Calendar
                disabled={busy || { before: tomorrow() }}
                onSelect={(picked) => setDate(typedDate(picked))}
                selected={parseDate(date)}
                startMonth={tomorrow()}
              />
            </div>
          )}
        </form>
      ),
    }),
    copy: () => ({
      title: "Copy your key now",
      description: `${key?.name} is ready. This is the only time you'll see the full key.`,
      actions: (
        <>
          <Button
            size="lg"
            blocked={busy}
            onClick={() => leave()}
            variant="secondary"
          >
            Done
          </Button>
          <Button size="lg" busy={busy} onClick={check} variant="primary">
            {busy ? "Checking…" : "Check that it works"}
          </Button>
        </>
      ),
      children: (
        <>
          {copyFailed && (
            <Alert live title="Your browser blocked the copy" tone="warning">
              {matchMedia("(pointer: coarse)").matches
                ? "The full key is selected below. Touch and hold it, then choose Copy."
                : "The full key is selected below. Copy it from there."}
            </Alert>
          )}
          {/* Copying the selected text by hand counts too. */}
          <div onCopy={onCopied} ref={secretPanel}>
            <CodeBlock
              autofocusCopy
              code={secret}
              copyLabel="Copy key"
              copyText="Copy key"
              onCopied={onCopied}
              onFailed={onCopyFailed}
              title="Sample API key"
              wrap
            />
          </div>
          <CodeBlock
            code={`RUNWAYML_API_SECRET=${secret.slice(0, 13)}…${secret.slice(-4)}`}
            copyLabel="Copy line"
            copyText="Copy line"
            copyValue={`RUNWAYML_API_SECRET=${secret}`}
            onCopied={onCopied}
            onFailed={onCopyFailed}
            title="For your .env file"
            wrap
          />
          {!copyFailed && (
            <Alert title="Keep it on your server" tone="warning">
              Anyone with a real key can spend your credits. Don't put it in a
              browser, a mobile app or a public repository.
            </Alert>
          )}
        </>
      ),
    }),
    leave: () => ({
      title: "Close without copying the key?",
      description: "You won't be able to see it again.",
      size: "small",
      actions: (
        <>
          <Button size="lg" onClick={finish} variant="secondary">
            Close anyway
          </Button>
          <Button
            size="lg"
            data-autofocus
            onClick={() => setStep("copy")}
            variant="primary"
          >
            Go back and copy
          </Button>
        </>
      ),
      children: (
        <p>
          If you close now, you'll need to disable this key and create another.
        </p>
      ),
    }),
    check: () =>
      failed
        ? {
            title: "We couldn't check your key",
            description:
              "Your key was created. Only the check failed, and it was free.",
            actions: (
              <>
                {later}
                <Button size="lg" busy={busy} onClick={check} variant="primary">
                  {busy ? "Checking…" : "Check again"}
                </Button>
              </>
            ),
            children: (
              <>
                {requestBlock}
                <Badge tone="danger">No response</Badge>
                <p>You seem to be offline. Reconnect, then check again.</p>
              </>
            ),
          }
        : {
            title: "Your key works",
            description: paid
              ? `This check was free. You have ${credits(paid)}, so you can make something now.`
              : "This check was free. To make something with the API, add credits. $10 buys 1,000.",
            actions: (
              <>
                {later}
                <Button
                  size="lg"
                  onClick={() =>
                    leave(
                      paid
                        ? `${ROUTES.quickstart}#send-a-prompt`
                        : `${ROUTES.credits}?add`,
                    )
                  }
                  variant="primary"
                >
                  {paid ? "Make your first request" : "Add credits"}
                </Button>
              </>
            ),
            children: (
              <>
                {requestBlock}
                <Badge tone="success">200 OK</Badge>
                <CodeBlock
                  code={`{\n  "creditBalance": ${paid},\n  …\n}`}
                  copyLabel="Copy response"
                  language="javascript"
                  title="Response"
                />
              </>
            ),
          },
    disable: () => ({
      title: `Disable ${key?.name}?`,
      description: "Requests with this key will stop working. This is final.",
      size: "small",
      actions: (
        <>
          <Button
            size="lg"
            data-autofocus
            onClick={() => setStep(null)}
            variant="secondary"
          >
            Cancel
          </Button>
          <Button size="lg" onClick={disable} variant="danger">
            Disable key
          </Button>
        </>
      ),
    }),
  };

  const createButton = (
    <Button size="lg" id="create-key" onClick={open} variant="primary">
      <Plus aria-hidden size={16} strokeWidth={1.5} />
      Create API key
    </Button>
  );

  return (
    <>
      <div className="console-head">
        <div>
          <h1>API keys</h1>
          <p>
            Each key works in one environment. You see the full key once, when
            you create it.
          </p>
        </div>
        {keys.length > 0 && createButton}
      </div>
      {keys.length === 0 ? (
        <section aria-labelledby="first-key" className="empty">
          <h2 id="first-key">Create a key to connect your app</h2>
          <p>
            Your app sends the key with every request. Creating one is free.
            {paid
              ? ` You have ${credits(paid)} ready to use.`
              : " You'll need at least $10 in credits before you can use the API."}
          </p>
          <div className="empty-actions">
            {createButton}
            <ButtonLink size="lg" href={ROUTES.quickstart}>
              Read the quickstart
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
                    ? `${ROUTES.quickstart}#send-a-prompt`
                    : `${ROUTES.credits}?add`
                }
              >
                {paid ? "Send a prompt" : "Add credits"}
              </ButtonLink>
            }
            title={
              paid
                ? "You're ready for your first request"
                : "Add credits before your first request"
            }
            tone="info"
          >
            {paid
              ? "The quickstart has the code. It uses 60 credits."
              : "Keys are free, but making something uses credits. $10 buys 1,000."}
          </Alert>
          <table className="keys">
            <caption className="visually-hidden">API keys</caption>
            <thead>
              <tr>
                <th scope="col">Name</th>
                <th scope="col">Key</th>
                <th scope="col">Environment</th>
                <th scope="col">Expires</th>
                <th scope="col">Last used</th>
                <th scope="col">
                  <span className="visually-hidden">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {keys.map((item) => (
                <tr key={item.id}>
                  <th scope="row">{item.name}</th>
                  <td data-label="Key">
                    <code>key_…{item.last4}</code>
                  </td>
                  <td data-label="Environment">{title(item.environment)}</td>
                  <td data-label="Expires">{expiryText(item)}</td>
                  <td data-label="Last used">
                    {item.lastUsedAt ? day(item.lastUsedAt) : "Never"}
                  </td>
                  <td>
                    <Button
                      aria-label={`Disable ${item.name}`}
                      id={`disable-${item.id}`}
                      onClick={() => {
                        opener.current = `disable-${item.id}`;
                        setKey(item);
                        setStep("disable");
                      }}
                    >
                      Disable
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
