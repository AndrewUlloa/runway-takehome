import { ROUTES } from "@repo/shared/content/links";
import { useText } from "@repo/shared/content/text";
import { DAY_MS } from "@repo/shared/sim/keys";
import { Button, ButtonLink } from "@repo/shared/ui/button";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { useOnline } from "../../playground/hooks";
import { Facts } from "../Facts";
import { Meter } from "../Meter";
import { Notice } from "../Notice";
import { Offline } from "../Offline";
import { Failure, useSave } from "../settings/use-save";
import {
  EXAMPLES,
  MANAGER,
  PILOT_CREDITS,
  PILOT_ENDS,
  PILOT_STARTS,
  PILOT_TASKS,
  PILOT_USED,
  type PilotExample,
  PROJECT,
  PURCHASED,
} from "./examples";
import { DoneBadge, Row } from "./rows";

/** Enterprise with its own credits and an end date, before a contract. */
export function Pilot({ example }: { example: PilotExample }) {
  const { t, to, count, number, day, monthDay } = useText();
  const online = useOnline();
  const { busy, failed, failure, save } = useSave();
  /** Back to the credits that were bought before the pilot. */
  const [back, setBack] = useState(false);
  const notice = useRef<HTMLElement>(null);
  useEffect(() => {
    if (back) notice.current?.focus();
  }, [back]);

  const used = PILOT_USED[example];
  const ended = example === "ended";
  const ends = monthDay(PILOT_ENDS);

  const talk = (label: string, variant: "primary" | "secondary") => (
    <ButtonLink href={to(ROUTES.help)} size="page" variant={variant}>
      {label}
    </ButtonLink>
  );
  const goBack = (label: string, variant: "secondary" | "ghost") => (
    <Button
      aria-label={t("Use purchased credits")}
      blocked={busy || !online}
      busy={busy}
      onClick={() => save(() => setBack(true))}
      size="page"
      variant={variant}
    >
      {label}
    </Button>
  );
  const message = (): ReactNode => {
    if (back)
      return (
        <Notice
          ref={notice}
          title={t("{project} uses purchased credits now", {
            project: PROJECT,
          })}
          tone="success"
        >
          {t(
            "Requests work again, with your usual limits. You have {count} credits.",
            {
              count: number(PURCHASED),
            },
          )}
        </Notice>
      );
    if (example === "ending") {
      const days = Math.round((PILOT_ENDS - EXAMPLES.ending) / DAY_MS);
      return (
        <Notice
          action={talk(t("Plan with Priya"), "secondary")}
          quiet
          title={count(
            days,
            "Your pilot ends in {count} day",
            "Your pilot ends in {count} days",
          )}
          tone="warning"
        >
          {t("New requests stop on {date} unless a contract starts first.", {
            date: ends,
          })}
        </Notice>
      );
    }
    if (example === "pilot") return null;
    return (
      <Notice
        action={
          <div className="notice-actions">
            {goBack(t("Use purchased credits"), "ghost")}
            {talk(
              ended ? t("Talk to Priya") : t("Ask Priya for more"),
              "secondary",
            )}
          </div>
        }
        quiet
        title={
          ended
            ? t("Your pilot ended on {date}", { date: ends })
            : t("Your pilot credits are used up")
        }
        tone="danger"
      >
        {t("New requests fail with a 402 error.")}{" "}
        {ended
          ? t("Your keys, results and usage are still here.")
          : t(
              "Priya can add more until {date}, or you can use purchased credits.",
              { date: ends },
            )}
      </Notice>
    );
  };

  return (
    <>
      {message()}
      <Offline>
        {t("You can't change anything until you're connected again.")}
      </Offline>
      {failed && (
        <Failure ref={failure} title={t("We couldn't save that")}>
          {`${t("The connection dropped.")} ${t("Nothing has changed.")}`}
        </Failure>
      )}
      <div className="console-head">
        <div>
          <h1>{t("Your Enterprise pilot")}</h1>
          <p>
            {t("Try Enterprise with your own app before you sign a contract.")}
          </p>
        </div>
      </div>
      <div className="contract-summary">
        <div className="setup-steps">
          <Meter
            label={t("Pilot credits")}
            max={PILOT_CREDITS}
            text={t("{used} of {total}", {
              used: number(used),
              total: number(PILOT_CREDITS),
            })}
            tone={
              example === "pilot"
                ? undefined
                : example === "used"
                  ? "danger"
                  : "warning"
            }
            value={used}
          >
            {ended
              ? t("What was left ended with the pilot.")
              : example === "used"
                ? t("Used up on {date}. Nothing was charged.", {
                    date: monthDay(EXAMPLES.used),
                  })
                : `${t("When they run out, requests stop. Nothing is charged.")} ${t("Pilot credits you haven't used end on {date}.", { date: ends })}`}
          </Meter>
          <Facts
            rows={[
              [
                t("Pilot"),
                t("{from} to {to}", {
                  from: monthDay(PILOT_STARTS),
                  to: day(PILOT_ENDS, true),
                }),
              ],
              [t("Project"), PROJECT],
              [
                t("Limits"),
                t("{count} tasks at once for each model", {
                  count: String(PILOT_TASKS),
                }),
              ],
              [
                t("Terms"),
                t(
                  "Terms of Use until a contract starts. Your content may be used for training",
                ),
              ],
              [t("Account manager"), MANAGER],
            ]}
          />
        </div>
        <section aria-labelledby="pilot-next" className="console-section">
          <h2 id="pilot-next">
            {ended ? t("What you can do") : t("Before it ends")}
          </h2>
          <ul className="console-rows" data-beside>
            {ended ? (
              <>
                <Row
                  action={talk(t("Talk to Priya"), "primary")}
                  title={t("Start a contract")}
                >
                  {t("Your project and keys carry over")}
                </Row>
                <Row
                  action={!back && goBack(t("Use them"), "secondary")}
                  badge={back && <DoneBadge />}
                  title={t("Go back to purchased credits")}
                >
                  {t("You have {count}. Your usual limits apply again", {
                    count: number(PURCHASED),
                  })}
                </Row>
              </>
            ) : (
              <>
                <Row
                  action={
                    <ButtonLink
                      aria-label={t("Set up single sign-on")}
                      href={to(ROUTES.security)}
                      size="page"
                      variant="secondary"
                    >
                      {t("Set up")}
                    </ButtonLink>
                  }
                  title={t("Test single sign-on")}
                >
                  {t("It works in a pilot too")}
                </Row>
                <Row
                  action={
                    <ButtonLink
                      href={to(ROUTES.usage)}
                      size="page"
                      variant="secondary"
                    >
                      {t("See usage")}
                    </ButtonLink>
                  }
                  title={t("Check your usage")}
                >
                  {t("It helps you choose how many credits to commit to")}
                </Row>
                <Row
                  action={talk(
                    t("Plan with Priya"),
                    example === "pilot" ? "primary" : "secondary",
                  )}
                  title={t("Decide what comes next")}
                >
                  {t("A contract, or purchased credits again")}
                </Row>
              </>
            )}
          </ul>
        </section>
      </div>
    </>
  );
}
