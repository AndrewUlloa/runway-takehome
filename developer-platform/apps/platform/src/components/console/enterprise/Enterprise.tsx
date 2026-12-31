"use client";

import { ROUTES } from "@repo/shared/content/links";
import { localized, useText } from "@repo/shared/content/text";
import { ORGANIZATION } from "@repo/shared/sim/organization";
import type { DemoState } from "@repo/shared/sim/store";
import { Button, ButtonLink } from "@repo/shared/ui/button";
import { RefreshCw } from "lucide-react";
import { ExampleChooser } from "../ExampleChooser";
import { Loading, Message } from "../Message";
import { useWholeAccount } from "../use-account";
import { setQuery, useQuery } from "../use-query";
import { AskForm } from "./AskForm";
import { EXAMPLES, type Example, isExample } from "./examples";
import { Pilot } from "./Pilot";
import { DeveloperSetup, Setup } from "./Setup";
import { Signing } from "./Signing";

/** Asks about a contract. Each example, at `?example=`, is a later day on the
 * way to one. */
export const Enterprise = localized(function Enterprise() {
  const { t } = useText();
  const state = useWholeAccount();
  const chosen = useQuery().get("example");
  if (!state) return <Loading label={t("Loading your setup")} />;
  const id = isExample(chosen) ? chosen : "ask";
  return (
    <>
      <Examples id={id} />
      <Page id={id} key={id} state={state} />
    </>
  );
});

function Examples({ id }: { id: Example }) {
  const { t, day } = useText();
  const names: Record<Example, string> = {
    ask: t("Ask about Enterprise"),
    pilot: t("A pilot is running"),
    ending: t("The pilot ends soon"),
    used: t("Pilot credits are used up"),
    ended: t("The pilot has ended"),
    sign: t("Waiting for a signature"),
    signed: t("Everyone has signed"),
    active: t("The contract starts"),
    progress: t("Some steps are done"),
    done: t("Setup is finished"),
    developer: t("What a developer sees"),
    error: t("The page can't load"),
  };
  const date = EXAMPLES[id];
  return (
    <ExampleChooser
      hint={
        date === null
          ? t("Choose a later day to see what happens after you ask.")
          : `${t("The page as it looks on {date}.", { date: day(date, true) })} ${t("The contract and prices are made up.")}`
      }
      options={(Object.keys(EXAMPLES) as Example[]).map((value) => ({
        value,
        label: names[value],
      }))}
      value={id}
    />
  );
}

function Page({ id, state }: { id: Example; state: DemoState }) {
  switch (id) {
    case "ask":
      return <AskForm state={state} />;
    case "sign":
    case "signed":
      return <Signing signed={id === "signed"} />;
    case "active":
    case "progress":
    case "done":
      return <Setup example={id} />;
    case "developer":
      return <DeveloperSetup />;
    case "error":
      return <NotLoaded />;
    default:
      return <Pilot example={id} />;
  }
}

function NotLoaded() {
  const { t, to } = useText();
  return (
    <>
      <div className="console-head">
        <div>
          <h1>
            {t("Set up {organization} Enterprise", {
              organization: ORGANIZATION,
            })}
          </h1>
        </div>
      </div>
      <Message
        actions={
          <>
            <Button
              onClick={() => {
                setQuery({ example: "active" });
                document.getElementById("main")?.focus();
              }}
              size="lg"
              variant="primary"
            >
              <RefreshCw aria-hidden size={16} strokeWidth={1.5} />
              {t("Try again")}
            </Button>
            <ButtonLink href={to(ROUTES.status)} size="lg" variant="ghost">
              {t("View status")}
            </ButtonLink>
          </>
        }
        title={t("We couldn't load your setup")}
      >
        {t("Your contract and keys are not affected.")}{" "}
        {t(
          "If it happens again, check the status page or contact support with request {id}.",
          { id: "5d10-e8a2" },
        )}
      </Message>
    </>
  );
}
