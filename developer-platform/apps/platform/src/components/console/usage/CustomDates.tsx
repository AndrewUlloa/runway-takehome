import { dateFormat, parseDate, typedDate } from "@repo/shared/content/format";
import { useText } from "@repo/shared/content/text";
import { addDays } from "@repo/shared/sim/console/ledger";
import { daysIn, midnightOf, type Range } from "@repo/shared/sim/console/usage";
import { Button } from "@repo/shared/ui/button";
import { Calendar } from "@repo/shared/ui/calendar";
import { Input } from "@repo/shared/ui/field";
import { Popover } from "@repo/shared/ui/popover";
import { useState } from "react";

const ANCHOR = "usage-dates";
type Field = "from" | "to";

interface Props {
  range: Range;
  now: number;
  onClose: () => void;
  onShow: (range: Range) => void;
}

/** Two days, typed or picked. They are checked when someone presses Show. */
export function CustomDates({ range, now, onClose, onShow }: Props) {
  const { lang, t, count } = useText();
  const [from, setFrom] = useState(typedDate(new Date(range.from), lang));
  const [to, setTo] = useState(typedDate(new Date(range.to), lang));
  const [field, setField] = useState<Field>("from");
  const [checked, setChecked] = useState(false);

  const today = new Date(midnightOf(now));
  const start = parseDate(from, lang);
  const end = parseDate(to, lang);
  const write = (date: Date) => typedDate(date, lang);

  const problem = (typed: string, date: Date | undefined) => {
    if (typed.trim() === "") return t("Enter a date.");
    if (!date) return t("Enter a date like {date}.", { date: write(today) });
    if (date > today)
      return t("Enter {date} or earlier.", { date: write(today) });
    return "";
  };
  const fromError = problem(from, start);
  const toError =
    problem(to, end) ||
    (start && end && end < start
      ? t("Enter {date} or later, or change From.", { date: write(start) })
      : "");
  const valid = start && end && !fromError && !toError;

  const show = () => {
    setChecked(true);
    if (valid) onShow({ from: +start, to: +end });
    else document.getElementById(fromError ? "from" : "to")?.focus();
  };

  // The first pick is From and the next is To.
  const pick = (date: Date) => {
    if (field === "from") {
      setFrom(write(date));
      setField("to");
    } else {
      setTo(write(date));
    }
  };

  return (
    <Popover
      actions={
        <>
          <Button onClick={onClose} size="lg" variant="secondary">
            {t("Cancel")}
          </Button>
          <Button form="custom-dates" size="lg" type="submit" variant="primary">
            {valid
              ? count(
                  daysIn({ from: +start, to: +end }),
                  "Show {count} day",
                  "Show {count} days",
                )
              : t("Show usage")}
          </Button>
        </>
      }
      anchor={() => document.getElementById(ANCHOR)}
      finalFocus={() => document.getElementById(ANCHOR)}
      onClose={onClose}
      open
      title={t("Custom dates")}
    >
      <form
        className="grid gap-4"
        id="custom-dates"
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          show();
        }}
      >
        <div className="grid grid-cols-2 gap-3">
          <Input
            error={checked ? fromError : ""}
            id="from"
            inputMode="numeric"
            label={t("From")}
            onChange={(event) => setFrom(event.target.value)}
            onFocus={() => setField("from")}
            value={from}
          />
          <Input
            error={checked ? toError : ""}
            id="to"
            inputMode="numeric"
            label={t("To")}
            onChange={(event) => setTo(event.target.value)}
            onFocus={() => setField("to")}
            value={to}
          />
        </div>
        <p className="text-secondary text-text-secondary">
          {t("Type {format}, or pick days below.", {
            format: dateFormat(lang),
          })}
        </p>
        <Calendar
          disabled={{ after: today }}
          onSelect={pick}
          range={valid ? { from: start, to: end } : undefined}
          selected={field === "from" ? start : end}
          startMonth={new Date(addDays(now, -120))}
        />
      </form>
    </Popover>
  );
}
