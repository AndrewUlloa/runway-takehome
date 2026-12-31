"use client";

import { CopyButton } from "@repo/shared/CopyButton";
import { ROUTES } from "@repo/shared/content/links";
import { localized, useText } from "@repo/shared/content/text";
import { may, viewerOf } from "@repo/shared/sim/organization";
import { CLAIMED, removedLinks } from "@repo/shared/sim/sample-links";
import { updateDemo, useDemo } from "@repo/shared/sim/use-demo";
import { Button, ButtonLink } from "@repo/shared/ui/button";
import { Dialog } from "@repo/shared/ui/dialog";
import { type ReactNode, useRef, useState } from "react";
import { ExampleChooser } from "../console/ExampleChooser";
import { Loading } from "../console/Message";
import { useQuery } from "../console/use-query";
import { LINKS } from "../terms";
import { AppealDialog, CounterNoticeDialog } from "./AnswerDialogs";
import { useRequest } from "./hooks";
import { ListPage } from "./List";
import { CLAIM, CLAIMANT, REPORT } from "./ReportDialog";
import { RoleNote } from "./Role";
import { Facts, Outcome } from "./ShareFields";
import { RESTORED, RESTORED_CLAIM, sharePath } from "./shares";

const APPEAL = "58213";
const CLAIMED_BY = "Harbor Films";

const EXAMPLES = [
  "removed",
  "restored",
  "stays",
  "claim",
  "claim-restored",
  "claim-stays",
  "report-removed",
  "report-stays",
  "second-removed",
  "second-stays",
] as const;
type Example = (typeof EXAMPLES)[number];
type Open = "appeal" | "counter-notice" | "claim" | "case" | null;

interface View {
  title: string;
  about: string;
  more?: ReactNode;
  facts?: string[][];
  actions?: ReactNode;
}

/** What Runway decided about a shared page, for the person who shared it or
 * the person who reported it. `?page=` is a page from the Shared list, and
 * `?example=` picks a decision that this demo can't reach by itself. */
export const Decision = localized(function Decision() {
  const query = useQuery();
  const state = useDemo();
  const chosen = query.get("example");
  const example = EXAMPLES.find((one) => one === chosen) ?? "removed";
  if (!state) return <Loading />;
  const own = removedLinks(state).find(({ id }) => id === query.get("page"));
  const viewer = viewerOf(state);
  return own ? (
    <DecisionPage
      answerable={viewer.name === own.by || may(viewer, "people")}
      answered={own.answered}
      example={own.why === "claim" ? "claim" : "removed"}
      key={own.id}
      page={own}
      sharer={viewer.name === own.by ? undefined : own.by}
    />
  ) : (
    <DecisionPage example={example} key="example" />
  );
});

