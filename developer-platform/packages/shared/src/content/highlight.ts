// A small highlighter for the languages in this demo. It splits code into
// tokens and leaves every character in place.

import type { Language } from "../sim/code";

/** The sample languages, and what a page shows in only one form. */
export type CodeLanguage =
  | Language
  | "java"
  | "php"
  | "ruby"
  | "html"
  | "json"
  | "powershell"
  | "sh"
  | "text"
  | "toml"
  | "tsx";

export type TokenKind =
  | "comment"
  | "string"
  | "keyword"
  | "number"
  | "function"
  | "plain";

const KEYWORDS: Record<CodeLanguage, string> = {
  cli: "runway|npm|export",
  python: "from|import|try|except|as|print",
  typescript: "import|from|const|new|try|catch|await|if|else|throw|instanceof",
  javascript: "import|from|const|new|try|catch|await|if|else|throw|instanceof",
  go: "package|import|func|if|defer|map|nil|panic",
  curl: "curl|export",
  java: "import|public|class|static|void|throws|if|throw|new|final|return|for|while|try|catch",
  php: "if|throw|new|foreach|while|echo|use|require|function|return|true|false",
  ruby: "require|unless|raise|do|end|puts|if|while|def|until|loop",
  html: "script|link|div|button|iframe|type|src|href",
  json: "true|false|null",
  powershell: "npm|pip|runway",
  sh: "curl|export|runway|npm|npx|pnpm|yarn|pip|brew|claude|codex|git|node|python",
  text: "(?!)",
  toml: "true|false",
  tsx: "import|from|export|default|function|const|let|new|try|catch|await|async|if|else|throw|return|for|type|interface",
};

const HASH_COMMENTS: readonly CodeLanguage[] = [
  "powershell",
  "python",
  "ruby",
  "sh",
  "toml",
];

export const highlight = (code: string, language: CodeLanguage) => {
  const comment = HASH_COMMENTS.includes(language)
    ? "(?<![\\w$])#.*"
    : "(?<![\\w:/'\"])//.*";
  const pattern = new RegExp(
    [
      `(?<comment>${comment})`,
      `(?<string>"(?:\\\\.|[^"\\\\])*"|'(?:\\\\.|[^'\\\\])*')`,
      `(?<keyword>\\b(?:${KEYWORDS[language]})\\b)`,
      // The end of a shortened key isn't a number.
      "(?<number>(?<![\\w.…-])\\d+(?:\\.\\d+)?\\b)",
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
