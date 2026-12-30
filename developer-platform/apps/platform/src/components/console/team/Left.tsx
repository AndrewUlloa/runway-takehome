"use client";

import { ROUTES } from "@repo/shared/content/links";
import { localized, useText } from "@repo/shared/content/text";
import { logOut } from "@repo/shared/sim/log-out";
import { organizationOf, viewerOf } from "@repo/shared/sim/organization";
import { useDemo } from "@repo/shared/sim/use-demo";
import { Button, ButtonLink } from "@repo/shared/ui/button";

/** What someone sees after they leave. */
export const Left = localized(function Left() {
  const { t, to } = useText();
  const state = useDemo();
  if (!state) return null;
  const { name: organization } = organizationOf(state);
  const { name } = viewerOf(state);
  return (
    <div className="auth">
      <div className="auth-head">
        <h1>{t("You left {organization}", { organization })}</h1>
        <p>
          {t(
            "Any keys you managed still work, and {name} manages them now. To come back, ask for a new invitation.",
            { name },
          )}
        </p>
      </div>
      <div className="stack">
        <ButtonLink href={to(ROUTES.console)} size="lg" variant="primary">
          {t("Go to console")}
        </ButtonLink>
        <Button
          onClick={() => logOut(to(ROUTES.logIn))}
          size="lg"
          variant="secondary"
        >
          {t("Log out")}
        </Button>
      </div>
      <p className="muted">
        {t("In this demo, the console opens as {name}.", { name })}
      </p>
    </div>
  );
});
