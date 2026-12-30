import { CodeBlock } from "@repo/shared/CodeBlock";
import { OptionSelect } from "@repo/shared/OptionSelect";
import { useState } from "react";
import { t } from "../../api/text";

interface Props {
  status: number;
  /** One example, or one for each state, such as a finished task. */
  examples: readonly { title?: string; body: unknown }[];
}

export function ResponseExample({ status, examples }: Props) {
  const [at, setAt] = useState("0");
  const name = t("{status} response", { status: String(status) });
  const { body } = examples[Number(at)];
  return (
    <CodeBlock
      code={JSON.stringify(body, null, 2)}
      copyLabel={t("Copy the {status} response", { status: String(status) })}
      copyText={t("Copy")}
      language="json"
      title={
        examples.length > 1 ? (
          <span className="response-title">
            {name}
            <OptionSelect
              aria-label={t("Example")}
              onChange={setAt}
              options={examples.map(({ title = "" }, index) => ({
                value: String(index),
                label: title,
              }))}
              value={at}
            />
          </span>
        ) : (
          name
        )
      }
    />
  );
}
