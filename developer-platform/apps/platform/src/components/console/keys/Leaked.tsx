import { capitalize } from "@repo/shared/content/format";
import { ROUTES } from "@repo/shared/content/links";
import { useText } from "@repo/shared/content/text";
import type { ApiKey, Leak } from "@repo/shared/sim/keys";
import { Button } from "@repo/shared/ui/button";
import { Dialog } from "@repo/shared/ui/dialog";
import { useRef, useState } from "react";
import { Facts } from "../Facts";
import { Notice, NoticeActions } from "../Notice";
import { lastUsed, usedLongAgo } from "./words";

/** Runway disabled a key because anyone could read it. */
export function Leaked({
  item,
  leak,
  spent,
  online,
  onReplace,
  replaceId,
  onDismiss,
}: {
  item: ApiKey;
  leak: Leak;
  /** Credits in the last 24 hours. */
  spent: number;
  online: boolean;
  /** Left out for people who can't make keys. */
  onReplace?: () => void;
  /** For the form, which gives the focus back. */
  replaceId?: string;
  /** For someone who doesn't need another key. */
  onDismiss?: () => void;
}) {
  const text = useText();
  const { t, to, clock, number, sinceDay } = text;
  /** Null until it opens, and when the next dialog takes over from it. */
  const [open, setOpen] = useState<boolean | null>(null);
  const where = useRef<HTMLButtonElement>(null);
  const { name, disabledAt, lastUsedAt } = item;
  const at = (time: number) => ({
    day: capitalize(sinceDay(time)),
    time: clock(time),
  });
  return (
    <>
      <Notice
        action={
          <NoticeActions>
            {onDismiss && (
              <Button onClick={onDismiss} size="page" variant="ghost">
                {t("Dismiss")}
              </Button>
            )}
            <Button
              onClick={() => setOpen(true)}
              ref={where}
              size="page"
              variant="ghost"
            >
              {t("See where")}
            </Button>
            {onReplace && (
              <Button
                blocked={!online}
                id={replaceId}
                onClick={onReplace}
                size="page"
                variant="secondary"
              >
                {t("Create a replacement key")}
              </Button>
            )}
          </NoticeActions>
        }
        title={t("We disabled {name} because it was public", { name })}
        quiet={leak.settled}
        tone={leak.settled ? "neutral" : "danger"}
      >
        {t("We found the full key in a public GitHub repository at {time}.", {
          time: clock(leak.at),
        })}{" "}
        {t("Requests that use it now fail with a 401 error.")}
      </Notice>
      {open !== null && (
        <Dialog
          actions={
            <>
              <Button
                onClick={() => setOpen(false)}
                size="lg"
                variant="secondary"
              >
                {t("Close")}
              </Button>
              {onReplace && (
                <Button
                  blocked={!online}
                  onClick={() => {
                    setOpen(null);
                    onReplace();
                  }}
                  size="lg"
                  variant="primary"
                >
                  {t("Create a replacement key")}
                </Button>
              )}
            </>
          }
          description={t(
            "We found the full key, so we disabled it right away. It can't be turned back on.",
          )}
          onClose={() => setOpen(false)}
          open={open}
          returnTo={() => where.current}
          title={t("{name} was public", { name })}
        >
          <Facts
            rows={[
              [
                t("Found in"),
                t("{file} in {repository}, a public GitHub repository", {
                  file: leak.file,
                  repository: leak.repository,
                }),
              ],
              [t("Found"), t("{day}, {time}", at(leak.at))],
              [
                t("Disabled"),
                t("{day}, {time}, by Runway", at(disabledAt ?? leak.at)),
              ],
              [
                t("Last used"),
                lastUsedAt && !usedLongAgo(lastUsedAt)
                  ? t("{day}, {time}", at(lastUsedAt))
                  : lastUsed(lastUsedAt, text),
              ],
              [t("Credits, last 24 hours"), number(spent)],
            ]}
          />
          <p>
            {t(
              "Remove the key from the repository and its history. Then check Requests for anything you don't recognize.",
            )}{" "}
            <a
              className="font-medium text-text-primary underline underline-offset-2"
              href={`${to(ROUTES.requests)}?key=${encodeURIComponent(item.id)}`}
            >
              {t("See requests")}
            </a>
          </p>
        </Dialog>
      )}
    </>
  );
}
