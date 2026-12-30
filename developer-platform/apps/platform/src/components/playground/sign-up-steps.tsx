import type { Text } from "@repo/shared/content/text";
import {
  SAMPLE_EMAIL,
  SAMPLE_PROJECT,
  TRIAL_CREDITS,
} from "@repo/shared/sim/store";
import { updateDemo } from "@repo/shared/sim/use-demo";
import { Button } from "@repo/shared/ui/button";
import type { DialogStep } from "@repo/shared/ui/dialog";
import { Input } from "@repo/shared/ui/field";

export type SignUpStep = "sign-up" | "code-sent";

interface Options {
  text: Text;
  go: (step: SignUpStep) => void;
  onDone: () => void;
  /** Replaces the words about a run, for the other pages. */
  copy?: { title: string; description: string };
}

/** A short sign-up that keeps the draft on screen behind it. */
export function signUpSteps({
  text: { t },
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
      title: copy?.title ?? t("Sign up to run this"),
      description:
        copy?.description ??
        t(
          "Your prompt and settings are saved. New accounts get {count} trial credits, with no card needed.",
          { count: String(TRIAL_CREDITS) },
        ),
      actions: (
        <>
          <Button onClick={finish} size="lg" variant="secondary">
            {t("Continue with Google")}
          </Button>
          <Button
            data-autofocus
            onClick={() => go("code-sent")}
            size="lg"
            variant="primary"
          >
            {t("Continue with email")}
          </Button>
        </>
      ),
      children: (
        <Input
          hint={t(
            "A sample address, filled in for you. You can't type your own in this demo.",
          )}
          id="sign-up-email"
          label={t("Email")}
          readOnly
          type="email"
          value={SAMPLE_EMAIL}
        />
      ),
    }),
    "code-sent": () => ({
      title: t("Check your email"),
      description: t(
        "We sent an 8-digit code to {email}. It works for 10 minutes.",
        { email: SAMPLE_EMAIL },
      ),
      actions: (
        <>
          <Button onClick={() => go("sign-up")} size="lg" variant="secondary">
            {t("Back")}
          </Button>
          <Button data-autofocus onClick={finish} size="lg" variant="primary">
            {t("Confirm email")}
          </Button>
        </>
      ),
      children: (
        <Input
          hint={t("A sample code, filled in for you. No email was sent.")}
          id="sign-up-code"
          label={t("8-digit code")}
          readOnly
          value="4826 1903"
        />
      ),
    }),
  };
}