function DecisionPage({
  example,
  page,
  answered = false,
  answerable = true,
  sharer = "",
}: {
  example: Example;
  /** The visitor's own page. Without it, this is an example. */
  page?: { id: string; title: string };
  answered?: boolean;
  /** Whoever shared a page can answer, whatever their role is now. So can
   * owners and admins. In an example, that is the visitor. */
  answerable?: boolean;
  /** Who shared it, if that is someone else. */
  sharer?: string;
}) {
  const { t, to } = useText();
  const [open, setOpen] = useState<Open>(null);
  /** In an example, this lasts until another one is chosen. A `key` would build
   * the picker again, and focus would leave it. */
  const [sent, setSent] = useState(answered);
  const [last, setLast] = useState(example);
  if (last !== example) {
    setLast(example);
    setSent(false);
  }
  const opener = useRef<HTMLElement | null>(null);
  const claimed = example.startsWith("claim");
  const { id, title } =
    page ??
    // A page that is back has to open, so it isn't the one in the Shared list.
    (example === "claim-restored"
      ? RESTORED_CLAIM
      : claimed
        ? CLAIMED
        : RESTORED);
  const named = { title };
  const heading = () => document.getElementById("list-title");

  const show = (next: Open) => {
    opener.current = document.activeElement as HTMLElement | null;
    setOpen(next);
  };
  const finish = () => {
    if (page)
      updateDemo((state) => ({
        ...state,
        answered: [...new Set([...state.answered, page.id])],
      }));
    // Its button goes away with the answer.
    opener.current = null;
    setSent(true);
    setOpen(null);
  };
  const returnTo = () => opener.current ?? heading();

  const button = (
    label: string,
    onClick: () => void,
    variant: "primary" | "secondary" = "secondary",
  ) => (
    <Button onClick={onClick} size="lg" variant={variant}>
      {label}
    </Button>
  );
  const policy = (
    <ButtonLink
      href={LINKS.usage}
      rel="noreferrer"
      size="lg"
      target="_blank"
      variant="secondary"
    >
      {t("Read the policy")}
      <span className="visually-hidden"> {t("(opens in a new tab)")}</span>
    </ButtonLink>
  );
  const copy = (
    <CopyButton
      label={t("Copy link")}
      size="lg"
      text={`${location.origin}${to(sharePath(id))}`}
      variant="secondary"
    >
      {t("Copy link")}
    </CopyButton>
  );
  const options = t(
    "Example: If you're in the EU, you may be able to use an independent dispute body or go to court.",
  );
  const caseOf = (number: string) => [[t("Case"), number]];
  const claim = [
    [t("Claimed by"), CLAIMED_BY],
    [t("Work"), CLAIMANT.work],
  ];
  const viewCase = button(t("View case"), () => show("case"), "primary");

  const views: Record<Example, () => View> = {
    removed: () =>
      sent
        ? {
            title: t("We received your appeal"),
            about: t(
              "The page stays down while someone who wasn't part of the first decision reviews it. We'll email you the result.",
            ),
            facts: [[t("Page"), title], ...caseOf(APPEAL)],
          }
        : {
            title: sharer
              ? t("We removed {name}'s shared page", { name: sharer })
              : t("We removed your shared page"),
            about: t(
              "“{title}” broke the Usage Policy on real people without consent. A person made this decision.",
              named,
            ),
            actions: (
              <>
                {policy}
                <Button
                  aria-describedby={answerable ? undefined : "answer-role"}
                  blocked={!answerable}
                  onClick={() => show("appeal")}
                  size="lg"
                  variant="primary"
                >
                  {t("Appeal")}
                </Button>
              </>
            ),
          },
    restored: () => ({
      title: t("Your page is back"),
      about: t(
        "We looked again and the page follows the policy. The link works, with the same address.",
      ),
      actions: (
        <>
          {copy}
          <ButtonLink href={to(sharePath(id))} size="lg" variant="primary">
            {t("Open page")}
          </ButtonLink>
        </>
      ),
    }),
    stays: () => ({
      title: t("Your page stays removed"),
      about: t(
        "We looked again and still think it breaks the Usage Policy on real people without consent.",
      ),
      more: options,
      actions: policy,
    }),
    claim: () =>
      sent
        ? {
            title: t("We sent your counter-notice"),
            about: t(
              "Under US law, we restore the page 10 to 14 business days after we get your counter-notice, unless the person who made the claim tells us they've gone to court.",
            ),
            facts: [[t("Page"), title], ...caseOf(CLAIM)],
          }
        : {
            title: t("Someone claimed copyright"),
            about: t(
              "We took “{title}” down because of a legal claim. If you think it's a mistake, you can send a counter-notice.",
              named,
            ),
            facts: claim,
            actions: (
              <>
                {button(t("View claim"), () => show("claim"))}
                <Button
                  aria-describedby={answerable ? undefined : "answer-role"}
                  blocked={!answerable}
                  onClick={() => show("counter-notice")}
                  size="lg"
                  variant="primary"
                >
                  {t("Send counter-notice")}
                </Button>
              </>
            ),
          },
    "claim-restored": () => ({
      title: t("Update on your counter-notice"),
      about: t(
        "The page is back at the same address. The person who made the claim didn't tell us they'd gone to court.",
      ),
      actions: (
        <>
          {copy}
          {viewCase}
        </>
      ),
    }),
    "claim-stays": () => ({
      title: t("Update on your counter-notice"),
      about: t(
        "The page stays removed. The person who made the claim told us they've gone to court.",
      ),
      more: t("You may want to get legal advice."),
      actions: viewCase,
    }),
    "report-removed": () => ({
      title: t("We removed the page"),
      about: t("Thank you for telling us. The link no longer works."),
      facts: caseOf(REPORT),
    }),
    "report-stays": () =>
      sent
        ? {
            title: t("We're looking again"),
            about: t(
              "A different person will review it. This is the last review. We'll email you the result.",
            ),
            facts: caseOf(REPORT),
          }
        : {
            title: t("We didn't remove the page"),
            about: t(
              "We reviewed it and it follows the Usage Policy. If you disagree, ask for another review.",
            ),
            more: options,
            facts: caseOf(REPORT),
            actions: (
              <AskAgain
                onSent={() => {
                  setSent(true);
                  heading()?.focus();
                }}
              />
            ),
          },
    "second-removed": () => ({
      title: t("We removed the page"),
      about: t(
        "We reviewed your report again and removed the page. The link no longer works.",
      ),
      facts: caseOf(REPORT),
    }),
    "second-stays": () => ({
      title: t("The page stays up"),
      about: t(
        "We reviewed your report again. The page doesn't break the Usage Policy. Its public link still works.",
      ),
      more: options,
      facts: caseOf(REPORT),
    }),
  };
  const view = views[example]();

  const names: Record<Example, string> = {
    removed: t("Your page: removed"),
    restored: t("Your appeal: page is back"),
    stays: t("Your appeal: page stays removed"),
    claim: t("Your page: copyright claim"),
    "claim-restored": t("Counter-notice: page is back"),
    "claim-stays": t("Counter-notice: stays removed"),
    "report-removed": t("Your report: page removed"),
    "report-stays": t("Your report: page stays up"),
    "second-removed": t("Second review: page removed"),
    "second-stays": t("Second review: page stays up"),
  };

  return (
    <ListPage about={view.about} title={view.title}>
      <div className="grid max-w-140 gap-6">
        {!answerable && !sent && (
          <RoleNote
            id="answer-role"
            reason={t(
              "{name} shared this page. Only they, an owner or an admin can answer this decision.",
              { name: sharer },
            )}
          />
        )}
        {view.more && <p className="text-text-secondary">{view.more}</p>}
        {view.facts && <Facts rows={view.facts} />}
        {view.actions && (
          <div className="flex flex-wrap gap-2 *:whitespace-nowrap max-md:*:flex-1">
            {view.actions}
          </div>
        )}
        {page ? (
          <p>
            <a href={to(ROUTES.shared)}>{t("Back to Shared")}</a>
          </p>
        ) : (
          <ExampleChooser
            hint={t(
              "The pages, people and decisions are made up. Nothing is sent.",
            )}
            options={EXAMPLES.map((value) => ({ value, label: names[value] }))}
            value={example}
          />
        )}
      </div>
      {open === "appeal" && (
        <AppealDialog
          onClose={() => setOpen(null)}
          onSent={finish}
          returnTo={returnTo}
          title={title}
        />
      )}
      {open === "counter-notice" && (
        <CounterNoticeDialog
          address={to(sharePath(id))}
          onClose={() => setOpen(null)}
          onSent={finish}
          returnTo={returnTo}
          title={title}
        />
      )}
      <Dialog
        actions={
          <Button
            data-autofocus
            onClick={() => setOpen(null)}
            size="lg"
            variant="primary"
          >
            {t("Done")}
          </Button>
        }
        description={
          open === "case"
            ? undefined
            : t("This is what the person who made the claim sent us.")
        }
        onClose={() => setOpen(null)}
        open={open === "claim" || open === "case"}
        returnTo={returnTo}
        title={
          open === "case" ? t("Case {id}", { id: CLAIM }) : t("Copyright claim")
        }
      >
        <Facts
          rows={[
            [t("Page"), title],
            [t("Page address"), to(sharePath(id))],
            ...claim,
            ...(open === "case"
              ? [
                  [t("Your answer"), t("Counter-notice sent")],
                  [
                    t("Result"),
                    example === "claim-stays"
                      ? t("Page stays removed")
                      : t("Page restored"),
                  ],
                ]
              : [
                  [t("Where we can see it"), CLAIMANT.place],
                  [t("Full name"), CLAIMANT.name],
                  [t("Address"), CLAIMANT.address],
                  [t("Phone"), CLAIMANT.phone],
                  [t("Email"), CLAIMANT.email],
                ]),
          ]}
        />
      </Dialog>
    </ListPage>
  );
}

/** Asks for a second review of a report. */
function AskAgain({ onSent }: { onSent: () => void }) {
  const { t } = useText();
  const { send, working, failed } = useRequest();
  return (
    <div className="grid gap-3">
      <Outcome
        failed={
          failed && t("We couldn't send your request. The page is still up.")
        }
        working={working && t("Sending request")}
      />
      <Button
        blocked={working}
        className="md:justify-self-start"
        onClick={() => send(onSent)}
        size="lg"
        variant="secondary"
      >
        {working
          ? t("Sending request")
          : failed
            ? t("Try again")
            : t("Ask for another review")}
      </Button>
    </div>
  );
}
