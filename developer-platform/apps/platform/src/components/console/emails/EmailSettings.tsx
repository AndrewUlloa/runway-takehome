"use client";

import { ROUTES } from "@repo/shared/content/links";
import { localized, useText } from "@repo/shared/content/text";
import { CONSOLE_MODELS } from "@repo/shared/sim/console/ledger";
import {
  may,
  ORGANIZATION,
  type Person,
  viewerOf,
} from "@repo/shared/sim/organization";
import type { DemoState } from "@repo/shared/sim/store";
import { Badge } from "@repo/shared/ui/badge";
import { Button, ButtonLink } from "@repo/shared/ui/button";
import { Hint } from "@repo/shared/ui/field";
import { Switch } from "@repo/shared/ui/switch";
import { Lock, RefreshCw } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useOnline } from "../../playground/hooks";
import { ExampleChooser } from "../ExampleChooser";
import { Loading } from "../Message";
import { Notice, NoticeActions } from "../Notice";
import { Offline } from "../Offline";
import { useWholeAccount } from "../use-account";
import { setQuery, useQuery } from "../use-query";
import { AddressDialog } from "./AddressDialog";
import { type SlowAlert, SlowDialog } from "./SlowDialog";

const EXAMPLES = [
  "list",
  "not-saved",
  "bouncing",
  "organization",
  "developer",
  "unsubscribe",
  "error",
] as const;
type Example = (typeof EXAMPLES)[number];

const DEVELOPER_EMAIL = "jonas@northlight.example";
/** Such as maya.chen@ for Maya Chen, on the same domain. */
const newAddress = ({ name, email }: Pick<Person, "name" | "email">) =>
  `${name.toLowerCase().replaceAll(" ", ".")}@${email.split("@")[1]}`;
const hidden = (email: string) => `${email[0]}•••@${email.split("@")[1]}`;
const SAVE_MS = 900;
const icon = { "aria-hidden": true, size: 16, strokeWidth: 1.5 } as const;

type Choice =
  | "slow"
  | "problems"
  | "credits"
  | "limits"
  | "summary"
  | "members"
  | "tips"
  | "updates";

const ON: Record<string, readonly Choice[]> = {
  organization: ["slow", "problems", "summary", "members"],
  developer: ["credits", "summary"],
  "not-saved": [],
};

export const EmailSettings = localized(function EmailSettings() {
  const { t } = useText();
  const chosen = useQuery().get("example");
  const example = EXAMPLES.find((one) => one === chosen) ?? "list";
  const state = useWholeAccount();
  const [arrived, setArrived] = useState(false);
  if (!state) return <Loading label={t("Loading your choices")} />;
  const viewer = viewerOf(state);
  const names: Record<Example, string> = {
    list: t("One person's account"),
    "not-saved": t("A choice isn't saved"),
    bouncing: t("Emails aren't reaching you"),
    organization: t("Organization: an owner"),
    developer: t("Organization: a developer"),
    unsubscribe: t("From a link in an email"),
    error: t("The page doesn't load"),
  };
  return (
    <>
      <ExampleChooser
        hint={`${t("No email is sent.")} ${t("Changes last until you leave this page.")}`}
        options={EXAMPLES.map((value) => ({ value, label: names[value] }))}
        value={example}
      />
      <Offline>
        {t("You can't change these until you're connected again.")}
      </Offline>
      {example === "unsubscribe" ? (
        <Unsubscribe email={viewer.email} onLeave={() => setArrived(true)} />
      ) : (
        <Settings
          arrived={arrived}
          example={example}
          key={`${example} ${viewer.email}`}
          state={state}
        />
      )}
    </>
  );
});

