"use client";

import { ROUTES } from "@repo/shared/content/links";
import { localized, useText } from "@repo/shared/content/text";
import { SAMPLE_EMAIL, SAMPLE_PROJECT } from "@repo/shared/sim/store";
import { updateDemo } from "@repo/shared/sim/use-demo";
import { Alert } from "@repo/shared/ui/alert";
import { Button } from "@repo/shared/ui/button";
import { Hint, Input } from "@repo/shared/ui/field";
import { useEffect, useRef, useState } from "react";
import { PolicyText } from "../terms";

const SAMPLE = {
  email: SAMPLE_EMAIL,
  password: "sample-password",
  code: "4826 1903",
};

type Step = "account" | "email" | "project";

/** The account details are fixed samples, so nobody can enter real ones. */
export const SignUp = localized(function SignUp() {
  const { t, to } = useText();
  const [step, setStep] = useState<Step>("account");
  const [resent, setResent] = useState(false);
  const [project, setProject] = useState(SAMPLE_PROJECT);
  const [error, setError] = useState("");
  const [unsaved, setUnsaved] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const first = useRef(true);

  // biome-ignore lint/correctness/useExhaustiveDependencies: focus follows the step
  useEffect(() => {
    if (!first.current) heading.current?.focus();
    first.current = false;
  }, [step]);

  const createProject = () => {
    const name = project.trim();
    if (!name) {
      setError(t("Enter a name for this project."));
      document.getElementById("project")?.focus();
      return;
    }
    const saved = updateDemo((state) => ({
      ...state,
      account: { project: name },
    }));
    if (saved) location.assign(to(ROUTES.keys));
    else setUnsaved(true);
  };

  if (step === "account") {
    return (
      <form
        className="auth"
        onSubmit={(event) => {
          event.preventDefault();
          setStep("email");
        }}
      >
        <div className="auth-head">
          <h1 ref={heading} tabIndex={-1}>
            {t("Create your account")}
          </h1>
          <p>{t("Build with Runway models in your own app.")}</p>
        </div>
        <div className="stack">
          <Button
            size="lg"
            onClick={() => setStep("project")}
            variant="secondary"
          >
            {t("Continue with Google")}
          </Button>
          <Button
            size="lg"
            onClick={() => setStep("project")}
            variant="secondary"
          >
            {t("Continue with Apple")}
          </Button>
        </div>
        <p className="divider">{t("or use your email")}</p>
        <div className="form">
          <Input
            aria-describedby="password-hint"
            id="email"
            label={t("Email")}
            readOnly
            type="email"
            value={SAMPLE.email}
          />
          <Input
            data-1p-ignore
            data-lpignore="true"
            hint={t(
              "Sample details, filled in for you. You can't type your own in this demo.",
            )}
            id="password"
            label={t("Password")}
            readOnly
            type="password"
            value={SAMPLE.password}
          />
        </div>
        <Button size="lg" type="submit" variant="primary">
          {t("Create account")}
        </Button>
        <p className="muted">
          <PolicyText
            links={["terms", "usage", "privacy"]}
            text={t(
              "You'll review the API terms before your first run, key or purchase. Read the [Terms of Use], [Usage Policy] and [Privacy Policy] now.",
            )}
          />
        </p>
        <p className="switch">
          {t("Already have an account?")}{" "}
          <a className="text-link" href={to(ROUTES.logIn)}>
            {t("Log in")}
          </a>
        </p>
      </form>
    );
  }

  if (step === "email") {
    return (
      <form
        className="auth"
        onSubmit={(event) => {
          event.preventDefault();
          setStep("project");
        }}
      >
        <div className="auth-head">
          <h1 ref={heading} tabIndex={-1}>
            {t("Check your email")}
          </h1>
          <p>
            {t("We sent an 8-digit code to {email}. It works for 10 minutes.", {
              email: SAMPLE.email,
            })}
          </p>
        </div>
        <p className="visually-hidden" role="status">
          {resent && t("New code sent. Earlier codes no longer work.")}
        </p>
        {resent && (
          <Alert
            title={t("New code sent. Earlier codes no longer work.")}
            tone="success"
          />
        )}
        <div className="grid gap-1.5">
          <p className="font-medium">{t("8-digit code")}</p>
          <p className="visually-hidden">{SAMPLE.code}</p>
          <div aria-hidden="true" className="code-boxes">
            {SAMPLE.code.split(" ").map((group) => (
              <span key={group}>
                {group.split("").map((digit) => (
                  <span key={digit}>{digit}</span>
                ))}
              </span>
            ))}
          </div>
          <Hint>
            {t("A sample code, filled in for you. No email was sent.")}
          </Hint>
        </div>
        <div className="stack">
          <Button size="lg" type="submit" variant="primary">
            {t("Confirm email")}
          </Button>
          <Button size="lg" onClick={() => setResent(true)}>
            {t("Send a new code")}
          </Button>
          <Button size="lg" onClick={() => setStep("account")}>
            {t("Back")}
          </Button>
        </div>
      </form>
    );
  }

  return (
    <form
      className="auth"
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        createProject();
      }}
    >
      <div className="auth-head">
        <h1 ref={heading} tabIndex={-1}>
          {t("Name your first project")}
        </h1>
        <p>{t("A project holds its own API keys, usage and settings.")}</p>
      </div>
      {unsaved && (
        <Alert
          live
          title={t("Your browser is blocking storage")}
          tone="warning"
        >
          {t(
            "This demo keeps your steps in this browser. Allow site data for this page, then try again.",
          )}
        </Alert>
      )}
      <Input
        error={error}
        hint={t("You can rename it later.")}
        id="project"
        label={t("Project name")}
        maxLength={64}
        onChange={(event) => {
          setProject(event.target.value);
          setError("");
        }}
        value={project}
      />
      <Button size="lg" type="submit" variant="primary">
        {t("Create project")}
      </Button>
    </form>
  );
});
