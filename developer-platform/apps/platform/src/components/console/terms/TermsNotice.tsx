"use client";

import { ROUTES } from "@repo/shared/content/links";
import { localized, useText } from "@repo/shared/content/text";
import { ButtonLink } from "@repo/shared/ui/button";
import { Notice } from "../Notice";
import { useQuery } from "../use-query";
import { STARTS } from "./examples";

/** On Home, at `?terms=changing` or `?terms=paused`. The page about the changes
 * opens it, because no real change is coming. */
export const TermsNotice = localized(function TermsNotice() {
  const { t, to, day, monthDay } = useText();
  const terms = useQuery().get("terms");
  if (terms !== "changing" && terms !== "paused") return null;
  const paused = terms === "paused";
  return (
    <Notice
      action={
        <ButtonLink
          href={`${to(ROUTES.terms)}${paused ? "?example=passed" : ""}`}
          size="page"
          variant="secondary"
        >
          {paused ? t("Review and agree") : t("Review changes")}
        </ButtonLink>
      }
      quiet
      title={
        paused
          ? t("The playground, new keys and buying credits are paused")
          : t("Our Terms of Use change on {date}", { date: day(STARTS, true) })
      }
      tone={paused ? "danger" : "info"}
    >
      {paused
        ? `${t("Agree to the terms that took effect on {date} to turn them back on.", { date: monthDay(STARTS) })} ${t("Your existing keys and autobilling still work.")}`
        : `${t("If you don't agree by then, the playground, new keys and buying credits pause.")} ${t("Your existing keys keep working.")}`}{" "}
      {t("This is an example, and nothing is really changing.")}
    </Notice>
  );
});
