import { useText } from "@repo/shared/content/text";
import { YEAR_STARTS } from "@repo/shared/sim/contract";
import { DAY_MS } from "@repo/shared/sim/keys";
import { ORGANIZATION } from "@repo/shared/sim/organization";
import { Badge } from "@repo/shared/ui/badge";
import { Button } from "@repo/shared/ui/button";
import { Clock, Download } from "lucide-react";
import { useState } from "react";
import { useOnline } from "../../playground/hooks";
import { downloadContract } from "../contract/files";
import { Offline } from "../Offline";
import { Failure, useSave } from "../settings/use-save";
import {
  ADMIN,
  AGREED,
  COUNTERSIGNED,
  EXAMPLES,
  MANAGER,
  OWNER,
  OWNER_EMAIL,
  SENT,
  SIGNED,
} from "./examples";
import { ContractFacts, DoneBadge, Row } from "./rows";

/** The contract before it starts, while people sign it. */
export function Signing({ signed }: { signed: boolean }) {
  const text = useText();
  const { t, count, monthDay } = text;
  const online = useOnline();
  const { busy, failed, failure, save } = useSave();
  const [again, setAgain] = useState(false);
  const starts = monthDay(YEAR_STARTS);
  const until = t("Until then you use purchased credits");
  const days = Math.round((YEAR_STARTS - EXAMPLES.signed) / DAY_MS);

  return (
    <>
      <Offline>
        {t("You can't change anything until you're connected again.")}
      </Offline>
      <div className="console-head">
        <div>
          <h1>
            {t("{organization} Enterprise", { organization: ORGANIZATION })}
          </h1>
          <p>
            {signed
              ? t("Everyone has signed. Your contract starts on {date}.", {
                  date: starts,
                })
              : t("Your contract is ready. {name} needs to sign it.", {
                  name: OWNER,
                })}
          </p>
        </div>
        <Button
          blocked={!online}
          className="max-md:w-full"
          onClick={() => downloadContract(text)}
          size="page"
          variant="secondary"
        >
          <Download aria-hidden size={16} strokeWidth={1.5} />
          {t("Download contract")}
        </Button>
      </div>
      <div className="contract-summary">
        <section aria-labelledby="progress-title" className="console-section">
          <h2 id="progress-title">{t("Progress")}</h2>
          {failed && (
            <Failure ref={failure} title={t("The contract wasn't sent again")}>
              {`${t("The connection dropped.")} ${t("Nothing has changed.")}`}
            </Failure>
          )}
          <p className="visually-hidden" role="status">
            {busy ? t("Sending…") : again ? t("Sent again") : ""}
          </p>
          <ol className="console-rows">
            <Row badge={<DoneBadge />} title={t("Details agreed")}>
              {t("{date}, by {name} and {other}", {
                date: monthDay(AGREED),
                name: ADMIN,
                other: MANAGER,
              })}
            </Row>
            <Row
              action={
                !signed && (
                  <Button
                    aria-label={t("Send the contract to {name} again", {
                      name: OWNER,
                    })}
                    blocked={busy || again || !online}
                    busy={busy}
                    onClick={() => save(() => setAgain(true))}
                    size="page"
                    variant="secondary"
                  >
                    {busy
                      ? t("Sending…")
                      : again
                        ? t("Sent again")
                        : t("Send it again")}
                  </Button>
                )
              }
              badge={
                signed ? (
                  <DoneBadge />
                ) : (
                  <Badge Icon={Clock} plain tone="info">
                    {t("Waiting")}
                  </Badge>
                )
              }
              title={t("Signed by {name}", { name: ORGANIZATION })}
            >
              {signed
                ? t("{date}, by {name}", {
                    date: monthDay(SIGNED),
                    name: OWNER,
                  })
                : t("Sent to {email} on {date}", {
                    email: OWNER_EMAIL,
                    date: monthDay(again ? EXAMPLES.sign : SENT),
                  })}
            </Row>
            <Row
              badge={signed && <DoneBadge />}
              title={t("Signed by {name}", { name: "Runway" })}
            >
              {signed
                ? monthDay(COUNTERSIGNED)
                : t("After {organization} signs", {
                    organization: ORGANIZATION,
                  })}
            </Row>
            <Row
              badge={
                signed && (
                  <Badge Icon={Clock} plain tone="info">
                    {count(days, "In {count} day", "In {count} days")}
                  </Badge>
                )
              }
              title={t("Contract starts")}
            >
              {signed
                ? `${starts}. ${until}`
                : `${t("{date}, if both sides have signed.", { date: starts })} ${until}`}
            </Row>
          </ol>
        </section>
        <ContractFacts />
      </div>
    </>
  );
}
