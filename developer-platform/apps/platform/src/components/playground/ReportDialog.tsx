"use client";

import { CopyButton } from "@repo/shared/CopyButton";
import { useText } from "@repo/shared/content/text";
import { updateDemo } from "@repo/shared/sim/use-demo";
import { Button } from "@repo/shared/ui/button";
import { Dialog, type DialogStep } from "@repo/shared/ui/dialog";
import { Textarea } from "@repo/shared/ui/field";
import { RadioCards } from "@repo/shared/ui/radio-cards";
import { useState } from "react";

const REFERENCE = "48213";
type Reason = "intimate" | "copyright" | "other";
type Step = "reason" | "details" | "received";

interface Props {
  id: string;
  open: boolean;
  onClose: () => void;
}

/** Works without an account. The details are a fixed sample. */
export function ReportDialog({ id, open, onClose }: Props) {
  const { t } = useText();
  const [step, setStep] = useState<Step>("reason");
  const [reason, setReason] = useState<Reason>("intimate");

  const close = () => {
    onClose();
    setStep("reason");
    setReason("intimate");
  };

  const SAMPLES: Record<Reason, string> = {
    intimate: t("This video shows my face and I didn't agree to it."),
    copyright: t("This copies a video that I made and own."),
    other: t("This page breaks the Usage Policy."),
  };

  const steps: Record<Step, () => DialogStep> = {
    reason: () => ({
      title: t("What's wrong with this page?"),
      actions: (
        <>
          <Button onClick={close} size="lg" variant="secondary">
            {t("Cancel")}
          </Button>
          <Button
            onClick={() => setStep("details")}
            size="lg"
            variant="primary"
          >
            {t("Continue")}
          </Button>
        </>
      ),
      children: (
        <>
          <p className="visually-hidden" id="report-reason">
            {t("What's wrong with this page?")}
          </p>
          <RadioCards
            labelledBy="report-reason"
            onChange={setReason}
            options={[
              {
                value: "intimate",
                label: t("An intimate image of me or someone else"),
                hint: t("We hide the page before we review it"),
              },
              {
                value: "copyright",
                label: t("It uses my copyrighted work"),
                hint: t("You say what was copied"),
              },
              {
                value: "other",
                label: t("Something else"),
                hint: t("Violence, hate, a child's safety or spam"),
              },
            ]}
            value={reason}
          />
        </>
      ),
    }),
    details: () => ({
      title: t("Tell us what you saw"),
      description: t(
        "The person who shared this won't see your name or email.",
      ),
      actions: (
        <>
          <Button
            onClick={() => setStep("reason")}
            size="lg"
            variant="secondary"
          >
            {t("Back")}
          </Button>
          <Button
            data-autofocus
            onClick={() => {
              if (reason === "intimate")
                updateDemo((state) => ({
                  ...state,
                  reported: [...state.reported, id],
                }));
              setStep("received");
            }}
            size="lg"
            variant="primary"
          >
            {t("Send report")}
          </Button>
        </>
      ),
      children: (
        <Textarea
          hint={t("A sample report, filled in for you. Nothing is sent.")}
          id="report-details"
          label={t("What should we know?")}
          readOnly
          rows={4}
          value={SAMPLES[reason]}
        />
      ),
    }),
    received: () => ({
      title: t("We received your report"),
      description:
        reason === "intimate"
          ? t(
              "Your reference number is {number}. The page is hidden while we review it.",
              { number: REFERENCE },
            )
          : t(
              "Your reference number is {number}. The page stays up while we review it.",
              { number: REFERENCE },
            ),
      actions: (
        <>
          <span className="flex *:min-h-10 *:flex-1 *:rounded-xl *:px-4">
            <CopyButton
              label={t("Copy number")}
              text={REFERENCE}
              variant="secondary"
            >
              {t("Copy number")}
            </CopyButton>
          </span>
          <Button data-autofocus onClick={close} size="lg" variant="primary">
            {t("Done")}
          </Button>
        </>
      ),
      children: (
        <p>
          {t("If you're in danger, contact your local emergency services.")}
        </p>
      ),
    }),
  };

  return <Dialog {...steps[step]()} onClose={close} open={open} />;
}
