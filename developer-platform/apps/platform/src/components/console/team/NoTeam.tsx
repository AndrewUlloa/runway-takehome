import { ROUTES } from "@repo/shared/content/links";
import { useText } from "@repo/shared/content/text";
import type { DemoState } from "@repo/shared/sim/store";
import { ButtonLink } from "@repo/shared/ui/button";
import { Message } from "../Message";
import { SampleButton } from "../SampleButton";

/** What a team page says to someone on their own. */
export function NoTeam({ state, title }: { state: DemoState; title: string }) {
  const { t, to } = useText();
  return (
    <>
      <div className="console-head">
        <div>
          <h1>{title}</h1>
        </div>
      </div>
      <Message
        actions={
          <>
            <ButtonLink
              href={`${to(ROUTES.settings)}#people`}
              size="lg"
              variant="primary"
            >
              {t("Invite people")}
            </ButtonLink>
            <SampleButton state={state} />
          </>
        }
        title={t("You're the only person here")}
      >
        {t("This page appears once someone joins your team.")}
      </Message>
    </>
  );
}
