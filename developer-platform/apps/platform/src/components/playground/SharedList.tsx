"use client";

import { ROUTES } from "@repo/shared/content/links";
import { localized, useText } from "@repo/shared/content/text";
import { cn } from "@repo/shared/lib/utils";
import { may, organizationOf, viewerOf } from "@repo/shared/sim/organization";
import {
  FORMER_MEMBER,
  leftLinks,
  removedLinks,
} from "@repo/shared/sim/sample-links";
import type { DemoState, Share } from "@repo/shared/sim/store";
import { SAMPLE_PERSON } from "@repo/shared/sim/store";
import { updateDemo, useDemo } from "@repo/shared/sim/use-demo";
import { Button, ButtonLink } from "@repo/shared/ui/button";
import { Dialog } from "@repo/shared/ui/dialog";
import { DropdownMenuItem } from "@repo/shared/ui/dropdown-menu";
import { CircleAlert, ExternalLink, Eye, EyeOff, Pencil } from "lucide-react";
import { type ReactNode, useRef, useState } from "react";
import { LINKS } from "../terms";
import { sampleFor } from "./clips";
import { type LeftAction, LeftDialog } from "./LeftDialog";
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
import { RoleNote, useRoleStop } from "./Role";
import { Facts, sharedParts } from "./ShareFields";
import { sharePath, shownResults } from "./shares";
import { useGate } from "./use-gate";

type Filter = "all" | "on" | "off" | "review";
type Status = Exclude<Filter, "all"> | "removed";

const statusOf = (state: DemoState, { id, on }: Share): Status =>
  state.reported.includes(id) ? "review" : on ? "on" : "off";

/** Links of the sample person's that Runway took down. */
const removedOf = (state: DemoState) =>
  viewerOf(state).name === SAMPLE_PERSON
    ? removedLinks(state).filter(({ by }) => by === SAMPLE_PERSON)
    : [];
/** The same for people who left. Owners and admins can answer for them. */
const leftRemovedOf = (state: DemoState) =>
  may(viewerOf(state), "people")
    ? removedLinks(state).filter(({ by }) => by !== SAMPLE_PERSON)
    : [];
const leftOf = (state: DemoState) =>
  may(viewerOf(state), "people") ? leftLinks(state) : [];

