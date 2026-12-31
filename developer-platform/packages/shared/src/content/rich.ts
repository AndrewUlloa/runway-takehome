/** Splits text into plain text, `code` and [link] parts. */
export function richParts(text: string) {
  let at = 0;
  return text
    .split(/(`[^`]+`|\[[^\]]+\])/)
    .map((part) => {
      const kind = { "`": "code", "[": "link" }[part[0]] ?? "text";
      const key = at;
      at += part.length;
      return { key, kind, text: kind === "text" ? part : part.slice(1, -1) };
    })
    .filter((part) => part.text);
}
