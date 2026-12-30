// Finds API keys in text that a person types or pastes, before the text goes
// anywhere, and hides them.

const DOT = "•";
/** How many of a key's last characters stay visible, as in the list of keys. */
const SHOWN = 4;

/** A Runway key, a key that starts with "sk", or a long hex string without its
 * start. Each needs a digit, so error codes such as key_cap_reached pass. A
 * key that is already hidden counts too, until the person removes it. */
const KEY =
  /(key_(?:demo_)?|(?<![a-z\d])sk[-_])(?=[a-z_•-]*\d)([a-z\d•_-]{8,})|()\b(?=[a-f]*\d)([a-f\d]{32,})\b|(key_(?:demo_)?|(?<![a-z\d])sk[-_]|)([a-z\d_-]*•{2}[a-z\d•_-]*)/gi;

export const hasKey = (text: string) => text.search(KEY) >= 0;

/** Leaves the start and the last four characters, such as key_••••••••4f2a. */
export const hideKeys = (text: string) =>
  text.replace(KEY, (found, ...groups: (string | undefined)[]) => {
    const start = groups[0] ?? groups[2] ?? groups[4] ?? "";
    const rest = found.slice(start.length);
    // Hidden already. Hiding it again would put back what a person deletes.
    if (rest.replaceAll(DOT, "").length <= SHOWN) return found;
    return start + DOT.repeat(8) + rest.replaceAll(DOT, "").slice(-SHOWN);
  });
