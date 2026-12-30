"use client";

import { ROUTES } from "@repo/shared/content/links";
import { localized, useText } from "@repo/shared/content/text";
import { cn } from "@repo/shared/lib/utils";
import {
  claimBy,
  type GiftStatus,
  giftStatus,
  type SentGift,
} from "@repo/shared/sim/gifts";
import { useDemo } from "@repo/shared/sim/use-demo";
import { Button, ButtonLink } from "@repo/shared/ui/button";
import { DropdownMenuItem } from "@repo/shared/ui/dropdown-menu";
import { RefreshCw } from "lucide-react";
import { useState } from "react";
import { GiftDialog } from "./GiftDialog";
import { giftPath } from "./gifts";
import { useNow } from "./hooks";
import {
  CopyItem,
  Filters,
  ListMessage,
  ListPage,
  LoadingRows,
  leaveDemoState,
  ROW,
  RowMenu,
  Thumb,
  useDemoState,
} from "./List";
import { useLogIn } from "./log-in";
import { RoleNote, useRoleStop } from "./Role";
import { useGate } from "./use-gate";

type Filter = "all" | "waiting" | "claimed" | "returned";

/** Every gift the person has sent. It never says who claimed one. */
export const Gifts = localized(function Gifts() {
  const { t, count } = useText();
  const state = useDemo();
  const logIn = useLogIn();
  const demo = useDemoState();
  const stop = useRoleStop("gift");
  const heading = () => document.getElementById("list-title");
  const { gate, gateDialog } = useGate(heading);
  /** A gift to take back, or "new". */
  const [open, setOpen] = useState<string | null>(null);
  const [filter, setFilter] = useState<Filter>("all");
  const sent = state?.sentGifts ?? [];
  // A claim can come while the page is open.
  const now = useNow(
    sent.some((gift) => gift.outcome === "claimed" && !gift.takenBackAt),
  );
  const title = t("Gifts");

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
                        title: t("Sign up to send gifts"),
                        description: t(
                          "Gifts come from credits you buy. You can add them later.",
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
          title={t("Log in to see your gifts")}
        >
          {t("We save them to your account.")}
        </ListMessage>
        {gateDialog}
      </ListPage>
    );

  const give = (className?: string) => (
    <Button
      aria-describedby={stop ? "gift-role" : undefined}
      blocked={stop !== null}
      className={className}
      data-gift
      onClick={() => setOpen("new")}
      size="lg"
      variant="primary"
    >
      {t("Gift credits")}
    </Button>
  );
  const ready = state && !demo && sent.length > 0;
  const found = sent.filter((gift) => {
    const status = giftStatus(gift, now);
    return (
      filter === "all" ||
      filter === (status === "taken-back" ? "returned" : status)
    );
  });

  return (
    <ListPage
      about={t(
        "Credits you've sent from your purchased balance. We don't show who claimed them.",
      )}
      action={ready && give("max-md:w-full")}
      note={state && stop && <RoleNote id="gift-role" reason={stop} />}
      title={title}
    >
      {!state || demo === "loading" ? (
        <LoadingRows label={t("Loading your gifts")} />
      ) : demo === "error" ? (
        <ListMessage
          actions={
            <Button onClick={leaveDemoState} size="lg" variant="primary">
              {t("Try again")}
            </Button>
          }
          title={t("We couldn't load your gifts")}
        >
          {t("People can still claim the ones you've sent.")}
        </ListMessage>
      ) : sent.length === 0 ? (
        <ListMessage actions={give()} title={t("You haven't sent a gift")}>
          {t(
            "Give someone credits you've bought. They claim them with a link you send.",
          )}
        </ListMessage>
      ) : (
        <>
          <Filters
            filter={filter}
            filters={[
              { value: "all", label: t("All") },
              { value: "waiting", label: t("Not claimed") },
              { value: "claimed", label: t("Claimed") },
              { value: "returned", label: t("Returned") },
            ]}
            found={
              found.length === 0
                ? t("No gifts")
                : count(found.length, "{count} gift", "{count} gifts")
            }
            onFilter={setFilter}
          />
          {found.length === 0 ? (
            <ListMessage
              actions={
                <Button
                  onClick={() => {
                    setFilter("all");
                    heading()?.focus();
                  }}
                  size="lg"
                  variant="secondary"
                >
                  {t("Show all gifts")}
                </Button>
              }
              title={
                {
                  all: t("No gifts"),
                  waiting: t("No gifts are waiting"),
                  claimed: t("No gifts are claimed"),
                  returned: t("No gifts came back"),
                }[filter]
              }
            >
              {t("Your other gifts are under All.")}
            </ListMessage>
          ) : (
            <ul className="border-border-default border-t">
              {found.map((gift) => (
                <Row
                  gift={gift}
                  key={gift.code}
                  onTakeBack={() => setOpen(gift.code)}
                  stopped={stop !== null}
                  status={giftStatus(gift, now)}
                />
              ))}
            </ul>
          )}
        </>
      )}
      {open && (
        <GiftDialog
          code={open === "new" ? undefined : open}
          onClose={() => setOpen(null)}
          returnTo={() =>
            // A gift that was taken back has no menu, and may not be listed.
            document
              .getElementById(`gift-${open}`)
              ?.querySelector<HTMLElement>("button, h2[tabindex]") ??
            document.querySelector<HTMLElement>(
              open === "new" ? "[data-gift]" : "main [aria-pressed=true]",
            )
          }
        />
      )}
    </ListPage>
  );
});

