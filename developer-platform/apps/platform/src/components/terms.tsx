import { ROUTES } from "@repo/shared/content/links";
import { richParts } from "@repo/shared/content/rich";
import { type Text, useText } from "@repo/shared/content/text";
import {
  answerers,
  askEndsAt,
  asksFrom,
  canAnswer,
  statusOf,
} from "@repo/shared/sim/approvals";
import { isTeam, viewerOf } from "@repo/shared/sim/organization";
import { type DemoState, TERMS_VERSION } from "@repo/shared/sim/store";
import { updateDemo } from "@repo/shared/sim/use-demo";
import { Button, ButtonLink } from "@repo/shared/ui/button";
import { Checkbox } from "@repo/shared/ui/checkbox";
import type { DialogStep } from "@repo/shared/ui/dialog";
import { Hint } from "@repo/shared/ui/field";

export const LINKS = {
  terms: "https://runway.com/terms-of-use",
  usage: "https://runway.com/safety/usage-policy",
  privacy: "https://runway.com/privacy-policy",
} as const;

export function PolicyLink({
  to,
  children,
}: {
  to: keyof typeof LINKS;
  children: string;
}) {
  const { t } = useText();
  return (
    <a
      className="text-text-primary whitespace-nowrap"
      href={LINKS[to]}
      rel="noreferrer"
      target="_blank"
    >
      {children}
      <span className="visually-hidden"> {t("(opens in a new tab)")}</span>
    </a>
  );
}

/** Text whose [links] go to these policies, in order. */
export function PolicyText({
  text,
  links,
}: {
  text: string;
  links: readonly (keyof typeof LINKS)[];
}) {
  let next = 0;
  return richParts(text).map((part) =>
    part.kind === "link" ? (
      <PolicyLink key={part.key} to={links[next++]}>
        {part.text}
      </PolicyLink>
    ) : (
      part.text
    ),
  );
}

const SUMMARY = [
  {
    title: "Blocked requests can use credits.",
    text: "This applies when a request breaks the Usage Policy. You'll see the charge on each one.",
  },
  {
    title: "Runway may use your content.",
    text: "On this plan, inputs and outputs may be used to train and improve Runway's models.",
  },
  {
    title: "You're responsible for your keys.",
    text: "That includes anything other people make with them.",
  },
];

interface Options {
  text: Text;
  /** Says what the terms come before. */
  title: string;
  agreed: boolean;
  setAgreed: (agreed: boolean) => void;
  onAgree: () => void;
  onDecline: () => void;
}

/** In an organization, only an owner or admin can accept the terms. */
export const mayAccept = (state: DemoState) =>
  !isTeam(state) || canAnswer(viewerOf(state), { kind: "terms" });

/** What everyone else sees instead of the terms. */
export const askAdminStep = ({
  text: { t, to, list, monthDay },
  state,
  onDecline,
}: Pick<Options, "text" | "onDecline"> & { state: DemoState }): DialogStep => {
  const now = Date.now();
  const sent = asksFrom(state, viewerOf(state), now).find(
    (ask) => ask.kind === "terms" && statusOf(state, ask, now) === "open",
  );
  const people = answerers(state, "terms").map(({ name }) => name);
  return {
    title: t("Someone needs to accept the terms"),
    description: sent
      ? t("{people} got your request. It ends on {date}.", {
          people: list(people),
          date: monthDay(askEndsAt(sent)),
        })
      : t(
          "Nobody has accepted Runway's Terms of Use yet, so requests don't run. Only an owner or admin can.",
        ),
    actions: (
      <>
        <Button onClick={onDecline} size="lg" variant="secondary">
          {t("Not now")}
        </Button>
        <ButtonLink
          href={`${to(ROUTES.approvals)}${sent ? "" : "?ask=terms"}`}
          size="lg"
          variant="primary"
        >
          {sent ? t("See your request") : t("Ask an admin")}
        </ButtonLink>
      </>
    ),
  };
};

/** Asked once per version, before the first run, key or purchase. */
export const termsStep = ({
  text: { t },
  title,
  agreed,
  setAgreed,
  onAgree,
  onDecline,
}: Options): DialogStep => ({
  title,
  actions: (
    <>
      <Button size="lg" onClick={onDecline} variant="secondary">
        {t("Not now")}
      </Button>
      <Button
        size="lg"
        aria-describedby="terms-hint"
        blocked={!agreed}
        onClick={() => {
          updateDemo((state) => ({
            ...state,
            termsAccepted: { version: TERMS_VERSION, at: Date.now() },
          }));
          onAgree();
        }}
        variant="primary"
      >
        {t("Agree and continue")}
      </Button>
    </>
  ),
  children: (
    <>
      <dl className="terms">
        {SUMMARY.map(({ title, text }) => (
          <div key={title}>
            <dt>{t(title)}</dt>
            <dd>{t(text)}</dd>
          </div>
        ))}
      </dl>
      <p className="muted">
        {t("This is a summary. The full documents apply.")}
      </p>
      <div className="agree">
        <Checkbox
          aria-labelledby="terms-label"
          checked={agreed}
          data-autofocus
          id="terms-agree"
          onCheckedChange={setAgreed}
        />

        <label htmlFor="terms-agree" id="terms-label">
          <PolicyText
            links={["terms", "usage"]}
            text={t("I agree to the [Terms of Use] and the [Usage Policy].")}
          />
        </label>
        <Hint id="terms-hint">
          <PolicyText
            links={["privacy"]}
            text={t(
              "Check the box to continue. Read our [Privacy Policy]. This is a demo, so your answer stays in this browser and binds you to nothing.",
            )}
          />
        </Hint>
      </div>
    </>
  ),
});