/** Every link the person has made. */
export const SharedList = localized(function SharedList() {
  const { t, to } = useText();
  const state = useDemo();
  const logIn = useLogIn();
  const demo = useDemoState();
  const stop = useRoleStop("share");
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

  const some =
    state !== null &&
    state.shares.length + removedOf(state).length + leftOf(state).length > 0;
  const ready = some && !demo;
  const on = state
    ? state.shares.filter((share) => statusOf(state, share) === "on")
    : [];

  return (
    <ListPage
      about={t(
        "Links you've made to your results. Turning one off doesn't remove copies other people saved.",
      )}
      action={
        ready &&
        on.length > 0 && (
          <Button
            className="max-md:w-full"
            id="turn-all-off"
            onClick={() => setAsking(true)}
            size="lg"
            variant="secondary"
          >
            {t("Turn all off")}
          </Button>
        )
      }
      note={state && stop && <RoleNote id="share-role" reason={stop} />}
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
      ) : !some ? (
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
                setSaid(t("Your links are turned off."));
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
        description={
          stop
            ? t("These pages stop working for everyone right away.")
            : t(
                "These pages stop working for everyone right away. You can turn each one back on later, with the same address.",
              )
        }
        onClose={() => setAsking(false)}
        open={asking}
        returnTo={() =>
          document.getElementById("turn-all-off") ??
          document.getElementById("list-title")
        }
        title={t("Turn off your links?")}
      >
        <p className="text-text-secondary">
          {t(
            "This doesn't remove copies other people saved, and Runway may keep content that was public.",
          )}
        </p>
        <Facts rows={on.map(({ title }) => [title, t("On")])} />
        {state &&
          leftOf(state).some((link) => statusOf(state, link) === "on") && (
            <p className="text-text-secondary">
              {t("Links from people who left {organization} stay on.", {
                organization: organizationOf(state).name,
              })}
            </p>
          )}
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
  const stop = useRoleStop("share");
  const [filter, setFilter] = useState<Filter>("all");
  const [search, setSearch] = useState("");
  const field = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState<{ id: string; action: LinkAction } | null>(
    null,
  );
  const [reviewing, setReviewing] = useState(false);
  const query = search.trim();
  const matches = (share: Share, status: Status) =>
    (filter === "all" || status === filter) &&
    share.title.toLowerCase().includes(query.toLowerCase());
  const own = state.shares.filter((share) =>
    matches(share, statusOf(state, share)),
  );
  const removed = removedOf(state).filter((share) => matches(share, "removed"));
  const left = leftOf(state).filter((share) =>
    matches(share, statusOf(state, share)),
  );
  const leftRemoved = leftRemovedOf(state).filter((share) =>
    matches(share, "removed"),
  );
  const mine = own.length + removed.length;
  const others = left.length + leftRemoved.length;
  const found = mine + others;
  const [leaving, setLeaving] = useState<{
    id: string;
    action: LeftAction;
  } | null>(null);
  const former = leftOf(state).find(({ id }) => id === leaving?.id);
  const menuOf = (id: string) => () =>
    document
      .getElementById(`share-${id}`)
      ?.querySelector<HTMLElement>("[aria-haspopup]") ??
    document.getElementById("list-title");
  const edited = state.shares.find(({ id }) => id === open?.id);

  const removedRow = (share: ReturnType<typeof removedLinks>[number]) => (
    <Row
      key={share.id}
      leftBy={share.by === SAMPLE_PERSON ? undefined : share.by}
      share={share}
      status="removed"
      why={
        share.why === "claim"
          ? share.answered
            ? t("Counter-notice sent")
            : t("See the copyright claim")
          : share.answered
            ? t("Appeal received")
            : t("See why, or appeal")
      }
    />
  );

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
        found={
          found === 0
            ? t("No links")
            : count(found, "{count} link", "{count} links")
        }
        onFilter={setFilter}
        onSearch={setSearch}
        placeholder={t("Search links")}
        search={search}
        searchRef={field}
      />
      {found === 0 ? (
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
        <>
          {mine > 0 && (
            <Group title={t("Your links")}>
              {own.map((share) => (
                <Row
                  key={share.id}
                  onAction={(action) => {
                    onSaid("");
                    setOpen({ id: share.id, action });
                  }}
                  onReview={() => setReviewing(true)}
                  stopped={stop !== null}
                  share={share}
                  status={statusOf(state, share)}
                />
              ))}
              {removed.map(removedRow)}
            </Group>
          )}
          {others > 0 && (
            <Group
              title={t("From people who left {organization}", {
                organization: organizationOf(state).name,
              })}
            >
              {left.map((share) => (
                <Row
                  key={share.id}
                  leftBy={share.by ?? FORMER_MEMBER}
                  left={{
                    returns: share.returns,
                    onAction: (action) => {
                      onSaid("");
                      setLeaving({ id: share.id, action });
                    },
                  }}
                  onReview={() => setReviewing(true)}
                  stopped={stop !== null}
                  share={share}
                  status={statusOf(state, share)}
                />
              ))}
              {leftRemoved.map(removedRow)}
            </Group>
          )}
        </>
      )}
      {edited && open && (
        <LinkDialog
          action={open.action}
          onClose={() => setOpen(null)}
          onSaved={onSaid}
          returnTo={menuOf(edited.id)}
          share={edited}
        />
      )}
      {former && leaving && (
        <LeftDialog
          action={leaving.action}
          onClose={() => setLeaving(null)}
          onSaved={onSaid}
          returnTo={menuOf(former.id)}
          share={former}
          state={state}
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

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-3">
      <h2 className="font-medium">{title}</h2>
      <ul className="border-border-default border-t">{children}</ul>
    </section>
  );
}

function Row({
  share,
  status,
  why,
  left,
  leftBy,
  onAction,
  onReview,
  stopped = false,
}: {
  share: Share;
  status: Status;
  /** For a page that was taken down: what its decision says now. */
  why?: string;
  /** For a link from someone who left. */
  left?: { returns: boolean; onAction: (action: LeftAction) => void };
  /** Who shared it, if they left. */
  leftBy?: string;
  onAction?: (action: LinkAction) => void;
  onReview?: () => void;
  /** The person's role can't share. The page says why. Turning off still works. */
  stopped?: boolean;
}) {
  const text = useText();
  const { t, to, monthDay } = text;
  const { id, title, request, createdAt } = share;
  const results = shownResults(share);
  const removed = status === "removed";
  const path = to(sharePath(id));
  const decision = `${to(ROUTES.decision)}?page=${id}`;
  const words = {
    on: [t("On"), t("Anyone with the link")],
    off: [t("Off"), t("Link doesn't work")],
    review: [t("Under review"), t("Hidden while we check it")],
    removed: [t("Taken down"), why],
  }[status];
  const quiet = "text-secondary text-text-secondary";
  const date = t("Shared {date}", { date: monthDay(createdAt) });
  const off = stopped && {
    "aria-describedby": "share-role",
    disabled: true,
  };
  const shows = t("Shows {parts}", { parts: sharedParts(share, text).shown });
  return (
    <li className={ROW} id={`share-${id}`}>
      <Thumb
        second={results?.[1] && sampleFor(results[1].request)}
        still={
          removed ? undefined : sampleFor(results?.[0]?.request ?? request)
        }
      />
      <div className="min-w-0 flex-1">
        <h3 className="wrap-anywhere font-medium">
          {status === "on" || removed ? (
            <a
              className="text-text-primary no-underline after:absolute after:inset-0 hover:underline"
              href={removed ? decision : path}
            >
              {title}
            </a>
          ) : (
            title
          )}
        </h3>
        <p className="md:hidden">{words[0]}</p>
        <p className={cn(quiet, "lg:hidden")}>
          {leftBy
            ? t("{name}, {date}", { name: leftBy, date: monthDay(createdAt) })
            : date}
        </p>
        <p className={cn(quiet, "max-lg:hidden")}>
          {leftBy
            ? `${t("Shared by {name}.", { name: leftBy })} ${shows}`
            : shows}
        </p>
      </div>
      <p className="w-44 flex-none max-lg:hidden">{date}</p>
      <div className="w-44 flex-none max-md:hidden">
        <p>{words[0]}</p>
        <p className={quiet}>{words[1]}</p>
      </div>
      <RowMenu label={t("More for: {title}", { title })}>
        {removed ? (
          <DropdownMenuItem render={<a href={decision} />}>
            <CircleAlert aria-hidden size={16} strokeWidth={1.5} />
            {why}
          </DropdownMenuItem>
        ) : status === "review" ? (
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
            {onAction && (
              <DropdownMenuItem {...off} onClick={() => onAction("edit")}>
                <Pencil aria-hidden size={16} strokeWidth={1.5} />
                {t("Change what it shows")}
              </DropdownMenuItem>
            )}
            {left && !left.returns ? (
              <DropdownMenuItem onClick={() => left.onAction("why")}>
                <CircleAlert aria-hidden size={16} strokeWidth={1.5} />
                {t("Why it stays off")}
              </DropdownMenuItem>
            ) : (
              <DropdownMenuItem
                {...(status !== "on" && off)}
                onClick={() =>
                  (left?.onAction ?? onAction)?.(status === "on" ? "off" : "on")
                }
              >
                {status === "on" ? (
                  <EyeOff aria-hidden size={16} strokeWidth={1.5} />
                ) : (
                  <Eye aria-hidden size={16} strokeWidth={1.5} />
                )}
                {status === "on" ? t("Turn off link") : t("Turn on link")}
              </DropdownMenuItem>
            )}
          </>
        )}
      </RowMenu>
    </li>
  );
}
