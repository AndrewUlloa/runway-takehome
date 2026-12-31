import { useText, type Words } from "@repo/shared/content/text";
import { Button } from "@repo/shared/ui/button";
import { Check, Search, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export interface ModelRow {
  id: string;
  name: string;
  href: string;
  /** Translated, such as "Video". */
  makes: string;
  maker: string;
  text: string;
  price: string;
  image: string;
}

interface Props {
  rows: readonly ModelRow[];
  /** What the models make, in the order of the buttons. The ID is in the
   * address, as in "?type=video". */
  kinds: readonly { id: string; label: string }[];
  /** What the table is called. */
  label: string;
  words?: Words;
}

/** How many models show before "Show more models". */
const FIRST = 13;

const TYPE = "type";

const plain = (text: string) =>
  text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");

const pairs = (text: string) => {
  const letters = plain(text);
  return new Set(
    Array.from({ length: letters.length - 1 }, (_, at) =>
      letters.slice(at, at + 2),
    ),
  );
};

/** The model whose name shares the most with a search that found nothing. */
function closest(rows: readonly ModelRow[], query: string) {
  const asked = pairs(query);
  let best: { row: ModelRow; score: number } | undefined;
  for (const row of rows) {
    const name = pairs(row.name);
    const shared = [...asked].filter((pair) => name.has(pair)).length;
    const score = (2 * shared) / (asked.size + name.size);
    if (score > (best?.score ?? 0.3)) best = { row, score };
  }
  return best?.row;
}

export function ModelList({ rows, kinds, label, words }: Props) {
  const { t, number } = useText(words);
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState<string>();
  const [all, setAll] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const table = useRef<HTMLTableSectionElement>(null);

  // The page is built without its query, so the address is read afterwards.
  useEffect(() => {
    const asked = new URLSearchParams(location.search).get(TYPE);
    setKind(kinds.find(({ id }) => id === asked)?.label);
  }, [kinds]);

  const choose = (next?: string) => {
    setKind(next);
    const url = new URL(location.href);
    const id = kinds.find(({ label }) => label === next)?.id;
    if (id) url.searchParams.set(TYPE, id);
    else url.searchParams.delete(TYPE);
    history.replaceState(history.state, "", url);
  };

  const terms = query.split(/\s+/).map(plain).filter(Boolean);
  const narrowed = terms.length > 0 || kind !== undefined;
  const matches = rows.filter((row) => {
    const text = plain(
      `${row.name} ${row.id} ${row.maker} ${row.makes} ${row.text}`,
    );
    return (
      (!kind || row.makes === kind) &&
      terms.every((term) => text.includes(term))
    );
  });
  const shown = all || narrowed ? matches : matches.slice(0, FIRST);
  const count = t("{shown} of {total} models", {
    shown: number(shown.length),
    total: number(rows.length),
  });
  const near = shown.length || kind ? undefined : closest(rows, query);
  const asked = query.trim();

  const clear = () => {
    setQuery("");
    choose();
    input.current?.focus();
  };
  const showAll = () => {
    setAll(true);
    // Keeps the place of someone who uses a keyboard.
    requestAnimationFrame(() =>
      table.current?.rows[FIRST]?.querySelector("a")?.focus(),
    );
  };

  return (
    <div className="models">
      <div className="model-search">
        <Search aria-hidden size={16} strokeWidth={1.5} />
        <input
          aria-label={t("Search models")}
          autoComplete="off"
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={(event) => event.key === "Escape" && setQuery("")}
          placeholder={t("Search models")}
          ref={input}
          spellCheck={false}
          type="text"
          value={query}
        />
        {query && (
          <button
            aria-label={t("Clear search")}
            onClick={() => {
              setQuery("");
              input.current?.focus();
            }}
            type="button"
          >
            <X aria-hidden size={16} strokeWidth={1.5} />
          </button>
        )}
      </div>
      <fieldset className="filters">
        <legend className="visually-hidden">{t("What it makes")}</legend>
        {[undefined, ...kinds.map(({ label }) => label)].map((option) => (
          <button
            aria-pressed={kind === option}
            className="filter"
            data-label={option ?? t("All")}
            key={option ?? "all"}
            onClick={() => choose(option)}
            type="button"
          >
            <span>
              <Check aria-hidden size={16} strokeWidth={1.5} />
              {option ?? t("All")}
            </span>
          </button>
        ))}
      </fieldset>
      <p className="model-count" role="status">
        {count}
      </p>
      {shown.length > 0 ? (
        <table aria-label={label}>
          <thead>
            <tr>
              <th scope="col">{t("Model")}</th>
              <th scope="col">{t("Makes")}</th>
              <th scope="col">{t("What it does")}</th>
              <th scope="col">{t("Price")}</th>
            </tr>
          </thead>
          <tbody ref={table}>
            {shown.map((row) => (
              <tr key={row.id}>
                <th scope="row">
                  <div className="model-name">
                    {/* The name beside it says what it shows. */}
                    <img
                      alt=""
                      decoding="async"
                      height={495}
                      loading="lazy"
                      src={row.image}
                      width={873}
                    />
                    <div>
                      <a href={row.href}>{row.name}</a>
                      <code translate="no">{row.id}</code>
                    </div>
                  </div>
                </th>
                <td>{row.makes}</td>
                <td>{row.text}</td>
                <td>{row.price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div className="model-empty">
          <h2>
            {kind
              ? t("No models match “{query}” in {kind}", { query: asked, kind })
              : t("No models match “{query}”", { query: asked })}
          </h2>
          <p>
            {near && (
              <>
                {t("Did you mean")} <a href={near.href}>{near.name}</a>?{" "}
              </>
            )}
            {t("You can search by model ID, maker or what it makes.")}
          </p>
          <Button onClick={clear} size="lg" variant="secondary">
            {t("Clear search")}
          </Button>
        </div>
      )}
      {shown.length < matches.length && (
        <Button onClick={showAll} size="lg" variant="secondary">
          {t("Show more models")}
        </Button>
      )}
    </div>
  );
}
