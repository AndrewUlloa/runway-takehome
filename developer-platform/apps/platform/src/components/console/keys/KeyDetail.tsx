import { ROUTES } from "@repo/shared/content/links";
import { localized, useText } from "@repo/shared/content/text";
import {
  isKeyExample,
  isListExample,
  KEY_EXAMPLES,
  type KeyExample,
  type KeyExampleId,
  keyExample,
  LISTED_KEYS,
  type ListExampleId,
} from "@repo/shared/sim/key-activity";
import type { DemoState } from "@repo/shared/sim/store";
import { updateDemo } from "@repo/shared/sim/use-demo";
import { ButtonLink } from "@repo/shared/ui/button";
import { ChevronLeft } from "lucide-react";
import {
  type ReactNode,
  type RefObject,
  useEffect,
  useRef,
  useState,
} from "react";
import type { Update } from "../billing/words";
import { ExampleChooser } from "../ExampleChooser";
import { setQuery, useQuery } from "../use-query";
import { KeyPage } from "./KeyPage";

/** One key, or an example of a day when a key needs something. */
export const KeyDetail = localized(function KeyDetail({
  id,
  state,
}: {
  id: string;
  state: DemoState;
}) {
  const asked = useQuery().get("example");
  const example = isKeyExample(asked) ? asked : null;
  const title = useRef<HTMLHeadingElement>(null);
  useEffect(() => title.current?.focus(), []);
  const key = state.keys.find((one) => one.id === id);
  const back = <Back />;
  if (example)
    return (
      <>
        <InExample
          account={state}
          back={back}
          id={example}
          key={example}
          title={title}
        />
        <Chooser id={example} />
      </>
    );
  if (key)
    return (
      <>
        <KeyPage
          back={back}
          item={key}
          state={state}
          title={title}
          update={updateDemo}
        />
        {state.sample && <Chooser id="yours" />}
      </>
    );
  return <NoKey back={back} title={title} />;
});

/** Keeps what happens in an example out of the visitor's account. */
function InExample({
  account,
  id,
  back,
  title,
}: {
  account: DemoState;
  id: KeyExampleId;
  back: ReactNode;
  title: RefObject<HTMLHeadingElement | null>;
}) {
  const [example] = useState(() => keyExample(account, id, Date.now()));
  const [state, setState] = useState(example.state);
  const key = state.keys.find((one) => one.id === example.keyId);
  return (
    key && (
      <KeyPage
        back={back}
        example={example}
        item={key}
        state={state}
        title={title}
        update={setState}
      />
    )
  );
}

/** One key in an example that the list has too. What changes here shows there. */
export function ListedKey({
  id,
  example,
  shown,
  state,
  update,
}: {
  id: string;
  example: KeyExample;
  shown: ListExampleId;
  state: DemoState;
  update: Update;
}) {
  const title = useRef<HTMLHeadingElement>(null);
  useEffect(() => title.current?.focus(), []);
  const item = state.keys.find((one) => one.id === id);
  const back = <Back example={shown} />;
  return (
    <>
      {item ? (
        <KeyPage
          back={back}
          example={id === example.keyId ? example : undefined}
          first={example.first}
          item={item}
          state={state}
          stay={shown}
          title={title}
          update={update}
        />
      ) : (
        <NoKey back={back} title={title} />
      )}
      <Chooser id={shown} />
    </>
  );
}

function Back({ example = null }: { example?: ListExampleId | null }) {
  const { t } = useText();
  return (
    <button
      className="back"
      onClick={() => setQuery({ key: null, example }, true)}
      type="button"
    >
      <ChevronLeft aria-hidden size={16} strokeWidth={1.5} />
      {t("API keys")}
    </button>
  );
}

function NoKey({
  back,
  title,
}: {
  back: ReactNode;
  title: RefObject<HTMLHeadingElement | null>;
}) {
  const { t, to } = useText();
  return (
    <div className="console-stack" data-one-key>
      <div>{back}</div>
      <section className="empty">
        <h1 ref={title} tabIndex={-1}>
          {t("We can't find this key")}
        </h1>
        <p>
          {t(
            "It may belong to another project, or the link may be incomplete.",
          )}
        </p>
        <div className="empty-actions">
          <ButtonLink href={to(ROUTES.keys)} size="lg" variant="secondary">
            {t("See all keys")}
          </ButtonLink>
        </div>
      </section>
    </div>
  );
}

function Chooser({ id }: { id: KeyExampleId | "yours" }) {
  const { t } = useText();
  const names: Record<KeyExampleId, string> = {
    leaked: t("Made public, so disabled"),
    "maybe-leaked": t("May be public"),
    unusual: t("Unusual use"),
    tomorrow: t("Expires tomorrow"),
    failing: t("Expired, but still used"),
    unused: t("Expires soon, and unused"),
    switching: t("Rotating, old key still used"),
    quiet: t("Rotating, old key not used"),
    "cap-near": t("Close to its cap"),
    "cap-reached": t("Cap reached"),
    rule: t("Can't last longer"),
    failed: t("The first change fails"),
    "no-answer": t("The first change gets no answer"),
  };
  return (
    <ExampleChooser<KeyExampleId | "yours">
      also={(next) =>
        // The list has these too, so the address names the key.
        next !== "yours" && isListExample(next)
          ? { key: LISTED_KEYS[next] }
          : undefined
      }
      hint={`${t("See how a key looks when it needs something. Your keys stay the same.")} ${t("Usage and Requests don't show the example.")}`}
      options={[
        { value: "yours", label: t("This key") },
        ...KEY_EXAMPLES.map((value) => ({ value, label: names[value] })),
      ]}
      value={id}
    />
  );
}
