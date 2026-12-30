import { useText } from "@repo/shared/content/text";
import type { Project } from "@repo/shared/sim/projects";
import type { DemoState } from "@repo/shared/sim/store";
import { Alert } from "@repo/shared/ui/alert";
import { Button } from "@repo/shared/ui/button";
import { Choices } from "@repo/shared/ui/choices";
import { Dialog } from "@repo/shared/ui/dialog";
import { Hint } from "@repo/shared/ui/field";
import { useEffect, useMemo, useRef, useState } from "react";
import { useOnline } from "../../playground/hooks";
import { PickField } from "../PickField";
import { Failure, useSave } from "../settings/use-save";
import {
  DATES,
  type ExportDates,
  type Format,
  type Grain,
  MAX_ROWS,
  monthsIn,
  rangeFor,
  rowsOf,
  type Spec,
} from "./model";

export function NewExport({
  state,
  projects,
  fault,
  open,
  onClose,
  onStart,
  returnTo,
}: {
  state: DemoState;
  projects: readonly Project[];
  /** What goes wrong the first time. */
  fault: "failed" | "unknown" | null;
  open: boolean;
  onClose: () => void;
  onStart: (specs: Spec[]) => void;
  returnTo: () => HTMLElement | null;
}) {
  const { t, count, number } = useText();
  const playground = t("Playground");
  const online = useOnline();
  const { busy, failed, failure, save } = useSave();
  const [dates, setDates] = useState<ExportDates>("month");
  const [project, setProject] = useState("all");
  const [grain, setGrain] = useState<Grain>("hour");
  const [format, setFormat] = useState<Format>("csv");
  const [split, setSplit] = useState(false);
  const [problem, setProblem] = useState<"failed" | "unknown" | null>(null);
  const [tried, setTried] = useState(false);
  const alert = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (problem) alert.current?.focus();
  }, [problem]);

  const { range, rows, months } = useMemo(() => {
    const now = Date.now();
    const range = rangeFor(dates, now);
    return {
      range,
      months: monthsIn(range),
      rows: open
        ? rowsOf(state, projects, { range, grain, project }, now, playground)
            .length
        : 0,
    };
  }, [open, state, projects, dates, grain, project, playground]);
  const large = rows > MAX_ROWS && !split;
  const canSplit = dates === "3-months" || dates === "12-months";
  const about = {
    rows: number(rows),
    max: number(MAX_ROWS),
    files: number(months.length),
  };

  const names: Record<ExportDates, string> = {
    month: t("This month"),
    "last-month": t("Last month"),
    "30": t("Last 30 days"),
    "3-months": t("Last 3 months"),
    "12-months": t("Last 12 months"),
  };
  const submit = () => {
    if (busy || !online || large) return;
    setProblem(null);
    save(() => {
      if (fault && !tried) {
        setTried(true);
        setProblem(fault);
        return;
      }
      onStart(
        (split ? months : [range]).map((range) => ({
          range,
          grain,
          project,
          format,
        })),
      );
    });
  };
  const splitButton = (label: string, next: boolean) => (
    <Button
      blocked={busy}
      onClick={() => {
        setSplit(next);
        document.getElementById("export-dates")?.focus();
      }}
      size="page"
      variant="secondary"
    >
      {label}
    </Button>
  );

  return (
    <Dialog
      actions={
        <>
          <Button
            blocked={busy}
            onClick={onClose}
            size="lg"
            variant="secondary"
          >
            {t("Cancel")}
          </Button>
          <Button
            aria-describedby="export-size"
            blocked={busy || !online || large}
            busy={busy}
            form="new-export"
            size="lg"
            type="submit"
            variant="primary"
          >
            {busy
              ? t("Starting…")
              : failed || problem
                ? t("Try again")
                : split
                  ? t("Prepare {files} files", about)
                  : t("Prepare export")}
          </Button>
        </>
      }
      description={`${t("We prepare the file and email you when it's ready, or if something goes wrong.")} ${t("We keep it for 7 days.")}`}
      keepOpenOutside={busy}
      offline={!online}
      onClose={() => {
        if (!busy) onClose();
      }}
      open={open}
      pinned
      returnTo={returnTo}
      status={busy ? t("Starting…") : ""}
      title={t("New export")}
    >
      <form
        className="form"
        id="new-export"
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          submit();
        }}
      >
        {failed && (
          <Failure ref={failure} title={t("The export didn't start")}>
            {`${t("The connection dropped.")} ${t("Nothing has changed.")}`}
          </Failure>
        )}
        {problem && (
          <div className="outline-none" ref={alert} tabIndex={-1}>
            {problem === "failed" ? (
              <Alert title={t("The export didn't start")} tone="danger">
                {t("Nothing has changed, so you can try again.")}
              </Alert>
            ) : (
              <Alert
                title={t("We don't know if the export started")}
                tone="warning"
              >
                {t("We waited, and got no reply.")}{" "}
                {t("Trying again is safe, and won't make two files.")}
              </Alert>
            )}
          </div>
        )}
        <div className="emails-pair">
          <PickField
            disabled={busy}
            id="export-dates"
            label={t("Dates")}
            onChange={(next) => {
              setDates(next);
              setSplit(false);
            }}
            options={DATES.map((value) => ({ value, label: names[value] }))}
            value={dates}
          />
          <PickField
            disabled={busy}
            id="export-project"
            label={t("Projects")}
            onChange={setProject}
            options={[
              { value: "all", label: t("All projects") },
              ...projects.map(({ id, name }) => ({ value: id, label: name })),
            ]}
            value={project}
          />
        </div>
        <Choices
          disabled={busy}
          hint={
            grain === "request"
              ? undefined
              : t("Each key and model gets its own rows.")
          }
          label={t("One row for each")}
          onChange={setGrain}
          options={[
            { value: "day", label: t("Day") },
            { value: "hour", label: t("Hour") },
            { value: "request", label: t("Request") },
          ]}
          value={grain}
        />
        <Choices
          disabled={busy}
          label={t("Format")}
          onChange={setFormat}
          options={[
            { value: "csv", label: "CSV" },
            { value: "jsonl", label: "JSON Lines" },
          ]}
          value={format}
        />
        <div className="grid justify-items-start gap-2">
          <div role="status">
            <Hint id="export-size" tone={large ? "danger" : undefined}>
              {large
                ? `${t("That's {rows} rows, and one file holds {max}.", about)} ${canSplit ? t("Choose fewer dates, or make a file for each month.") : t("Choose fewer dates.")}`
                : split
                  ? `${t("{rows} rows in {files} files, one for each month.", about)} ${t("We'll send one email when they're all ready.")}`
                  : `${count(rows, "{count} row.", "{count} rows.")} ${t("One file holds {max}.", about)}`}
            </Hint>
          </div>
          {large &&
            canSplit &&
            splitButton(t("Make a file for each month"), true)}
          {split && splitButton(t("Use one file"), false)}
        </div>
      </form>
    </Dialog>
  );
}
