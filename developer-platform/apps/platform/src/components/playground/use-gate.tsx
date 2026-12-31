"use client";

import { useText } from "@repo/shared/content/text";
import { needsTerms } from "@repo/shared/sim/store";
import { useDemo } from "@repo/shared/sim/use-demo";
import { Dialog, type DialogStep } from "@repo/shared/ui/dialog";
import { useRef, useState } from "react";
import { askAdminStep, mayAccept, termsStep } from "../terms";
import { useLogIn } from "./log-in";
import { type SignUpStep, signUpSteps } from "./sign-up-steps";

interface Copy {
  /** Replaces the sign-up title, which talks about a run. */
  signUp?: { title: string; description: string };
  /** What the terms come before. Leave it out where they aren't needed yet. */
  terms?: string;
}

/** Asks for an account and the terms when they are missing, then goes on. */
export function useGate(returnTo?: () => HTMLElement | null) {
  const text = useText();
  const state = useDemo();
  const logIn = useLogIn();
  const [step, setStep] = useState<SignUpStep | "terms">("sign-up");
  const [open, setOpen] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [copy, setCopy] = useState<Copy>({});
  const next = useRef(() => {});

  const finish = () => {
    setOpen(false);
    next.current();
  };
  const termsDue = Boolean(copy.terms && state && needsTerms(state));

  /** `action` runs later, so it has to read the state again. */
  const gate = (wanted: Copy, action: () => void) => {
    if (!state) return;
    const terms = wanted.terms && needsTerms(state);
    if (state.account && !terms) {
      action();
      return;
    }
    next.current = action;
    setCopy(wanted);
    setAgreed(false);
    setStep(state.account ? "terms" : "sign-up");
    setOpen(true);
  };

  const steps: Record<SignUpStep | "terms", () => DialogStep> = {
    ...signUpSteps({
      text,
      logIn,
      go: setStep,
      copy: copy.signUp,
      onDone: () => (termsDue ? setStep("terms") : finish()),
    }),
    terms: () => {
      const onDecline = () => setOpen(false);
      if (state && !mayAccept(state))
        return askAdminStep({ text, state, onDecline });
      return termsStep({
        text,
        title: copy.terms ?? "",
        agreed,
        setAgreed,
        onAgree: finish,
        onDecline,
      });
    },
  };

  return {
    gate,
    gateDialog: (
      <Dialog
        {...steps[step]()}
        onClose={() => setOpen(false)}
        open={open}
        returnTo={returnTo}
      />
    ),
  };
}
