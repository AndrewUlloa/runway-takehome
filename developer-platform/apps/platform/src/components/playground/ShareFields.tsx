"use client";

import { type Text, useText } from "@repo/shared/content/text";
import { MODELS } from "@repo/shared/sim/request";
import type { Share } from "@repo/shared/sim/store";
import { Hint, Input, Textarea } from "@repo/shared/ui/field";
import { CheckRow } from "./CheckRow";
import { inputOf, shownResults } from "./shares";

const MAX_TITLE = 80;
export const FEWEST_RESULTS = 2;

/** Everything about a page that the person decides. */
export type Choices = Pick<
  Share,
  | "request"
  | "title"
  | "alt"
  | "showPrompt"
  | "showInput"
  | "results"
  | "pick"
  | "showPick"
>;

/** What a shared page shows or keeps back, as one list. */
export function sharedParts(share: Omit<Choices, "title" | "alt">, text: Text) {
  const { t, lang } = text;
  const { request, showPrompt, showInput, pick, showPick } = share;
  const results = shownResults(share);
  const join = (parts: string[]) => parts.join(lang === "ja" ? "、" : ", ");
  const extras = [
    { on: showPrompt, name: t("prompt") },
    ...(inputOf(share)
      ? [{ on: Boolean(showInput), name: t("input video") }]
      : []),
    ...(results?.some((result) => result.request.model === pick) && showPick
      ? [{ on: true, name: t("your pick") }]
      : []),
  ];
  const list = (whole: boolean) =>
    join([
      results
        ? t("{count} videos", { count: String(results.length) })
        : request.model === "gen4_image"
          ? t("image")
          : t("video"),
      t("title"),
      results ? t("models") : t("model"),
      ...(results && whole ? [t("prices and run times")] : []),
      ...extras.filter(({ on }) => on).map(({ name }) => name),
    ]);
  return {
    /** Short enough for a row in a list. */
    shown: list(false),
    /** Everything, for someone about to make the page public. */
    visible: t("{parts}, your name", { parts: list(true) }),
    hidden: join(extras.filter(({ on }) => !on).map(({ name }) => name)),
  };
}

/** A list starts with a capital letter where it stands alone. */
export const capital = (words: string) =>
  words.charAt(0).toUpperCase() + words.slice(1);

/** A new link, which can still be copied by hand if the button can't. */
export function LinkField({
  id,
  link,
  failed,
}: {
  id: string;
  link: string;
  failed: boolean;
}) {
  const { t } = useText();
  const error = failed
    ? t("We couldn't copy the link. Select it above and copy it yourself.")
    : undefined;
  return (
    <>
      <Input error={error} id={id} label={t("Link")} readOnly value={link} />
      <p className="visually-hidden" role="alert">
        {error}
      </p>
    </>
  );
}

/** What happened to a request, read out as it changes. */
export function Outcome({
  working,
  failed,
}: {
  /** Says what is going on, such as "Creating link". */
  working: string | false;
  failed: string | false;
}) {
  return (
    <>
      <p className="visually-hidden" role="status">
        {working}
      </p>
      <div className="empty:hidden" role="alert">
        {failed && <Hint tone="danger">{failed}</Hint>}
      </div>
    </>
  );
}

export function Facts({ rows }: { rows: readonly (readonly string[])[] }) {
  return (
    <dl className="amounts">
      {rows.map(([label, value], index) => (
        // Two links can have the same title.
        // biome-ignore lint/suspicious/noArrayIndexKey: the rows never move
        <div key={index}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** The same choices for a new page and for one that is out there. */
export function ShareFields({
  value,
  onChange,
  untitled,
  rights,
  onRights,
}: {
  value: Choices;
  onChange: (next: Partial<Choices>) => void;
  /** Says that a title is missing. */
  untitled: boolean;
  rights: boolean;
  /** Leave it out when nothing new is shown. */
  onRights?: (rights: boolean) => void;
}) {
  const { t } = useText();
  const { title, alt, showPrompt, showInput, results, pick, showPick } = value;
  const chosen = shownResults(value);
  const picked = chosen?.find(({ request }) => request.model === pick);
  return (
    <>
      <Input
        data-autofocus
        error={untitled ? t("Enter a title.") : undefined}
        id="share-title"
        label={t("Title")}
        maxLength={MAX_TITLE}
        onChange={(event) => onChange({ title: event.target.value })}
        value={title}
      />
      <Textarea
        id="share-alt"
        label={t("Description for screen readers (optional)")}
        onChange={(event) => onChange({ alt: event.target.value })}
        rows={2}
        value={alt}
      />
      <div className="grid gap-2">
        {results?.map(({ request: { model }, shown }) => (
          <CheckRow
            checked={shown}
            key={model}
            label={t("Show {model}", { model: MODELS[model].name })}
            onChange={(next) =>
              onChange({
                results: results.map((result) =>
                  result.request.model === model
                    ? { ...result, shown: next }
                    : result,
                ),
              })
            }
          />
        ))}
        {picked && (
          <CheckRow
            checked={Boolean(showPick)}
            label={t("Mark {model} as my pick", {
              model: MODELS[picked.request.model].name,
            })}
            onChange={(next) => onChange({ showPick: next })}
          />
        )}
        <CheckRow
          checked={showPrompt}
          label={t("Show my prompt")}
          onChange={(next) => onChange({ showPrompt: next })}
        />
        {inputOf(value) && (
          <CheckRow
            checked={Boolean(showInput)}
            label={t("Show my input video")}
            onChange={(next) => onChange({ showInput: next })}
          />
        )}
        {onRights && (
          <CheckRow
            checked={rights}
            label={t(
              "I have the rights to share this, and permission from everyone shown or heard.",
            )}
            onChange={onRights}
          />
        )}
      </div>
    </>
  );
}
