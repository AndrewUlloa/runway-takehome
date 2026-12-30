/** The same numbers for the same seed, so a page shows the same requests after
 * a reload, and every page agrees with the others. */
export function randomFrom(seed: string) {
  let state = 2_166_136_261;
  for (const letter of seed)
    state = Math.imul(state ^ letter.charCodeAt(0), 16_777_619);
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let mixed = Math.imul(state ^ (state >>> 15), 1 | state);
    mixed = (mixed + Math.imul(mixed ^ (mixed >>> 7), 61 | mixed)) ^ mixed;
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4_294_967_296;
  };
}

/** Looks like Runway's task IDs. */
export function idFrom(random: () => number, start = "", end = "") {
  const hex = Array.from({ length: 32 }, () =>
    Math.floor(random() * 16).toString(16),
  ).join("");
  const id = start + hex.slice(start.length, 32 - end.length) + end;
  return [
    id.slice(0, 8),
    id.slice(8, 12),
    id.slice(12, 16),
    id.slice(16, 20),
    id.slice(20),
  ].join("-");
}
