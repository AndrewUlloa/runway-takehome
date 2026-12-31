import type { Text } from "@repo/shared/content/text";
import {
  SAMPLE_EMAIL,
  SAMPLE_PROJECT,
  TRIAL_CREDITS,
} from "@repo/shared/sim/store";
import { updateDemo } from "@repo/shared/sim/use-demo";
import { Button } from "@repo/shared/ui/button";
import type { DialogStep } from "@repo/shared/ui/dialog";
import { Hint, Input } from "@repo/shared/ui/field";
import { PolicyText } from "../terms";
import { TRIAL_DAYS } from "./trial";

const SAMPLE_CODE = "4826 1903";

export type SignUpStep = "sign-up" | "code-sent";

interface Options {
  text: Text;
  /** The log in page, which comes back to this one. */
  logIn: string;
  go: (step: SignUpStep) => void;
  onDone: () => void;
  /** Replaces the words about a run, for the other pages. */
  copy?: { title: string; description: string };
}

/** A short sign-up that keeps the draft on screen behind it. */
export function signUpSteps({
  text: { t },
  logIn,
  go,
  onDone,
  copy,
}: Options): Record<SignUpStep, () => DialogStep> {
  const finish = () => {
    updateDemo((state) => ({ ...state, account: { project: SAMPLE_PROJECT } }));
    onDone();
  };
  return {
    "sign-up": () => ({
      title: copy?.title ?? t("Create an account to run this"),
      description:
        copy?.description ??
        t(
          "Your prompt and settings are saved. New accounts get {count} promotional trial credits for {days} days, with no card needed.",
          { count: String(TRIAL_CREDITS), days: String(TRIAL_DAYS) },
        ),
      actions: (
        <div className="grid w-full gap-4">
          <Button
            data-autofocus
            onClick={() => go("code-sent")}
            size="lg"
            variant="primary"
          >
            {t("Create account")}
          </Button>
          <p className="text-balance text-center text-secondary text-text-secondary">
            <PolicyText
              links={["terms", "usage", "privacy"]}
              text={t(
                "Before your first run, we'll ask you to agree to the [Terms of Use] and [Usage Policy]. The [Privacy Policy] explains how we use your details.",
              )}
            />
          </p>
          <p className="text-center text-text-secondary">
            {t("Already have an account?")}{" "}
            <a className="text-link" href={logIn}>
              {t("Log in")}
            </a>
          </p>
        </div>
      ),
      children: (
        <>
          <div className="grid gap-2">
            <Button onClick={finish} size="lg" variant="secondary">
              {t("Continue with Google")}
            </Button>
            <Button onClick={finish} size="lg" variant="secondary">
              {t("Continue with Apple")}
            </Button>
          </div>
          <p className="divider">{t("or use your email")}</p>
          <Input
            aria-describedby="sign-up-password-hint"
            id="sign-up-email"
            label={t("Email")}
            readOnly
            type="email"
            value={SAMPLE_EMAIL}
          />
          <Input
            data-1p-ignore
            data-lpignore="true"
            hint={`${t("At least 12 characters.")} ${t("Sample details, filled in for you. You can't type your own in this demo.")}`}
            id="sign-up-password"
            label={t("Password")}
            readOnly
            type="password"
            value="sample-password"
          />
        </>
      ),
    }),
    "code-sent": () => ({
      title: t("Check your email"),
      description: t(
        "We sent an 8-digit code to {email}. It works for 10 minutes.",
        { email: SAMPLE_EMAIL },
      ),
      actions: (
        <div className="grid w-full gap-2">
          <Button data-autofocus onClick={finish} size="lg" variant="primary">
            {t("Confirm email")}
          </Button>
          <Button onClick={() => go("sign-up")} size="lg">
            {t("Use a different email")}
          </Button>
        </div>
      ),
      children: (
        <div className="grid gap-1.5">
          <p className="font-medium">{t("8-digit code")}</p>
          <p className="visually-hidden">{SAMPLE_CODE}</p>
          <div aria-hidden="true" className="code-boxes">
            {SAMPLE_CODE.split(" ").map((group) => (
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
      ),
    }),
  };
}
