import { useText } from "@repo/shared/content/text";
import { hasKey, hideKeys } from "@repo/shared/lib/secrets";
import { Button } from "@repo/shared/ui/button";
import { Hint } from "@repo/shared/ui/field";
import { Tooltip } from "@repo/shared/ui/tooltip";
import { ArrowUp, Square } from "lucide-react";
import { type KeyboardEvent, type RefObject, useId } from "react";
import { flushSync } from "react-dom";
import { ask, isBusy, setDraft, stop, useAsk } from "./store";

/** Hides a key as soon as it is in the field, and keeps the caret's place. */
function update(field: HTMLTextAreaElement) {
  const { value, selectionEnd } = field;
  const hidden = hideKeys(value);
  const caret = hideKeys(value.slice(0, selectionEnd)).length;
  flushSync(() => setDraft(hidden));
  if (hidden !== value) field.setSelectionRange(caret, caret);
}

/** Enter sends and Shift+Enter starts a new line. One button sends and stops,
 * so nothing moves while an answer arrives. */
export function Composer({
  input,
}: {
  input: RefObject<HTMLTextAreaElement | null>;
}) {
  const { t, lang } = useText();
  const id = useId();
  const state = useAsk();
  const busy = isBusy(state);
  const key = hasKey(state.draft);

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
      <div className="ask-field" data-invalid={key || undefined}>
        <textarea
          aria-describedby={key ? `${id}-key ${id}-hint` : `${id}-hint`}
          aria-invalid={key || undefined}
          aria-label={t("Your question")}
          maxLength={500}
          onChange={(event) => {
            // Changing the text while a keyboard still composes a word breaks it.
            if ((event.nativeEvent as InputEvent).isComposing)
              setDraft(event.target.value);
            else update(event.target);
          }}
          onCompositionEnd={(event) => update(event.currentTarget)}
          onKeyDown={onKeyDown}
          // The French line is too long for the field.
          placeholder={
            lang === "fr" ? t("Your question") : t("Ask about the Quickstart")
          }
          ref={input}
          rows={1}
          value={state.draft}
        />
        <Tooltip text={label}>
          <Button
            aria-label={label}
            blocked={!busy && (key || !state.draft.trim())}
            size="round"
            type="submit"
            variant={busy ? "secondary" : "primary"}
          >
            <Icon aria-hidden size={16} strokeWidth={1.5} />
          </Button>
        </Tooltip>
      </div>
      {key && (
        <Hint id={`${id}-key`} role="alert" tone="danger">
          {t("This looks like an API key. Remove it before you ask.")}
        </Hint>
      )}
      <p className="visually-hidden" id={`${id}-hint`}>
        {t("Enter to send, Shift+Enter for a new line")}
      </p>
    </form>
  );
}
