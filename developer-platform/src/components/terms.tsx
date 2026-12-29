import { TERMS_VERSION } from "../sim/store";
import { updateDemo } from "../sim/use-demo";
import { Button } from "./ui/button";
import { Checkbox } from "./ui/checkbox";
import type { DialogStep } from "./ui/dialog";
import { Hint } from "./ui/field";

const LINKS = {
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
  return (
    <a
      className="text-link whitespace-nowrap"
      href={LINKS[to]}
      rel="noreferrer"
      target="_blank"
    >
      {children}
      <span className="visually-hidden"> (opens in a new tab)</span>
    </a>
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
  /** What the terms come before, such as "key" or "purchase". */
  before: string;
  agreed: boolean;
  setAgreed: (agreed: boolean) => void;
  onAgree: () => void;
  onDecline: () => void;
}

/** Asked once per version, before the first run, key or purchase. */
export const termsStep = ({
  before,
  agreed,
  setAgreed,
  onAgree,
  onDecline,
}: Options): DialogStep => ({
  title: `Before your first ${before}`,
  actions: (
    <>
      <Button size="lg" onClick={onDecline} variant="secondary">
        Not now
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
        Agree and continue
      </Button>
    </>
  ),
  children: (
    <>
      <dl className="terms">
        {SUMMARY.map(({ title, text }) => (
          <div key={title}>
            <dt>{title}</dt>
            <dd>{text}</dd>
          </div>
        ))}
      </dl>
      <p className="muted">This is a summary. The full documents apply.</p>
      <div className="agree">
        <Checkbox
          aria-labelledby="terms-label"
          checked={agreed}
          data-autofocus
          id="terms-agree"
          onCheckedChange={setAgreed}
        />

        <label htmlFor="terms-agree" id="terms-label">
          I agree to the <PolicyLink to="terms">Terms of Use</PolicyLink> and
          the <PolicyLink to="usage">Usage Policy</PolicyLink>.
        </label>
        <Hint id="terms-hint">
          Tick the box to continue. Read our{" "}
          <PolicyLink to="privacy">Privacy Policy</PolicyLink>. This is a demo,
          so your answer stays in this browser and binds you to nothing.
        </Hint>
      </div>
    </>
  ),
});
