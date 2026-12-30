import { useText } from "@repo/shared/content/text";
import type { ApiKey } from "@repo/shared/sim/keys";
import { viewerOf } from "@repo/shared/sim/organization";
import { changeKey } from "@repo/shared/sim/rotation";
import type { DemoState } from "@repo/shared/sim/store";
import { Button } from "@repo/shared/ui/button";
import type { Ref } from "react";
import type { Update } from "../billing/words";
import { Notice } from "../Notice";
import { useAnswer } from "./use-answer";

/** The answer that was missing: the key is disabled. */
export const confirmDisabled = (state: DemoState, id: string) =>
  changeKey(state, id, (key) =>
    key.unanswered === undefined
      ? key
      : {
          ...key,
          unanswered: undefined,
          disabledAt: key.disabledAt ?? key.unanswered,
          disabledBy: viewerOf(state).name,
        },
  );

/** Nobody knows yet if a key was disabled. */
export function Unanswered({
  item,
  online,
  update,
  onDone,
  noticeRef,
}: {
  item: ApiKey;
  online: boolean;
  update: Update;
  onDone: () => void;
  noticeRef: Ref<HTMLElement>;
}) {
  const { t } = useText();
  const { busy, send } = useAnswer();
  return (
    <Notice
      action={
        <Button
          blocked={!online}
          busy={busy}
          onClick={() =>
            send(() => {
              update((state) => confirmDisabled(state, item.id));
              onDone();
            })
          }
          size="page"
          variant="secondary"
        >
          {busy ? t("Disabling key…") : t("Try again")}
        </Button>
      }
      ref={noticeRef}
      title={t("We don't know if {name} is disabled", { name: item.name })}
      tone="danger"
    >
      {t("It may still work.")}{" "}
      {t("We'll keep checking and show the answer here.")}
    </Notice>
  );
}
