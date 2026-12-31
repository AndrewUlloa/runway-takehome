"use client";

import { ROUTES } from "@repo/shared/content/links";
import { localized, useText } from "@repo/shared/content/text";
import {
  changeOrganization,
  DOMAIN,
  ORGANIZATION,
  organizationOf,
} from "@repo/shared/sim/organization";
import { updateDemo, useDemo } from "@repo/shared/sim/use-demo";
import { Alert } from "@repo/shared/ui/alert";
import { Button, ButtonLink } from "@repo/shared/ui/button";
import { Input, Textarea } from "@repo/shared/ui/field";
import { LoaderCircle } from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { ExampleChooser } from "../ExampleChooser";
import { useQuery } from "../use-query";
import { logIn, REQUEST_MS, StorageBlocked } from "./sample";

const OPENING_MS = 1800;
const TRIES = 5;
const HOUR_MS = 3_600_000;
const JONAS = `jonas@${DOMAIN}`;
const MAYA = `maya@${DOMAIN}`;

const EXAMPLES = [
  "first",
  "unknown",
  "must-use",
  "not-added",
  "down",
  "failed",
  "removed",
  "owner",
  "wrong-code",
] as const;
type Example = (typeof EXAMPLES)[number];

type Step =
  | "company"
  | "leaving"
  | "must-use"
  | "first"
  | "not-added"
  | "asked"
  | "down"
  | "failed"
  | "removed"
  | "code"
  | "email-code"
  | "too-many"
  | "recovered";

/** Where an example begins, and what the login provider answers. */
const STARTS: Partial<Record<Example, Step>> = {
  "must-use": "must-use",
  owner: "code",
  "wrong-code": "code",
};
const ANSWERS: Partial<Record<Example, Step>> = {
  "not-added": "not-added",
  down: "down",
  failed: "failed",
  removed: "removed",
  owner: "down",
  "wrong-code": "down",
};

/** Company login, and recovery codes for an owner who can't use it. Every
 * detail is a fixed sample. */
export const CompanyLogIn = localized(function CompanyLogIn() {
  const { t } = useText();
  const chosen = useQuery().get("example");
  const id = EXAMPLES.find((one) => one === chosen) ?? "first";
  const names: Record<Example, string> = {
    first: t("Your first login"),
    unknown: t("Your company isn't set up"),
    "must-use": t("Passwords are off"),
    "not-added": t("You don't have access yet"),
    down: t("Okta isn't answering"),
    failed: t("The login fails"),
    removed: t("Your access ended"),
    owner: t("An owner uses a recovery code"),
    "wrong-code": t("A recovery code is wrong"),
  };
  return (
    <div className="auth">
      <Steps example={id} key={id} />
      <ExampleChooser
        hint={t(
          "Sample details, filled in for you. You can't type your own in this demo.",
        )}
        options={EXAMPLES.map((value) => ({ value, label: names[value] }))}
        value={id}
      />
    </div>
  );
});

