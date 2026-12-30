import { useText } from "@repo/shared/content/text";
import { Alert } from "@repo/shared/ui/alert";
import { Button } from "@repo/shared/ui/button";
import { Choices } from "@repo/shared/ui/choices";
import { Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useOnline } from "../../playground/hooks";
import { RoleNote, useRoleStop } from "../../playground/Role";
import { NEW, REQUEST_AT } from "./models";

const RUN_MS = 2400;
const COST = 60;
type Shape = "16:9" | "9:16";

/** Sends the last request to the new model. A simulation: nothing is charged. */
export function TryIt({
  square,
  fails,
}: {
  /** The request asks for a shape that the new model doesn't have. */
  square: boolean;
  /** The first try ends with an error on Runway's side. */
  fails: boolean;
}) {
  const { t, clock } = useText();
  const online = useOnline();
  const stop = useRoleStop("run");
  const [shape, setShape] = useState<Shape>("16:9");
  const [status, setStatus] = useState<
    "idle" | "running" | "worked" | "failed"
  >("idle");
  const [tries, setTries] = useState(0);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);
  const running = status === "running";

  const run = () => {
    if (running || !online || stop) return;
    setStatus("running");
    timer.current = window.setTimeout(() => {
      setStatus(
        (fails && tries === 0) || !navigator.onLine ? "failed" : "worked",
      );
      setTries((current) => current + 1);
    }, RUN_MS);
  };

  return (
    <section aria-labelledby="try-it" className="console-section">
      <div>
        <h2 id="try-it">{t("Try it on a real request")}</h2>
        <p className="row-body">
          {t("We send your latest request to {model}.", { model: NEW })}{" "}
          {t("It costs {count} credits, and your app isn't affected.", {
            count: String(COST),
          })}{" "}
          {t("In this demo, nothing is charged.")}
        </p>
      </div>
      <dl className="facts">
        <div>
          <dt>{t("Request")}</dt>
          <dd>
            {t("From {key}, {time}", {
              key: "Production web",
              time: clock(REQUEST_AT),
            })}
          </dd>
        </div>
        <div>
          <dt>{t("Asks for")}</dt>
          <dd>
            {t("A 5-second video, {shape}", { shape: square ? "1:1" : "16:9" })}
          </dd>
        </div>
      </dl>
      {square && status === "idle" && (
        <Alert
          title={t("{model} can't make this", { model: NEW })}
          tone="warning"
        >
          <span id="shape-why">
            {t("It doesn't support 1:1.")}{" "}
            {t(
              "Choose another shape to try. Your app's request stays the same.",
            )}
          </span>
        </Alert>
      )}
      {square && (
        <Choices
          disabled={running}
          label={t("Shape for this test")}
          onChange={(next) => {
            setShape(next);
            if (status !== "idle") setStatus("idle");
          }}
          options={[
            { value: "16:9" as Shape, label: "16:9" },
            { value: "9:16", label: "9:16" },
          ]}
          value={shape}
        />
      )}
      <div role="status">
        {running && <p className="visually-hidden">{t("Running…")}</p>}
        {status === "worked" && (
          <Alert
            title={t("{model} can do this", { model: NEW })}
            tone="success"
          >
            {t("It would use {count} credits and take {seconds} seconds.", {
              count: String(COST),
              seconds: "48",
            })}{" "}
            {t("The old model took {seconds}.", { seconds: "52" })}{" "}
            {t("Check its results before you switch.")}
          </Alert>
        )}
        {status === "failed" && (
          <Alert title={t("The test didn't finish")} tone="danger">
            {t("Something went wrong on our side, so you weren't charged.")}{" "}
            {t("Try again in a few minutes.")}
          </Alert>
        )}
      </div>
      <div className="grid justify-items-start gap-3">
        {stop && <RoleNote id="try-role" reason={stop} />}
        <Button
          aria-describedby={stop ? "try-role" : undefined}
          blocked={!online || running || stop !== null}
          busy={running}
          className="max-md:w-full"
          onClick={run}
          size="page"
          variant="secondary"
        >
          {!running && <Play aria-hidden size={16} strokeWidth={1.5} />}
          {running
            ? t("Running…")
            : status === "failed"
              ? t("Try again")
              : status === "worked"
                ? t("Run again for {count} credits", { count: String(COST) })
                : t("Run for {count} credits", { count: String(COST) })}
        </Button>
      </div>
    </section>
  );
}
