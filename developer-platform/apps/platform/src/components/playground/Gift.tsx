"use client";

import { CopyButton } from "@repo/shared/CopyButton";
import { ROUTES } from "@repo/shared/content/links";
import { localized, useText } from "@repo/shared/content/text";
import { cn } from "@repo/shared/lib/utils";
import { giftStatus } from "@repo/shared/sim/gifts";
import {
  isTeam,
  may,
  organizationOf,
  ownerOf,
  reopenUntil,
  viewerOf,
} from "@repo/shared/sim/organization";
import { updateDemo, useDemo } from "@repo/shared/sim/use-demo";
import { Button, ButtonLink } from "@repo/shared/ui/button";
import { useEffect, useRef, useState } from "react";
import { PolicyText } from "../terms";
import { STILLS } from "./clips";
import { GiftDialog } from "./GiftDialog";
import { GIFT, giftPath } from "./gifts";
import { useRequest } from "./hooks";
import { RoleNote, useRoleStop } from "./Role";
import { Outcome } from "./ShareFields";
import { useGate } from "./use-gate";
import { PANE_BAR } from "./ViewTabs";

const CLAIM_DAYS = 30;
const DAY = 24 * 60 * 60 * 1000;

export const Gift = localized(function Gift({ code }: { code: string }) {
  const text = useText();
  const { t, to, credits, day } = text;
  const state = useDemo();
  const giftStop = useRoleStop("gift");
  const { gate, gateDialog } = useGate();
  const [claimedHere, setClaimedHere] = useState<"new" | "existing">();
  const [takingBack, setTakingBack] = useState(false);
  const { send, working, failed } = useRequest(true);
  /** Signed up on this page, even if the first try to claim failed. */
  const signedUp = useRef(false);
  const title = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (claimedHere) title.current?.focus();
  }, [claimedHere]);

  const amount = credits(GIFT.credits);
  const taken = state?.gifts[code] !== undefined;
  const now = Date.now();
  const own = state?.sentGifts.find(
    (gift) => gift.code === code && giftStatus(gift, now) === "waiting",
  );

  const claim = () => {
    if (working) return;
    if (!state?.account) signedUp.current = true;
    gate(
      {
        signUp: {
          title: t("Sign up to claim {credits}", { credits: amount }),
          description: t("They go into your new account's balance."),
        },
        terms: t("Before you claim"),
      },
      () => {
        send(() => {
          updateDemo((current) => ({
            ...current,
            gifts: { ...current.gifts, [code]: GIFT.credits },
          }));
          setClaimedHere(signedUp.current ? "new" : "existing");
        });
      },
    );
  };

  const heading =
    "text-balance font-medium text-heading-3 tracking-heading outline-none md:text-heading-1 xl:text-display-2";
  const facts = [
    {
      title: state
        ? t("Claim by {date}", {
            date: day(Date.now() + CLAIM_DAYS * DAY, true),
          })
        : t("Claim within {count} days", { count: String(CLAIM_DAYS) }),
      text: (
        <PolicyText
          links={["terms"]}
          text={t(
            "You'll agree to the [Terms of Use] first. {name} can take the gift back until you claim it. After that, these credits never expire.",
            { name: GIFT.firstName },
          )}
        />
      ),
    },
    {
      title: t("Use them anywhere"),
      text: t(
        "They work in the playground and the API, on any model. They can't be exchanged for cash, except where the law requires it.",
      ),
    },
    {
      title: t("{name} may earn credits too", { name: GIFT.firstName }),
      text: t(
        "They get {count} promotional credits if you sign up and later buy credits.",
        {
          count: String(GIFT.reward),
        },
      ),
    },
  ];

  const done = claimedHere || (taken && code === GIFT.code);
  // Credits would go into an account that can't use them.
  const organization = state?.account ? organizationOf(state) : null;
  const closed = organization?.closed;
  const reopens = closed ? reopenUntil(closed) : 0;
  const reopenable = reopens > now;
  const reopener = state && reopenable && may(viewerOf(state), "organization");
  const closedText = () => {
    if (!state || !organization) return null;
    const team = isTeam(state);
    const { name } = organization;
    const title = team
      ? t("{organization} is closed", { organization: name })
      : t("Your account is closed");
    const until = Math.min(reopens, now + CLAIM_DAYS * DAY);
    return (
      <div className="grid gap-1" id="gift-closed">
        <p className="font-medium">{title}</p>
        <p className="text-text-secondary">
          {!reopenable
            ? t(
                "It can't be reopened anymore. Claim this gift with another account.",
              )
            : reopener
              ? t("Reopen it to claim this gift by {date}.", {
                  date: day(until, true),
                })
              : t(
                  "{name} can reopen it. Then you can claim this gift until {date}.",
                  { name: ownerOf(state).name, date: day(until, true) },
                )}
        </p>
      </div>
    );
  };
  const reopenLink = reopener && (
    <ButtonLink
      aria-describedby="gift-closed"
      href={to(ROUTES.organization)}
      size="lg"
      variant="primary"
    >
      {isTeam(state)
        ? t("Reopen {organization}", { organization: organization?.name ?? "" })
        : t("Reopen account")}
    </ButtonLink>
  );
  const claims = closed ? (
    reopenLink
  ) : (
    <>
      {working && (
        <p className="w-full text-secondary text-text-secondary">
          {t(
            "If you leave this page, we'll keep going. Your balance shows the result.",
          )}
        </p>
      )}
      <Outcome
        failed={
          failed &&
          t(
            "We couldn't claim the gift. The {credits} are still waiting for you.",
            { credits: amount },
          )
        }
        working={working && t("Claiming gift")}
      />
      <Button blocked={working} onClick={claim} size="lg" variant="primary">
        {working
          ? t("Claiming gift")
          : failed
            ? t("Try again")
            : state?.account
              ? t("Claim {credits}", { credits: amount })
              : t("Sign up and claim")}
      </Button>
      {!state?.account && (
        <ButtonLink
          href={`${to(ROUTES.logIn)}?next=${encodeURIComponent(to(`/gift/${code}`))}`}
          size="lg"
          variant="secondary"
        >
          {t("Log in and claim")}
        </ButtonLink>
      )}
    </>
  );

  const body = () => {
    if (done) {
      return (
        <div className="grid justify-items-start gap-2">
          <h1 className={heading} ref={title} tabIndex={-1}>
            {t("{credits} added", { credits: amount })}
          </h1>
          <p className="text-text-secondary">
            {t("The gift is in your balance for the API and the playground.")}{" "}
            {claimedHere === "existing" &&
              t(
                "{name} doesn't get a reward, because you already had an account.",
                { name: GIFT.firstName },
              )}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <ButtonLink
              href={to(ROUTES.playground)}
              size="lg"
              variant="primary"
            >
              {t("Open the playground")}
            </ButtonLink>
            <ButtonLink href={to(ROUTES.credits)} size="lg" variant="secondary">
              {t("See your balance")}
            </ButtonLink>
          </div>
        </div>
      );
    }
    if (own)
      return (
        <div className="grid justify-items-start gap-2">
          <h1 className={heading} ref={title} tabIndex={-1}>
            {t("You sent this gift")}
          </h1>
          <p className="text-text-secondary">
            {t(
              "You can't claim your own gift. Send the link to someone else, or take the credits back.",
            )}
          </p>
          {giftStop && <RoleNote id="gift-role" reason={giftStop} />}
          <div className="mt-6 flex flex-wrap gap-2">
            <Button
              aria-describedby={giftStop ? "gift-role" : undefined}
              blocked={giftStop !== null}
              onClick={() => setTakingBack(true)}
              size="lg"
              variant="secondary"
            >
              {t("Take back gift")}
            </Button>
            <CopyButton
              label={t("Copy link")}
              size="lg"
              text={`${location.origin}${to(giftPath(code))}`}
              variant="primary"
            >
              {t("Copy link")}
            </CopyButton>
          </div>
        </div>
      );
    if (code !== GIFT.code) {
      return (
        <div className="grid justify-items-start gap-2">
          <h1 className={heading} ref={title} tabIndex={-1}>
            {t("This gift isn't available")}
          </h1>
          <p className="text-text-secondary">
            {t(
              "It may be claimed already, canceled or past its date. New accounts still get {count} trial credits.",
              { count: "100" },
            )}
          </p>
          <ButtonLink
            className="mt-6"
            href={to(state?.account ? ROUTES.playground : ROUTES.signUp)}
            size="lg"
            variant="primary"
          >
            {state?.account ? t("Open the playground") : t("Sign up")}
          </ButtonLink>
        </div>
      );
    }
    return (
      <div className="grid gap-6 md:gap-8">
        <div className="grid gap-2 xl:text-title">
          <p className="text-text-secondary">
            {t("From {name}", { name: GIFT.from })}
          </p>
          <h1 className={`${heading} text-balance`}>
            {t("{credits} to make something", { credits: amount })}
          </h1>
          <p className="text-text-secondary">
            <q>{t(GIFT.note)}</q>
          </p>
        </div>
        {closed && closedText()}
        {claims && (
          <div className="flex flex-wrap gap-2 max-md:hidden">{claims}</div>
        )}
        <dl className="grid gap-4">
          {facts.map(({ title, text }) => (
            <div key={title}>
              <dt className="font-medium">{title}</dt>
              <dd className="text-text-secondary">{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    );
  };

  return (
    <div className="grid h-full content-start max-md:min-h-[calc(100dvh-var(--header))] max-md:grid-rows-[auto_1fr_auto] md:max-lg:overflow-y-auto lg:grid-cols-[minmax(0,1fr)_minmax(0,0.93fr)] lg:content-stretch">
      <div className="max-lg:p-(--space-panel-padding) lg:order-last lg:min-h-0">
        <img
          alt={t(STILLS.aquarium.alt)}
          className="aspect-video w-full object-cover object-[62%_50%] max-lg:rounded-xl lg:aspect-auto lg:h-full lg:rounded-e-3xl"
          height={STILLS.aquarium.height}
          src={STILLS.aquarium.src}
          width={STILLS.aquarium.width}
        />
      </div>
      <div className="flex min-h-0 lg:overflow-y-auto">
        <div className="w-full max-w-[560px] md:my-auto md:max-lg:max-w-none xl:ps-12 px-(--space-gutter) py-(--space-page-block) max-lg:px-(--space-panel-padding) max-lg:pt-2">
          {body()}
        </div>
      </div>
      {code === GIFT.code && !done && claims && (
        <div className={cn(PANE_BAR, "gap-2 md:hidden")}>{claims}</div>
      )}
      {gateDialog}
      {takingBack && (
        <GiftDialog
          code={code}
          onClose={() => setTakingBack(false)}
          returnTo={() => title.current}
        />
      )}
    </div>
  );
});
