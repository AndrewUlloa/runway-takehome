import { useText } from "@repo/shared/content/text";
import {
  MAKES,
  type Makes,
  type Pick,
  pickModel,
  type Router,
  SHAPES,
  type Shape,
} from "@repo/shared/sim/routers";
import { Alert } from "@repo/shared/ui/alert";
import { Button } from "@repo/shared/ui/button";
import { Field } from "@repo/shared/ui/field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@repo/shared/ui/select";
import { Play } from "lucide-react";
import { useState } from "react";
import { useSave } from "../settings/use-save";
import { preferName } from "./draft";

const LENGTHS = [4, 5, 6, 8, 10];

function Choice<Value extends string | number>({
  id,
  label,
  value,
  options,
  onChange,
}: {
  id: string;
  label: string;
  value: Value;
  options: { value: Value; label: string }[];
  onChange: (value: Value) => void;
}) {
  return (
    <Field id={id} label={label}>
      <Select
        items={options}
        onValueChange={(next) => next !== null && onChange(next as Value)}
        value={value}
      >
        <SelectTrigger id={id} variant="field">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </Field>
  );
}

/** Shows which model the saved rules pick. Nothing is made. */
export function RouterTest({
  router,
  online,
}: {
  router: Router;
  online: boolean;
}) {
  const text = useText();
  const { t, count, credits } = text;
  const [makes, setMakes] = useState<Makes>("video");
  const [seconds, setSeconds] = useState(5);
  const [shape, setShape] = useState<Shape>(SHAPES[0]);
  const [result, setResult] = useState<Pick | null>(null);
  const { busy, failed, save, clear } = useSave();

  const change = (next: () => void) => {
    next();
    setResult(null);
    clear();
  };
  const kinds = { video: t("Video"), image: t("Image"), audio: t("Audio") };
  const limit = router.limits[makes];
  const limitName = {
    video: t("Most for a video"),
    image: t("Most for an image"),
    audio: t("Most for audio"),
  }[makes];

  const explain = () => {
    if (!result) return null;
    if ("over" in result) {
      const title = t("No model fits this request");
      const body = t("A real request like this would fail and cost nothing.");
      if (result.over === null)
        return {
          tone: "warning" as const,
          title,
          body,
          facts: [[t("Rule that stopped it"), t("Allowed models")]],
          after:
            makes === "video"
              ? t("Allow more models, or ask for a different length or shape.")
              : t("Allow more models."),
        };
      return {
        tone: "warning" as const,
        title,
        body,
        facts: [
          [
            t("Rule that stopped it"),
            t("{rule}, {credits}", {
              rule: limitName,
              credits: credits(result.over),
            }),
          ],
          [
            t("Lowest cost for this request"),
            t("{credits}, with {model}", {
              credits: credits(result.credits),
              model: result.model.name,
            }),
          ],
        ],
        after:
          makes === "video"
            ? t(
                "Raise the limit, ask for a shorter video, or allow more models.",
              )
            : t("Raise the limit, or allow more models."),
      };
    }
    const most = { credits: credits(limit ?? 0) };
    return {
      tone: "success" as const,
      title: t("{model} would run", { model: result.model.name }),
      body: {
        cost:
          limit === null
            ? t("It's the cheapest allowed model that can make this.")
            : t(
                "It's the cheapest allowed model that can make this for {credits} or less.",
                most,
              ),
        speed:
          limit === null
            ? t("It's the fastest allowed model that can make this.")
            : t(
                "It's the fastest allowed model that can make this for {credits} or less.",
                most,
              ),
        quality:
          limit === null
            ? t("It's the best allowed model that can make this.")
            : t(
                "It's the best allowed model that can make this for {credits} or less.",
                most,
              ),
      }[router.prefer],
      facts: [
        [
          t("Would cost"),
          t("About {credits}", { credits: credits(result.credits) }),
        ],
        [t("Preference"), preferName(router.prefer, text)],
        [t("Router ID"), router.id],
      ],
      after: null,
    };
  };
  const shown = busy ? null : explain();
  const problem = {
    title: t("We couldn't run the test"),
    body: `${t("The connection dropped.")} ${t("The router still works.")}`,
  };

  return (
    <section aria-labelledby="test-title" className="setting">
      <div>
        <h2 id="test-title">{t("Test it")}</h2>
        <p>
          {t("Shows which model your saved rules would pick.")}{" "}
          {t("Nothing is made and it's free.")}
        </p>
      </div>
      <div className="router-test">
        <Choice
          id="test-makes"
          label={t("Make a")}
          onChange={(next) => change(() => setMakes(next))}
          options={MAKES.map((value) => ({ value, label: kinds[value] }))}
          value={makes}
        />
        {makes !== "image" && (
          <Choice
            id="test-seconds"
            label={t("Length")}
            onChange={(next) => change(() => setSeconds(next))}
            options={LENGTHS.map((value) => ({
              value,
              label: count(value, "{count} second", "{count} seconds"),
            }))}
            value={seconds}
          />
        )}
        {makes !== "audio" && (
          <div data-wide={makes === "video" || undefined}>
            <Choice
              id="test-shape"
              label={t("Shape")}
              onChange={(next) => change(() => setShape(next))}
              options={SHAPES.map((value) => ({ value, label: value }))}
              value={shape}
            />
          </div>
        )}
      </div>
      <div className="setting-actions">
        <Button
          blocked={busy || !online}
          busy={busy}
          onClick={() => {
            setResult(null);
            save(() => setResult(pickModel(router, { makes, seconds, shape })));
          }}
          size="page"
          variant="secondary"
        >
          {!busy && <Play aria-hidden size={16} strokeWidth={1.5} />}
          {busy
            ? t("Testing…")
            : result || failed
              ? t("Test again")
              : t("Test router")}
        </Button>
      </div>
      {failed && (
        <Alert title={problem.title} tone="danger">
          {problem.body}
        </Alert>
      )}
      {shown && (
        <div className="grid gap-3">
          <Alert title={shown.title} tone={shown.tone}>
            {shown.body}
          </Alert>
          <dl className="facts">
            {shown.facts.map(([term, value]) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd data-code={value === router.id || undefined}>{value}</dd>
              </div>
            ))}
          </dl>
          {shown.after && (
            <p className="text-secondary text-text-secondary">{shown.after}</p>
          )}
        </div>
      )}
      <p className="visually-hidden" role="status">
        {busy
          ? t("Testing…")
          : failed
            ? `${problem.title}. ${problem.body}`
            : shown
              ? `${shown.title}. ${shown.body}`
              : ""}
      </p>
    </section>
  );
}
