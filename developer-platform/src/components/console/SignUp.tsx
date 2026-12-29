import { useEffect, useRef, useState } from "react";
import { ROUTES } from "../../docs/links";
import { SAMPLE_EMAIL, SAMPLE_PROJECT } from "../../sim/store";
import { updateDemo } from "../../sim/use-demo";
import { PolicyLink } from "../terms";
import { Alert } from "../ui/alert";
import { Button } from "../ui/button";
import { Hint, Input } from "../ui/field";

const SAMPLE = {
  email: SAMPLE_EMAIL,
  password: "sample-password",
  code: "4826 1903",
};

type Step = "account" | "email" | "project";

/** The account details are fixed samples, so nobody can enter real ones. */
export function SignUp() {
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
      setError("Enter a name for this project.");
      document.getElementById("project")?.focus();
      return;
    }
    const saved = updateDemo((state) => ({
      ...state,
      account: { project: name },
    }));
    if (saved) location.assign(ROUTES.keys);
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
            Create your account
          </h1>
          <p>Build with Runway models in your own app.</p>
        </div>
        <div className="stack">
          <Button
            size="lg"
            onClick={() => setStep("project")}
            variant="secondary"
          >
            Continue with Google
          </Button>
          <Button
            size="lg"
            onClick={() => setStep("project")}
            variant="secondary"
          >
            Continue with Apple
          </Button>
        </div>
        <p className="divider">or use your email</p>
        <Input
          aria-describedby="password-hint"
          id="email"
          label="Email"
          readOnly
          type="email"
          value={SAMPLE.email}
        />
        <Input
          data-1p-ignore
          data-lpignore="true"
          hint="Sample details, filled in for you. You can't type your own in this demo."
          id="password"
          label="Password"
          readOnly
          type="password"
          value={SAMPLE.password}
        />
        <Button size="lg" type="submit" variant="primary">
          Create account
        </Button>
        <p className="muted">
          You'll review the API terms before your first run, key or purchase.
          Read the <PolicyLink to="terms">Terms of Use</PolicyLink>,{" "}
          <PolicyLink to="usage">Usage Policy</PolicyLink> and{" "}
          <PolicyLink to="privacy">Privacy Policy</PolicyLink> now.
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
            Check your email
          </h1>
          <p>
            We sent an 8-digit code to {SAMPLE.email}. It works for 10 minutes.
          </p>
        </div>
        <p className="visually-hidden" role="status">
          {resent && "New code sent. Earlier codes no longer work."}
        </p>
        {resent && (
          <Alert
            title="New code sent. Earlier codes no longer work."
            tone="success"
          />
        )}
        <div className="grid gap-1.5">
          <p className="font-medium">8-digit code</p>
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
          <Hint>A sample code, filled in for you. No email was sent.</Hint>
        </div>
        <div className="stack">
          <Button size="lg" type="submit" variant="primary">
            Confirm email
          </Button>
          <Button size="lg" onClick={() => setResent(true)}>
            Send a new code
          </Button>
          <Button size="lg" onClick={() => setStep("account")}>
            Back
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
          Name your first project
        </h1>
        <p>A project holds its own API keys, usage and settings.</p>
      </div>
      {unsaved && (
        <Alert live title="Your browser is blocking storage" tone="warning">
          This demo keeps your steps in this browser. Allow site data for this
          page, then try again.
        </Alert>
      )}
      <Input
        error={error}
        hint="You can rename it later."
        id="project"
        label="Project name"
        maxLength={64}
        onChange={(event) => {
          setProject(event.target.value);
          setError("");
        }}
        value={project}
      />
      <Button size="lg" type="submit" variant="primary">
        Create project
      </Button>
    </form>
  );
}
