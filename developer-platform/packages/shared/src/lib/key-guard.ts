import type { ChangeEvent, CompositionEvent } from "react";
import { flushSync } from "react-dom";
import { hideKeys } from "./secrets";

/** Hides a key as soon as it is in the field, and keeps the caret's place. */
function update(field: HTMLTextAreaElement, set: (text: string) => void) {
  const { value, selectionEnd } = field;
  const hidden = hideKeys(value);
  const caret = hideKeys(value.slice(0, selectionEnd)).length;
  flushSync(() => set(hidden));
  if (hidden !== value) field.setSelectionRange(caret, caret);
}

/** Props for a field where people can write freely. Check `hasKey` too before
 * the text goes anywhere. */
export const keyGuard = (set: (text: string) => void) => ({
  onChange: (event: ChangeEvent<HTMLTextAreaElement>) => {
    // Changing the text while a keyboard still composes a word breaks it.
    if ((event.nativeEvent as InputEvent).isComposing) set(event.target.value);
    else update(event.target, set);
  },
  onCompositionEnd: (event: CompositionEvent<HTMLTextAreaElement>) =>
    update(event.currentTarget, set),
});