function Row({
  gift,
  status,
  onTakeBack,
  stopped,
}: {
  gift: SentGift;
  status: GiftStatus;
  onTakeBack: () => void;
  /** The person's role can't take it back. The page says why. */
  stopped: boolean;
}) {
  const { t, to, credits, monthDay } = useText();
  const words = {
    waiting: [
      t("Not claimed"),
      t("Claim by {date}", { date: monthDay(claimBy(gift)) }),
    ],
    claimed: [t("Claimed"), t("Reward pending")],
    returned: [t("Returned"), t("Nobody claimed it")],
    "taken-back": [t("Taken back"), t("Credits returned")],
  }[status];
  const quiet = "text-secondary text-text-secondary";
  const amount = credits(gift.credits);
  return (
    <li className={ROW} id={`gift-${gift.code}`}>
      <Thumb icon="gift" />
      <div className="min-w-0 flex-1">
        <h2
          className="font-medium"
          tabIndex={status === "waiting" ? undefined : -1}
        >
          {amount}
        </h2>
        <p className={cn(quiet, "wrap-anywhere max-md:hidden")}>
          {gift.note || t("No note")}
        </p>
        <p className="md:hidden">{words[0]}</p>
        <p className={cn(quiet, "md:hidden")}>{words[1]}</p>
      </div>
      <p className="w-44 flex-none max-lg:hidden">
        {t("Created {date}", { date: monthDay(gift.createdAt) })}
      </p>
      <div className="w-44 flex-none max-md:hidden">
        <p>{words[0]}</p>
        <p className={quiet}>{words[1]}</p>
      </div>
      {status === "waiting" ? (
        <RowMenu
          label={t("More actions for {credits} gift, {date}", {
            credits: amount,
            date: monthDay(gift.createdAt),
          })}
        >
          <CopyItem text={`${location.origin}${to(giftPath(gift.code))}`}>
            {t("Copy link")}
          </CopyItem>
          <DropdownMenuItem
            aria-describedby={stopped ? "gift-role" : undefined}
            disabled={stopped}
            onClick={onTakeBack}
          >
            <RefreshCw aria-hidden size={16} strokeWidth={1.5} />
            {t("Take back gift")}
          </DropdownMenuItem>
        </RowMenu>
      ) : (
        <span className="size-8 flex-none max-md:hidden" />
      )}
    </li>
  );
}
