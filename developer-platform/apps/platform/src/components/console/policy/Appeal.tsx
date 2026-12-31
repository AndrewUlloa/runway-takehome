import { useText } from "@repo/shared/content/text";
import { ORGANIZATION } from "@repo/shared/sim/organization";
import { Alert } from "@repo/shared/ui/alert";
import { Button } from "@repo/shared/ui/button";
import { Textarea } from "@repo/shared/ui/field";
import { useEffect } from "react";
import { useOnline } from "../../playground/hooks";
import { Failure, useSave } from "../settings/use-save";
import { type Example, MODEL, TIMES } from "./examples";

const Fixed = () => {
  const { t } = useText();
  return `${t("This is a fixed example, so you can't edit it.")} ${t("In this demo, nothing is sent.")}`;
};

/** Its text is fixed, because a demo shouldn't collect a real appeal. */
export function AppealForm({
  example,
  email,
  onSent,
  onCancel,
}: {
  example: Example;
  /** Who sends the appeal. */
  email: string;
  onSent: () => void;
  onCancel: () => void;
}) {
  const { t, clock, monthDay } = useText();
  const online = useOnline();
  const { busy, failed, failure, save } = useSave();
  useEffect(() => document.getElementById("why")?.focus(), []);
  const moment = (time: number) =>
    t("{day}, {time}", { day: monthDay(time), time: clock(time) });
  const rule: [string, string] = [
    t("Rule"),
    t("Content that may violate the rights of others"),
  ];
  const facts: [string, string][] =
    example === "removed"
      ? [
          [t("Decision"), t("Creation removed")],
          [t("Shared"), monthDay(TIMES.shared)],
          [t("Removed"), moment(TIMES.removed)],
          rule,
        ]
      : example === "model"
        ? [
            [t("Decision"), t("{model} turned off", { model: MODEL })],
            [t("Since"), moment(TIMES.modelOff)],
            rule,
          ]
        : example === "serious"
          ? [
              [t("Decision"), t("Account suspended")],
              [t("Since"), moment(TIMES.suspended)],
            ]
          : [
              [
                t("Decision"),
                t("{organization} suspended", { organization: ORGANIZATION }),
              ],
              [t("Since"), moment(TIMES.suspended)],
              rule,
            ];
  const [title, body] =
    example === "removed"
      ? [
          t("If the removal stays"),
          `${t("The public page stays off.")} ${t("Your account isn't affected.")}`,
        ]
      : example === "model"
        ? [
            t("If the restriction stays"),
            `${t("{model} stays off for {organization}.", { model: MODEL, organization: ORGANIZATION })} ${t("Your other models and your keys keep working.")}`,
          ]
        : [
            t("If the suspension stays"),
            `${t("Your plan is canceled, fees already paid aren't refunded, and you can't use your remaining credits.")} ${t("You also lose access to the account and its assets.")}`,
          ];
  return (
    <form
      aria-describedby="means"
      aria-labelledby="page-title"
      className="grid gap-6"
      onSubmit={(event) => {
        event.preventDefault();
        if (online && !busy) save(onSent);
      }}
    >
      {failed && (
        <Failure ref={failure} title={t("Your appeal wasn't sent")}>
          {`${t("The connection dropped.")} ${t("What you wrote is still here, so you can try again.")}`}
        </Failure>
      )}
      <dl className="facts">
        {facts.map(([name, value]) => (
          <div key={name}>
            <dt>{name}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <Textarea
        hint={<Fixed />}
        id="why"
        label={t("Why is this a mistake, or what have you changed?")}
        readOnly
        rows={5}
        value={`${t("Our spring campaign let people upload a logo.")} ${t("Some uploaded logos that weren't theirs.")} ${t("We have turned uploads off and now check each one before it reaches the API.")}`}
      />
      <div id="means">
        <Alert title={title} tone="warning">
          {body}
        </Alert>
      </div>
      <div className="grid gap-3">
        <div className="flex gap-2 max-md:flex-col">
          <Button
            blocked={!online || busy}
            busy={busy}
            busyLabel={t("Sending…")}
            size="lg"
            type="submit"
            variant="primary"
          >
            {failed ? t("Try again") : t("Send appeal")}
          </Button>
          <Button blocked={busy} onClick={onCancel} size="lg" variant="ghost">
            {t("Cancel")}
          </Button>
        </div>
        <p className="row-body">
          {t("We'll email {email} when there's a decision.", {
            email,
          })}
        </p>
        <p className="visually-hidden" role="status">
          {busy ? t("Sending…") : ""}
        </p>
      </div>
    </form>
  );
}

/** Answers a question from the person who reviews the appeal. */
export function AnswerForm({ onSent }: { onSent: () => void }) {
  const { t } = useText();
  const online = useOnline();
  const { busy, failed, failure, save } = useSave();
  return (
    <form
      aria-labelledby="decision"
      className="grid gap-6"
      onSubmit={(event) => {
        event.preventDefault();
        if (online && !busy) save(onSent);
      }}
    >
      {failed && (
        <Failure ref={failure} title={t("Your answer wasn't sent")}>
          {`${t("The connection dropped.")} ${t("What you wrote is still here, so you can try again.")}`}
        </Failure>
      )}
      <Textarea
        hint={<Fixed />}
        id="answer"
        label={t(
          "How does your app check what people submit before it calls the API?",
        )}
        readOnly
        rows={4}
        value={`${t("Each upload goes through our own moderation first.")} ${t("Anything it flags waits for a person on our team.")}`}
      />
      <div>
        <Button
          blocked={!online || busy}
          busy={busy}
          busyLabel={t("Sending…")}
          className="max-md:w-full"
          size="lg"
          type="submit"
          variant="primary"
        >
          {failed ? t("Try again") : t("Send answer")}
        </Button>
        <p className="visually-hidden" role="status">
          {busy ? t("Sending…") : ""}
        </p>
      </div>
    </form>
  );
}
