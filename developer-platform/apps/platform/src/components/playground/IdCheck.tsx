"use client";

import { ROUTES } from "@repo/shared/content/links";
import { localized, useText } from "@repo/shared/content/text";
import { MODELS } from "@repo/shared/sim/request";
import { Button, ButtonLink } from "@repo/shared/ui/button";
import { Combobox } from "@repo/shared/ui/combobox";
import { Dialog, type DialogStep } from "@repo/shared/ui/dialog";
import { Field } from "@repo/shared/ui/field";
import { RadioCards } from "@repo/shared/ui/radio-cards";
import { triggerVariants } from "@repo/shared/ui/select";
import { ChevronDown } from "lucide-react";
import { type ComponentProps, useRef, useState } from "react";
import { ExampleChooser } from "../console/ExampleChooser";
import { useQuery } from "../console/use-query";
import { CheckRow } from "./CheckRow";
import { ListPage } from "./List";
import { COUNTRIES, STATES } from "./places";

/** It needs only a prompt, so any draft works with it. */
const OTHER = "gen4.5";

// The model, its rule and the verification company are made up. The place, the
// kind of ID and the consent live only in this component until it closes.
const COMPANY = "Example ID";
const DAYS = "30";
const TRIES_LEFT = "2";
const OTHER_MODEL = MODELS[OTHER].name;
const OTHER_ROUTE = `${ROUTES.playground}/${OTHER}`;

const EXAMPLES = [
  "needed",
  "none",
  "failed",
  "unfinished",
  "unavailable",
  "verified",
  "down",
] as const;
type Example = (typeof EXAMPLES)[number];
type Method = "license" | "passport" | "other";
type Step =
  | "place"
  | "none"
  | "needed"
  | "method"
  | "selfie"
  | "away"
  | "verified"
  | "failed"
  | "unfinished"
  | "unavailable"
  | "already"
  | "down";

/** Where an example begins, and what follows the place. */
const STARTS: Partial<Record<Example, Step>> = {
  unfinished: "unfinished",
  verified: "already",
};
const ANSWERS: Partial<Record<Example, Step>> = {
  none: "none",
  unavailable: "unavailable",
};

/** The ID check that a model's rule could ask for. No model here has one, so it
 * is only reached as an example. */
export const IdCheck = localized(function IdCheck() {
  const { t, to } = useText();
  const chosen = useQuery().get("example");
  const example = EXAMPLES.find((one) => one === chosen) ?? EXAMPLES[0];
  const [open, setOpen] = useState(false);
  const [ran, setRan] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const names: Record<Example, string> = {
    needed: t("The model needs a check"),
    none: t("No check is needed"),
    failed: t("The ID can't be verified"),
    unfinished: t("The check isn't finished"),
    unavailable: t("The model isn't offered here"),
    verified: t("Verified on another device"),
    down: t("ID checks aren't working"),
  };
  return (
    <ListPage
      about={t(
        "An example of what you'd see if a model had a rule about ID. No model in this demo has one, so the model and its rule are made up.",
      )}
      title={t("ID check example")}
    >
      <div className="grid max-w-[560px] gap-6">
        <ExampleChooser
          hint={t("The example decides the answer, whatever place you choose.")}
          options={EXAMPLES.map((value) => ({ value, label: names[value] }))}
          value={example}
        />
        <p className="text-text-secondary">
          {t(
            "Nothing is collected. There's no upload or camera, and the choices you make are forgotten when the example closes.",
          )}
        </p>
        <Button
          className="justify-self-start max-md:w-full"
          onClick={() => {
            setRan(false);
            setOpen(true);
          }}
          ref={button}
          size="lg"
          variant="primary"
        >
          {t("Run with Sample Model")}
        </Button>
        <p className="text-text-secondary empty:hidden" role="status">
          {ran &&
            t(
              "The example ends here. With a real model, your run would start now.",
            )}
        </p>
        <p className="text-secondary text-text-secondary">
          <a href={to(ROUTES.playground)}>{t("Back to the playground")}</a>
        </p>
      </div>
      {open && (
        <Check
          example={example}
          onClose={() => setOpen(false)}
          onRun={() => {
            setOpen(false);
            setRan(true);
          }}
          returnTo={() => button.current}
        />
      )}
    </ListPage>
  );
});

