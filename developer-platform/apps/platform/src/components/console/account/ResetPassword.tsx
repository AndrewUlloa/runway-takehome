"use client";

import { ROUTES } from "@repo/shared/content/links";
import { localized, useText } from "@repo/shared/content/text";
import { SAMPLE_EMAIL } from "@repo/shared/sim/store";
import { Button, ButtonLink } from "@repo/shared/ui/button";
import { Hint, Input } from "@repo/shared/ui/field";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { useQuery } from "../use-query";
import {
  logIn,
  NoEmail,
  REQUEST_MS,
  SamplePassword,
  StorageBlocked,
} from "./sample";

type Step = "ask" | "sent" | "choose" | "saved" | "expired";

/** `?new-login` comes from "No, change my password". `?expired` is a link that
 * was opened too late. */
export const ResetPassword = localized(function ResetPassword() {
  const { t, to } = useText();
  const query = useQuery();
  const unknown = query.has("new-login");
  const start: Step = unknown
    ? "choose"
    : query.has("expired")
      ? "expired"
      : "ask";
  const [moved, setMoved] = useState<Step | null>(null);
  const [busy, setBusy] = useState(false);
  const [unsaved, setUnsaved] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const step = moved ?? start;

  useEffect(() => {
    if (moved) heading.current?.focus();
  }, [moved]);

  const wait = (after: () => void) => {
    if (busy) return;
    setBusy(true);
    setTimeout(() => {
      setBusy(false);
      after();
    }, REQUEST_MS);
  };

  const head = (title: string, body: string) => (
    <div className="auth-head">
      <h1 ref={heading} tabIndex={-1}>
        {title}
      </h1>
      <p>{body}</p>
    </div>
  );
  const back = (
    <ButtonLink href={to(ROUTES.logIn)} size="lg">
      {t("Back to log in")}
    </ButtonLink>
  );
  const form = (onSubmit: () => void, children: ReactNode) => (
    <form
      className="auth"
      key={step}
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
    >
      {children}
    </form>
  );

  if (step === "ask")
    return form(
      () => wait(() => setMoved("sent")),
      <>
        {head(
          t("Reset your password"),
          t("Enter your email and we'll send you a link to choose a new one."),
        )}
        <Input
          hint={t(
            "Sample details, filled in for you. You can't type your own in this demo.",
          )}
          id="email"
          label={t("Email")}
          readOnly
          type="email"
          value={SAMPLE_EMAIL}
        />
        <div className="stack">
          <Button
            busy={busy}
            busyLabel={t("Sending…")}
            size="lg"
            type="submit"
            variant="primary"
          >
            {t("Send reset link")}
          </Button>
          {back}
        </div>
        <p className="visually-hidden" role="status">
          {busy ? t("Sending…") : ""}
        </p>
      </>,
    );

  if (step === "sent")
    return (
      <div className="auth">
        {head(
          t("Check your email"),
          t(
            "If {email} has an account, you'll get a link to choose a new password. It works for 1 hour.",
            { email: SAMPLE_EMAIL },
          ),
        )}
        <div className="stack">
          <ButtonLink href={to(ROUTES.logIn)} size="lg" variant="primary">
            {t("Back to log in")}
          </ButtonLink>
          <Button onClick={() => setMoved("ask")} size="lg">
            {t("Use a different email")}
          </Button>
        </div>
        <NoEmail />
        <div className="demo-step">
          <Hint>{t("No email was sent, because this is a demo.")}</Hint>
          <button
            className="text-link inline-flex min-h-6 items-center pointer-coarse:min-h-11"
            onClick={() => setMoved("choose")}
            type="button"
          >
            {t("Open the sample link")}
          </button>
        </div>
      </div>
    );

  if (step === "choose")
    return form(
      () => wait(() => setMoved("saved")),
      <>
        {head(
          t("Choose a new password"),
          t("For {email}. Saving it logs you out on every other device.", {
            email: SAMPLE_EMAIL,
          }),
        )}
        <SamplePassword
          hint={t(
            "Sample details, filled in for you. You can't type your own in this demo.",
          )}
          label={t("New password")}
        />
        <Button
          busy={busy}
          busyLabel={t("Saving…")}
          size="lg"
          type="submit"
          variant="primary"
        >
          {t("Save password")}
        </Button>
        <p className="visually-hidden" role="status">
          {busy ? t("Saving…") : ""}
        </p>
      </>,
    );

  if (step === "expired")
    return (
      <div className="auth">
        {head(
          t("This link has expired"),
          t(
            "Reset links work once, for 1 hour. Your old password still works.",
          ),
        )}
        <div className="stack">
          <Button
            busy={busy}
            busyLabel={t("Sending…")}
            onClick={() => wait(() => setMoved("sent"))}
            size="lg"
            variant="primary"
          >
            {t("Send a new link")}
          </Button>
          {back}
        </div>
      </div>
    );

  const go = (route: string) => () => {
    if (logIn()) location.assign(to(route));
    else setUnsaved(true);
  };
  return (
    <div className="auth">
      {head(
        t("Your password is changed"),
        unknown
          ? t(
              "We logged out every other device. Your API keys still work, so disable any you didn't create.",
            )
          : t("Use it the next time you log in. Your API keys still work."),
      )}
      {unsaved && <StorageBlocked />}
      <div className="stack">
        {unknown && (
          <Button onClick={go(ROUTES.keys)} size="lg" variant="primary">
            {t("Review your API keys")}
          </Button>
        )}
        <Button
          onClick={go(ROUTES.console)}
          size="lg"
          variant={unknown ? "ghost" : "primary"}
        >
          {t("Go to console")}
        </Button>
      </div>
    </div>
  );
});
