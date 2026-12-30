"use client";

import { ROUTES } from "@repo/shared/content/links";
import { localized, useText } from "@repo/shared/content/text";
import type { DemoState, Share } from "@repo/shared/sim/store";
import { updateDemo, useDemo } from "@repo/shared/sim/use-demo";
import { Button, ButtonLink } from "@repo/shared/ui/button";
import { Dialog } from "@repo/shared/ui/dialog";
import { DropdownMenuItem } from "@repo/shared/ui/dropdown-menu";
import { CircleAlert, ExternalLink, Eye, EyeOff, Pencil } from "lucide-react";
import { useRef, useState } from "react";
import { LINKS } from "../terms";
import { sampleFor } from "./clips";
import { type LinkAction, LinkDialog } from "./LinkDialog";
import {
  CopyItem,
  ListMessage,
  ListPage,
  ListTools,
  LoadingRows,
  leaveDemoState,
  ROW,
  RowMenu,
  Thumb,
  useDemoState,
} from "./List";
import { useLogIn } from "./log-in";
import { Facts, sharedParts } from "./ShareFields";
import { sharePath, shownResults } from "./shares";
import { useGate } from "./use-gate";

type Filter = "all" | "on" | "off" | "review";
type Status = Exclude<Filter, "all">;

const statusOf = (state: DemoState, { id, on }: Share): Status =>
  state.reported.includes(id) ? "review" : on ? "on" : "off";

/** Every link the person has made. */
export const SharedList = localized(function SharedList() {
  const { t, to } = useText();
  const state = useDemo();
  const logIn = useLogIn();
  const demo = useDemoState();
  const [said, setSaid] = useState("");
  const [asking, setAsking] = useState(false);
  const { gate, gateDialog } = useGate(() =>
    document.getElementById("list-title"),
  );
  const title = t("Shared");

  // A link can only come from a run, so an account that has links has signed up.
  if (state && !state.account)
    return (
      <ListPage title={title}>
        <ListMessage
          actions={
            <>
              <ButtonLink href={logIn} size="lg" variant="secondary">
                {t("Log in")}
              </ButtonLink>
              <Button
                onClick={() =>
                  gate(
                    {
                      signUp: {
                        title: t("Sign up to share your results"),
                        description: t(
                          "New accounts get {count} trial credits, with no card needed.",
                          { count: "100" },
                        ),
                      },
                    },
                    () => {},
                  )
                }
                size="lg"
                variant="primary"
              >
                {t("Sign up")}
              </Button>
            </>
          }
          title={t("Log in to see your links")}
        >
          {t("We save them to your account. Anyone can open a shared page.")}
        </ListMessage>
        {gateDialog}
      </ListPage>
    );

  const ready = state && !demo && state.shares.length > 0;
  const on = state
    ? state.shares.filter((share) => statusOf(state, share) === "on")
    : [];

  return (
    <ListPage
      about={t(
        "Links you've made to your results. Turning one off doesn't remove copies other people saved.",
      )}
      action={
        ready && (
          <Button
            blocked={on.length === 0}
            className="max-md:w-full"
            onClick={() => setAsking(true)}
            size="lg"
            variant="secondary"
          >
            {t("Turn all off")}
          </Button>
        )
      }
      title={title}
    >
      <p className="visually-hidden" role="status">
        {said}
      </p>
      {!state || demo === "loading" ? (
        <LoadingRows label={t("Loading your links")} />
      ) : demo === "error" ? (
        <ListMessage
          actions={
            <Button onClick={leaveDemoState} size="lg" variant="primary">
              {t("Try again")}
            </Button>
          }
          title={t("We couldn't load your links")}
        >
          {t("Links that are on still work for other people.")}
        </ListMessage>
      ) : state.shares.length === 0 ? (
        <ListMessage
          actions={
            <ButtonLink href={to(ROUTES.history)} size="lg" variant="primary">
              {t("Open History")}
            </ButtonLink>
          }
          title={t("You haven't shared anything")}
        >
          {t(
            "Choose Share on a finished result to make a link. You decide what people see.",
          )}
        </ListMessage>
      ) : (
        <Links onSaid={setSaid} state={state} />
      )}
      <Dialog
        actions={
          <>
            <Button
              onClick={() => setAsking(false)}
              size="lg"
              variant="secondary"
            >
              {t("Cancel")}
            </Button>
            <Button
              onClick={() => {
                const ids = new Set(on.map(({ id }) => id));
                updateDemo((current) => ({
                  ...current,
                  shares: current.shares.map((share) =>
                    ids.has(share.id) ? { ...share, on: false } : share,
                  ),
                }));
                setAsking(false);
                setSaid(t("All links turned off."));
              }}
              size="lg"
              variant="danger"
            >
              {on.length === 1
                ? t("Turn off 1 link")
                : t("Turn off {count} links", { count: String(on.length) })}
            </Button>
          </>
        }
        description={t(
          "These pages stop working for everyone right away. You can turn each one back on later, with the same address.",
        )}
        onClose={() => setAsking(false)}
        open={asking}
        title={t("Turn off your links?")}
      >
        <p className="text-text-secondary">
          {t(
            "This doesn't remove copies other people saved, and Runway may keep content that was public.",
          )}
        </p>
        <Facts rows={on.map(({ title }) => [title, t("On")])} />
      </Dialog>
    </ListPage>
  );
});

