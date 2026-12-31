const SEPARATORS = /[\s,.'’]/g;
const WHOLE = /^(\d+|\d{1,3}([\s,.'’]\d{3})+)$/;
export const MAX_CAP_LENGTH = 12;

/** Reads a cap as people type it, such as 60,000 or 60 000. Null is no cap, and
 * undefined isn't a whole number. */
export function readCap(typed: string): number | null | undefined {
  const text = typed.normalize("NFKC").trim();
  if (text === "") return null;
  return WHOLE.test(text) ? Number(text.replace(SEPARATORS, "")) : undefined;
}
