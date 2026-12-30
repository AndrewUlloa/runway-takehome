"use client";

import { useText } from "@repo/shared/content/text";
import { OptionSelect } from "@repo/shared/OptionSelect";
import { SAMPLE_EMAIL, SAMPLE_PERSON } from "@repo/shared/sim/store";
import { Button } from "@repo/shared/ui/button";
import { Dialog } from "@repo/shared/ui/dialog";
import { Field, Input, Textarea } from "@repo/shared/ui/field";
import { useState } from "react";
import { CheckRow } from "./CheckRow";
import { useRequest } from "./hooks";
import { Outcome } from "./ShareFields";

interface Props {
  title: string;
  onClose: () => void;
  onSent: () => void;
  returnTo: () => HTMLElement | null;
}

/** Sends once. Leaving early still finishes it. */
function useAnswer({ onClose, onSent }: Pick<Props, "onClose" | "onSent">) {
  const { send, leave, working, failed } = useRequest(true);
  return {
    working,
    failed,
    send: () => send(onSent),
    close: () => {
      leave();
      onClose();
    },
  };
}

/** Its text is fixed, because a demo shouldn't collect a real appeal. */
export function AppealDialog({ title, returnTo, ...props }: Props) {
  const { t } = useText();
  const { working, failed, send, close } = useAnswer(props);
  return (
    <Dialog
      actions={
        <>
          <Button onClick={close} size="lg" variant="secondary">
            {working || failed ? t("Close") : t("Cancel")}
          </Button>
          <Button blocked={working} onClick={send} size="lg" variant="primary">
            {working
              ? t("Sending appeal")
              : failed
                ? t("Try again")
                : t("Send appeal")}
          </Button>
        </>
      }
      description={
        working
          ? t("If you leave now, we may still get your appeal.")
          : t(
              "Tell us why “{title}” follows the policy. Someone who wasn't part of the first decision reviews it.",
              { title },
            )
      }
      note={
        <Outcome
          failed={
            failed && t("We couldn't send your appeal. The page is still down.")
          }
          working={working && t("Sending appeal")}
        />
      }
      onClose={close}
      open
      pinned
      returnTo={returnTo}
      title={t("Appeal this decision")}
    >
      <div inert={working}>
        <Textarea
          hint={t("A sample appeal, filled in for you. Nothing is sent.")}
          id="appeal-why"
          label={t("Why is this a mistake?")}
          readOnly
          rows={4}
          value={t(
            "Nobody in this video is real. I made it from a video of an empty lot.",
          )}
        />
      </div>
    </Dialog>
  );
}

const ADDRESSES = {
  US: {
    address: "100 Example Street, New York, NY 10001",
    phone: "212 555 0142",
  },
  DE: { address: "Beispielstraße 1, 10115 Berlin", phone: "+49 30 23125 014" },
} as const;
type Country = keyof typeof ADDRESSES;

/** The details are samples. The country picks which court statement applies. */
export function CounterNoticeDialog({
  title,
  address,
  returnTo,
  ...props
}: Props & { address: string }) {
  const { t, lang, textLang = lang } = useText();
  const { working, failed, send, close } = useAnswer(props);
  const [country, setCountry] = useState<Country>("US");
  const [mistake, setMistake] = useState(false);
  const [court, setCourt] = useState(false);
  const [changed, setChanged] = useState(false);
  const unsigned = !(mistake && court);
  const countryNames = new Intl.DisplayNames(textLang, { type: "region" });

  return (
    <Dialog
      actions={
        <>
          <Button onClick={close} size="lg" variant="secondary">
            {working || failed ? t("Close") : t("Cancel")}
          </Button>
          <Button
            aria-describedby={unsigned ? "counter-needed" : undefined}
            blocked={unsigned || working}
            onClick={send}
            size="lg"
            variant="primary"
          >
            {working
              ? t("Sending counter-notice")
              : failed
                ? t("Try again")
                : t("Send counter-notice")}
          </Button>
        </>
      }
      description={
        working
          ? t("If you leave now, we may still get your counter-notice.")
          : t(
              "The person who made the claim gets a copy, including your contact details.",
            )
      }
      note={
        <>
          <p
            className="text-secondary text-text-secondary empty:hidden"
            role="status"
          >
            {changed &&
              t(
                "The court statement changed with your country. Read it and check the box again.",
              )}
          </p>
          {unsigned && (
            <p
              className="text-secondary text-text-secondary"
              id="counter-needed"
            >
              {t("Check both boxes to continue.")}
            </p>
          )}
          <Outcome
            failed={
              failed &&
              t("We couldn't send your counter-notice. The page is still down.")
            }
            working={working && t("Sending counter-notice")}
          />
        </>
      }
      onClose={close}
      open
      pinned
      returnTo={returnTo}
      title={t("Send a counter-notice")}
    >
      <div className="grid gap-4" inert={working}>
        <dl className="amounts max-sm:border-t-0 max-sm:[&>:first-child]:pt-0">
          <div>
            <dt>{t("Removed page")}</dt>
            <dd>{title}</dd>
          </div>
          <div>
            <dt>{t("Page address")}</dt>
            <dd className="wrap-anywhere">{address}</dd>
          </div>
        </dl>
        <Input
          hint={t(
            "A sample counter-notice, filled in for you. Nothing is sent.",
          )}
          id="counter-name"
          label={t("Full name")}
          readOnly
          value={SAMPLE_PERSON}
        />
        <Field id="counter-country" label={t("Country")}>
          <OptionSelect<Country>
            id="counter-country"
            onChange={(next) => {
              if (next === country) return;
              setCountry(next);
              setCourt(false);
              setChanged(true);
            }}
            options={(["US", "DE"] as const).map((value) => ({
              value,
              label: countryNames.of(value) ?? value,
            }))}
            value={country}
            variant="field"
          />
        </Field>
        <Textarea
          id="counter-address"
          label={t("Address")}
          readOnly
          rows={2}
          value={ADDRESSES[country].address}
        />
        <Input
          id="counter-phone"
          label={t("Phone")}
          readOnly
          value={ADDRESSES[country].phone}
        />
        <Input
          id="counter-email"
          label={t("Email")}
          readOnly
          value={SAMPLE_EMAIL}
        />
        <Input
          id="counter-signature"
          label={t("Type your full name to sign")}
          readOnly
          value={SAMPLE_PERSON}
        />
        <CheckRow
          checked={mistake}
          label={t(
            "Under penalty of perjury, I believe in good faith that this was removed by mistake or misidentification.",
          )}
          onChange={setMistake}
        />
        <CheckRow
          checked={court}
          label={
            country === "US"
              ? t(
                  "I consent to the jurisdiction of the US federal district court for the area of my address, and I'll accept legal papers from the person who made the claim or their agent.",
                )
              : t(
                  "I consent to the jurisdiction of any US federal district court where Runway can be found, and I'll accept legal papers from the person who made the claim or their agent.",
                )
          }
          onChange={(next) => {
            setCourt(next);
            if (next) setChanged(false);
          }}
        />
      </div>
    </Dialog>
  );
}
