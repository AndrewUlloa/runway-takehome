import { CodeBlock } from "@repo/shared/CodeBlock";
import { useText } from "@repo/shared/content/text";
import type { Project } from "@repo/shared/sim/projects";
import {
  modelName,
  REPLACEMENT_MODEL,
  RETIRING_MODEL,
  type Router,
  saveRules,
} from "@repo/shared/sim/routers";
import { Button } from "@repo/shared/ui/button";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { useOnline } from "../../playground/hooks";
import type { Update } from "../billing/words";
import { Notice } from "../Notice";
import { Offline } from "../Offline";
import { RETIRES } from "../retiring/models";
import { Failure, useSave } from "../settings/use-save";
import {
  type Errors,
  focusFirst,
  isEdited,
  preferName,
  readDraft,
  toDraft,
} from "./draft";
import { RouterTest } from "./RouterTest";
import { RulesFields } from "./RulesFields";
import type { RouterUse } from "./router-use";

const codeFor = (
  id: string,
) => `const task = await client.generate.video.create({
  configId: '${id}',
  input: {
    promptText: 'A harbor at sunrise',
    aspectRatio: '16:9',
    duration: 5,
  },
});`;

export function RouterDetail({
  router,
  project,
  use,
  fresh,
  back,
  onDelete,
  note,
  allowed,
  update,
}: {
  router: Router;
  project: Project;
  use: RouterUse;
  /** It was just created. */
  fresh: boolean;
  back: ReactNode;
  onDelete: () => void;
  /** Who can help, when the person's role can only look. */
  note: ReactNode;
  allowed: boolean;
  update: Update;
}) {
  const text = useText();
  const { t, count, ago, credits, list, monthDay } = text;
  const online = useOnline();
  const [draft, setDraft] = useState(() => toDraft(router, text));
  const [errors, setErrors] = useState<Errors>({});
  const [saved, setSaved] = useState(false);
  const { busy, failed, failure, save, clear } = useSave();
  const title = useRef<HTMLHeadingElement>(null);
  const notice = useRef<HTMLElement>(null);
  useEffect(() => title.current?.focus(), []);
  useEffect(() => {
    if (saved) notice.current?.focus();
  }, [saved]);

  const edited = isEdited(draft, router, text);
  const submit = () => {
    if (!allowed || !edited || busy || !online) return;
    const { rules, errors: found } = readDraft(draft, text);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      focusFirst(found);
      return;
    }
    setSaved(false);
    save(() => {
      update((state) => saveRules(state, project.id, router.id, rules));
      setDraft(toDraft(rules, text));
      setSaved(true);
    });
  };
  const undo = () => {
    setDraft(toDraft(router, text));
    setErrors({});
    clear();
    document.getElementById("router-name")?.focus();
  };

  const add = () => {
    setDraft({ ...draft, models: [...draft.models, REPLACEMENT_MODEL.id] });
    setErrors({});
    // The button goes away, and the rules are saved next.
    requestAnimationFrame(() => document.getElementById("save-rules")?.focus());
  };

  const { mode, models, prefer, limits, fallback, description } = router;
  const most = (limit: number | null) =>
    limit === null ? t("No limit") : credits(limit);
  const names = list(models.map(modelName));
  const facts: [string, string][] = [
    ...(description
      ? [[t("What it's for"), description] as [string, string]]
      : []),
    [
      t("Allowed models"),
      mode === "all"
        ? t("All models")
        : mode === "only"
          ? t("Only these")
          : t("All except these"),
    ],
    ...(mode === "all"
      ? []
      : [[t("Chosen models"), names] as [string, string]]),
    [t("Prefer"), preferName(prefer, text)],
    [t("Most for a video"), most(limits.video)],
    [t("Most for an image"), most(limits.image)],
    [t("Most for audio"), most(limits.audio)],
    [t("Try the next model when one is busy"), fallback ? t("On") : t("Off")],
  ];

  const retiring = mode === "only" && models.includes(RETIRING_MODEL.id);
  const date = monthDay(RETIRES);
  const addable =
    allowed &&
    draft.mode === "only" &&
    !draft.models.includes(REPLACEMENT_MODEL.id);
  const others = models.length - 1;

  const code = (
    <section aria-labelledby="use-title" className="setting">
      <div>
        <h2 id="use-title">{t("Use it in your code")}</h2>
        <p>
          {t("Send the ID as configId.")} {t("You don't name a model.")}
        </p>
      </div>
      <CodeBlock
        code={router.id}
        copyLabel={t("Copy ID")}
        copyText={t("Copy ID")}
        language="text"
        title={t("Router ID")}
        wrap
      />
      <CodeBlock
        code={codeFor(router.id)}
        copyLabel={t("Copy code")}
        copyText={t("Copy code")}
        language="typescript"
        title="Node"
      />
    </section>
  );
  const side = (
    <div className="router-side" key="side">
      {code}
      {/* A new result for new rules. */}
      <RouterTest
        key={JSON.stringify(router)}
        online={online}
        router={router}
      />
    </div>
  );
  const rules = (
    <section
      aria-labelledby="rules-title"
      className="setting router-rules"
      key="rules"
    >
      <div>
        <h2 id="rules-title">{t("Rules")}</h2>
        <p>{t("Changes apply to new requests only.")}</p>
      </div>
      {allowed ? (
        <form
          className="grid gap-6"
          noValidate
          onSubmit={(event) => {
            event.preventDefault();
            submit();
          }}
        >
          <RulesFields
            busy={busy}
            draft={draft}
            errors={errors}
            onChange={(change) => {
              setDraft({ ...draft, ...change });
              setErrors({});
              setSaved(false);
            }}
            retiring={retiring ? { id: RETIRING_MODEL.id, date } : undefined}
          />
          {failed && (
            <Failure ref={failure} title={t("Your changes weren't saved")}>
              {`${t("The connection dropped.")} ${t("The router still uses its old rules.")}`}
            </Failure>
          )}
          <div className="setting-actions">
            <Button
              blocked={busy || !edited || !online}
              busy={busy}
              id="save-rules"
              size="page"
              type="submit"
              variant={edited && online ? "primary" : "secondary"}
            >
              {busy
                ? t("Saving…")
                : failed
                  ? t("Try again")
                  : t("Save changes")}
            </Button>
            {edited && !busy && (
              <Button onClick={undo} size="page" variant="ghost">
                {t("Undo")}
              </Button>
            )}
          </div>
          <p className="visually-hidden" role="status">
            {busy ? t("Saving…") : ""}
          </p>
        </form>
      ) : (
        <dl className="facts">
          {facts.map(([name, value]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      )}
    </section>
  );

  return (
    <>
      {saved ? (
        <Notice ref={notice} title={t("Changes saved")} tone="success">
          {t("New requests use them from now on.")}{" "}
          {t("Requests already sent don't change.")}
        </Notice>
      ) : (
        <>
          {retiring && (
            <Notice
              action={
                addable && (
                  <Button
                    blocked={busy}
                    onClick={add}
                    size="page"
                    variant="secondary"
                  >
                    {t("Add {name}", { name: REPLACEMENT_MODEL.name })}
                  </Button>
                )
              }
              title={t("{model} retires on {date}", {
                model: RETIRING_MODEL.name,
                date,
              })}
              tone="warning"
            >
              {others === 0 ? (
                t(
                  "After that, its requests fail, because it has no other model.",
                )
              ) : (
                <>
                  {t("After that, this router skips it.")}{" "}
                  {addable
                    ? count(
                        others,
                        "Your other model stays, or you can add {model}, its replacement.",
                        "Your other {count} models stay, or you can add {model}, its replacement.",
                        { model: REPLACEMENT_MODEL.name },
                      )
                    : count(
                        others,
                        "Your other model stays.",
                        "Your other {count} models stay.",
                      )}
                </>
              )}
            </Notice>
          )}
          {fresh && (
            <Notice
              quiet
              title={t("{name} is ready", { name: router.name })}
              tone="success"
            >
              {t("Copy its ID into your code to start using it.")}
            </Notice>
          )}
        </>
      )}
      <Offline>
        {t("You can't change routers until you're connected again.")}
      </Offline>
      <div className="console-head">
        <div>
          {back}
          <h1 ref={title} tabIndex={-1}>
            {router.name}
          </h1>
          <p>
            {use.lastUsedAt === null
              ? router.createdAt > 0
                ? t("No requests yet.")
                : t("No requests in the last 30 days.")
              : `${count(
                  use.week,
                  "{count} request in the last 7 days.",
                  "{count} requests in the last 7 days.",
                )} ${t("Last used {time}.", { time: ago(use.lastUsedAt) })}`}
          </p>
          {note}
        </div>
      </div>
      <div className="router">
        {/* The code comes first for a new router. */}
        {fresh ? [side, rules] : [rules, side]}
        {allowed && (
          <section
            aria-labelledby="delete-title"
            className="setting router-delete"
          >
            <div>
              <h2 id="delete-title">{t("Delete router")}</h2>
              <p>
                {t("Requests that send its ID fail right away.")}{" "}
                {t("This can't be undone.")}
              </p>
            </div>
            <div className="setting-actions">
              <Button
                blocked={!online}
                id="delete-router"
                onClick={onDelete}
                size="page"
                variant="secondary"
              >
                {t("Delete router")}
              </Button>
            </div>
          </section>
        )}
      </div>
    </>
  );
}
