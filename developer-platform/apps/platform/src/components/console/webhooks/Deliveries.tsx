import { CodeBlock } from "@repo/shared/CodeBlock";
import { ROUTES } from "@repo/shared/content/links";
import { type Text, useText } from "@repo/shared/content/text";
import { Badge, type Tone } from "@repo/shared/ui/badge";
import { Button, ButtonLink } from "@repo/shared/ui/button";
import { Choices } from "@repo/shared/ui/choices";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { type ReactNode, type RefObject, useState } from "react";
import { useOnline } from "../../playground/hooks";
import { openInPlace, setQuery } from "../use-query";
import {
  type Answer,
  bodyOf,
  type Delivery,
  type Hook,
  headersOf,
  nextTry,
} from "./model";

const icon = { "aria-hidden": true, size: 16, strokeWidth: 1.5 } as const;
const PAGE = 10;

/** Today it's a time. On other days the date comes first. */
export const momentOf = (time: number, { t, clock, shortDay }: Text) =>
  new Date(time).toDateString() === new Date().toDateString()
    ? clock(time)
    : t("{day}, {time}", { day: shortDay(time), time: clock(time) });

export function resultOf(
  { result }: Delivery,
  { t }: Text,
): { tone: Tone; label: string } {
  return {
    accepted: { tone: "success", label: t("Accepted") } as const,
    failed: { tone: "danger", label: t("Failed") } as const,
    retrying: { tone: "warning", label: t("Trying again") } as const,
    missed: { tone: "danger", label: t("Missed") } as const,
  }[result];
}

const answerOf = (answer: Answer, { t }: Text) =>
  answer === null ? t("No answer") : String(answer);

