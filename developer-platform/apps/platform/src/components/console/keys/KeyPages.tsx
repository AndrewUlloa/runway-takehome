"use client";

import { ROUTES } from "@repo/shared/content/links";
import { localized, useText, type Words } from "@repo/shared/content/text";
import { isListExample } from "@repo/shared/sim/key-activity";
import { currentProject } from "@repo/shared/sim/projects";
import { isArchived } from "@repo/shared/sim/settings";
import { ButtonLink } from "@repo/shared/ui/button";
import { useEffect, useRef } from "react";
import { Keys } from "../Keys";
import { Loading } from "../Message";
import { Notice } from "../Notice";
import { Leavers } from "../team/Leavers";
import { useAccount } from "../use-account";
import { useQuery } from "../use-query";
import { KeyDetail } from "./KeyDetail";
import { KeysInExample } from "./KeysInExample";

/** The list, or one key at `?key=`. */
export const KeyPages = localized(function KeyPages({
  detailWords,
  teamWords,
}: {
  detailWords?: Words;
  teamWords?: Words;
}) {
  const { t, to } = useText();
  const query = useQuery();
  const id = query.get("key");
  const example = query.get("example");
  const state = useAccount();
  const from = useRef<string>(undefined);

  // Back on the list, focus goes to the key the person came from.
  useEffect(() => {
    if (id) from.current = id;
    else if (from.current) {
      const key = from.current;
      from.current = undefined;
      (
        document.getElementById(`key-${key}`) ??
        document.getElementById(`more-${key}`) ??
        // A filter can hide the key.
        document.getElementById("create-key")
      )?.focus();
    }
  }, [id]);

  if (!state) return <Loading />;
  if (isListExample(example))
    return (
      <KeysInExample account={state} id={example} key={example} keyId={id} />
    );
  if (!id)
    return (
      <>
        <Leavers words={teamWords} />
        {isArchived(state, state.projectId) && (
          <Notice
            action={
              <ButtonLink
                href={to(ROUTES.settings)}
                size="page"
                variant="secondary"
              >
                {t("Project settings")}
              </ButtonLink>
            }
            title={t("{project} is archived", {
              project: currentProject(state).name,
            })}
            tone="neutral"
          >
            {t("Its keys are off for good.")}{" "}
            {t("Restore the project to create new keys.")}
          </Notice>
        )}
        <Keys />
      </>
    );
  return (
    state && <KeyDetail id={id} key={id} state={state} words={detailWords} />
  );
});