/** A long list of places, with a search field. */
function PlaceField({
  id,
  unset,
  ...props
}: Omit<ComponentProps<typeof Combobox>, "trigger"> & {
  id: string;
  /** Shows while nothing is chosen. */
  unset?: string;
}) {
  const chosen = props.options.find(({ value }) => value === props.value);
  return (
    <Combobox
      {...props}
      trigger={{
        id,
        className: triggerVariants({ variant: "field" }),
        children: (
          <>
            <span className={chosen ? "truncate" : "text-text-placeholder"}>
              {chosen?.label ?? unset}
            </span>
            <ChevronDown
              aria-hidden
              className="flex-none text-text-secondary"
              size={16}
              strokeWidth={1.5}
            />
          </>
        ),
      }}
    />
  );
}

function Check({
  example,
  onClose,
  onRun,
  returnTo,
}: {
  example: Example;
  onClose: () => void;
  onRun: () => void;
  returnTo: () => HTMLElement | null;
}) {
  const { t, to, day, lang, textLang = lang } = useText();
  const [step, setStep] = useState<Step>(STARTS[example] ?? "place");
  const [country, setCountry] = useState("US");
  const [region, setRegion] = useState("");
  const [method, setMethod] = useState<Method | null>(null);
  const [consent, setConsent] = useState(false);
  /** A check that failed, or didn't open, works the second time. */
  const [again, setAgain] = useState(false);
  const today = day(Date.now(), true);
  const regional = country === "US";
  const unplaced = regional && region === "";

  const countryNames = new Intl.DisplayNames(textLang, { type: "region" });
  const countries = COUNTRIES.map((code) => ({
    value: code,
    label: countryNames.of(code) ?? code,
  })).sort((a, b) => a.label.localeCompare(b.label, textLang));

  const button = (
    label: string,
    onClick: () => void,
    variant: "primary" | "secondary" = "secondary",
  ) => (
    <Button onClick={onClick} size="lg" variant={variant}>
      {label}
    </Button>
  );
  const link = (
    label: string,
    route: string,
    variant: "primary" | "secondary" = "secondary",
  ) => (
    <ButtonLink href={to(route)} size="lg" variant={variant}>
      {label}
    </ButtonLink>
  );
  /** Its reason shows above it while it is off. */
  const next = (off: boolean, go: Step) => (
    <Button
      aria-describedby={off ? "check-reason" : undefined}
      blocked={off}
      onClick={() => setStep(go)}
      size="lg"
      variant="primary"
    >
      {t("Continue")}
    </Button>
  );
  const why = (off: boolean, words: string) =>
    off && (
      <p className="text-secondary text-text-secondary" id="check-reason">
        {words}
      </p>
    );
  const useOther = t("Use {model}", { model: OTHER_MODEL });
  const run = button(t("Run"), onRun, "primary");

  const steps: Record<Step, () => DialogStep> = {
    place: () => ({
      title: t("Where are you?"),
      description: t(
        "Some models have rules that depend on location. We use this only to check whether a rule applies.",
      ),
      note: why(unplaced, t("Choose a state to continue.")),
      actions: (
        <>
          {button(t("Not now"), onClose)}
          {next(unplaced, ANSWERS[example] ?? "needed")}
        </>
      ),
      children: (
        <>
          <Field id="check-country" label={t("Country or region")}>
            <PlaceField
              empty={(query) =>
                t("No countries or regions match “{query}”", { query })
              }
              heading={t("Country or region")}
              id="check-country"
              onChange={(code) => {
                setCountry(code);
                setRegion("");
              }}
              options={countries}
              placeholder={t("Search countries and regions")}
              value={country}
            />
          </Field>
          {regional && (
            <Field id="check-state" label={t("State")}>
              <PlaceField
                empty={(query) => t("No states match “{query}”", { query })}
                heading={t("State")}
                id="check-state"
                onChange={setRegion}
                options={STATES.map((name) => ({ value: name, label: name }))}
                placeholder={t("Search states")}
                unset={t("Choose a state")}
                value={region}
              />
            </Field>
          )}
        </>
      ),
    }),
    none: () => ({
      title: t("You're ready to run"),
      description: t(
        "No ID or age check applies to this model in your location. We'll ask again only if that changes.",
      ),
      actions: run,
    }),
    needed: () => ({
      title: t("This model requires ID verification"),
      description: t(
        "The company that provides this model requires the check in your location. If you skip it, only this model stays off.",
      ),
      actions: (
        <>
          {link(t("Use another model"), ROUTES.playground)}
          {button(
            t("Verify my ID"),
            () => setStep(example === "down" && !again ? "down" : "method"),
            "primary",
          )}
        </>
      ),
      children: (
        <p className="text-text-secondary">
          {t(
            "It takes about two minutes. A verification company checks your ID. Runway keeps only the result, the date and the rule, never the image or ID number.",
          )}
        </p>
      ),
    }),
    method: () => ({
      title: t("Which ID will you use?"),
      note: why(method === null, t("Choose an ID to continue.")),
      actions: (
        <>
          {button(t("Back"), () => setStep("needed"))}
          {next(method === null, "selfie")}
        </>
      ),
      children: (
        <>
          <p className="visually-hidden" id="check-method">
            {t("Which ID will you use?")}
          </p>
          <RadioCards<Method>
            labelledBy="check-method"
            onChange={setMethod}
            options={[
              { value: "license", label: t("Driver's license") },
              { value: "passport", label: t("Passport") },
              {
                value: "other",
                label: t("Other government ID"),
                hint: t("For example, a state ID or residence card"),
              },
            ]}
            value={method}
          />
        </>
      ),
    }),
    selfie: () => ({
      title: t("Can we compare your face to your ID?"),
      description: t(
        "{company} would scan your face from a selfie and compare it with your ID photo. The scan is used only for this check.",
        { company: COMPANY },
      ),
      note: why(
        !consent,
        t("Check the box to continue, or verify without a selfie."),
      ),
      actions: (
        <>
          {button(t("Verify without a selfie"), () => {
            setConsent(false);
            setStep("away");
          })}
          {next(!consent, "away")}
        </>
      ),
      children: (
        <>
          <p className="text-text-secondary">
            {t(
              "A real check would link to the face data policy here, to read before you decide.",
            )}
          </p>
          <CheckRow
            checked={consent}
            label={t(
              "I consent to {company} scanning my face to check my ID, and storing the scan for up to {count} days after the check.",
              { company: COMPANY, count: DAYS },
            )}
            onChange={setConsent}
          />
        </>
      ),
    }),
    away: () => ({
      title: t("Finish in the other tab"),
      description: t(
        "The verification page would open in a new tab. This page updates when you're done, and your draft is saved.",
      ),
      actions: (
        <>
          {button(t("Cancel"), () => setStep("unfinished"))}
          {button(
            t("Continue the example"),
            () => {
              setStep(example === "failed" && !again ? "failed" : "verified");
              setAgain(true);
            },
            "primary",
          )}
        </>
      ),
      children: (
        <p className="text-text-secondary">
          {t("This example opens no tab. Continue here to see the answer.")}
        </p>
      ),
    }),
    verified: () => ({
      title: t("Your ID is verified"),
      description: t(
        "Checked on {date}. You can see or delete this record in your account settings. If you delete it, you'll need a new check to use this model.",
        { date: today },
      ),
      actions: run,
    }),
    failed: () => ({
      title: t("We couldn't verify your ID"),
      description: t(
        "The photo was too blurry to read. Try again in good light, or use another ID. You have {count} tries left today.",
        { count: TRIES_LEFT },
      ),
      actions: (
        <>
          {link(t("Get help"), ROUTES.support)}
          {button(t("Try again"), () => setStep("method"), "primary")}
        </>
      ),
    }),
    unfinished: () => ({
      title: t("Finish the check to use this model"),
      description: t(
        "You haven't completed the ID check yet. You can finish it now, or use any other model without one. Your draft is saved.",
      ),
      actions: (
        <>
          {link(useOther, OTHER_ROUTE)}
          {button(t("Finish the check"), () => setStep("method"), "primary")}
        </>
      ),
    }),
    unavailable: () => ({
      title: t("This model isn't offered where you are"),
      description: t(
        "An ID check can't change this. Your prompt also works with {model}, and your draft is saved.",
        { model: OTHER_MODEL },
      ),
      actions: (
        <>
          {button(t("Change location"), () => setStep("place"))}
          {link(useOther, OTHER_ROUTE, "primary")}
        </>
      ),
    }),
    already: () => ({
      title: t("You're already verified"),
      description: t(
        "You finished the check on another device on {date}. It works for your whole account, so there's nothing more to do.",
        { date: today },
      ),
      actions: run,
    }),
    down: () => ({
      title: t("ID checks aren't working right now"),
      description: t(
        "Nothing was sent, and you weren't charged. Try again later, or use a model that doesn't need a check.",
      ),
      actions: (
        <>
          {button(t("Try again"), () => {
            setAgain(true);
            setStep("method");
          })}
          {link(useOther, OTHER_ROUTE, "primary")}
        </>
      ),
    }),
  };

  return (
    <Dialog {...steps[step]()} onClose={onClose} open returnTo={returnTo} />
  );
}
