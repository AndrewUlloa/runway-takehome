import { ROUTES } from "@repo/shared/content/links";
import { type Text, useText } from "@repo/shared/content/text";
import type { ApiRequest, ConsoleModel } from "@repo/shared/sim/console/ledger";
import {
  type Figures,
  figuresOf,
  hasResult,
  joinEmpty,
  makingOf,
  type Slice,
  type Span,
  waitOf,
} from "@repo/shared/sim/console/performance";
import type { ApiKey } from "@repo/shared/sim/keys";
import type { ReactNode } from "react";
import { keyName } from "../use-console";
import { setQuery } from "../use-query";
import { makingName, moment, sliceName } from "./words";

/** Such as "21 of 22", or a percentage once there are many. */
export const successOf = (
  { succeeded, finished }: Figures,
  { t, number, percent }: Text,
  /** The most in the same column, so that every row is written one way. */
  most = finished,
) =>
  finished === 0
    ? t("None")
    : most < 100
      ? t("{used} of {cap}", {
          used: number(succeeded),
          cap: number(finished),
        })
      : percent(succeeded / finished, 1);

/** Phones have room for one short word above each column. */
export const Heads = ({
  heads,
}: {
  heads: readonly (readonly [long: string, short: string])[];
}) => (
  <thead>
    <tr>
      {heads.map(([long, short], index) => (
        <th data-number={index > 0 || undefined} key={long} scope="col">
          <span aria-hidden className="md:hidden">
            {short}
          </span>
          <span className="max-md:sr-only">{long}</span>
        </th>
      ))}
    </tr>
  </thead>
);

export function KeyTable({
  requests,
  keys,
}: {
  /** One model's requests in the time that the page shows. */
  requests: readonly ApiRequest[];
  keys: readonly ApiKey[];
}) {
  const text = useText();
  const { t, seconds } = text;
  const rows = [...new Set(requests.map(({ keyId }) => keyId))]
    .map((id) => ({
      id,
      figures: figuresOf(requests.filter(({ keyId }) => keyId === id)),
    }))
    .filter(({ figures }) => figures.finished > 0)
    .sort((a, b) => b.figures.finished - a.figures.finished);
  const few = <span className="text-text-secondary">{t("Too few")}</span>;
  return (
    <section aria-labelledby="by-key" className="console-section">
      <div className="limits-title">
        <h2 id="by-key">{t("By key")}</h2>
        <p className="row-body">
          {t("A key needs 5 requests for a typical time.")}{" "}
          {t("Open a key to see more about it.")}
        </p>
      </div>
      <table className="figures" data-kind="times">
        <caption className="visually-hidden">{t("By key")}</caption>
        <Heads
          heads={[
            [t("Key"), t("Key")],
            [t("Time to result"), t("Result")],
            [t("Waiting in the queue"), t("Queue")],
            [t("Successful"), t("Worked")],
          ]}
        />
        <tbody>
          {rows.map(({ id, figures }) => (
            <tr key={id}>
              <th scope="row">
                <button
                  className="row-link"
                  onClick={() => setQuery({ key: id }, true)}
                  type="button"
                >
                  {keyName(id, keys, text)}
                </button>
              </th>
              <td data-number>
                {figures.typical === null ? few : seconds(figures.typical)}
              </td>
              <td data-number>
                {figures.waiting === null ? few : seconds(figures.waiting)}
              </td>
              <td data-number>
                {successOf(figures, text, rows[0].figures.finished)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

/** The charts in numbers, newest first. */
export function TimeTable({
  slices,
  span,
  now,
  model,
}: {
  slices: readonly Slice[];
  span: Span;
  now: number;
  model: ConsoleModel;
}) {
  const text = useText();
  const { t, number, seconds } = text;
  const cell = (ms: number | null) => (ms === null ? t("None") : seconds(ms));
  return (
    <table className="figures" data-kind="times">
      <caption className="visually-hidden">{t("Seconds per request")}</caption>
      <Heads
        heads={[
          [t("Time"), t("Time")],
          [makingName(model, text), t("Making")],
          [t("Waiting in the queue"), t("Queue")],
          [t("Most at once"), t("At once")],
        ]}
      />
      <tbody>
        {joinEmpty(slices)
          .reverse()
          .map((slice) => (
            <tr key={slice.to}>
              <th scope="row">{sliceName(slice, span, now, text)}</th>
              <td data-number>{cell(slice.making)}</td>
              <td data-number>{cell(slice.waiting)}</td>
              <td data-number>{number(slice.atOnce)}</td>
            </tr>
          ))}
      </tbody>
    </table>
  );
}

/** Too few for a chart, so each request has a row. */
export function EachRequest({
  requests,
  now,
  model,
  title,
  linked,
  children,
}: {
  requests: readonly ApiRequest[];
  now: number;
  model: ConsoleModel;
  title: string;
  /** Whether Requests has these too. */
  linked: boolean;
  /** Buttons below the list. */
  children: ReactNode;
}) {
  const text = useText();
  const { t, to, seconds } = text;
  return (
    <section aria-labelledby="each" className="console-section">
      <div className="limits-title">
        <h2 id="each">{title}</h2>
        <p className="row-body">
          {t("A chart needs at least 20 requests, so here is each one.")}
        </p>
      </div>
      <table className="figures" data-kind="times">
        <caption className="visually-hidden">{title}</caption>
        <Heads
          heads={[
            [t("Sent"), t("Sent")],
            [makingName(model, text), t("Making")],
            [t("Waiting in the queue"), t("Queue")],
            [t("Time to result"), t("Total")],
          ]}
        />
        <tbody>
          {requests.filter(hasResult).map((request) => {
            const { id, sentAt, status, tookMs } = request;
            const failed = status === "failed";
            const name = moment(sentAt, now, text);
            return (
              <tr key={id}>
                <th scope="row">
                  {linked ? (
                    <a
                      className="row-link"
                      href={`${to(ROUTES.requests)}?request=${id}`}
                    >
                      {name}
                    </a>
                  ) : (
                    name
                  )}
                </th>
                <td data-number>
                  {failed ? t("None") : seconds(makingOf(request))}
                </td>
                <td data-number>{seconds(waitOf(request))}</td>
                <td data-number>
                  {failed ? (
                    <span className="text-text-danger">{t("Failed")}</span>
                  ) : (
                    seconds(tookMs)
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <div className="after-list">{children}</div>
    </section>
  );
}
