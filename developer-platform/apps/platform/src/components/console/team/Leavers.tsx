"use client";

import { localized, useText } from "@repo/shared/content/text";
import { type ApiKey, DAY_MS } from "@repo/shared/sim/keys";
import {
  changeOrganization,
  firstName,
  leavers,
  may,
  organizationOf,
  viewerOf,
  whoMay,
  workingKeysOf,
} from "@repo/shared/sim/organization";
import { FIRST_PROJECT, projectsOf } from "@repo/shared/sim/projects";
import { HOUR_MS } from "@repo/shared/sim/rotation";
import { environmentName } from "@repo/shared/sim/settings";
import type { DemoState } from "@repo/shared/sim/store";
import { updateDemo } from "@repo/shared/sim/use-demo";
import { Button } from "@repo/shared/ui/button";
import { Choices } from "@repo/shared/ui/choices";
import { Dialog } from "@repo/shared/ui/dialog";
import { Field } from "@repo/shared/ui/field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@repo/shared/ui/select";
import { useEffect, useRef, useState } from "react";
import { useOnline } from "../../playground/hooks";
import { Notice } from "../Notice";
import { Failure, useSave } from "../settings/use-save";
import { takeFlag, useWholeAccount } from "../use-account";

interface Done {
  /** Names of the keys someone took over. */
  kept: readonly string[];
  disabled: number;
  /** Who has them, or null for the person here. */
  owner: string | null;
  /** Who left. */
  name: string;
}

/** Keys that still work after their person left, on the API keys page.
 * `?review` opens the review. */
export const Leavers = localized(function Leavers() {
  const state = useWholeAccount();
  return state && <Review state={state} />;
});

function Review({ state }: { state: DemoState }) {
  const { t, count, list } = useText();
  const online = useOnline();
  const [open, setOpen] = useState(false);
  const [visit, setVisit] = useState(0);
  const [done, setDone] = useState<Done | null>(null);
  const notice = useRef<HTMLElement>(null);

  const allowed = may(viewerOf(state), "keys");
  const [name] = allowed ? leavers(state) : [];
  /** Stays while the dialog closes, when nobody is left to review. */
  const [shown, setShown] = useState(name);
  if (name && !open && name !== shown) setShown(name);
  useEffect(() => {
    if (takeFlag("review")) setOpen(true);
  }, []);
  const keys = name ? workingKeysOf(state, name) : [];
  const busiest = keys
    .filter(({ lastUsedAt }) => lastUsedAt && Date.now() - lastUsedAt < DAY_MS)
    .sort((a, b) => (b.lastUsedAt ?? 0) - (a.lastUsedAt ?? 0))[0];
  const first = firstName(done?.name ?? "");

  return (
    <>
      {done ? (
        <Notice
          ref={notice}
          title={
            done.kept.length === 0
              ? count(
                  done.disabled,
                  "{count} key is disabled",
                  "{count} keys are disabled",
                )
              : done.owner
                ? t("{name} now manages {keys}", {
                    keys: list(done.kept),
                    name: done.owner,
                  })
                : t("You now manage {keys}", { keys: list(done.kept) })
          }
          tone="success"
        >
          {done.kept.length === 0
            ? t("Requests that use them now fail with a 401 error.")
            : t(
                "They work as before. {name} may still have a copy. If so, replace the key.",
                { name: first },
              )}
          {done.kept.length > 0 &&
            done.disabled > 0 &&
            ` ${count(done.disabled, "{count} key is disabled.", "{count} keys are disabled.")}`}
        </Notice>
      ) : (
        name && (
          <Notice
            action={
              <Button
                blocked={!online}
                id="review-keys"
                onClick={() => {
                  setVisit((current) => current + 1);
                  setOpen(true);
                }}
                size="page"
                variant="secondary"
              >
                {t("Review keys")}
              </Button>
            }
            quiet
            title={count(
              keys.length,
              "{name} no longer has access, but {count} of their keys still works",
              "{name} no longer has access, but {count} of their keys still work",
              { name },
            )}
            tone="warning"
          >
            {busiest &&
              `${t("{name} was used in the last day.", { name: busiest.name })} `}
            {t("Keep the keys your apps need and disable the rest.")}
          </Notice>
        )
      )}
      {shown && (
        <ReviewDialog
          key={`${shown} ${visit}`}
          name={shown}
          onClose={() => setOpen(false)}
          onDone={(next) => {
            setDone(next);
            setOpen(false);
          }}
          open={open}
          returnTo={() =>
            notice.current ??
            document.getElementById("review-keys") ??
            document.getElementById("create-key")
          }
          state={state}
        />
      )}
    </>
  );
}

