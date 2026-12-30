import { useText } from "@repo/shared/content/text";
import { Button } from "@repo/shared/ui/button";
import { Tooltip } from "@repo/shared/ui/tooltip";
import { ArrowUp, Square } from "lucide-react";
import { type KeyboardEvent, type RefObject, useId } from "react";
import { ask, isBusy, setDraft, stop, useAsk } from "./store";

/** Enter sends and Shift+Enter starts a new line. One button sends and stops,
 * so nothing moves while an answer arrives. */
export function Composer({
  input,
}: {
  input: RefObject<HTMLTextAreaElement | null>;
}) {
  const { t } = useText();
  const hint = useId();
  const state = useAsk();
  const busy = isBusy(state);

  const onKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key !== "Enter" || event.shiftKey) return;
    // Enter also accepts a word while typing Japanese or Korean. Safari
    // reports that one with the key code 229.
    if (event.nativeEvent.isComposing || event.keyCode === 229) return;
    event.preventDefault();
    if (!busy) ask(state.draft);
  };

  const label = busy ? t("Stop") : t("Send");
  const Icon = busy ? Square : ArrowUp;
  return (
    <form
      className="ask-composer"
      onSubmit={(event) => {
        event.preventDefault();
        if (busy) stop();
        else ask(state.draft);
      }}
    >
      <textarea
        aria-describedby={hint}
        aria-label={t("Your question")}
        maxLength={500}
        onChange={(event) => setDraft(event.target.value)}
        onKeyDown={onKeyDown}
        placeholder={t("Ask about the Quickstart")}
        ref={input}
        rows={1}
        value={state.draft}
      />
      <Tooltip text={label}>
        <Button
          aria-label={label}
          blocked={!(busy || state.draft.trim())}
          size="round"
          type="submit"
          variant={busy ? "secondary" : "primary"}
        >
          <Icon aria-hidden size={16} strokeWidth={1.5} />
        </Button>
      </Tooltip>
      <p className="visually-hidden" id={hint}>
        {t("Enter to send, Shift+Enter for a new line")}
      </p>
    </form>
  );
}