function Links({
  state,
  onSaid,
}: {
  state: DemoState;
  onSaid: (words: string) => void;
}) {
  const { t, count } = useText();
  const [filter, setFilter] = useState<Filter>("all");
  const [search, setSearch] = useState("");
  const field = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState<{ id: string; action: LinkAction } | null>(
    null,
  );
  const [reviewing, setReviewing] = useState(false);
  const query = search.trim();
  const found = state.shares.filter(
    (share) =>
      (filter === "all" || statusOf(state, share) === filter) &&
      share.title.toLowerCase().includes(query.toLowerCase()),
  );
  const edited = state.shares.find(({ id }) => id === open?.id);

  const none = query
    ? t("No links match “{query}”", { query })
    : {
        all: t("No links"),
        on: t("No links are on"),
        off: t("No links are off"),
        review: t("No links are under review"),
      }[filter];

  return (
    <>
      <ListTools
        filter={filter}
        filters={[
          { value: "all", label: t("All") },
          { value: "on", label: t("On") },
          { value: "off", label: t("Off") },
          { value: "review", label: t("Under review") },
        ]}
        onFilter={setFilter}
        onSearch={setSearch}
        placeholder={t("Search links")}
        search={search}
        searchRef={field}
      />
      <p className="visually-hidden" role="status">
        {(query || filter !== "all") &&
          (found.length === 0
            ? none
            : count(found.length, "{count} link", "{count} links"))}
      </p>
      {found.length === 0 ? (
        <ListMessage
          actions={
            <Button
              onClick={() => {
                setSearch("");
                setFilter("all");
                field.current?.focus();
              }}
              size="lg"
              variant="secondary"
            >
              {query ? t("Clear search and filter") : t("Show all links")}
            </Button>
          }
          title={none}
        >
          {query
            ? t("Check the spelling, or clear the search and filter.")
            : t("Your other links are under All.")}
        </ListMessage>
      ) : (
        <ul className="border-border-default border-t">
          {found.map((share) => (
            <Row
              key={share.id}
              onAction={(action) => {
                onSaid("");
                setOpen({ id: share.id, action });
              }}
              onReview={() => setReviewing(true)}
              share={share}
              status={statusOf(state, share)}
            />
          ))}
        </ul>
      )}
      {edited && open && (
        <LinkDialog
          action={open.action}
          onClose={() => setOpen(null)}
          onSaved={onSaid}
          returnTo={() =>
            document
              .getElementById(`share-${edited.id}`)
              ?.querySelector<HTMLElement>("[aria-haspopup]") ??
            document.getElementById("list-title")
          }
          share={edited}
        />
      )}
      <Dialog
        actions={
          <>
            <ButtonLink
              href={LINKS.usage}
              rel="noreferrer"
              size="lg"
              target="_blank"
              variant="secondary"
            >
              {t("Read the policy")}
              <span className="visually-hidden">
                {" "}
                {t("(opens in a new tab)")}
              </span>
            </ButtonLink>
            <Button
              data-autofocus
              onClick={() => setReviewing(false)}
              size="lg"
              variant="primary"
            >
              {t("Done")}
            </Button>
          </>
        }
        description={t(
          "It's hidden while we check it. You don't need to do anything. We'll email you the decision and how to appeal.",
        )}
        onClose={() => setReviewing(false)}
        open={reviewing}
        title={t("Someone reported this page")}
      />
    </>
  );
}

