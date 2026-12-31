"use client";

import { localized, useText } from "@repo/shared/content/text";
import {
  COMMITMENT,
  CONTRACT_PROJECTS,
  contractOf,
  EXAMPLES,
  type ExampleId,
  invoicesOf,
  isExample,
  NOTICE_BY,
  RATE,
  RENEWS,
  YEAR_ENDS,
  YEAR_STARTS,
} from "@repo/shared/sim/contract";
import { may, ORGANIZATION, viewerOf } from "@repo/shared/sim/organization";
import { FIRST_PROJECT } from "@repo/shared/sim/projects";
import type { DemoState } from "@repo/shared/sim/store";
import { Badge } from "@repo/shared/ui/badge";
import { Button } from "@repo/shared/ui/button";
import { Clock, Download } from "lucide-react";
import { useRef, useState } from "react";
import { useOnline } from "../../playground/hooks";
import { ExampleChooser } from "../ExampleChooser";
import { Loading } from "../Message";
import { Offline } from "../Offline";
import { RoleNote } from "../RoleNote";
import { Stat } from "../Stat";
import { seenProjects } from "../team/roles";
import { useWholeAccount } from "../use-account";
import { useQuery } from "../use-query";
import {
  type Changes,
  ContractDialog,
  type ContractStep,
} from "./ContractDialog";
import { ContractNotice } from "./ContractNotice";
import { downloadContract, downloadInvoice } from "./files";

const FIRST: ExampleId = "contract";
const icon = { "aria-hidden": true, size: 16, strokeWidth: 1.5 } as const;

/** Billing for an organization that pays by contract. Each example, at
 * `?example=`, is a day in the same contract year. */
export const Contract = localized(function Contract() {
  const { t } = useText();
  const account = useWholeAccount();
  const chosen = useQuery().get("example");
  if (!account) return <Loading label={t("Loading your contract")} />;
  const id = isExample(chosen) ? chosen : FIRST;
  return (
    <>
      <Examples id={id} />
      <Page id={id} key={id} state={account} />
    </>
  );
});

function Examples({ id }: { id: ExampleId }) {
  const { t, day } = useText();
  const names: Record<ExampleId, string> = {
    contract: t("Nothing to do"),
    due: t("An invoice is due"),
    overdue: t("An invoice is overdue"),
    final: t("Final notice"),
    suspended: t("Access is suspended"),
    restored: t("Access is back"),
    used75: t("75% is used"),
    used90: t("90% is used"),
    unused: t("Credits may go unused"),
    capped: t("A hard cap is reached"),
    over: t("All credits are used"),
    notice: t("7 days to give notice"),
    ending: t("Notice has arrived"),
    renewing: t("The notice date has passed"),
    ended: t("The contract has ended"),
  };
  const options = (Object.keys(EXAMPLES) as ExampleId[]).map((value) => ({
    value,
    label: names[value],
  }));
  return (
    <ExampleChooser
      hint={`${t("The page as it looks on {date}.", { date: day(EXAMPLES[id].day, true) })} ${t("The contract, invoices and prices are made up.")}`}
      options={options}
      value={id}
    />
  );
}

