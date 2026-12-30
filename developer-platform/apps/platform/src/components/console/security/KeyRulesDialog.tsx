import { useText } from "@repo/shared/content/text";
import type { ApiKey } from "@repo/shared/sim/keys";
import {
  breaking,
  changeOrganization,
  type KeyRules,
  ORGANIZATION,
  organizationOf,
  startDates,
} from "@repo/shared/sim/organization";
import { FIRST_PROJECT, projectsOf } from "@repo/shared/sim/projects";
import type { DemoState } from "@repo/shared/sim/store";
import { updateDemo } from "@repo/shared/sim/use-demo";
import { Button } from "@repo/shared/ui/button";
import { Choices } from "@repo/shared/ui/choices";
import { Dialog, type DialogStep } from "@repo/shared/ui/dialog";
import { Field } from "@repo/shared/ui/field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@repo/shared/ui/select";
import { useState } from "react";
import { useOnline } from "../../playground/hooks";
import { Failure, useSave } from "../settings/use-save";
import { creatorsName, limitName } from "./words";

export type RulesStep = "rules" | "check" | "keys" | "move";

const LIMITS = ["none", "30", "90", "365"] as const;
const daysOf = (limit: string) => (limit === "none" ? null : Number(limit));

export function KeyRulesDialog({
  state,
  now,
  step,
  onStep,
  open,
  onClose,
  onDone,
  returnTo,
}: {
  state: DemoState;
  now: number;
  step: RulesStep;
  onStep: (step: RulesStep) => void;
  open: boolean;
  onClose: () => void;
  onDone: () => void;
  returnTo: () => HTMLElement | null;
}) {
  const text = useText();
  const { t, count, day, ago } = text;
  const online = useOnline();
  const { busy, failed, failure, save, clear } = useSave();
  const { rules, next } = organizationOf(state);
  const [draft, setDraft] = useState<KeyRules>(next ?? rules);
  const dates = startDates(now);
  const [startsAt, setStartsAt] = useState(next?.startsAt ?? dates[0]);

  const planned = step === "check" ? draft : (next ?? rules);
  const keys = breaking(state, planned, startsAt, now);
  const projects = new Map(projectsOf(state).map(({ id, name }) => [id, name]));
  const limit = limitName(planned.days, text);

  const go = (to: RulesStep) => {
    clear();
    onStep(to);
  };
  const close = () => {
    if (!busy) onClose();
  };
  const change = () =>
    save(() => {
      updateDemo((current) =>
        step === "move" && next
          ? changeOrganization(current, { next: { ...next, startsAt } }, [
              { what: "rule-moved", startsAt },
            ])
          : keys.length === 0
            ? changeOrganization(current, { rules: draft, next: null }, [
                { what: "rule-changed" },
              ])
            : changeOrganization(current, { next: { ...draft, startsAt } }, [
                { what: "rule-scheduled", startsAt },
              ]),
      );
      onDone();
    });

  const cancel = (label: string, act = close) => (
    <Button blocked={busy} onClick={act} size="lg" variant="secondary">
      {label}
    </Button>
  );
  const submit = (label: string) => (
    <Button
      blocked={busy || !online}
      busy={busy}
      onClick={change}
      size="lg"
      variant="primary"
    >
      {busy ? t("Saving…") : failed ? t("Try again") : label}
    </Button>
  );
  const problem = failed && (
    <Failure ref={failure} title={t("The rule wasn't saved")}>
      {`${t("The connection dropped.")} ${t("Your keys still work.")}`}
    </Failure>
  );
  const list = (
    <ul className="key-lines">
      {keys.map((key) => (
        <li key={key.id}>
          <KeyLine
            item={key}
            project={projects.get(key.projectId ?? FIRST_PROJECT) ?? ""}
            used={
              key.lastUsedAt === null
                ? t("Never used")
                : t("Used {time}", { time: ago(key.lastUsedAt) })
            }
            until={
              key.expiresAt === null
                ? t("No expiry")
                : t("Expires {date}", { date: day(key.expiresAt) })
            }
          />
        </li>
      ))}
    </ul>
  );
  const date = (hint: string) => (
    <Field hint={hint} id="rule-starts" label={t("The rule starts on")}>
      <Select
        disabled={busy}
        items={dates.map((value) => ({ value, label: day(value, true) }))}
        onValueChange={(value) => {
          if (value !== null) setStartsAt(value);
        }}
        value={startsAt}
      >
        <SelectTrigger
          aria-describedby="rule-starts-hint"
          id="rule-starts"
          variant="field"
        >
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {dates.map((value) => (
            <SelectItem key={value} value={value}>
              {day(value, true)}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </Field>
  );

  const steps: Record<RulesStep, () => DialogStep> = {
    rules: () => ({
      title: t("Key rules"),
      description: `${t("For every project in {organization}.", { organization: ORGANIZATION })} ${t("We'll show you which keys are affected before anything changes.")}`,
      actions: (
        <>
          {cancel(t("Cancel"))}
          <Button
            blocked={!online}
            onClick={() => go("check")}
            size="lg"
            variant="primary"
          >
            {t("Check my keys")}
          </Button>
        </>
      ),
      children: (
        <>
          <Choices
            hint={
              draft.days === null
                ? t("A new key can work forever.")
                : t("Every new key needs an expiry date within {time}.", {
                    time: limitName(draft.days, text),
                  })
            }
            label={t("Longest time a key can last")}
            onChange={(value) => setDraft({ ...draft, days: daysOf(value) })}
            options={LIMITS.map((value) => ({
              value: value as string,
              label: limitName(daysOf(value), text),
            }))}
            value={String(draft.days ?? "none")}
          />
          <Choices
            hint={
              draft.creators === "admins"
                ? `${t("Owners and admins.")} ${t("Developers can still create development and staging keys.")}`
                : t("Owners, admins and developers.")
            }
            label={t("Who can create production keys")}
            onChange={(creators) => setDraft({ ...draft, creators })}
            options={(["admins", "developers"] as const).map((value) => ({
              value,
              label: creatorsName(value, text),
            }))}
            value={draft.creators}
          />
        </>
      ),
    }),
    check: () =>
      keys.length === 0
        ? {
            title: t("No keys are affected"),
            description: t(
              "Every key already follows this rule, so it starts right away.",
            ),
            status: busy ? t("Saving…") : "",
            actions: (
              <>
                {cancel(t("Back"), () => go("rules"))}
                {submit(t("Start rule"))}
              </>
            ),
            children: problem,
          }
        : {
            title: count(
              keys.length,
              "{count} key doesn't follow this rule",
              "{count} keys don't follow this rule",
            ),
            description: `${count(keys.length, "It lasts longer than {time}.", "They last longer than {time}.", { time: limit })} ${count(keys.length, "It keeps working until {date}.", "They keep working until {date}.", { date: text.monthDay(startsAt) })} ${t("In this demo, nobody is emailed.")}`,
            status: busy ? t("Saving…") : "",
            pinned: true,
            actions: (
              <>
                {cancel(t("Back"), () => go("rules"))}
                {submit(t("Schedule rule"))}
              </>
            ),
            children: (
              <>
                {problem}
                {list}
                {date(
                  `${t("Keys that still last too long stop working that day.")} ${t("You can move the date at any time.")}`,
                )}
              </>
            ),
          },
    keys: () => ({
      title: count(
        keys.length,
        "{count} key doesn't follow this rule",
        "{count} keys don't follow this rule",
      ),
      description: `${count(keys.length, "It lasts longer than {time}.", "They last longer than {time}.", { time: limit })} ${t("Create a new key with an expiry date, then change it in your app.")}`,
      actions: cancel(t("Close")),
      children: list,
    }),
    move: () => ({
      title: t("Move the start date"),
      description: `${count(keys.length, "{count} key still doesn't follow the rule.", "{count} keys still don't follow the rule.")} ${count(keys.length, "It keeps working until the rule starts.", "They keep working until the rule starts.")}`,
      status: busy ? t("Saving…") : "",
      actions: (
        <>
          {cancel(t("Cancel"))}
          {submit(t("Move date"))}
        </>
      ),
      children: (
        <>
          {problem}
          {date(t("In this demo, nobody is emailed."))}
        </>
      ),
    }),
  };

  return (
    <Dialog
      {...steps[step]()}
      keepOpenOutside={busy}
      offline={!online}
      onClose={close}
      open={open}
      returnTo={returnTo}
    />
  );
}

const KeyLine = ({
  item,
  project,
  until,
  used,
}: {
  item: ApiKey;
  project: string;
  until: string;
  used: string;
}) => (
  <>
    <p>
      <span className="font-medium">{item.name}</span> <code>{item.last4}</code>
      <small>{project}</small>
    </p>
    <p>
      {until}
      <small>{used}</small>
    </p>
  </>
);