function Row({
  share,
  status,
  onAction,
  onReview,
}: {
  share: Share;
  status: Status;
  onAction: (action: LinkAction) => void;
  onReview: () => void;
}) {
  const text = useText();
  const { t, to, monthDay } = text;
  const { id, title, request, createdAt } = share;
  const results = shownResults(share);
  const path = to(sharePath(id));
  const words = {
    on: [t("On"), t("Anyone with the link")],
    off: [t("Off"), t("Link doesn't work")],
    review: [t("Under review"), t("Hidden while we check it")],
  }[status];
  const quiet = "text-secondary text-text-secondary";
  const date = t("Shared {date}", { date: monthDay(createdAt) });
  return (
    <li className={ROW} id={`share-${id}`}>
      <Thumb
        second={results?.[1] && sampleFor(results[1].request)}
        still={sampleFor(results?.[0]?.request ?? request)}
      />
      <div className="min-w-0 flex-1">
        <h2 className="wrap-anywhere font-medium">
          {status === "on" ? (
            <a
              className="text-text-primary no-underline after:absolute after:inset-0 hover:underline"
              href={path}
            >
              {title}
            </a>
          ) : (
            title
          )}
        </h2>
        <p className="md:hidden">{words[0]}</p>
        <p className={`${quiet} lg:hidden`}>{date}</p>
        <p className={`${quiet} max-lg:hidden`}>
          {t("Shows {parts}", { parts: sharedParts(share, text).shown })}
        </p>
      </div>
      <p className="w-44 flex-none max-lg:hidden">{date}</p>
      <div className="w-44 flex-none max-md:hidden">
        <p>{words[0]}</p>
        <p className={quiet}>{words[1]}</p>
      </div>
      <RowMenu label={t("More for: {title}", { title })}>
        {status === "review" ? (
          <DropdownMenuItem onClick={onReview}>
            <CircleAlert aria-hidden size={16} strokeWidth={1.5} />
            {t("What happens now")}
          </DropdownMenuItem>
        ) : (
          <>
            {status === "on" && (
              <>
                <DropdownMenuItem render={<a href={path} />}>
                  <ExternalLink aria-hidden size={16} strokeWidth={1.5} />
                  {t("Open page")}
                </DropdownMenuItem>
                <CopyItem text={`${location.origin}${path}`}>
                  {t("Copy link")}
                </CopyItem>
              </>
            )}
            <DropdownMenuItem onClick={() => onAction("edit")}>
              <Pencil aria-hidden size={16} strokeWidth={1.5} />
              {t("Change what it shows")}
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => onAction(status === "on" ? "off" : "on")}
            >
              {status === "on" ? (
                <EyeOff aria-hidden size={16} strokeWidth={1.5} />
              ) : (
                <Eye aria-hidden size={16} strokeWidth={1.5} />
              )}
              {status === "on" ? t("Turn off link") : t("Turn on link")}
            </DropdownMenuItem>
          </>
        )}
      </RowMenu>
    </li>
  );
}
