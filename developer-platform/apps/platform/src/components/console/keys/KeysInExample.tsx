import { useText } from "@repo/shared/content/text";
import {
  keyExample,
  LIST_EXAMPLES,
  type ListExampleId,
} from "@repo/shared/sim/key-activity";
import { keysOf } from "@repo/shared/sim/projects";
import { type DemoState, settle } from "@repo/shared/sim/store";
import { useEffect, useMemo, useState } from "react";
import type { Update } from "../billing/words";
import { ExampleChooser } from "../ExampleChooser";
import { KeysPage } from "../Keys";
import { ListedKey } from "./KeyDetail";
import { confirmDisabled } from "./Unanswered";

/** How long the missing answer takes. */
const ANSWER_MS = 20_000;

/** The list and its keys on a day when one needs a decision. What happens here
 * stays out of the visitor's account. */
export function KeysInExample({
  account,
  id,
  keyId,
}: {
  account: DemoState;
  id: ListExampleId;
  /** The key whose page is open. */
  keyId: string | null;
}) {
  const [example] = useState(() => keyExample(account, id, Date.now()));
  const [whole, setWhole] = useState(example.state);
  const state = useMemo(
    () => ({ ...whole, keys: keysOf(whole, whole.projectId) }),
    [whole],
  );
  const update: Update = (change) =>
    setWhole((current) => settle(current, change(current)));
  // The page promises to keep checking.
  const waiting = whole.keys.find(({ unanswered }) => unanswered)?.id;
  useEffect(() => {
    if (!waiting) return;
    const timer = setTimeout(
      () => setWhole((current) => confirmDisabled(current, waiting)),
      ANSWER_MS,
    );
    return () => clearTimeout(timer);
  }, [waiting]);
  if (keyId)
    return (
      <ListedKey
        example={example}
        id={keyId}
        key={keyId}
        shown={id}
        state={state}
        update={update}
      />
    );
  return (
    <>
      <Chooser id={id} />
      <KeysPage example={{ id, ...example }} state={state} update={update} />
    </>
  );
}

function Chooser({ id }: { id: ListExampleId }) {
  const { t } = useText();
  const names: Record<ListExampleId, string> = {
    leaked: t("Made public, so disabled"),
    "maybe-leaked": t("May be public"),
    unusual: t("Unusual use"),
    failed: t("Disabling a key fails"),
    "no-answer": t("Disabling a key gets no answer"),
  };
  return (
    <ExampleChooser<ListExampleId | "yours">
      hint={`${t("See how a key looks when it needs something. Your keys stay the same.")} ${t("Usage and Requests don't show the example.")}`}
      options={[
        { value: "yours", label: t("Your keys") },
        ...LIST_EXAMPLES.map((value) => ({ value, label: names[value] })),
      ]}
      value={id}
    />
  );
}