export function Log({
  hook,
  testing,
  environment,
}: {
  hook: Hook;
  testing: boolean;
  environment: string;
}) {
  const text = useText();
  const { t, count } = text;
  const [filter, setFilter] = useState<"all" | "failed">("all");
  const [shown, setShown] = useState(PAGE);
  const all = hook.deliveries;
  const list =
    filter === "all" ? all : all.filter(({ result }) => result !== "accepted");
  const found = count(list.length, "{count} delivery", "{count} deliveries");

  return (
    <section aria-labelledby="deliveries" className="console-section">
      <div>
        <h2 id="deliveries">{t("Deliveries")}</h2>
        {all.length > 0 && (
          <p className="row-body">{t("We keep each one for 30 days.")}</p>
        )}
      </div>
      {all.length > 1 && (
        <Choices
          label={t("Show")}
          onChange={(next) => {
            setFilter(next);
            setShown(PAGE);
          }}
          options={[
            { value: "all", label: t("All") },
            { value: "failed", label: t("Not accepted") },
          ]}
          value={filter}
        />
      )}
      <p className="visually-hidden" role="status">
        {filter === "failed" ? found : ""}
      </p>
      {list.length === 0 ? (
        <ul className="console-rows" data-list>
          <li>
            <div>
              <p className="font-medium">
                {testing
                  ? t("Sending a test…")
                  : all.length
                    ? t("Every delivery was accepted")
                    : t("Nothing sent yet")}
              </p>
              {!(all.length && !testing) && (
                <p className="row-body">
                  {testing
                    ? t("Your endpoint has 10 seconds to answer.")
                    : t(
                        "Send a test, or wait for the next task in {environment} to finish.",
                        { environment },
                      )}
                </p>
              )}
            </div>
          </li>
        </ul>
      ) : (
        <table className="figures" data-kind="deliveries">
          <caption className="visually-hidden">{t("Deliveries")}</caption>
          <thead className="max-md:hidden">
            <tr>
              <th scope="col">{t("Event")}</th>
              <th scope="col">{t("Result")}</th>
              <th scope="col">{t("Response")}</th>
              <th scope="col">{t("First sent")}</th>
              <th data-number scope="col">
                {t("Tries")}
              </th>
              <td />
            </tr>
          </thead>
          <tbody>
            {list.slice(0, shown).map((one) => {
              const { tone, label } = resultOf(one, text);
              const sent = momentOf(one.at, text);
              const answer = answerOf(one.tries.at(-1)?.answer ?? null, text);
              return (
                <tr key={one.id}>
                  <th scope="row">
                    <a
                      className="row-link font-mono"
                      href={`?${new URLSearchParams({ webhook: hook.id, delivery: one.id })}`}
                      onClick={(event) =>
                        openInPlace(event, { delivery: one.id })
                      }
                    >
                      {one.event}
                      <span className="visually-hidden">
                        , {label}, {sent}
                      </span>
                    </a>
                    <small className="md:hidden">
                      {t("{time}. Response: {answer}.", { time: sent, answer })}{" "}
                      {one.tries.length > 1 &&
                        count(one.tries.length, "{count} try", "{count} tries")}
                    </small>
                  </th>
                  <td>
                    <Badge plain tone={tone}>
                      {label}
                    </Badge>
                  </td>
                  <td className="max-md:hidden">{answer}</td>
                  <td className="max-md:hidden">{sent}</td>
                  <td className="max-md:hidden" data-number>
                    {one.tries.length}
                  </td>
                  <td>
                    <ChevronRight {...icon} />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
      {list.length > shown && (
        <div className="after-list">
          <Button
            className="max-md:w-full"
            onClick={() => setShown(shown + PAGE)}
            size="page"
            variant="secondary"
          >
            {t("Show more")}
          </Button>
          <span>
            {t("{shown} of {total}", {
              shown: String(shown),
              total: String(list.length),
            })}
          </span>
        </div>
      )}
    </section>
  );
}

export function DeliveryPage({
  hook,
  delivery,
  heading,
  notice,
  sending,
  onSend,
}: {
  hook: Hook;
  delivery: Delivery;
  heading: RefObject<HTMLHeadingElement | null>;
  notice: ReactNode;
  sending: boolean;
  /** Missing when the person's role can't send. */
  onSend?: () => void;
}) {
  const text = useText();
  const { t, to } = text;
  const online = useOnline();
  const { tone, label } = resultOf(delivery, text);
  const last = delivery.tries.at(-1)?.answer ?? null;
  const next = nextTry(delivery);
  const names: Record<Delivery["event"], string> = {
    "task.succeeded": t("Task succeeded"),
    "task.failed": t("Task failed"),
    "task.cancelled": t("Task canceled"),
    test: t("Test"),
  };
  const unsent = delivery.result === "missed" || delivery.result === "failed";
  return (
    <>
      {notice}
      <div className="grid gap-1">
        <button
          className="back"
          onClick={() => setQuery({ delivery: null }, true)}
          type="button"
        >
          <ChevronLeft {...icon} />
          {hook.host}
        </button>
        <Badge tone={tone}>{label}</Badge>
        <div className="console-head">
          <div>
            <h1 ref={heading} tabIndex={-1}>
              {names[delivery.event]}
            </h1>
          </div>
          <div className="console-buttons max-md:flex-col">
            {onSend && (
              <Button
                blocked={!online || sending}
                busy={sending}
                onClick={onSend}
                size="page"
                variant={unsent ? "primary" : "secondary"}
              >
                {sending
                  ? t("Sending…")
                  : delivery.result === "retrying"
                    ? t("Try now")
                    : t("Send again")}
              </Button>
            )}
            {delivery.event !== "test" && (
              <ButtonLink
                href={to(ROUTES.requests)}
                size="page"
                variant="secondary"
              >
                {t("Open Requests")}
              </ButtonLink>
            )}
          </div>
        </div>
      </div>
      <div className="webhook">
        <div>
          <section aria-labelledby="sent" className="console-section">
            <div>
              <h2 id="sent">{t("What we sent")}</h2>
              {delivery.event !== "test" && (
                <p className="row-body">
                  {t("Use the task ID to get the result from the API.")}
                </p>
              )}
            </div>
            <CodeBlock
              code={bodyOf(delivery)}
              copyLabel={t("Copy body")}
              copyText={t("Copy body")}
              language="json"
              title={t("Body")}
            />
            <CodeBlock
              code={headersOf(delivery)}
              copyLabel={t("Copy headers")}
              copyText={t("Copy headers")}
              language="text"
              title={t("Headers")}
              wrap
            />
          </section>
          <section aria-labelledby="back" className="console-section">
            <h2 id="back">{t("What came back")}</h2>
            {last === null ? (
              <p className="row-body">
                {t("Your endpoint didn't answer in 10 seconds.")}
              </p>
            ) : (
              <CodeBlock
                code={
                  last === 200
                    ? '{ "received": true }'
                    : last === 503
                      ? "upstream connect error"
                      : "internal error"
                }
                language="text"
                title={
                  {
                    200: "200 OK",
                    500: "500 Internal Server Error",
                    503: "503 Service Unavailable",
                  }[last]
                }
              />
            )}
          </section>
        </div>
        <section aria-labelledby="tries" className="console-section self-start">
          <div>
            <h2 id="tries">{t("Tries")}</h2>
            {next !== null && (
              <p className="row-body">
                {t(
                  "We try up to 8 times over 24 hours, waiting longer each time.",
                )}
              </p>
            )}
          </div>
          <dl className="facts">
            {delivery.tries.map(({ at, answer }, index) => (
              <div key={at}>
                <dt>
                  {t("Try {number}, {time}", {
                    number: String(index + 1),
                    time: momentOf(at, text),
                  })}
                </dt>
                <dd>
                  {answer === 200
                    ? t("200 in 0.2 seconds")
                    : answerOf(answer, text)}
                </dd>
              </div>
            ))}
            {next !== null && (
              <div>
                <dt>
                  {t("Try {number}, {time}", {
                    number: String(delivery.tries.length + 1),
                    time: momentOf(next, text),
                  })}
                </dt>
                <dd>{t("Next")}</dd>
              </div>
            )}
          </dl>
        </section>
      </div>
    </>
  );
}
