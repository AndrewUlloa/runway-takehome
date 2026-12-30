"use client";

import { CopyButton } from "@repo/shared/CopyButton";
import { ROUTES } from "@repo/shared/content/links";
import { localized, useText } from "@repo/shared/content/text";
import { Alert } from "@repo/shared/ui/alert";
import { Badge } from "@repo/shared/ui/badge";
import { ButtonLink } from "@repo/shared/ui/button";
import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { ExampleChooser } from "../ExampleChooser";
import { Loading } from "../Message";
import { Offline } from "../Offline";
import { useWholeAccount } from "../use-account";
import { useQuery } from "../use-query";
import {
  LAST_REQUEST,
  LOAD_TEST_SWITCHED,
  NEW,
  NEW_ID,
  OLD,
  RETIRES,
  THIRD,
} from "./models";
import { TryIt } from "./TryIt";

const EXAMPLES = [
  "notice",
  "month",
  "week",
  "retired",
  "switched",
  "done",
  "none",
  "square",
  "fails",
] as const;
type Example = (typeof EXAMPLES)[number];

/** What still uses a model that will stop working. */
export const Retiring = localized(function Retiring() {
  const { t } = useText();
  const chosen = useQuery().get("example");
  const example = EXAMPLES.find((one) => one === chosen) ?? "notice";
  if (!useWholeAccount())
    return <Loading label={t("Loading what uses this model")} />;
  const names: Record<Example, string> = {
    notice: t("The first notice"),
    month: t("30 days left"),
    week: t("7 days left"),
    retired: t("Retired, and still in use"),
    switched: t("Your app has switched"),
    done: t("Retired, and not in use"),
    none: t("No direct replacement"),
    square: t("A shape isn't supported"),
    fails: t("The test fails"),
  };
  return (
    <>
      <ExampleChooser
        hint={t("The models, prices and numbers are made up.")}
        options={EXAMPLES.map((value) => ({ value, label: names[value] }))}
        value={example}
      />
      <Offline>
        {t("The numbers may be old, but the date hasn't changed.")}
      </Offline>
      <RetiringPage example={example} key={example} />
    </>
  );
});

