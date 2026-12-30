import { ROUTES } from "@repo/shared/content/links";
import { useText } from "@repo/shared/content/text";
import { OptionSelect } from "@repo/shared/OptionSelect";
import { SAMPLE_EMAIL } from "@repo/shared/sim/store";
import { Alert } from "@repo/shared/ui/alert";
import { Button, ButtonLink } from "@repo/shared/ui/button";
import { Field, Hint, Input, Textarea } from "@repo/shared/ui/field";
import { CircleCheck } from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";

const REQUEST_MS = 900;
const MAX_MESSAGE_LENGTH = 2000;

export type Topic =
  | "request"
  | "keys"
  | "billing"
  | "limits"
  | "login"
  | "other";

interface Props {
  signedOut?: boolean;
  topic?: Topic;
  /** What goes with the message, such as the request it is about. */
  details?: readonly (readonly [term: string, value: string, code?: boolean])[];
  /** Goes back to where the person came from, once it's sent. */
  back: ReactNode;
}

/** The message stays on the page. Nothing is sent or saved. */
export function SupportForm({
  signedOut,
  topic: from = undefined,
  details,
  back,
}: Props) {
  const { t, to, clock } = useText();
  const [topic, setTopic] = useState<Topic | "">(from ?? "");
  const [message, setMessage] = useState("");
  const [tried, setTried] = useState(false);
  const [status, setStatus] = useState<"idle" | "busy" | "failed">("idle");
  const [sentAt, setSentAt] = useState<number | null>(null);
  const failure = useRef<HTMLDivElement>(null);
  const received = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (status === "failed") failure.current?.focus();
  }, [status]);
  useEffect(() => {
    if (sentAt) received.current?.focus();
  }, [sentAt]);

  const topics: { value: Topic; label: string }[] = [
    { value: "request", label: t("A failed request") },
    { value: "keys", label: t("API keys") },
    { value: "billing", label: t("Billing and credits") },
    { value: "limits", label: t("Limits") },
    { value: "login", label: t("Logging in") },
    { value: "other", label: t("Something else") },
  ];
  const topicError =
    tried && !topic ? t("Choose a topic so it reaches the right team.") : "";
  const messageError =
    tried && !message.trim() ? t("Tell us what happened.") : "";
  const busy = status === "busy";

  const send = () => {
    if (busy) return;
    setTried(true);
    if (!(topic && message.trim())) {
      document
        .getElementById(topic ? "support-message" : "support-topic")
        ?.focus();
      return;
    }
    setStatus("busy");
    setTimeout(() => {
      if (navigator.onLine) setSentAt(Date.now());
      else setStatus("failed");
    }, REQUEST_MS);
  };

  if (sentAt)
    return (
      <section className="support-sent">
        <div>
          <p className="support-status">
            <CircleCheck aria-hidden size={16} strokeWidth={1.5} />
            {t("Sent today at {time}", { time: clock(sentAt) })}
          </p>
          <h2 ref={received} tabIndex={-1}>
            {t("We got your message")}
          </h2>
          <p className="text-text-secondary">
            {t("We'll reply to {email}.", { email: SAMPLE_EMAIL })}{" "}
            {t("Your case number is {number}.", {
              number: signedOut ? "20419" : "20418",
            })}{" "}
            {!signedOut && t("Reply to that email to add anything else.")}
          </p>
          <Hint>{t("This is a demo, so nothing was sent.")}</Hint>
        </div>
        <div className="console-buttons">
          {back}
          <ButtonLink href={to(ROUTES.quickstart)} size="lg">
            {t("Read the docs")}
          </ButtonLink>
        </div>
      </section>
    );

  return (
    <form
      className="support-form"
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        send();
      }}
    >
      {status === "failed" && (
        <div className="outline-none" ref={failure} tabIndex={-1}>
          <Alert title={t("Your message wasn't sent")} tone="danger">
            {t(
              "We couldn't reach our server. Your message is still here, so you can try again.",
            )}
          </Alert>
        </div>
      )}
      {signedOut && (
        <Input
          hint={t(
            "Sample details, filled in for you. You can't type your own in this demo.",
          )}
          id="support-email"
          label={t("Your email")}
          readOnly
          type="email"
          value={SAMPLE_EMAIL}
        />
      )}
      <Field
        error={topicError}
        id="support-topic"
        label={t("What is this about?")}
      >
        <OptionSelect
          aria-describedby={topicError ? "support-topic-hint" : undefined}
          aria-invalid={topicError ? true : undefined}
          disabled={busy}
          id="support-topic"
          onChange={setTopic}
          options={topics}
          placeholder={t("Choose a topic")}
          value={topic}
          variant="field"
        />
      </Field>
      <Textarea
        error={messageError}
        hint={t(
          "Don't paste an API key or a password. This demo doesn't send or save your message.",
        )}
        id="support-message"
        label={t("What happened?")}
        maxLength={MAX_MESSAGE_LENGTH}
        onChange={(event) => setMessage(event.target.value)}
        readOnly={busy}
        rows={4}
        value={message}
      />
      {details && (
        <section aria-labelledby="support-details" className="grid gap-1.5">
          <p className="font-medium" id="support-details">
            {t("Details we'll add")}
          </p>
          <dl className="facts" data-boxed>
            {details.map(([term, value, code]) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd data-code={code || undefined}>{value}</dd>
              </div>
            ))}
          </dl>
          <Hint>{t("We never add your full key or your prompt.")}</Hint>
        </section>
      )}
      <div className="support-send">
        <Button busy={busy} size="lg" type="submit" variant="primary">
          {busy
            ? t("Sending…")
            : status === "failed"
              ? t("Try again")
              : t("Send message")}
        </Button>
        {!signedOut && (
          <Hint>{t("We'll reply to {email}.", { email: SAMPLE_EMAIL })}</Hint>
        )}
        <p className="visually-hidden" role="status">
          {busy ? t("Sending…") : ""}
        </p>
      </div>
    </form>
  );
}