function Page({ id, state }: { id: ExampleId; state: DemoState }) {
  const text = useText();
  const {
    t,
    number,
    credits,
    dollars,
    day,
    shortDay,
    month,
    monthDay,
    percent,
  } = text;
  const online = useOnline();
  const viewer = viewerOf(state);
  const allowed = may(viewer, "credits");
  /** Someone with a few projects sees only those here, as on Overview. */
  const seen = new Set<string>(
    seenProjects(state).map(({ id, name }) =>
      id === FIRST_PROJECT ? CONTRACT_PROJECTS[0] : name,
    ),
  );
  const all = viewer.projects === null;
  const contract = contractOf(id);
  const { total, extra, used, runsOut, expected, invoice } = contract;
  const [changes, setChanges] = useState<Changes>({
    cap: id === "capped" ? COMMITMENT : null,
    contact: "accounts@northlight.example",
    paid: null,
    dispute: null,
    noticeSent: false,
  });
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<ContractStep>("cap");
  const [visit, setVisit] = useState(0);
  const [saved, setSaved] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const opener = useRef("");
  const notice = useRef<HTMLElement>(null);
  /** Set when the dialog changed the notice, which then takes focus. */
  const changed = useRef(false);

  const show = (from: string, next: ContractStep) => {
    opener.current = from;
    changed.current = false;
    setSaved(false);
    setVisit((current) => current + 1);
    setStep(next);
    setOpen(true);
  };
  const { cap } = changes;
  const stopped = cap !== null && total >= cap;
  const ended = id === "ended";
  const leaving = ended || id === "ending";
  const share = total / COMMITMENT;
  const shareText = percent(Math.floor(share * 100) / 100);
  const until = extra
    ? t("{share}, {count} credits over", {
        share: shareText,
        count: number(extra),
      })
    : shareText;

  // What extra use costs is on the invoices, so only some roles see it.
  const note =
    !allowed && extra
      ? t("Of {count}.", { count: number(COMMITMENT) })
      : ended
        ? t("Final total. {count} over, {cost} extra", {
            count: number(extra),
            cost: dollars(extra * RATE),
          })
        : id === "suspended"
          ? `${t("Of {count}.", { count: number(COMMITMENT) })} ${t("Nothing is used while access is off")}`
          : extra
            ? t("{count} over, {cost} extra so far", {
                count: number(extra),
                cost: dollars(extra * RATE),
              })
            : stopped
              ? `${t("Of {count}.", { count: number(COMMITMENT) })} ${t("Your hard cap is on")}`
              : `${t("Of {count}.", { count: number(COMMITMENT) })} ${
                  runsOut
                    ? t("On track to use them all around {date}", {
                        date: monthDay(runsOut),
                      })
                    : total < COMMITMENT
                      ? t("On track for {count} by {date}", {
                          count: number(expected),
                          date: monthDay(YEAR_ENDS),
                        })
                      : ""
                }`;

  const row = (
    rowId: string,
    title: string,
    body: string,
    action?: { step: ContractStep; label: string; more: string },
  ) => (
    <li>
      <div>
        <p className="font-medium">{title}</p>
        <p className="row-body">{body}</p>
      </div>
      {action && allowed && (
        <Button
          aria-label={action.more}
          blocked={!online}
          id={rowId}
          onClick={() => show(rowId, action.step)}
          size="page"
          variant="secondary"
        >
          {action.label}
        </Button>
      )}
    </li>
  );

  const invoices = invoicesOf(contract).map((one) => {
    const { part, extraIn, due } = one;
    const mine = invoice === "open" && part === 3;
    const late = due !== null && due < contract.day;
    return {
      ...one,
      what: extraIn
        ? t("Extra use, {month}", { month: month(extraIn) })
        : t("Contract, {part} of 4", { part: String(part) }),
      status:
        due === null
          ? ({ tone: "success", label: t("Paid") } as const)
          : mine && changes.paid !== null
            ? ({ tone: "info", label: t("On its way") } as const)
            : mine && changes.dispute
              ? ({
                  tone: late ? "danger" : "info",
                  label: changes.dispute.agreed
                    ? late
                      ? t("Part overdue")
                      : t("Part due")
                    : t("Being checked"),
                } as const)
              : late
                ? ({ tone: "danger", label: t("Overdue") } as const)
                : ({
                    tone: "info",
                    label: t("Due {date}", { date: shortDay(due) }),
                  } as const),
    };
  });
  const badge = ({ tone, label }: (typeof invoices)[number]["status"]) => (
    <Badge Icon={tone === "info" ? Clock : undefined} plain tone={tone}>
      {label}
    </Badge>
  );

  return (
    <>
      {!dismissed && (
        <ContractNotice
          allowed={allowed}
          changes={changes}
          contract={contract}
          id={id}
          onDismiss={() => {
            setDismissed(true);
            title.current?.focus();
          }}
          online={online}
          ref={notice}
          show={show}
        />
      )}
      <Offline>
        {t("You can't change anything until you're connected again.")}
      </Offline>
      <div className="console-head">
        <div>
          <h1 ref={title} tabIndex={-1}>
            {t("Billing")}
          </h1>
          <p>
            {t("{organization} pays by contract.", {
              organization: ORGANIZATION,
            })}{" "}
            {t("Contract owner: {name}.", { name: "Dana Wells" })}
          </p>
          <RoleNote ability="credits" state={state}>
            {(people) =>
              t(
                "Your role can't change the contract or see invoices. {people} can.",
                { people },
              )
            }
          </RoleNote>
        </div>
        {allowed && (
          <Button
            blocked={!online}
            className="max-md:w-full"
            onClick={() => downloadContract(text)}
            size="page"
            variant="secondary"
          >
            <Download {...icon} />
            {t("Download contract")}
          </Button>
        )}
      </div>
      <p className="visually-hidden" role="status">
        {saved ? t("Saved") : ""}
      </p>
      <div className="contract-summary">
        <div className="contract-use">
          <Stat
            label={t("Committed credits used")}
            large
            note={note}
            value={number(total)}
          />
          <div
            className="meter"
            data-tone={
              stopped
                ? "danger"
                : share >= 0.9 && !ended
                  ? "warning"
                  : undefined
            }
          >
            <p>
              <span>{t("Commitment")}</span>
              <span>{shareText}</span>
            </p>
            {/* biome-ignore lint/a11y/useSemanticElements: browsers draw their own meter, each in its own way */}
            <div
              aria-label={t("Commitment")}
              aria-valuemax={100}
              aria-valuemin={0}
              aria-valuenow={Math.min(100, Math.floor(share * 100))}
              aria-valuetext={until}
              role="meter"
            >
              <span style={{ width: `${Math.min(1, share) * 100}%` }} />
            </div>
          </div>
          <p className="row-body">
            {t("Contract year {from} to {to}.", {
              from: day(YEAR_STARTS, true),
              to: day(YEAR_ENDS, true),
            })}
          </p>
        </div>
        <ul className="console-rows" data-beside="roomy">
          {row(
            "extra-use",
            t("Extra use"),
            ended
              ? !allowed
                ? credits(extra)
                : t("{count} credits, {cost} in total", {
                    count: number(extra),
                    cost: dollars(extra * RATE),
                  })
              : cap === null
                ? t("Allowed, invoiced each month")
                : stopped
                  ? t("Stopped at {count} credits", { count: number(cap) })
                  : t("Stops at {count} credits", { count: number(cap) }),
            ended
              ? undefined
              : cap === null
                ? {
                    step: "cap",
                    label: t("Set a hard cap"),
                    more: t("Set a hard cap"),
                  }
                : {
                    step: "cap",
                    label: t("Change"),
                    more: t("Change the hard cap"),
                  },
          )}
          {allowed &&
            row("invoices-to", t("Invoices go to"), changes.contact, {
              step: "contact",
              label: t("Change"),
              more: t("Change who gets invoices"),
            })}
          {row(
            "renewal",
            t("Renewal"),
            ended
              ? t("Not renewed. Ended {date}", { date: day(YEAR_ENDS, true) })
              : leaving
                ? t("Off. The contract ends {date}", {
                    date: day(YEAR_ENDS, true),
                  })
                : contract.day > NOTICE_BY
                  ? t("Renews {date} for a year", { date: day(RENEWS, true) })
                  : `${t("Renews {date}.", { date: day(RENEWS, true) })} ${t("Give notice by {date} to change or end it", { date: monthDay(NOTICE_BY) })}`,
            leaving || contract.day > NOTICE_BY
              ? undefined
              : { step: "end", label: t("Review"), more: t("Review renewal") },
          )}
        </ul>
      </div>
      <section aria-labelledby="by-project" className="console-section">
        <h2 id="by-project">{t("Credits by project")}</h2>
        <table className="figures" data-kind="contract-projects">
          <caption className="visually-hidden">
            {t("Credits by project")}
          </caption>
          <thead className="visually-hidden">
            <tr>
              <th scope="col">{t("Project")}</th>
              <td />
              <th scope="col">{t("Credits")}</th>
              <th scope="col">{t("Share of the total")}</th>
            </tr>
          </thead>
          <tbody>
            {CONTRACT_PROJECTS.map(
              (name, index) =>
                (all || seen.has(name)) && (
                  <tr key={name}>
                    <th scope="row">{name}</th>
                    <td aria-hidden>
                      <span className="share-bar">
                        <span
                          style={{ width: `${(used[index] / total) * 100}%` }}
                        />
                      </span>
                    </td>
                    <td data-number>{number(used[index])}</td>
                    <td data-number>{percent(used[index] / total)}</td>
                  </tr>
                ),
            )}
          </tbody>
        </table>
      </section>
      {allowed && (
        <section aria-labelledby="invoices-title" className="console-section">
          <h2 id="invoices-title">{t("Invoices")}</h2>
          <table className="figures max-md:hidden" data-kind="invoices">
            <caption className="visually-hidden">{t("Invoices")}</caption>
            <thead className="visually-hidden">
              <tr>
                <th scope="col">{t("Date")}</th>
                <th scope="col">{t("Invoice")}</th>
                <th scope="col">{t("For")}</th>
                <th scope="col">{t("Status")}</th>
                <th scope="col">{t("Amount")}</th>
                <th scope="col">{t("Download")}</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((one) => (
                <tr key={one.id}>
                  <td>{day(one.date)}</td>
                  <th scope="row">{one.id}</th>
                  <td>{one.what}</td>
                  <td>{badge(one.status)}</td>
                  <td data-number>{dollars(one.amount)}</td>
                  <td>
                    <Button
                      aria-label={t("Download invoice {id}", { id: one.id })}
                      blocked={!online}
                      onClick={() => downloadInvoice(one, text)}
                      size="page-icon"
                    >
                      <Download {...icon} />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <ul className="request-cards md:hidden">
            {invoices.map((one) => (
              <li key={one.id}>
                <button
                  aria-disabled={!online || undefined}
                  onClick={() => online && downloadInvoice(one, text)}
                  type="button"
                >
                  <span className="request-card">
                    <span className="font-medium">
                      <span className="visually-hidden">
                        {t("Download invoice")}{" "}
                      </span>
                      {one.id}
                    </span>
                    <span>{dollars(one.amount)}</span>
                    <small>{day(one.date)}</small>
                    {badge(one.status)}
                  </span>
                  <Download {...icon} />
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
      <ContractDialog
        changes={changes}
        contract={contract}
        key={visit}
        onChange={(next) => {
          // Only these change the message at the top.
          changed.current =
            "paid" in next ||
            "dispute" in next ||
            "noticeSent" in next ||
            ("cap" in next && id === "capped") ||
            ("contact" in next && invoice === "open" && changes.paid === null);
          setSaved(!changed.current);
          setChanges({ ...changes, ...next });
        }}
        onClose={() => setOpen(false)}
        open={open}
        returnTo={() =>
          (changed.current ? notice.current : null) ??
          document.getElementById(opener.current) ??
          document.getElementById("extra-use")
        }
        step={step}
      />
    </>
  );
}
