"use client";

import { CopyButton } from "@repo/shared/CopyButton";
import { useText } from "@repo/shared/content/text";
import { updateDemo } from "@repo/shared/sim/use-demo";
import { Button } from "@repo/shared/ui/button";
import { Dialog, type DialogStep } from "@repo/shared/ui/dialog";
import { Input, Textarea } from "@repo/shared/ui/field";
import { RadioCards } from "@repo/shared/ui/radio-cards";
import { useState } from "react";
import { CheckRow } from "./CheckRow";
import { sharePath } from "./shares";

const REPORT = "R-48213";
const CLAIM = "C-1186";
/** Sample details. Nobody can type their own. */
const REPORTER = { name: "Sam Ortiz", email: "sam@example.com" };
const CLAIMANT = {
  work: "Tank Truck, 2025",
  place: "harborfilms.example/tank-truck",
  name: "Alex Rivera",
  address: "200 Example Avenue, Los Angeles, CA 90012",
  phone: "213 555 0118",
  email: "alex@harborfilms.example",
};
type Reason = "intimate" | "child" | "copyright" | "other";
/** These hide the page as soon as they are sent. */
const HIDES: readonly Reason[] = ["intimate", "child"];
type Step = "reason" | "details" | "received";

interface Props {
  id: string;
  title: string;
  open: boolean;
  onClose: () => void;
}