function ReviewDialog({
  state,
  name,
  open,
  onClose,
  onDone,
  returnTo,
}: {
  state: DemoState;
  name: string;
  open: boolean;
  onClose: () => void;
  onDone: (done: Done) => void;
  returnTo: () => HTMLElement | null;
}) {
  const { t, count, ago } = useText();
  const online = useOnline();
  const { busy, failed, failure, save } = useSave();
  const [stopping, setStopping] = useState<readonly string[]>([]);
  const viewer = viewerOf(state);
  const [owner, setOwner] = useState(viewer.name);
  /** The list as it was, so it holds while the dialog closes. */
  const [keys] = useState(() => workingKeysOf(state, name));
  const [opened] = useState(() => Date.now());

  const first = firstName(name);
  const { name: organization } = organizationOf(state);
  const projects = projectsOf(state);
  const managers = whoMay(state, "keys");
  const people = managers.map((person) => ({
    value: person.name,
    label:
      person.name === viewer.name
        ? t("{name} (you)", { name: person.name })
        : person.name,
  }));
  const off = keys.filter(({ id }) => stopping.includes(id));
  const kept = keys.filter(({ id }) => !stopping.includes(id));

  const close = () => {
    if (!busy) onClose();
  };
  const where = (key: ApiKey) => {
    const projectId = key.projectId ?? FIRST_PROJECT;
    const environment = environmentName(state, projectId, key.environment, t);
    const project = projects.find(({ id }) => id === projectId)?.name ?? "";
    return `${projects.length > 1 ? `${project}, ` : ""}${environment}. ${
      key.lastUsedAt
        ? t("Used {time}", { time: ago(key.lastUsedAt) })
        : t("Never used")
    }`;
  };
  const apply = () =>
    save(() => {
      const at = Date.now();
      updateDemo((before) =>
        changeOrganization(
          {
            ...before,
            keys: before.keys.map((key) =>
              stopping.includes(key.id)
                ? {
                    ...key,
                    disabledAt: at,
                    disabledBy: viewerOf(before).name,
                  }
                : key,
            ),
          },
          {
            keepers: {
              ...organizationOf(before).keepers,
              ...Object.fromEntries(kept.map(({ id }) => [id, owner])),
            },
          },
          kept.length > 0
            ? [{ what: "keys-given", name: owner, keys: kept.length }]
            : [],
          at,
        ),
      );
      onDone({
        kept: kept.map((key) => key.name),
        disabled: off.length,
        owner: owner === viewer.name ? null : owner,
        name,
      });
    });

  const label =
    off.length === 0
      ? count(keys.length, "Keep the key", "Keep all {count} keys")
      : kept.length === 0
        ? count(keys.length, "Disable the key", "Disable all {count} keys")
        : t("Keep {kept} and disable {off}", {
            kept: String(kept.length),
            off: String(off.length),
          });

  return (
    <Dialog
      actions={
        <>
          <Button blocked={busy} onClick={close} size="lg" variant="secondary">
            {t("Cancel")}
          </Button>
          <Button
            blocked={busy || !online}
            busy={busy}
            onClick={apply}
            size="lg"
            variant={off.length > 0 ? "danger" : "primary"}
          >
            {busy ? t("Saving…") : failed ? t("Try again") : label}
          </Button>
        </>
      }
      description={t(
        "{name} no longer has access to {organization}, but these keys still work. Choose what happens to each one.",
        { name, organization },
      )}
      keepOpenOutside={busy}
      offline={!online}
      onClose={close}
      open={open}
      pinned
      returnTo={returnTo}
      status={busy ? t("Saving…") : ""}
      title={t("Review the keys of {name}", { name: first })}
    >
      {failed && (
        <Failure ref={failure} title={t("Nothing was changed")}>
          {`${t("The connection dropped.")} ${t("Every key still works.")}`}
        </Failure>
      )}
      {keys.map((key) => {
        const stops = stopping.includes(key.id);
        return (
          <Choices
            disabled={busy}
            hint={
              stops
                ? key.lastUsedAt
                  ? t(
                      "Requests that use it fail right away with a 401 error, and you can't turn it back on.",
                    )
                  : t("Nothing has used it. You can't turn it back on.")
                : key.lastUsedAt && opened - key.lastUsedAt < HOUR_MS
                  ? t(
                      "To replace it without downtime, keep it now and rotate it from its page.",
                    )
                  : undefined
            }
            key={key.id}
            label={key.name}
            note={where(key)}
            onChange={(next) =>
              setStopping(
                next === "disable"
                  ? [...stopping, key.id]
                  : stopping.filter((id) => id !== key.id),
              )
            }
            options={[
              { value: "keep", label: t("Keep") },
              { value: "disable", label: t("Disable") },
            ]}
            value={stops ? "disable" : "keep"}
          />
        );
      })}
      {kept.length > 0 &&
        (managers.length === 1 ? (
          <p>
            {t(
              "You're the only person who can manage keys here, so kept keys will belong to you.",
            )}
          </p>
        ) : (
          <Field
            hint={t("Choose someone who can manage keys.")}
            id="kept-by"
            label={t("Kept keys belong to")}
          >
            <Select
              disabled={busy}
              items={people}
              onValueChange={(next) => {
                if (next) setOwner(next);
              }}
              value={owner}
            >
              <SelectTrigger
                aria-describedby="kept-by-hint"
                id="kept-by"
                variant="field"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {people.map(({ value, label }) => (
                  <SelectItem key={value} value={value}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
        ))}
    </Dialog>
  );
}
