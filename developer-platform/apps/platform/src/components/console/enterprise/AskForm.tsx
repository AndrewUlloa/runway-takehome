import { ROUTES } from "@repo/shared/content/links";
import { useText } from "@repo/shared/content/text";
import { requestsOf } from "@repo/shared/sim/console/ledger";
import { lastDays } from "@repo/shared/sim/console/usage";
import { organizationOf, viewerOf } from "@repo/shared/sim/organization";
import { projectsOf } from "@repo/shared/sim/projects";
import type { DemoState } from "@repo/shared/sim/store";
import { Button, ButtonLink } from "@repo/shared/ui/button";
import { Choices } from "@repo/shared/ui/choices";
import { Hint, Input, Textarea } from "@repo/shared/ui/field";
import { useEffect, useRef, useState } from "react";
import { useOnline } from "../../playground/hooks";
import { Offline } from "../Offline";
import { Failure, useSave } from "../settings/use-save";
import { setQuery } from "../use-query";
import { Row } from "./rows";

const DAYS = 30;
const LOW = 50_000;
const HIGH = 250_000;
type Amount = "low" | "middle" | "high" | "unsure";

const usedBy = (state: DemoState, now: number) => {
  const { from } = lastDays(DAYS, now);
  return projectsOf(state)
    .flatMap(({ id }) => requestsOf(state, id, now, DAYS))
    .filter(({ trial, sentAt }) => !trial && sentAt >= from)
    .reduce((sum, { charged }) => sum + charged, 0);
};

/** Asks Runway about a contract. Nothing leaves the browser. */
export function AskForm({ state }: { state: DemoState }) {
  const { t, to, number } = useText();
  const online = useOnline();
  const { busy, failed, failure, save } = useSave();
  const [used] = useState(() => usedBy(state, Date.now()));
  const [company, setCompany] = useState(organizationOf(state).name);
  const [amount, setAmount] = useState<Amount>(
    used === 0
      ? "unsure"
      : used < LOW
        ? "low"
        : used <= HIGH
          ? "middle"
          : "high",
  );
  const [need, setNeed] = useState(() =>
    t("We want to pay by invoice, and our IT team needs single sign-on."),
  );
  const [tried, setTried] = useState(false);
  const [sent, setSent] = useState(false);
  const received = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (sent) received.current?.focus();
  }, [sent]);

  const { email } = viewerOf(state);
  const noCompany = !company.trim();
  const noNeed = !need.trim();
  const send = () => {
    if (busy || !online) return;
    setTried(true);
    if (noCompany || noNeed) {
      document
        .getElementById(noCompany ? "enterprise-company" : "enterprise-need")
        ?.focus();
      return;
    }
    save(() => setSent(true));
  };

  const head = (
    <div className="console-head">
      <div>
        <h1>{t("Ask about Enterprise")}</h1>
        <p>{t("For contracts, invoices, single sign-on and higher limits.")}</p>
      </div>
    </div>
  );
  if (sent)
    return (
      <>
        {head}
        <section className="support-sent">
          <div>
            <h2 ref={received} tabIndex={-1}>
              {t("We got your message")}
            </h2>
            <p className="text-text-secondary">
              {t("Someone from Runway will reply to {email}.", { email })}{" "}
              {t(
                "Your keys, credits and limits stay as they are until you sign something.",
              )}
            </p>
            <Hint>{t("This is a demo, so nothing was sent.")}</Hint>
          </div>
          <div className="console-buttons">
            <ButtonLink href={to(ROUTES.credits)} size="lg" variant="secondary">
              {t("Back to billing")}
            </ButtonLink>
            <Button
              onClick={() => {
                setQuery({ example: "pilot" }, true);
                document.getElementById("main")?.focus();
              }}
              size="lg"
              variant="ghost"
            >
              {t("See what happens next")}
            </Button>
          </div>
        </section>
      </>
    );

  return (
    <>
      <Offline>
        {t("You can't change anything until you're connected again.")}
      </Offline>
      {head}
      <div className="contract-summary">
        <form
          className="support-form"
          noValidate
          onSubmit={(event) => {
            event.preventDefault();
            send();
          }}
        >
          {failed && (
            <Failure ref={failure} title={t("We couldn't send your message")}>
              {t("Everything you wrote is still here. Try again in a moment.")}
            </Failure>
          )}
          <Input
            error={
              tried && noCompany ? t("Enter the name of your company.") : ""
            }
            id="enterprise-company"
            label={t("Company")}
            maxLength={60}
            onChange={(event) => setCompany(event.target.value)}
            readOnly={busy}
            value={company}
          />
          <Choices
            disabled={busy}
            hint={
              used > 0
                ? t("You used {count} in the last {days} days.", {
                    count: number(used),
                    days: String(DAYS),
                  })
                : undefined
            }
            label={t("Credits you expect to use each month")}
            onChange={setAmount}
            options={[
              {
                value: "low",
                label: t("Under {count}", { count: number(LOW) }),
              },
              {
                value: "middle",
                label: t("{from} to {to}", {
                  from: number(LOW),
                  to: number(HIGH),
                }),
              },
              { value: "high", label: t("More") },
              { value: "unsure", label: t("Not sure") },
            ]}
            value={amount}
          />
          <Textarea
            error={
              tried && noNeed
                ? t("Tell us what you need, so the right person can reply.")
                : ""
            }
            hint={t("Don't paste an API key or a password.")}
            id="enterprise-need"
            label={t("What do you need?")}
            maxLength={1000}
            onChange={(event) => setNeed(event.target.value)}
            readOnly={busy}
            rows={3}
            value={need}
          />
          <div className="support-send">
            <Button
              blocked={busy || !online}
              busy={busy}
              size="lg"
              type="submit"
              variant="primary"
            >
              {busy
                ? t("Sending…")
                : failed
                  ? t("Try again")
                  : t("Send message")}
            </Button>
            <Hint>{t("We'll reply to {email}.", { email })}</Hint>
            <p className="visually-hidden" role="status">
              {busy ? t("Sending…") : ""}
            </p>
          </div>
        </form>
        <section aria-labelledby="next-title" className="console-section">
          <h2 id="next-title">{t("What happens next")}</h2>
          <ol className="console-rows">
            <Row title={t("We talk about what you need")}>
              {t("Someone from Runway replies by email")}
            </Row>
            <Row title={t("You can try it first")}>
              {t("A pilot has its own credits and an end date")}
            </Row>
            <Row title={t("Your company signs a contract")}>
              {t("It sets your price, credits and limits")}
            </Row>
            <Row title={t("You set it up here")}>
              {t("Your projects and keys stay in {organization}", {
                organization: organizationOf(state).name,
              })}
            </Row>
          </ol>
        </section>
      </div>
    </>
  );
}