function RetiringPage({ example }: { example: Example }) {
  const { t, to, monthDay, day, number } = useText();
  const date = monthDay(RETIRES);
  const gone = example === "retired" || example === "done";
  const clean = example === "switched" || example === "done";
  const none = example === "none";
  const model = { model: OLD, date };
  const inUse = { tone: "warning", label: t("In use") } as const;
  const requests = (count: number) => number(count);

  const [title, body] = {
    notice: [
      t("{model} retires on {date}", model),
      `${t("After that, requests to it fail.")} ${t("Switch to {model} before then.", { model: NEW })}`,
    ],
    week: [
      t("{model} retires in 7 days", model),
      `${t("After {date}, requests to it fail.", { date })} ${t("Switch to {model} before then.", { model: NEW })}`,
    ],
    none: [
      t("{model} retires on {date}", model),
      `${t("After that, requests to it fail.")} ${t("No single model does everything it did, so choose by what you need.")}`,
    ],
    retired: [
      t("{model} has retired", model),
      `${t("It stopped working on {date}.", { date })} ${t("{key} is still calling it, and those requests are failing.", { key: "Production web" })}`,
    ],
    switched: [
      t("{model} retires on {date}", model),
      t(
        "Nothing in {project} has called it in the last 7 days, so you're ready for {date}.",
        { project: "Storyboard app", date },
      ),
    ],
    done: [
      t("{model} has retired", model),
      `${t("Nothing in {project} calls it anymore.", { project: "Storyboard app" })} ${t("There's nothing you need to do.")}`,
    ],
  }[
    example === "month" || example === "square" || example === "fails"
      ? "notice"
      : example
  ];

  const web = "Production web";
  const load = "Load test";
  const keys: {
    name: string;
    note: string;
    status: { tone: "warning" | "danger" | "success"; label: string };
  }[] =
    example === "retired"
      ? [
          {
            name: web,
            note: `${t("{count} failed since {date}.", { count: "84", date })} ${t("The last one was 2 minutes ago")}`,
            status: { tone: "danger", label: t("Failing") },
          },
        ]
      : example === "week"
        ? [
            {
              name: web,
              note: t("{count} requests in the last 7 days", {
                count: requests(640),
              }),
              status: inUse,
            },
          ]
        : example === "month"
          ? [
              {
                name: web,
                note: t("{count} requests in the last 30 days", {
                  count: requests(2310),
                }),
                status: inUse,
              },
              {
                name: load,
                note: t("Stopped using it on {date}", {
                  date: monthDay(LOAD_TEST_SWITCHED),
                }),
                status: { tone: "success", label: t("Switched") },
              },
            ]
          : [
              {
                name: web,
                note: `${t("{count} requests.", { count: requests(5180) })} ${t("Used 2 minutes ago")}`,
                status: inUse,
              },
              {
                name: load,
                note: `${t("{count} requests.", { count: requests(1240) })} ${t("Used yesterday")}`,
                status: inUse,
              },
            ];
  const rows = [
    ...keys,
    {
      name: t("{name}, a router", { name: "Final export" }),
      note:
        example === "retired"
          ? `${t("It skips this model now.")} ${t("Its other models still work")}`
          : `${t("It will skip this model after {date}.", { date })} ${t("Nothing to change in your code")}`,
      status: { tone: "success", label: t("Ready") } as const,
    },
  ];

  const facts = (list: [string, string][]) => (
    <dl className="facts">
      {list.map(([name, value]) => (
        <div key={name}>
          <dt>{name}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );

  return (
    <>
      <div className="grid gap-1">
        <Link className="back no-underline" href={to(ROUTES.help)}>
          <ChevronLeft aria-hidden size={16} strokeWidth={1.5} />
          {t("Help")}
        </Link>
        <Badge
          tone={
            gone ? "danger" : example === "switched" ? "success" : "warning"
          }
        >
          {gone
            ? t("Retired")
            : example === "switched"
              ? t("Not in use")
              : t("Retiring")}
        </Badge>
        <div className="console-head">
          <div>
            <h1>{title}</h1>
            <p>{body}</p>
          </div>
          {!(clean || none) && (
            <ButtonLink
              className="max-md:w-full lg:hidden"
              href="#switch"
              size="page"
              variant="primary"
            >
              {t("See how to switch")}
            </ButtonLink>
          )}
        </div>
      </div>
      {clean ? (
        <div className="status-content">
          {facts([
            [gone ? t("Retired") : t("Retires"), day(RETIRES, true)],
            [
              t("Last request"),
              t("{date}, from {key}", {
                date: monthDay(LAST_REQUEST),
                key: web,
              }),
            ],
            [t("Now using"), NEW],
          ])}
        </div>
      ) : (
        <div className="retiring" data-single={none || undefined}>
          <div>
            <section aria-labelledby="uses" className="console-section">
              <div>
                <h2 id="uses">{t("What still uses it")}</h2>
                <p className="row-body">
                  {["month", "week", "retired"].includes(example)
                    ? t("Keys in {project}.", { project: "Storyboard app" })
                    : t("Requests in the last 90 days.")}{" "}
                  {t("Your other projects don't use it.")}
                </p>
              </div>
              <ul className="console-rows" data-list>
                {rows.map(({ name, note, status }) => (
                  <li key={name}>
                    <div>
                      <p className="font-medium">{name}</p>
                      <p className="row-body">{note}</p>
                    </div>
                    <Badge plain tone={status.tone}>
                      {status.label}
                    </Badge>
                  </li>
                ))}
              </ul>
            </section>
            {none ? (
              <Instead />
            ) : (
              <TryIt
                fails={example === "fails"}
                square={example === "square"}
              />
            )}
          </div>
          {!none && (
            <section
              aria-labelledby="switch"
              className="console-section self-start"
            >
              <div>
                <h2 id="switch" tabIndex={-1}>
                  {t("Switch to {model}", { model: NEW })}
                </h2>
                <p className="row-body">
                  {t("Change the model name, then check these differences.")}
                </p>
              </div>
              <div className="code-change">
                <div>
                  <p>{t("In your code")}</p>
                  <CopyButton
                    label={t("Copy new name")}
                    size="md"
                    text={NEW_ID}
                  >
                    {t("Copy new name")}
                  </CopyButton>
                </div>
                <pre dir="ltr" translate="no">
                  <code>
                    <del>
                      <span aria-hidden>- </span>
                      <span className="visually-hidden">{t("Remove")} </span>
                      {"model: 'example_model_1',"}
                    </del>
                    <ins>
                      <span aria-hidden>+ </span>
                      <span className="visually-hidden">{t("Add")} </span>
                      {`model: '${NEW_ID}',`}
                    </ins>
                  </code>
                </pre>
              </div>
              {facts([
                [
                  t("5 seconds of video"),
                  t("{count} credits, was {before}", {
                    count: "60",
                    before: "50",
                  }),
                ],
                [t("Longest video"), t("10 seconds, same as before")],
                [t("Shapes"), t("16:9 and 9:16. 1:1 isn't supported")],
                [
                  t("Prompt"),
                  t("Up to {count} characters, same as before", {
                    count: number(1000),
                  }),
                ],
              ])}
            </section>
          )}
        </div>
      )}
    </>
  );
}

function Instead() {
  const { t, to } = useText();
  return (
    <section aria-labelledby="instead" className="console-section">
      <div>
        <h2 id="instead">{t("What you can use instead")}</h2>
        <p className="row-body">
          {t("Each one covers part of what {model} did.", { model: OLD })}
        </p>
      </div>
      <ul className="console-rows" data-list>
        {[
          [NEW, t("Video from text or an image. Doesn't support 1:1")],
          [THIRD, t("Supports 1:1. Video from an image only")],
        ].map(([name, note]) => (
          <li key={name}>
            <div>
              <p className="font-medium">{name}</p>
              <p className="row-body">{note}</p>
            </div>
          </li>
        ))}
      </ul>
      <Alert title={t("Nothing fits?")} tone="info">
        {t(
          "Tell us what your app needs. We read every message, but the date won't change.",
        )}{" "}
        <a href={to(ROUTES.help)}>{t("Contact support")}</a>
      </Alert>
    </section>
  );
}
