// Draws an answer from the model. It makes React elements from the Markdown and
// never reads HTML, so nothing the model writes can run on the page.

import { CodeBlock } from "@repo/shared/CodeBlock";
import type { CodeLanguage } from "@repo/shared/content/highlight";
import { useText } from "@repo/shared/content/text";
import { CITATION, type Source } from "@repo/shared/lib/ask";
import { LANGUAGES } from "@repo/shared/sim/code";
import { marked, type Token, type Tokens } from "marked";
import { createContext, memo, use, useMemo } from "react";
import { citedIn, nameOfSource } from "./cited";
import { mend } from "./mend";

/** How the model names a fence, and how it's colored and titled. */
const FENCES: Record<string, CodeLanguage> = {
  bash: "sh",
  curl: "curl",
  go: "go",
  html: "html",
  javascript: "javascript",
  js: "javascript",
  json: "json",
  py: "python",
  python: "python",
  sh: "sh",
  shell: "sh",
  toml: "toml",
  ts: "typescript",
  tsx: "tsx",
  typescript: "typescript",
};

const nameOf = (language: CodeLanguage | undefined) =>
  LANGUAGES.find(({ id }) => id === language)?.label;

interface Around {
  /** Every section the model was given. */
  sources: readonly Source[];
  /** In the order that the answer cites them. */
  cited: readonly Source[];
  arriving: boolean;
}
const Answer = createContext<Around>({
  sources: [],
  cited: [],
  arriving: false,
});

const segmenter = (lang: string) =>
  "Segmenter" in Intl
    ? new Intl.Segmenter(lang, { granularity: "word" })
    : undefined;

/** Each word fades in once, when it arrives. A finished answer is plain text. */
function Words({ text }: { text: string }) {
  const { lang } = useText();
  const { arriving } = use(Answer);
  const words = useMemo(() => {
    if (!arriving) return [];
    const parts = segmenter(lang)?.segment(text);
    return parts
      ? [...parts].map(({ segment, index }) => ({ segment, index }))
      : [{ segment: text, index: 0 }];
  }, [arriving, lang, text]);
  if (!arriving) return text;
  return words.map(({ segment, index }) => (
    <span className="ask-word" key={index}>
      {segment}
    </span>
  ));
}

function Citations({ numbers }: { numbers: string }) {
  const { t } = useText();
  const { cited, sources } = use(Answer);
  return numbers.split(",").map((number) => {
    const source = sources.find(({ id }) => id === Number(number));
    const at = cited.findIndex(({ href }) => href === source?.href);
    if (!source || at < 0) return null;
    return (
      <a
        aria-label={t("Source {number}: {name}", {
          number: `${at + 1}`,
          name: nameOfSource(source),
        })}
        className="ask-cite"
        href={source.href}
        key={number}
      >
        {at + 1}
      </a>
    );
  });
}

/** Text with its numbers for sources. */
function Text({ text }: { text: string }) {
  // The odd parts are the numbers, because the pattern has one group.
  return text.split(CITATION).map((part, at) =>
    at % 2 ? (
      // biome-ignore lint/suspicious/noArrayIndexKey: text only grows at its end
      <Citations key={at} numbers={part} />
    ) : part ? (
      // biome-ignore lint/suspicious/noArrayIndexKey: text only grows at its end
      <Words key={at} text={part} />
    ) : null,
  );
}

const decode = (text: string) =>
  text
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, "&");

function Inline({ tokens }: { tokens: readonly Token[] }) {
  return tokens.map((token, at) => {
    const inside = "tokens" in token && token.tokens;
    const children = inside ? (
      <Inline tokens={inside} />
    ) : (
      <Text text={decode("text" in token ? token.text : token.raw)} />
    );
    const Tag = { strong: "strong", em: "em", del: "del" }[token.type] as
      | "strong"
      | undefined;
    if (Tag)
      // biome-ignore lint/suspicious/noArrayIndexKey: text only grows at its end
      return <Tag key={at}>{children}</Tag>;
    if (token.type === "codespan")
      return (
        // biome-ignore lint/suspicious/noArrayIndexKey: text only grows at its end
        <code key={at} translate="no">
          {decode((token as Tokens.Codespan).text)}
        </code>
      );
    if (token.type === "br")
      // biome-ignore lint/suspicious/noArrayIndexKey: text only grows at its end
      return <br key={at} />;
    // The model is told not to write links, because it can get one wrong. Their
    // words stay, and the numbers lead to the pages.
    // biome-ignore lint/suspicious/noArrayIndexKey: text only grows at its end
    return <span key={at}>{children}</span>;
  });
}

