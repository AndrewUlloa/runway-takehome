// Fixes the end of an answer that is still arriving, so a half-written mark
// never shows and nothing changes its look a moment later.

/** Closes what the text so far has opened, or hides a mark that isn't whole. */
export function mend(text: string) {
  const fences = text.match(/^\s*```/gm)?.length ?? 0;
  // Everything inside open code is as it should be, except the closing mark.
  if (fences % 2) return text.replace(/\n\s*`{1,2}$/, "");

  const start = text.lastIndexOf("\n") + 1;
  let line = text
    .slice(start)
    // The start of a fence, a number for a source, or a list item.
    .replace(/^\s*`{1,3}$/, "")
    .replace(/\s?\[[\d\s,]*$/, "")
    .replace(/^\s*(?:[-*+]|\d+[.)]?)\s*$/, "")
    // The words of a link show before its address is there.
    .replace(/\[([^\]]*)\]\([^)]*$/, "$1");
  const ticks = line.match(/`/g)?.length ?? 0;
  if (ticks % 2) line = line.endsWith("`") ? line.slice(0, -1) : `${line}\``;
  const plain = line.replace(/`[^`]*`/g, "");
  if ((plain.match(/\*\*/g)?.length ?? 0) % 2) {
    const open = line.replace(/\*+$/, "");
    line = open === line ? `${line.trimEnd()}**` : open;
    // Taking the mark off may have left the first one open.
    if ((line.replace(/`[^`]*`/g, "").match(/\*\*/g)?.length ?? 0) % 2)
      line = line.endsWith("**") ? line.slice(0, -2) : `${line.trimEnd()}**`;
  } else if (/(?<!\*)\*$/.test(line)) line = line.slice(0, -1);
  return text.slice(0, start) + line;
}
