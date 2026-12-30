import { STORAGE_KEY as DEMO, SAMPLE_EMAIL } from "@repo/shared/sim/store";
import { Button } from "@repo/shared/ui/button";
import { Input } from "@repo/shared/ui/field";
import { Rss } from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";

// The monthly email. Nothing is sent. The address is the sample account's and
// can't be edited, as in sign-up, so nobody can leave a real one here.

type Step = "start" | "sent" | "expired" | "subscribed" | "unsubscribed";
const STEPS: readonly Step[] = [
  "start",
  "sent",
  "expired",
  "subscribed",
  "unsubscribed",
];
/** Ends with the tab, and "Start the demo over" clears it. */
const STORAGE_KEY = `${DEMO}:updates`;

const save = (step: Step) => {
  try {
    sessionStorage.setItem(STORAGE_KEY, step);
  } catch {
    // The steps still work until the page closes.
  }
};

export function Subscribe({ feed }: { feed: string }) {
  const [step, setStep] = useState<Step>("start");
  const [again, setAgain] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  useEffect(() => {
    try {
      const saved = STEPS.find(
        (name) => name === sessionStorage.getItem(STORAGE_KEY),
      );
      if (saved) setStep(saved);
    } catch {
      // Storage is blocked, so the form starts from the top.
    }
  }, []);

  // The button that was pressed is gone, so focus goes to the new title.
  // biome-ignore lint/correctness/useExhaustiveDependencies: runs for each step
  useEffect(() => {
    if (moved.current) title.current?.focus({ preventScroll: true });
  }, [step]);

  const go = (next: Step) => {
    moved.current = true;
    setAgain(false);
    setStep(next);
    save(next);
  };

  const panels: Record<
    Step,
    { title: string; text: ReactNode; actions: ReactNode }
  > = {
    start: {
      title: "Get updates",
      text: "One email a month about what shipped.",
      actions: (
        <form
          className="subscribe-form"
          onSubmit={(event) => {
            event.preventDefault();
            go("sent");
          }}
        >
          <Input
            hint="Sample details, filled in for you. You can't type your own in this demo."
            id="updates-email"
            label="Email"
            readOnly
            type="email"
            value={SAMPLE_EMAIL}
          />
          <Button size="lg" type="submit" variant="secondary">
            Subscribe
          </Button>
        </form>
      ),
    },
    sent: {
      title: "Check your email",
      text: (
        <>
          Open the link we sent to <b>{SAMPLE_EMAIL}</b> to start getting
          updates. It works for 24 hours.
        </>
      ),
      actions: (
        <>
          <div className="subscribe-actions">
            <Button
              onClick={() => setAgain(true)}
              size="lg"
              variant="secondary"
            >
              Send it again
            </Button>
            <p role="status">{again && "Sent again."}</p>
          </div>
          <div className="subscribe-demo">
            <p>This demo sends no email. Choose what the link does:</p>
            <div className="subscribe-actions">
              <Button onClick={() => go("subscribed")} variant="secondary">
                It works
              </Button>
              <Button onClick={() => go("expired")} variant="secondary">
                It has expired
              </Button>
            </div>
          </div>
        </>
      ),
    },
    expired: {
      title: "This link has expired",
      text: (
        <>
          A link works for 24 hours. We can send a new one to{" "}
          <b>{SAMPLE_EMAIL}</b>.
        </>
      ),
      actions: (
        <Button onClick={() => go("sent")} size="lg" variant="secondary">
          Send a new link
        </Button>
      ),
    },
    subscribed: {
      title: "You are subscribed",
      text: (
        <>
          <b>{SAMPLE_EMAIL}</b> will get one email a month about what shipped.
        </>
      ),
      actions: (
        <Button
          onClick={() => go("unsubscribed")}
          size="lg"
          variant="secondary"
        >
          Unsubscribe
        </Button>
      ),
    },
    unsubscribed: {
      title: "You are unsubscribed",
      text: (
        <>
          <b>{SAMPLE_EMAIL}</b> will not get any more updates.
        </>
      ),
      actions: (
        <Button onClick={() => go("subscribed")} size="lg" variant="secondary">
          Subscribe again
        </Button>
      ),
    },
  };
  const { title: name, text, actions } = panels[step];

  return (
    <section aria-labelledby="updates-title" className="subscribe">
      <h2 id="updates-title" ref={title} tabIndex={-1}>
        {name}
      </h2>
      <p>{text}</p>
      <div className="subscribe-step" key={step}>
        {actions}
      </div>
      <p className="subscribe-feed">
        <Rss aria-hidden size={16} strokeWidth={1.5} />
        <a href={feed}>Use the RSS feed instead</a>
      </p>
    </section>
  );
}
