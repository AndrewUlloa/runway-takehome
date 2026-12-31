"use client";

import { ROUTES } from "@repo/shared/content/links";
import { localized, useText } from "@repo/shared/content/text";
import { ButtonLink } from "@repo/shared/ui/button";
import { SupportForm } from "./SupportForm";

/** For someone who can't log in. */
export const Support = localized(function Support() {
  const { t, to } = useText();
  return (
    <div className="auth" data-wide>
      <div className="auth-head">
        <h1>{t("Contact support")}</h1>
        <p>{t("You don't need to log in.")}</p>
      </div>
      <SupportForm
        back={
          <ButtonLink href={to(ROUTES.logIn)} size="lg" variant="primary">
            {t("Back to log in")}
          </ButtonLink>
        }
        signedOut
      />
    </div>
  );
});
