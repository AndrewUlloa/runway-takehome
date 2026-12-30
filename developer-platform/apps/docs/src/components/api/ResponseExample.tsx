import { Code } from "@repo/shared/CodeBlock";
import { CopyButton } from "@repo/shared/CopyButton";
import { OptionSelect } from "@repo/shared/OptionSelect";
import { useState } from "react";
import { type Cost, withCost } from "../../api/costs";
import { t } from "../../api/text";
import { useVariant } from "../../api/variant";

interface Props {
  status: number;
  /** One example, or one for each state, such as a finished task. */
  examples: readonly { title?: string; body: unknown }[];
  /** What the request costs, for each model, on a page that shows it. */
  costs?: Record<string, Cost>;
  first?: string;
}

export function ResponseExample({
  status,
  examples,
  costs,
  first = "",
}: Props) {
  const [at, setAt] = useState("0");
  const name = t("{status} response", { status: String(status) });
  const cost = costs?.[useVariant(first)];
  const { body } = examples[Number(at)];
  const code = JSON.stringify(cost ? withCost(body, cost) : body, null, 2);
  return (
    <div className="code">
      <div className="code-bar">
        <span className="code-title response-title">
          {name}
          {examples.length > 1 && (
            <OptionSelect
              aria-label={t("Example")}
              onChange={setAt}
              options={examples.map(({ title = "" }, index) => ({
                value: String(index),
                label: title,
              }))}
              value={at}
            />
          )}
        </span>
        <CopyButton
          key={`${at} ${cost?.credits}`}
          label={t("Copy the {status} response", { status: String(status) })}
          text={code}
        >
          {t("Copy")}
        </CopyButton>
      </div>
      <section
        aria-label={name}
        className="code-panel"
        // biome-ignore lint/a11y/noNoninteractiveTabindex: a scrollable region needs keyboard focus
        tabIndex={0}
      >
        <Code code={code} language="json" />
      </section>
      {cost?.note && <p className="reference-empty">{cost.note}</p>}
    </div>
  );
}
