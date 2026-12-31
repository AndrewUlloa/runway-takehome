"use client";

import { ROUTES } from "@repo/shared/content/links";
import { localized, useText } from "@repo/shared/content/text";
import { DAY_MS } from "@repo/shared/sim/keys";
import { SAMPLE_EMAIL } from "@repo/shared/sim/store";
import { Button, ButtonLink } from "@repo/shared/ui/button";
import { Input } from "@repo/shared/ui/field";
import { useState } from "react";
import { nextPage } from "../use-account";
import { useQuery } from "../use-query";
import { logIn, REQUEST_MS, SamplePassword, StorageBlocked } from "./sample";

/** `?next=` is the page to open afterwards. `?new-login` is the question that
 * an email about an unknown device opens. */
export const LogIn = localized(function LogIn() {
  const { t, to } = useText();
  const query = useQuery();
  const [busy, setBusy] = useState(false);
  const [unsaved, setUnsaved] = useState(false);

  const enter = () => {
    if (logIn()) location.assign(nextPage(to(ROUTES.console)));
    else {
      setBusy(false);
      setUnsaved(true);
    }
  };

  if (query.has("new-login")) return <NewLogin onYes={enter} />;

  return (
    <form
      className="auth"
      onSubmit={(event) => {
        event.preventDefault();
        if (busy) return;
        setBusy(true);
        setUnsaved(false);
        setTimeout(enter, REQUEST_MS);
      }}
    >
      <div className="auth-head">
        <h1>{t("Log in")}</h1>
      </div>
      {unsaved && <StorageBlocked />}
      <div className="stack">
        <Button blocked={busy} onClick={enter} size="lg" variant="secondary">
          {t("Continue with Google")}
        </Button>
        <Button blocked={busy} onClick={enter} size="lg" variant="secondary">
          {t("Continue with Apple")}
        </Button>
        <ButtonLink
          href={to(ROUTES.companyLogIn)}
          size="lg"
          variant="secondary"
        >
          {t("Log in with your company")}
        </ButtonLink>
      </div>
      <p className="divider">{t("or use your email")}</p>
      <div className="form">
        <Input
          id="email"
          label={t("Email")}
          readOnly
          type="email"
          value={SAMPLE_EMAIL}
        />
        <SamplePassword
          hint={t(
            "Sample details, filled in for you. You can't type your own in this demo.",
          )}
          label={t("Password")}
        />
        <a
          className="text-link relative justify-self-start pointer-coarse:after:absolute pointer-coarse:after:-inset-y-3 pointer-coarse:after:inset-x-0"
          href={to(ROUTES.resetPassword)}
        >
          {t("Forgot your password?")}
        </a>
      </div>
      <Button
        busy={busy}
        busyLabel={t("Logging in…")}
        size="lg"
        type="submit"
        variant="primary"
      >
        {t("Log in")}
      </Button>
      <p className="visually-hidden" role="status">
        {busy ? t("Logging in…") : ""}
      </p>
      <p className="switch">
        {t("New to Runway Dev?")}{" "}
        <a className="text-link" href={to(ROUTES.signUp)}>
          {t("Sign up")}
        </a>
      </p>
    </form>
  );
});

function NewLogin({ onYes }: { onYes: () => void }) {
  const { t, to, clock, monthDay } = useText();
  const [at] = useState(() => new Date(Date.now() - DAY_MS).setHours(14, 4));
  const facts = [
    [t("When"), t("{day}, {time}", { day: monthDay(at), time: clock(at) })],
    [
      t("Device"),
      t("{browser} on {system}", { browser: "Chrome", system: "Windows" }),
    ],
    [t("Near"), t("Chicago, Illinois")],
  ];
  return (
    <div className="auth">
      <div className="auth-head">
        <h1>{t("Was this you?")}</h1>
        <p>
          {t(
            "Someone logged in to {email} from a device we have not seen before.",
            { email: SAMPLE_EMAIL },
          )}
        </p>
      </div>
      <dl className="facts">
        {facts.map(([term, value]) => (
          <div key={term}>
            <dt>{term}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <div className="stack">
        <Button onClick={onYes} size="lg" variant="primary">
          {t("Yes, that was me")}
        </Button>
        <ButtonLink
          href={`${to(ROUTES.resetPassword)}?new-login`}
          size="lg"
          variant="secondary"
        >
          {t("No, change my password")}
        </ButtonLink>
      </div>
    </div>
  );
}
