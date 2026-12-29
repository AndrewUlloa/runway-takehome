import { SAMPLE_EMAIL, SAMPLE_PROJECT, TRIAL_CREDITS } from "../../sim/store";
import { updateDemo } from "../../sim/use-demo";
import { Button } from "../ui/button";
import type { DialogStep } from "../ui/dialog";
import { Input } from "../ui/field";

export type SignUpStep = "sign-up" | "code-sent";

interface Options {
  go: (step: SignUpStep) => void;
  onDone: () => void;
}

/** A short sign-up that keeps the draft on screen behind it. */
export function signUpSteps({
  go,
  onDone,
}: Options): Record<SignUpStep, () => DialogStep> {
  const finish = () => {
    updateDemo((state) => ({ ...state, account: { project: SAMPLE_PROJECT } }));
    onDone();
  };
  return {
    "sign-up": () => ({
      title: "Sign up to run this",
      description: `Your prompt and settings are saved. New accounts get ${TRIAL_CREDITS} trial credits, with no card needed.`,
      actions: (
        <>
          <Button onClick={finish} size="lg" variant="secondary">
            Continue with Google
          </Button>
          <Button
            data-autofocus
            onClick={() => go("code-sent")}
            size="lg"
            variant="primary"
          >
            Continue with email
          </Button>
        </>
      ),
      children: (
        <Input
          hint="A sample address, filled in for you. You can't type your own in this demo."
          id="sign-up-email"
          label="Email"
          readOnly
          type="email"
          value={SAMPLE_EMAIL}
        />
      ),
    }),
    "code-sent": () => ({
      title: "Check your email",
      description: `We sent an 8-digit code to ${SAMPLE_EMAIL}. It works for 10 minutes.`,
      actions: (
        <>
          <Button onClick={() => go("sign-up")} size="lg" variant="secondary">
            Back
          </Button>
          <Button data-autofocus onClick={finish} size="lg" variant="primary">
            Confirm email
          </Button>
        </>
      ),
      children: (
        <Input
          hint="A sample code, filled in for you. No email was sent."
          id="sign-up-code"
          label="8-digit code"
          readOnly
          value="4826 1903"
        />
      ),
    }),
  };
}