function Settings({
  example,
  state,
  arrived,
}: {
  example: Example;
  state: DemoState;
  /** From the page that a link in an email opens. */
  arrived: boolean;
}) {
  const { t, to, count } = useText();
  const online = useOnline();
  const developer = example === "developer";
  const team = example === "organization" || developer;
  const viewer = viewerOf(state);
  // The developer example is Jonas for someone who runs the organization.
  const person =
    developer && may(viewer, "people")
      ? { name: "Jonas Weber", email: DEVELOPER_EMAIL }
      : viewer;
  const changedTo = newAddress(person);
  const [address, setAddress] = useState(person.email);
  const [on, setOn] = useState<readonly Choice[]>(ON[example] ?? ["problems"]);
  const [slow, setSlow] = useState<SlowAlert>({
    model: "gen4.5",
    key: "all",
    over: 60,
    minutes: 15,
  });
  const [bouncing, setBouncing] = useState<"no" | "yes" | "tested">(
    example === "bouncing" ? "yes" : "no",
  );
  const [notice, setNotice] = useState<"address" | "slow" | null>(null);
  const [unsaved, setUnsaved] = useState(false);
  const [saved, setSaved] = useState("");
  const [open, setOpen] = useState<"address" | "slow" | null>(null);
  const [visit, setVisit] = useState(0);
  const [load, setLoad] = useState<"error" | "loading" | "done">(
    example === "error" ? "error" : "done",
  );
  const message = useRef<HTMLElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const tried = useRef(false);
  const finished = useRef(false);
  const opener = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (bouncing === "tested") message.current?.focus();
  }, [bouncing]);

  // A reload and "See all email settings" both replace the button in focus.
  useEffect(() => {
    if (load === "done" && (arrived || example === "error"))
      title.current?.focus();
  }, [load, arrived, example]);

  const show = (dialog: "address" | "slow") => {
    finished.current = false;
    opener.current = document.activeElement as HTMLElement;
    setVisit((current) => current + 1);
    setOpen(dialog);
  };
  // To what changed, or back to the button after a cancel.
  const returnTo = () => (finished.current ? message.current : opener.current);
  const flip = (id: Choice, next: boolean) => {
    if (id === "slow" && next) {
      show("slow");
      return;
    }
    if (id === "slow") setNotice(null);
    setSaved("");
    const change = (value: boolean) =>
      setOn((current) =>
        value ? [...current, id] : current.filter((one) => one !== id),
      );
    change(next);
    const fails =
      example === "not-saved" && id === "problems" && !tried.current;
    if (fails) tried.current = true;
    if (id === "problems") setUnsaved(false);
    setTimeout(() => {
      if (fails) {
        change(!next);
        setUnsaved(true);
      } else setSaved(t("Saved"));
    }, SAVE_MS);
  };

  const org = { organization: ORGANIZATION };
  const over = {
    model: CONSOLE_MODELS[slow.model].name,
    over: count(slow.over, "{count} second", "{count} seconds"),
    duration:
      slow.minutes === 60
        ? t("1 hour")
        : count(slow.minutes, "{count} minute", "{count} minutes"),
  };
  const slowRule = t(
    "When {model} typically takes over {over} for {duration}.",
    over,
  );
  const choices: { id: Choice; name: string; about: string }[] = [
    {
      id: "slow",
      name: t("Slow requests"),
      about: on.includes("slow")
        ? slowRule
        : t("When a model takes longer than you want it to."),
    },
    {
      id: "problems",
      name: t("Problems at Runway"),
      about: `${t("When a model is slow or down, and when it works again.")} ${t("This follows our status page.")}`,
    },
    ...(developer
      ? [
          {
            id: "credits" as const,
            name: t("Credits running out"),
            about: t(
              "7 days before, 1 day before, when they're gone, and if autobilling stops.",
            ),
          },
          {
            id: "limits" as const,
            name: t("Limits"),
            about: t(
              "When {organization} reaches a limit or a cap, or moves up a tier.",
              org,
            ),
          },
        ]
      : []),
    ...(team
      ? [
          {
            id: "summary" as const,
            name: t("Weekly summary"),
            about: t(
              "On Mondays: what {organization} used, and what changed.",
              org,
            ),
          },
        ]
      : []),
    ...(team && !developer
      ? [
          {
            id: "members" as const,
            name: t("New members"),
            about: t("When someone you invited joins."),
          },
        ]
      : []),
    {
      id: "tips",
      name: t("Getting started tips"),
      about: t("Two short emails after you sign up."),
    },
    {
      id: "updates",
      name: t("Developer updates"),
      about: t("Once a month: new models and API changes."),
    },
  ];
  const security = [
    t("Security and terms"),
    t("Login codes, changes to your account, and new terms."),
  ];
  const always = developer
    ? [
        [
          t("Your keys"),
          t(
            "Before one of your keys expires, and if one is leaked, stops or has unusual use.",
          ),
        ],
        [
          t("Models and webhooks"),
          t(
            "Before a model your keys use retires, and when a webhook you made is paused.",
          ),
        ],
        security,
      ]
    : [
        [
          t("Payments and credits"),
          t(
            "Failed payments, receipts, and 7 days and 1 day before credits run out.",
          ),
        ],
        [
          t("Keys"),
          t(
            "Before a key expires, and if one is leaked, has unusual use or reaches its cap.",
          ),
        ],
        [
          t("Models and webhooks"),
          t(
            "Before a model you use retires, and when a failing webhook is paused.",
          ),
        ],
        [
          t("Limits and policy"),
          t("When you get close to a limit, and decisions about your account."),
        ],
        security,
        ...(team
          ? [
              [
                t("Your team"),
                t(
                  "Changes to ownership and roles, and requests for credits or access.",
                ),
              ],
              [
                t("Gifts and shared creations"),
                t(
                  "When a gift is claimed or returned, and when a shared page is removed.",
                ),
              ],
            ]
          : []),
      ];

  if (load === "loading") return <Loading label={t("Loading your choices")} />;
  if (load === "error")
    return (
      <>
        <div className="console-head">
          <div>
            <h1>{t("We couldn't load your email settings")}</h1>
            <p>
              {t("You still get the same emails as before.")}{" "}
              {t("If it happens again, contact support.")}
            </p>
          </div>
        </div>
        <div className="row-buttons">
          <Button
            blocked={!online}
            onClick={() => {
              setLoad("loading");
              setTimeout(() => setLoad("done"), SAVE_MS);
            }}
            size="page"
            variant="primary"
          >
            <RefreshCw {...icon} />
            {t("Try again")}
          </Button>
          <ButtonLink href={to(ROUTES.help)} size="page" variant="ghost">
            {t("Contact support")}
          </ButtonLink>
        </div>
      </>
    );

  return (
    <>
      {bouncing !== "no" && (
        <Notice
          action={
            <NoticeActions>
              <Button
                blocked={!online}
                onClick={() => {
                  setBouncing("tested");
                  message.current?.focus();
                }}
                size="page"
                variant="ghost"
              >
                {bouncing === "tested" ? t("Send again") : t("Send a test")}
              </Button>
              <Button
                blocked={!online}
                onClick={() => show("address")}
                size="page"
                variant="secondary"
              >
                {t("Change email")}
              </Button>
            </NoticeActions>
          }
          quiet
          ref={message}
          title={
            bouncing === "tested"
              ? t("We sent a test to {email}", { email: address })
              : t("We can't reach {email}", { email: address })
          }
          tone={bouncing === "tested" ? "info" : "danger"}
        >
          {bouncing === "tested"
            ? `${t("If it arrives, open the link in it and this message goes away.")} ${t("If it doesn't, change the address.")}`
            : `${t("Our last 3 emails came back.")} ${t("Login codes go there too, so change the address before you log out.")}`}
        </Notice>
      )}
      {notice && (
        <Notice
          quiet
          ref={message}
          title={
            notice === "address"
              ? t("Your email is now {email}", { email: address })
              : t("Slow request emails are on")
          }
          tone="success"
        >
          {notice === "address"
            ? `${t("Login codes and notices go there from now on.")} ${t("We told your old address too.")}`
            : t(
                "We'll email you when {model} typically takes over {over} for {duration}.",
                over,
              )}
        </Notice>
      )}
      <div className="console-head">
        <div>
          <h1 ref={title} tabIndex={-1}>
            {t("Email settings")}
          </h1>
          <p>
            {t("What we email you about.")} {t("Changes save right away.")}
          </p>
        </div>
      </div>
      <div className="emails">
        <section aria-label={t("Email")} className="emails-address">
          <div>
            <p className="font-medium">
              {t("Email")}{" "}
              {bouncing !== "no" && (
                <Badge tone="danger">{t("Not reaching you")}</Badge>
              )}
            </p>
            <p className="row-body">{address}</p>
          </div>
          <Button
            aria-label={t("Change your email")}
            blocked={!online}
            onClick={() => show("address")}
            size="page"
            variant="secondary"
          >
            {t("Change")}
          </Button>
        </section>
        <section aria-labelledby="choices" className="console-section">
          <h2 id="choices">{t("You choose")}</h2>
          <ul className="emails-rows">
            {choices.map(({ id, name, about }) => (
              <li key={id}>
                <div>
                  <label
                    className="font-medium"
                    htmlFor={`email-${id}`}
                    id={`email-${id}-name`}
                  >
                    {name}
                  </label>
                  <p className="row-body" id={`email-${id}-about`}>
                    {about}
                  </p>
                  {id === "problems" && unsaved && (
                    <div className="mt-2" role="alert">
                      <Hint tone="danger">
                        {t("This wasn't saved, so it's still off.")}{" "}
                        {t("Try the switch again.")}
                      </Hint>
                    </div>
                  )}
                  {id === "slow" && on.includes("slow") && (
                    <Button
                      aria-label={t("Change when slow requests email you")}
                      blocked={!online}
                      className="mt-2"
                      id="change-slow"
                      onClick={() => show("slow")}
                      size="page"
                      variant="secondary"
                    >
                      {t("Change")}
                    </Button>
                  )}
                </div>
                <Switch
                  aria-describedby={`email-${id}-about`}
                  aria-labelledby={`email-${id}-name`}
                  checked={on.includes(id)}
                  id={`email-${id}`}
                  onCheckedChange={(next) => flip(id, next)}
                  readOnly={!online}
                />
              </li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="always" className="console-section">
          <div>
            <h2 id="always">{t("Always on")}</h2>
            <p className="row-body">
              {t(
                "You need these to keep your app running, so they can't be turned off.",
              )}
            </p>
          </div>
          <ul className="emails-rows">
            {always.map(([name, about]) => (
              <li key={name}>
                <div>
                  <p className="font-medium">{name}</p>
                  <p className="row-body">{about}</p>
                </div>
                <span className="emails-always">
                  <Lock {...icon} />
                  {t("Always on")}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>
      <p className="visually-hidden" role="status">
        {saved}
      </p>
      <AddressDialog
        from={address}
        key={`address ${visit}`}
        onClose={() => setOpen(null)}
        onDone={() => {
          finished.current = true;
          setAddress(address === changedTo ? person.email : changedTo);
          setBouncing("no");
          setNotice("address");
          setOpen(null);
        }}
        open={open === "address"}
        returnTo={returnTo}
        to={address === changedTo ? person.email : changedTo}
      />
      <SlowDialog
        alert={slow}
        editing={on.includes("slow")}
        key={`slow ${visit}`}
        onClose={() => setOpen(null)}
        onSave={(next) => {
          finished.current = true;
          setSlow(next);
          if (!on.includes("slow")) setOn([...on, "slow"]);
          setNotice("slow");
          setOpen(null);
        }}
        open={open === "slow"}
        returnTo={returnTo}
        state={state}
      />
    </>
  );
}

/** Where a link in an email goes. It asks first, because a mail program can
 * open a link by itself. */
function Unsubscribe({
  email,
  onLeave,
}: {
  email: string;
  onLeave: () => void;
}) {
  const { t } = useText();
  const online = useOnline();
  const [off, setOff] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const flip = () => {
    setOff(!off);
    title.current?.focus();
  };
  return (
    <section aria-labelledby="unsubscribe" className="emails-link">
      <h1 id="unsubscribe" ref={title} tabIndex={-1}>
        {off
          ? t("You won't get weekly summaries")
          : t("Turn off weekly summaries?")}
      </h1>
      <p className="text-text-secondary">
        {off
          ? t("We turned them off for {email}.", { email: hidden(email) })
          : t("They go to {email} on Mondays.", { email: hidden(email) })}{" "}
        {t("You still get emails about payments, keys and security.")}
      </p>
      <Button
        blocked={!online}
        onClick={flip}
        size="lg"
        variant={off ? "secondary" : "primary"}
      >
        {off ? t("Turn them back on") : t("Turn off")}
      </Button>
      <Button
        onClick={() => {
          onLeave();
          setQuery({ example: "organization" });
        }}
        size="lg"
        variant="ghost"
      >
        {t("See all email settings")}
      </Button>
    </section>
  );
}
