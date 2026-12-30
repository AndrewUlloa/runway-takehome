import { dateFormat, parseDate, typedDate } from "@repo/shared/content/format";
import { useText } from "@repo/shared/content/text";
import { DAY_MS } from "@repo/shared/sim/keys";
import { Calendar } from "@repo/shared/ui/calendar";
import { Choices } from "@repo/shared/ui/choices";
import { Input } from "@repo/shared/ui/field";
import { useState } from "react";

const EXPIRY = ["never", "30", "60", "90", "date"] as const;
export type Expiry = (typeof EXPIRY)[number];

const tomorrow = () => {
  const date = new Date();
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1);
};

/** Brings the calendar into view when it opens below the fold. */
const showDate = (dates: HTMLElement | null) =>
  dates?.scrollIntoView({ block: "nearest" });

/** When a key expires, as someone chooses it. `latest` is the most that the
 * organization allows. */
export function useExpiry(first: Expiry, latest: number | null) {
  const { lang, t, day } = useText();
  // A minute of slack, because the time moves on while the dialog is open.
  const fits = (value: Expiry) =>
    latest === null ||
    value === "date" ||
    (value !== "never" &&
      Date.now() + Number(value) * DAY_MS <= latest + 60_000);
  const options = EXPIRY.filter(fits);
  const usual = (value: Expiry): Expiry =>
    fits(value) ? value : (options.at(-2) ?? "date");
  const [choice, setChoice] = useState<Expiry>(() => usual(first));
  const [date, setDate] = useState("");

  const picked = parseDate(date, lang);
  const past = choice === "date" && !!picked && picked < tomorrow();
  const error =
    choice !== "date"
      ? ""
      : !picked
        ? t("Enter a date as {format}.", { format: dateFormat(lang) })
        : past
          ? t("That date has passed. Enter {date} or later.", {
              date: day(tomorrow().getTime(), true),
            })
          : latest !== null && picked.getTime() > latest
            ? t(
                "That is longer than your organization allows. Enter {date} or earlier.",
                {
                  date: day(latest, true),
                },
              )
            : "";
  return {
    choice,
    setChoice,
    date,
    setDate,
    options,
    latest,
    error,
    past,
    /** Null for never, and undefined until the date is right. */
    value:
      choice === "never"
        ? null
        : choice !== "date"
          ? Date.now() + Number(choice) * DAY_MS
          : error || !picked
            ? undefined
            : new Date(picked).setHours(23, 59, 59),
    reset: (value: Expiry) => {
      setChoice(usual(value));
      setDate("");
    },
  };
}

export function ExpiryFields({
  expiry,
  label,
  hint,
  pastNote,
  tried,
  busy,
}: {
  expiry: ReturnType<typeof useExpiry>;
  label: string;
  /** Under the choices, unless someone picks a date. */
  hint: string;
  /** Follows the error for a date that has passed. */
  pastNote?: string;
  /** Shows what is wrong with the date. */
  tried: boolean;
  busy: boolean;
}) {
  const { lang, t } = useText();
  const { choice, setChoice, date, setDate, options, latest, error, past } =
    expiry;
  return (
    <>
      <Choices
        disabled={busy}
        hint={choice === "date" ? undefined : hint}
        label={label}
        onChange={setChoice}
        options={options.map((value) => ({
          value,
          label:
            value === "never"
              ? t("Never")
              : value === "date"
                ? t("Pick a date")
                : t("{count} days", { count: value }),
        }))}
        value={choice}
      />
      {choice === "date" && (
        <div
          className="grid items-start gap-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-6"
          ref={showDate}
        >
          <Input
            error={
              tried ? [error, past && pastNote].filter(Boolean).join(" ") : ""
            }
            hint={t(
              "The key stops working at the end of this day, in your time zone.",
            )}
            id="key-date"
            inputMode="numeric"
            label={t("Expiry date ({format})", { format: dateFormat(lang) })}
            onChange={(event) => setDate(event.target.value)}
            placeholder={typedDate(tomorrow(), lang)}
            readOnly={busy}
            value={date}
          />
          <Calendar
            disabled={
              busy || [
                { before: tomorrow() },
                ...(latest === null ? [] : [{ after: new Date(latest) }]),
              ]
            }
            onSelect={(picked) => setDate(typedDate(picked, lang))}
            selected={parseDate(date, lang)}
            startMonth={tomorrow()}
          />
        </div>
      )}
    </>
  );
}