function Items({ list }: { list: Tokens.List }) {
  const items = list.items.map((item, at) => (
    // biome-ignore lint/suspicious/noArrayIndexKey: a list only grows at its end
    <li key={at}>
      <Blocks tokens={item.tokens} />
    </li>
  ));
  if (list.ordered) return <ol start={list.start || 1}>{items}</ol>;
  return <ul>{items}</ul>;
}

function Fence({ token }: { token: Tokens.Code }) {
  const { t } = useText();
  const language = FENCES[token.lang?.trim().toLowerCase() ?? ""];
  const name = nameOf(language);
  return (
    <CodeBlock
      code={token.text}
      copyLabel={
        language === "sh"
          ? t("Copy terminal code")
          : t("Copy {language} code", { language: name ?? "" }).replace(
              "  ",
              " ",
            )
      }
      language={language ?? "text"}
      title={name ?? (language === "sh" ? t("Terminal") : t("Code"))}
    />
  );
}

function Table({ table }: { table: Tokens.Table }) {
  return (
    <div className="ask-table">
      <table>
        <thead>
          <tr>
            {table.header.map((cell, at) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: columns never move
              <th key={at}>
                <Inline tokens={cell.tokens} />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, at) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: a table only grows at its end
            <tr key={at}>
              {row.map((cell, column) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: columns never move
                <td key={column}>
                  <Inline tokens={cell.tokens} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Block({ token }: { token: Token }) {
  switch (token.type) {
    case "space":
    case "hr":
    case "def":
      return null;
    case "code":
      return <Fence token={token as Tokens.Code} />;
    case "list":
      return <Items list={token as Tokens.List} />;
    case "table":
      return <Table table={token as Tokens.Table} />;
    case "blockquote":
      return <Blocks tokens={(token as Tokens.Blockquote).tokens} />;
    case "heading":
      return (
        <p>
          <strong>
            <Inline tokens={(token as Tokens.Heading).tokens} />
          </strong>
        </p>
      );
    case "text":
    case "paragraph": {
      const inside = "tokens" in token && token.tokens;
      const words = inside ? (
        <Inline tokens={inside} />
      ) : (
        <Text text={decode(token.raw)} />
      );
      return token.type === "text" ? words : <p>{words}</p>;
    }
    default:
      // HTML shows as the words it was written with.
      return (
        <p>
          <Text text={token.raw} />
        </p>
      );
  }
}

/** A finished block keeps its text, so only the last one is drawn again. */
const Same = memo(
  Block,
  (before, after) => before.token.raw === after.token.raw,
);

function Blocks({ tokens }: { tokens: readonly Token[] }) {
  return tokens.map((token, at) => (
    // biome-ignore lint/suspicious/noArrayIndexKey: an answer only grows at its end
    <Same key={at} token={token} />
  ));
}

export default function Markdown({
  text,
  sources,
  arriving,
}: {
  text: string;
  sources: readonly Source[];
  arriving: boolean;
}) {
  const shown = arriving ? mend(text) : text;
  const tokens = useMemo(() => marked.lexer(shown), [shown]);
  // Its parts only change with their number, so finished blocks stay as they are.
  const cited = citedIn(shown, sources);
  const key = cited.map(({ id }) => id).join();
  // biome-ignore lint/correctness/useExhaustiveDependencies: `key` stands for `cited`
  const around = useMemo(
    () => ({ cited, sources, arriving }),
    [key, sources, arriving],
  );
  return (
    <Answer value={around}>
      <div className="ask-answer">
        <Blocks tokens={tokens} />
      </div>
    </Answer>
  );
}