/** Works without an account. The details are a fixed sample. */
export function ReportDialog({ id, title, open, onClose }: Props) {
  const { t, to } = useText();
  const [step, setStep] = useState<Step>("reason");
  const [reason, setReason] = useState<Reason>("intimate");
  const [faith, setFaith] = useState(false);
  const [accurate, setAccurate] = useState(false);

  const close = () => {
    onClose();
    setStep("reason");
    setReason("intimate");
    setFaith(false);
    setAccurate(false);
  };

  const reference = reason === "copyright" ? CLAIM : REPORT;
  const claim = reason === "copyright";
  const formal = reason === "intimate" || claim;
  const unsigned = formal && !(faith && (accurate || !claim));
  const SAMPLES: Record<Exclude<Reason, "copyright">, string> = {
    intimate: t("My face is in the whole video."),
    child: t("The video shows a child being hurt."),
    other: t("This page is an ad for a scam."),
  };
  const heading = {
    intimate: t("Ask us to remove it"),
    child: t("Tell us what you saw"),
    copyright: t("Report your copyrighted work"),
    other: t("Tell us what you saw"),
  }[reason];
  const about = {
    intimate: t(
      "We hide the page as soon as you send this, even if something is missing. The person who shared it won't see your name or contact details.",
    ),
    child: t(
      "We hide the page as soon as you send this. Don't save or send us any images. If a child is in danger, contact your local emergency services.",
    ),
    copyright: t(
      "We share this claim, including your contact details, with the person who shared the page.",
    ),
    other: t("The person who shared this won't see your name or email."),
  }[reason];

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
                value: "child",
                label: t("A child's safety"),
                hint: t("We hide the page before we review it"),
              },
              {
                value: "copyright",
                label: t("It uses my copyrighted work"),
                hint: t("Opens the copyright form"),
              },
              {
                value: "other",
                label: t("Something else"),
                hint: t("Violence, hate, spam or another reason"),
              },
            ]}
            value={reason}
          />
        </>
      ),
    }),
    details: () => ({
      title: heading,
      description: about,
      pinned: true,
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
            aria-describedby={unsigned ? "report-faith" : undefined}
            blocked={unsigned}
            onClick={() => {
              if (HIDES.includes(reason))
                updateDemo((state) => ({
                  ...state,
                  reported: [...state.reported, id],
                }));
              setStep("received");
            }}
            size="lg"
            variant="primary"
          >
            {reason === "intimate"
              ? t("Send request")
              : reason === "copyright"
                ? t("Send claim")
                : t("Send report")}
          </Button>
        </>
      ),
      children: (
        <>
          {formal && (
            <dl className="amounts">
              {!claim && (
                <div>
                  <dt>{t("Page")}</dt>
                  <dd>{title}</dd>
                </div>
              )}
              <div>
                <dt>{t("Page address")}</dt>
                <dd className="wrap-anywhere">{to(sharePath(id))}</dd>
              </div>
            </dl>
          )}
          {reason === "copyright" ? (
            <>
              <Input
                hint={t("A sample claim, filled in for you. Nothing is sent.")}
                id="report-work"
                label={t("Your work")}
                readOnly
                value={CLAIMANT.work}
              />
              <Input
                id="report-place"
                label={t("Where we can see it")}
                readOnly
                value={CLAIMANT.place}
              />
              <Input
                id="report-name"
                label={t("Full name")}
                readOnly
                value={CLAIMANT.name}
              />
              <Textarea
                id="report-address"
                label={t("Address")}
                readOnly
                rows={2}
                value={CLAIMANT.address}
              />
              <Input
                id="report-phone"
                label={t("Phone")}
                readOnly
                value={CLAIMANT.phone}
              />
              <Input
                id="report-email"
                label={t("Email")}
                readOnly
                value={CLAIMANT.email}
              />
            </>
          ) : (
            <>
              {formal && (
                <Input
                  id="report-name"
                  label={t("Your full name")}
                  readOnly
                  value={REPORTER.name}
                />
              )}
              <Textarea
                hint={t("A sample report, filled in for you. Nothing is sent.")}
                id="report-details"
                label={t("What should we know?")}
                readOnly
                rows={3}
                value={SAMPLES[reason]}
              />
              <Input
                id="report-email"
                label={
                  formal
                    ? t("Email or phone")
                    : t("Email for updates (optional)")
                }
                readOnly
                value={REPORTER.email}
              />
            </>
          )}
          {formal && (
            <>
              <Input
                id="report-signature"
                label={t("Type your full name to sign")}
                readOnly
                value={claim ? CLAIMANT.name : REPORTER.name}
              />
              <CheckRow
                checked={faith}
                label={
                  reason === "intimate"
                    ? t(
                        "I believe in good faith that this was shared without consent. I'm the person shown, or I'm allowed to act for them.",
                      )
                    : t(
                        "I believe in good faith that this use isn't allowed by the copyright owner, their agent or the law.",
                      )
                }
                onChange={setFaith}
              />
              {claim && (
                <CheckRow
                  checked={accurate}
                  label={t(
                    "This information is accurate. Under penalty of perjury, I own the copyright or can act for the owner.",
                  )}
                  onChange={setAccurate}
                />
              )}
              <p
                className="text-secondary text-text-secondary"
                id="report-faith"
              >
                {claim
                  ? t("Check both boxes to continue.")
                  : t("Check the box to continue.")}
              </p>
            </>
          )}
        </>
      ),
    }),
    received: () => ({
      title:
        reason === "copyright"
          ? t("We received your claim")
          : t("We received your report"),
      description:
        reason === "copyright"
          ? t(
              "We'll check that it's complete. If it is, we take the page down and tell the person who shared it.",
            )
          : HIDES.includes(reason)
            ? t("The page is hidden while we review it.")
            : t(
                "We'll review it, usually within 2 days. The page stays up until we decide.",
              ),
      actions: (
        <>
          <span className="flex *:min-h-10 *:flex-1 *:rounded-xl *:px-4">
            <CopyButton
              label={t("Copy number")}
              text={reference}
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
        <>
          <dl className="amounts">
            <div>
              <dt>{t("Reference")}</dt>
              <dd>{reference}</dd>
            </div>
          </dl>
          {HIDES.includes(reason) && (
            <p className="text-secondary text-text-secondary">
              {t("If you're in danger, contact your local emergency services.")}
            </p>
          )}
        </>
      ),
    }),
  };

  return <Dialog {...steps[step]()} onClose={close} open={open} />;
}
