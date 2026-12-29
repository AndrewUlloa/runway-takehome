// A small highlighter for the languages in this demo. It splits code into
// tokens and leaves every character in place.

import type { Language } from "../sim/code";

export type TokenKind =
  | "comment"
  | "string"
  | "keyword"
  | "number"
  | "function"
  | "plain";

const KEYWORDS: Record<Language, string> = {
  cli: "runway|npm|export",
  python: "from|import|try|except|as|print",
  typescript: "import|from|const|new|try|catch|await|if|else|throw|instanceof",
  javascript: "import|from|const|new|try|catch|await|if|else|throw|instanceof",
  go: "package|import|func|if|defer|map|nil|panic",
  curl: "curl|export",
};

export const highlight = (code: string, language: Language) => {
  const comment =
    language === "python" ? "(?<![\\w$])#.*" : "(?<![\\w:/'\"])//.*";
  const pattern = new RegExp(
    [
      `(?<comment>${comment})`,
      `(?<string>"(?:\\\\.|[^"\\\\])*"|'(?:\\\\.|[^'\\\\])*')`,
      `(?<keyword>\\b(?:${KEYWORDS[language]})\\b)`,
      "(?<number>(?<![\\w.-])\\d+(?:\\.\\d+)?\\b)",
      "(?<function>\\b[A-Za-z_]\\w*(?=\\())",
    ].join("|"),
    "g",
  );

  const tokens: { kind: TokenKind; text: string; at: number }[] = [];
  let end = 0;
  for (const match of code.matchAll(pattern)) {
    if (match.index > end)
      tokens.push({
        kind: "plain",
        text: code.slice(end, match.index),
        at: end,
      });
    const kind = Object.entries(match.groups ?? {}).find(
      ([, text]) => text,
    )?.[0];
    tokens.push({ kind: kind as TokenKind, text: match[0], at: match.index });
    end = match.index + match[0].length;
  }
  if (end < code.length)
    tokens.push({ kind: "plain", text: code.slice(end), at: end });
  return tokens;
};
