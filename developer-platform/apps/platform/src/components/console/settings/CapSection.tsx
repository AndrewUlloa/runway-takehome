import { useText } from "@repo/shared/content/text";
import { type CapUse, monthOf } from "@repo/shared/sim/console/ledger";
import { viewerOf } from "@repo/shared/sim/organization";
import type { Project } from "@repo/shared/sim/projects";
import { changeSettings, settingsOf } from "@repo/shared/sim/settings";
import { updateDemo } from "@repo/shared/sim/use-demo";
import { Alert } from "@repo/shared/ui/alert";
import { Button } from "@repo/shared/ui/button";
import { Input } from "@repo/shared/ui/field";
import { useEffect, useState } from "react";
import { MAX_CAP_LENGTH, readCap } from "./cap";
import { Failure, useSave } from "./use-save";

/** Long enough that a warning isn't read out for each digit. */
const PAUSE_MS = 700;

interface Props {
  project: Project;
  use: CapUse;
  /** When the cap is reached at this week's pace, if that's this month. */
  reachedAt: number | null;
  online: boolean;
  /** Their role can change it. */
  allowed: boolean;
  now: number;
}

export function CapSection({
  project,
  use,
  reachedAt,
  online,
  allowed,
  now,
}: Props) {
  const { t, number, credits, monthDay, month } = useText();
  const { cap, used, stoppedAt, resetsAt } = use;
  const saved = cap === null ? "" : number(cap);
  const [draft, setDraft] = useState(saved);
  const [tried, setTried] = useState(false);
  const [done, setDone] = useState<"saved" | "removed" | null>(null);
  const [said, setSaid] = useState("");
  const { busy, failed, failure, save, clear } = useSave();

  const { name } = project;
  const typed = readCap(draft);
  const edited = typed !== cap;
  const error =
    tried && typed === undefined
      ? t("Enter a whole number of credits, such as {example}.", {
          example: number(60_000),
        })
      : "";
  const stops =
    edited && typeof typed === "number" && (typed === 0 || typed <= used);

  const warning = !(edited && online)
    ? null
    : typed === null
      ? {
          tone: "info" as const,
          title: t("{project} will have no cap", { project: name }),
          body: t(
            "It can use any of your credits, and we won't email you about this project's use.",
          ),
        }
      : typed === 0
        ? {
            tone: "warning" as const,
            title: t("A cap of 0 stops every request"),
            body: `${t("New requests with every key in this project will fail.")} ${t("For no cap, leave the field empty.")}`,
          }
        : stops
          ? {
              tone: "warning" as const,
              title: t("This is less than you've already used"),
              body: `${t("{project} has used {credits} in {month}.", {
                project: name,
                credits: credits(used),
                month: month(now),
              })} ${t("If you save {cap}, new requests fail right away, until {date}.", { cap: number(typed as number), date: monthDay(resetsAt) })}`,
            }
          : null;
  const words = warning && !busy ? `${warning.title}. ${warning.body}` : "";
  useEffect(() => {
    const timer = setTimeout(() => setSaid(words), words ? PAUSE_MS : 0);
    return () => clearTimeout(timer);
  }, [words]);

  const undo = () => {
    setDraft(saved);
    setTried(false);
    clear();
    document.getElementById("cap")?.focus();
  };
  const submit = () => {
    if (!edited || busy || !online) return;
    setTried(true);
    if (typed === undefined) {
      document.getElementById("cap")?.focus();
      return;
    }
    setDone(null);
    save(() => {
      updateDemo((state) =>
        changeSettings(state, project.id, {
          caps: [
            ...settingsOf(state, project.id).caps,
            {
              at: Date.now(),
              credits: typed,
              by: viewerOf(state).name,
            },
          ],
        }),
      );
      setDraft(typed === null ? "" : number(typed));
      setDone(typed === null ? "removed" : "saved");
    });
  };

  const success = !edited && !busy && done;
  const share = cap ? Math.min(1, used / cap) : 1;
  const usedIn = t("Used in {month}", { month: month(now) });
  const amount = t("{used} of {cap}", {
    used: number(used),
    cap: credits(cap ?? 0),
  });
  const tone =
    stoppedAt !== null ? "danger" : share >= 0.8 ? "warning" : undefined;

  return (
    <section aria-labelledby="cap-title" className="setting">
      <div>
        <h2 id="cap-title">{t("Monthly cap")}</h2>
        <p>
          {t("Stops this project from using more than its share of credits.")}
        </p>
      </div>
      {success === "saved" && cap !== null && (
        <Alert title={t("Cap saved")} tone="success">
          {t("{project} can now use up to {credits} a month.", {
            project: name,
            credits: credits(cap),
          })}
        </Alert>
      )}
      {success === "removed" && (
        <Alert title={t("Cap removed")} tone="success">
          {`${t("{project} can now use any of your credits.", { project: name })} ${t("Your account limits still apply.")}`}
        </Alert>
      )}
      {failed && (
        <Failure ref={failure} title={t("The cap wasn't saved")}>
          {cap === null
            ? t("The connection dropped, so there is still no cap.")
            : t("The connection dropped, so the cap is still {credits}.", {
                credits: credits(cap),
              })}
        </Failure>
      )}
      {cap === null ? (
        <dl className="facts">
          <div>
            <dt>{usedIn}</dt>
            <dd>{credits(used)}</dd>
          </div>
          <div>
            <dt>{t("Cap")}</dt>
            <dd>{t("None")}</dd>
          </div>
        </dl>
      ) : (
        <div className="meter" data-tone={tone}>
          <p>
            <span>{usedIn}</span>
            <span>{amount}</span>
          </p>
          {/* biome-ignore lint/a11y/useSemanticElements: browsers draw their own meter, each in its own way */}
          <div
            aria-label={usedIn}
            aria-valuemax={cap}
            aria-valuemin={0}
            aria-valuenow={Math.min(used, cap)}
            aria-valuetext={amount}
            role="meter"
          >
            <span style={{ width: `${share * 100}%` }} />
          </div>
          <p>
            {stoppedAt !== null
              ? t("Reached on {date}.", {
                  date: monthDay(Math.max(stoppedAt, monthOf(now))),
                })
              : reachedAt !== null && share >= 0.8
                ? t("At this pace, the cap is reached around {date}.", {
                    date: monthDay(reachedAt),
                  })
                : t("{credits} left.", { credits: credits(cap - used) })}{" "}
            {(stoppedAt !== null || reachedAt === null || share < 0.8) &&
              t("The cap resets on {date}.", { date: monthDay(resetsAt) })}
          </p>
        </div>
      )}
      <p className="row-body">
        {t("This counts every request right away. Usage updates every hour.")}
      </p>
      {allowed && (
        <form
          className="form"
          noValidate
          onSubmit={(event) => {
            event.preventDefault();
            submit();
          }}
        >
          <Input
            aria-describedby={`cap-hint${warning ? " cap-warning" : ""}`}
            disabled={!online}
            error={error}
            hint={
              typed === null
                ? `${t("Leave this empty for no cap.")} ${t("With a cap, we email you at 80% and when it's reached.")} ${t("New requests then fail with a 402 error.")}`
                : `${t("We'll email you at 80% and when the cap is reached.")} ${t("New requests then fail with a 402 error.")} ${t("Playground runs paid with trial or daily credits still work.")}`
            }
            id="cap"
            inputMode="numeric"
            label={t("Cap in credits")}
            maxLength={MAX_CAP_LENGTH}
            onBlur={() => {
              if (typeof typed === "number") setDraft(number(typed));
            }}
            onChange={(event) => {
              setDraft(event.target.value);
              setTried(false);
            }}
            placeholder={t("No cap")}
            readOnly={busy}
            value={draft}
          />
          {warning && (
            <div id="cap-warning">
              <Alert title={warning.title} tone={warning.tone}>
                {warning.body}
              </Alert>
            </div>
          )}
          <div className="setting-actions">
            <Button
              blocked={busy || !edited || !online}
              busy={busy}
              size="page"
              type="submit"
              variant={edited ? "primary" : "secondary"}
            >
              {busy
                ? t("Saving…")
                : stops
                  ? t("Save and stop requests")
                  : failed
                    ? t("Try again")
                    : edited && typed === null
                      ? t("Remove cap")
                      : t("Save cap")}
            </Button>
            {edited && !busy && (
              <Button onClick={undo} size="page" variant="ghost">
                {t("Undo")}
              </Button>
            )}
          </div>
        </form>
      )}
      <p className="visually-hidden" role="status">
        {busy
          ? t("Saving…")
          : success === "saved"
            ? t("Cap saved")
            : success === "removed"
              ? t("Cap removed")
              : said}
      </p>
    </section>
  );
}
