import { localized, useText } from "@repo/shared/content/text";
import { keyGuard } from "@repo/shared/lib/key-guard";
import { hasKey } from "@repo/shared/lib/secrets";
import { STORAGE_KEY as DEMO } from "@repo/shared/sim/store";
import { Button } from "@repo/shared/ui/button";
import { Choices } from "@repo/shared/ui/choices";
import { Hint, Textarea } from "@repo/shared/ui/field";
import { Check, ThumbsDown, ThumbsUp } from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";

const REQUEST_MS = 900;
const icon = { "aria-hidden": true, size: 16, strokeWidth: 1.5 } as const;

/** Holds the day and nothing else. What a person writes is never saved. It
 * lasts until the tab closes, and "Start the demo over" clears it. */
const storageKey = () => `${DEMO}:feedback:${location.pathname}`;
const today = () => new Date().toDateString();

function sentToday() {
  try {
    return sessionStorage.getItem(storageKey()) === today();
  } catch {
    return false;
  }
}

function saveSent() {
  try {
    sessionStorage.setItem(storageKey(), today());
  } catch {
    // The page only forgets that feedback was sent.
  }
}

/** "thanked" is after "No" without a note. */
type View = "question" | "form" | "helped" | "thanked" | "sent" | "earlier";
const isDone = (view: View) => view !== "question" && view !== "form";
type Reason = "hard" | "old" | "missing" | "code" | "";

/** "Was this page helpful?", and a short form after "No". Nothing leaves the
 * browser. */
export const Feedback = localized(function Feedback() {
  const { t } = useText();
  const [view, setView] = useState<View>("question");
  const [reason, setReason] = useState<Reason>("");
  const [note, setNote] = useState("");
  const [status, setStatus] = useState<"idle" | "busy" | "failed">("idle");
  const done = useRef<HTMLParagraphElement>(null);
  const no = useRef<HTMLButtonElement>(null);
  const busy = status === "busy";
  const key = hasKey(note);

  useEffect(() => {
    if (sentToday()) setView("earlier");
  }, []);

  // The button that was pressed is gone, so focus goes to what replaced it.
  useEffect(() => {
    if (isDone(view) && view !== "earlier") done.current?.focus();
  }, [view]);

  const finish = (next: View) => {
    saveSent();
    setReason("");
    setNote("");
    setView(next);
  };

  const send = () => {
    if (busy || key) return;
    setStatus("busy");
    setTimeout(() => {
      if (navigator.onLine) {
        setStatus("idle");
        finish(note.trim() ? "sent" : "thanked");
      } else setStatus("failed");
    }, REQUEST_MS);
  };

  if (isDone(view))
    return (
      <div
        className="feedback"
        data-done
        data-earlier={view === "earlier" || undefined}
      >
        <Done refTo={done}>
          {view === "helped" && t("Thanks. Glad it helped.")}
          {view === "thanked" && t("Thanks for your feedback.")}
          {view === "sent" && t("Thanks. Your note was sent.")}
          {view === "earlier" && t("You sent feedback on this page today.")}
        </Done>
        {view === "earlier" ? (
          <button
            className="feedback-again"
            onClick={() => {
              setView("form");
              requestAnimationFrame(() => no.current?.focus());
            }}
            type="button"
          >
            {t("Add another note")}
          </button>
        ) : (
          <Hint>{t("This is a demo, so nothing was sent.")}</Hint>
        )}
      </div>
    );

  const error = key
    ? t("This looks like an API key. Remove it before you send your note.")
    : status === "failed"
      ? t(
          "Your note was not sent. We kept it here. Check your connection, then try again.",
        )
      : "";
  return (
    <div className="feedback">
      <div className="feedback-question">
        <p id="feedback-question">{t("Was this page helpful?")}</p>
        {/* biome-ignore lint/a11y/useSemanticElements: a fieldset adds form styles for two buttons */}
        <div
          aria-labelledby="feedback-question"
          className="feedback-answers"
          role="group"
        >
          <Button
            blocked={busy}
            onClick={() => finish("helped")}
            size="lg"
            variant="outline"
          >
            <ThumbsUp {...icon} />
            {t("Yes")}
          </Button>
          <Button
            aria-expanded={view === "form"}
            aria-pressed={view === "form"}
            blocked={busy}
            onClick={() => setView(view === "form" ? "question" : "form")}
            ref={no}
            size="lg"
            variant="outline"
          >
            {view === "form" ? <Check {...icon} /> : <ThumbsDown {...icon} />}
            {t("No")}
          </Button>
        </div>
      </div>
      {view === "form" && (
        <form
          className="feedback-form"
          onSubmit={(event) => {
            event.preventDefault();
            send();
          }}
        >
          <Choices<Reason>
            plain
            disabled={busy}
            label={t("What went wrong?")}
            onChange={setReason}
            options={[
              { value: "hard", label: t("Hard to follow") },
              { value: "old", label: t("Out of date") },
              { value: "missing", label: t("Something is missing") },
              { value: "code", label: t("Code did not work") },
            ]}
            value={reason}
          />
          <Textarea
            disabled={busy}
            error={error}
            hint={t("Do not include API keys or personal details.")}
            id="feedback-note"
            invalid={key}
            label={t("Tell us more (optional)")}
            maxLength={1000}
            rows={3}
            value={note}
            {...keyGuard(setNote)}
          />
          <Button
            blocked={busy || key}
            busy={busy}
            size="lg"
            type="submit"
            variant="primary"
          >
            {busy
              ? t("Sending…")
              : status === "failed"
                ? t("Try again")
                : t("Send feedback")}
          </Button>
          <p className="visually-hidden" role="status">
            {busy ? t("Sending…") : error}
          </p>
        </form>
      )}
    </div>
  );
});

function Done({
  refTo,
  children,
}: {
  refTo: React.RefObject<HTMLParagraphElement | null>;
  children: ReactNode;
}) {
  return (
    <p className="feedback-done" ref={refTo} tabIndex={-1}>
      <Check {...icon} />
      <span>{children}</span>
    </p>
  );
}
