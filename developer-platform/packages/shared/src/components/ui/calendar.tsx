import { cva } from "class-variance-authority";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { type ComponentProps, useState } from "react";
import { DayPicker } from "react-day-picker";
import { LOCALES } from "../../content/locales";
import { useText } from "../../content/text";
import { cn } from "../../lib/utils";
import { buttonVariants } from "./button-variants";

const dayVariants = cva("p-0 text-center", {
  variants: {
    state: {
      today: "[&>button]:underline [&>button]:underline-offset-4",
      selected:
        "[&>button]:bg-action-primary! [&>button]:font-medium [&>button]:text-text-on-accent",
      disabled:
        "text-text-tertiary [&>button]:line-through [&>button]:cursor-not-allowed [&>button]:hover:bg-transparent",
      outside: "invisible",
    },
  },
});

interface Props {
  selected?: Date;
  onSelect: (date: Date) => void;
  disabled?: ComponentProps<typeof DayPicker>["disabled"];
  startMonth?: Date;
  /** Shades every day between two dates. */
  range?: { from: Date; to: Date };
}

/** One month, for picking one day. It follows the date when that is typed. */
export function Calendar({
  selected,
  onSelect,
  disabled,
  startMonth,
  range,
}: Props) {
  const { lang, t } = useText();
  const write = (options: Intl.DateTimeFormatOptions) => (date: Date) =>
    date.toLocaleDateString(LOCALES[lang].number, options);
  const monthName = write({ month: "long", year: "numeric" });
  const [month, setMonth] = useState(selected ?? startMonth ?? new Date());
  const [followed, setFollowed] = useState(selected?.getTime());
  if (selected && selected.getTime() !== followed) {
    setFollowed(selected.getTime());
    setMonth(selected);
  }

  const arrow = cn(buttonVariants({ size: "icon" }), "z-1");
  return (
    <DayPicker
      classNames={{
        root: "w-full sm:w-[280px]",
        months: "relative",
        month: "grid gap-1",
        month_caption: "flex h-8 items-center justify-center font-medium",
        nav: "absolute inset-x-0 top-0 flex justify-between",
        button_previous: arrow,
        button_next: arrow,
        month_grid: "w-full table-fixed border-collapse",
        weekday: "h-8 text-tertiary font-normal text-text-secondary",
        day: "p-0 text-center",
        day_button:
          "inline-flex h-9 w-full max-w-10 cursor-pointer items-center justify-center rounded-md tabular-nums hover:bg-bg-hover focus-visible:-outline-offset-2 pointer-coarse:h-11 pointer-coarse:max-w-11",
        today: dayVariants({ state: "today" }),
        selected: dayVariants({ state: "selected" }),
        disabled: dayVariants({ state: "disabled" }),
        outside: dayVariants({ state: "outside" }),
        hidden: "invisible",
      }}
      components={{
        Chevron: ({ orientation }) =>
          orientation === "left" ? (
            <ChevronLeft aria-hidden size={16} strokeWidth={1.5} />
          ) : (
            <ChevronRight aria-hidden size={16} strokeWidth={1.5} />
          ),
      }}
      data-slot="calendar"
      disabled={disabled}
      formatters={{
        formatCaption: monthName,
        formatWeekdayName: write({ weekday: "short" }),
      }}
      labels={{
        // The day's number stays as shown, so voice control can match it.
        labelDayButton: write({ dateStyle: "long" }),
        labelGrid: monthName,
        labelNext: () => t("Next month"),
        labelPrevious: () => t("Previous month"),
        labelWeekday: write({ weekday: "long" }),
      }}
      mode="single"
      modifiers={
        range && {
          rangeStart: range.from,
          rangeMiddle: { after: range.from, before: range.to },
          rangeEnd: range.to,
        }
      }
      modifiersClassNames={{
        rangeStart: dayVariants({ state: "selected" }),
        rangeMiddle:
          "bg-bg-selected [&>button]:rounded-none [&>button]:bg-transparent!",
        rangeEnd: dayVariants({ state: "selected" }),
      }}
      month={month}
      onMonthChange={setMonth}
      onSelect={(date) => date && onSelect(date)}
      selected={selected}
      startMonth={startMonth}
      weekStartsOn={lang === "fr" ? 1 : 0}
    />
  );
}