function Steps({ example }: { example: Example }) {
  const { t, to, clock, count } = useText();
  const state = useDemo();
  const [step, setStep] = useState<Step>(STARTS[example] ?? "company");
  const [moves, setMoves] = useState(0);
  const [busy, setBusy] = useState(false);
  const [tries, setTries] = useState(TRIES);
  const [unknown, setUnknown] = useState(false);
  const [until, setUntil] = useState(0);
  const [unsaved, setUnsaved] = useState(false);
  const [news, setNews] = useState("");
  const [again, setAgain] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const timer = useRef(0);

  const go = (next: Step) => {
    clearTimeout(timer.current);
    setBusy(false);
    setNews("");
    setUnknown(false);
    setStep(next);
    setMoves((current) => current + 1);
  };
  /** Runs once. The button that started it stays, and says it is busy. */
  const wait = (after: () => void, delay = REQUEST_MS) => {
    if (busy) return;
    setBusy(true);
    timer.current = window.setTimeout(() => {
      setBusy(false);
      after();
    }, delay);
  };
  /** A failed login works the second time. */
  const answer: Step =
    again && example === "failed" ? "first" : (ANSWERS[example] ?? "first");
  const openProvider = () => {
    go("leaving");
    timer.current = window.setTimeout(() => {
      setAgain(true);
      go(answer);
    }, OPENING_MS);
  };

  useEffect(() => () => clearTimeout(timer.current), []);
  // Each step moves focus to its title, so it is read out.
  useEffect(() => {
    if (moves === 0) return;
    const field = step === "code" && document.getElementById("recovery-code");
    (field || heading.current)?.focus();
  }, [moves, step]);

  const enter = (route: string, optional?: boolean) => {
    const saved =
      logIn() &&
      (!(optional && state && organizationOf(state).sso) ||
        updateDemo((current) => {
          const { sso } = organizationOf(current);
          return sso?.required
            ? changeOrganization(
                current,
                { sso: { ...sso, required: false } },
                [{ what: "sso-optional", name: "Okta" }],
              )
            : current;
        }));
    if (saved) location.assign(to(route));
    else setUnsaved(true);
  };

  const head = (title: string, body: ReactNode) => (
    <div className="auth-head">
      <h1 ref={heading} tabIndex={-1}>
        {title}
      </h1>
      <p className="wrap-anywhere">{body}</p>
    </div>
  );
  const button = (label: string, onClick: () => void, primary?: boolean) => (
    <Button
      blocked={busy && !primary}
      busy={busy && primary}
      busyLabel={primary ? label : undefined}
      onClick={onClick}
      size="lg"
      variant={primary ? "primary" : "secondary"}
    >
      {label}
    </Button>
  );
  const under = (label: string, onClick: () => void) => (
    <button
      className="text-link inline-flex min-h-6 items-center self-start pointer-coarse:min-h-11"
      onClick={onClick}
      type="button"
    >
      {label}
    </button>
  );
  const link = (label: string, route: string, primary?: boolean) => (
    <ButtonLink
      href={to(route)}
      size="lg"
      variant={primary ? "primary" : "secondary"}
    >
      {label}
    </ButtonLink>
  );
  const submit = (label: string, working: string) => (
    <>
      <Button
        busy={busy}
        busyLabel={working}
        size="lg"
        type="submit"
        variant="primary"
      >
        {label}
      </Button>
      <p className="visually-hidden" role="status">
        {busy ? working : ""}
      </p>
    </>
  );
  const form = (act: () => void, children: ReactNode) => (
    <form
      className="contents"
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        wait(act);
      }}
    >
      {children}
    </form>
  );
  const startCode = () => {
    setTries(TRIES);
    go("code");
  };
  const checking = t("Checking…");

  const steps: Record<Step, () => ReactNode> = {
    company: () =>
      form(
        () => {
          if (example !== "unknown") return openProvider();
          setUnknown(true);
          document.getElementById("work-email")?.focus();
        },
        <>
          {head(
            t("Log in with your company"),
            t(
              "Enter your work email. We'll take you to your company's login page.",
            ),
          )}
          <Input
            error={
              unknown
                ? t(
                    "This company hasn't set up single sign-on. Check the address, or log in with a password.",
                  )
                : ""
            }
            id="work-email"
            label={t("Work email")}
            readOnly
            type="email"
            value={
              example === "unknown" ? "jonas@northlight-studio.example" : JONAS
            }
          />
          <div className="stack">
            {submit(t("Continue"), checking)}
            {unknown && link(t("Log in with a password"), ROUTES.logIn)}
          </div>
          {!unknown && (
            <a
              className="text-link inline-flex min-h-6 items-center self-start pointer-coarse:min-h-11"
              href={to(ROUTES.logIn)}
            >
              {t("Log in another way")}
            </a>
          )}
        </>,
      ),
    leaving: () => (
      <>
        {head(
          t("Taking you to Okta"),
          t(
            "{organization} uses Okta for logging in. You come back here afterwards.",
            { organization: ORGANIZATION },
          ),
        )}
        <p className="flex items-center gap-2">
          <LoaderCircle
            aria-hidden
            className="motion-safe:animate-spin"
            size={16}
            strokeWidth={1.5}
          />
          {t("Opening {address}", { address: "northlight.okta.example" })}
        </p>
        {under(t("Open Okta yourself"), () => {
          setAgain(true);
          go(answer);
        })}
      </>
    ),
    "must-use": () => (
      <>
        {head(
          t("{organization} uses Okta", { organization: ORGANIZATION }),
          t(
            "Passwords are off for {email}. Log in with your company account instead.",
            { email: JONAS },
          ),
        )}
        <div className="stack">
          {button(t("Continue with Okta"), openProvider, true)}
          {button(t("Use another email"), () => go("company"))}
        </div>
      </>
    ),
    first: () => (
      <>
        {head(
          t("Welcome to {organization}", { organization: ORGANIZATION }),
          `${t("Your company's login gave you access.")} ${t("You don't need a Runway password.")}`,
        )}
        {unsaved && <StorageBlocked />}
        <dl className="facts">
          {[
            [t("Your role"), t("Developer")],
            [t("Projects"), "Storyboard app, Catalog tests"],
            [t("You can"), t("Create keys, see usage and requests")],
          ].map(([name, value]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <div className="stack">
          {button(
            t("Open {organization}", { organization: ORGANIZATION }),
            () => enter(ROUTES.console),
            true,
          )}
        </div>
        <p className="muted">
          {t("In this demo, the console opens as Maya Chen, an owner.")}
        </p>
      </>
    ),
    "not-added": () =>
      form(
        () => go("asked"),
        <>
          {head(
            t("You don't have access yet"),
            t(
              "You logged in to Okta as {email}, but your company hasn't added you to Runway.",
              { email: JONAS },
            ),
          )}
          <Textarea
            hint={t(
              "Maya Chen manages access. An IT admin can also add you in Okta.",
            )}
            id="access-message"
            label={t("Message to Maya Chen (optional)")}
            readOnly
            rows={2}
            value={t("I'm joining the Storyboard app team.")}
          />
          <div className="stack">
            {submit(t("Ask for access"), t("Sending…"))}
            {button(t("Use another account"), () => go("company"))}
          </div>
        </>,
      ),
    asked: () => (
      <>
        {head(
          t("We asked Maya Chen"),
          `${t("You'll get an email at {email} when you have access.", { email: JONAS })} ${t("Requests stay open for 7 days.")}`,
        )}
        <div className="stack">{link(t("Back to log in"), ROUTES.logIn)}</div>
        <p className="muted">
          {t("No email was sent, because this is a demo.")}
        </p>
      </>
    ),
    down: () => (
      <>
        {head(
          t("Okta isn't answering"),
          `${t("We can't check who you are right now.")} ${t("Your company's API keys still work.")}`,
        )}
        <div className="stack">
          {button(t("Try again"), openProvider, true)}
          {link(t("See system status"), ROUTES.status)}
        </div>
        {under(t("Owner? Use a recovery code"), startCode)}
      </>
    ),
    failed: () => (
      <>
        {head(
          t("We couldn't log you in"),
          `${t("Okta sent an answer we couldn't use.")} ${t("It may have taken too long, so try once more.")}`,
        )}
        <div className="stack">
          {button(t("Try again"), openProvider, true)}
          {button(t("Use another account"), () => go("company"))}
        </div>
        {under(t("Owner? Use a recovery code"), startCode)}
      </>
    ),
    removed: () => (
      <>
        {head(
          t("Your access to {organization} ended", {
            organization: ORGANIZATION,
          }),
          `${t("Your company removed {email} from Runway.", { email: JONAS })} ${t("Keys you created there may still work, and {organization} manages them.", { organization: ORGANIZATION })}`,
        )}
        <div className="stack">
          {link(t("Log in with another account"), ROUTES.logIn, true)}
        </div>
      </>
    ),
    code: () =>
      form(
        () => {
          if (example !== "wrong-code") return go("email-code");
          if (tries === 1) {
            setUntil(Date.now() + HOUR_MS);
            return go("too-many");
          }
          setTries(tries - 1);
          document.getElementById("recovery-code")?.focus();
        },
        <>
          {head(
            t("Use a recovery code"),
            `${t("For owners of {organization} who can't log in with Okta.", { organization: ORGANIZATION })} ${t("We'll email you a second code to check it's you.")}`,
          )}
          <Input
            id="owner-email"
            label={t("Your email")}
            readOnly
            type="email"
            value={MAYA}
          />
          <Input
            mono
            error={
              tries < TRIES
                ? `${t("That code doesn't match, or it was used before.")} ${count(tries, "You have {count} try left.", "You have {count} tries left.")}`
                : ""
            }
            hint={`${t("It looks like {code}.", { code: "1A2B-3C4D" })} ${t("Each code works once.")}`}
            id="recovery-code"
            label={t("Recovery code")}
            readOnly
            value={example === "wrong-code" ? "4K7P-9QXN" : "4K7P-9QXM"}
          />
          <div className="stack">{submit(t("Continue"), checking)}</div>
          {under(t("Try Okta again"), openProvider)}
        </>,
      ),
    "email-code": () =>
      form(
        () => {
          if (state?.sample)
            updateDemo((current) =>
              changeOrganization(current, {}, [{ what: "code-used" }]),
            );
          go("recovered");
        },
        <>
          {head(
            t("Check your email"),
            `${t("Your recovery code works.")} ${t("Now enter the 8-digit code we sent to {email}.", { email: MAYA })} ${t("It works for 10 minutes.")}`,
          )}
          <Input
            mono
            hint={t("No email was sent, because this is a demo.")}
            id="email-code"
            label={t("8-digit code")}
            readOnly
            value="52073941"
          />
          <div className="stack">{submit(t("Log in"), t("Logging in…"))}</div>
          {under(t("Send a new code"), () =>
            setNews(t("This demo sends no code. The sample still works.")),
          )}
          <p className="text-text-secondary" role="status">
            {news}
          </p>
        </>,
      ),
    "too-many": () => (
      <>
        {head(
          t("Too many tries"),
          `${t("Recovery codes are off for {email} until {time}.", { email: MAYA, time: clock(until) })} ${t("Every owner and admin of {organization} would get an email.", { organization: ORGANIZATION })}`,
        )}
        <div className="stack">
          {button(t("Try Okta again"), openProvider, true)}
          {link(t("Contact support"), ROUTES.support)}
        </div>
      </>
    ),
    recovered: () => (
      <>
        {head(
          t("You're in"),
          `${t("That recovery code is used up, and 5 are left.")} ${t("This login is in the audit log, and the other admins would get an email.")}`,
        )}
        {unsaved && <StorageBlocked />}
        <Alert title={t("Okta still doesn't work")} tone="warning">
          {t(
            "Nobody else can log in until you fix it or let people use passwords.",
          )}
        </Alert>
        <div className="stack">
          {button(t("Fix single sign-on"), () => enter(ROUTES.security), true)}
          {button(t("Let people use passwords"), () =>
            enter(ROUTES.security, true),
          )}
        </div>
        {under(t("Do this later"), () => enter(ROUTES.console))}
      </>
    ),
  };

  return steps[step]();
}
