"use client";

import { ROUTES } from "@repo/shared/content/links";
import { localized, useText } from "@repo/shared/content/text";
import { addDays, requestsOf } from "@repo/shared/sim/console/ledger";
import { may, viewerOf } from "@repo/shared/sim/organization";
import {
  deleteRouter,
  RETIRING_ROUTER,
  type Router,
  routersOf,
  withRetiringModel,
} from "@repo/shared/sim/routers";
import type { DemoState } from "@repo/shared/sim/store";
import { updateDemo } from "@repo/shared/sim/use-demo";
import { Button, ButtonLink } from "@repo/shared/ui/button";
import { Dialog } from "@repo/shared/ui/dialog";
import { ChevronLeft } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useOnline } from "../../playground/hooks";
import type { Update } from "../billing/words";
import { ExampleChooser } from "../ExampleChooser";
import { Loading } from "../Message";
import { Notice } from "../Notice";
import { RoleNote } from "../RoleNote";
import { Failure, useSave } from "../settings/use-save";
import { type Console, useClock, useConsole } from "../use-console";
import { setQuery, useQuery } from "../use-query";
import { NewRouter } from "./NewRouter";
import { RouterDetail } from "./RouterDetail";
import { RouterList } from "./RouterList";
import { routerUse } from "./router-use";

/** The list, `?new`, or one router at `?router=`. */
export const RouterPages = localized(function RouterPages() {
  const { t } = useText();
  const view = useConsole();
  const query = useQuery();
  if (!view) return <Loading label={t("Loading routers")} />;
  const { state, project } = view;
  const inExample = query.get("example") === "retiring";
  return (
    <>
      {inExample ? (
        <InExample key={`${project.id} example`} {...view} />
      ) : (
        <Pages account={state} key={project.id} update={updateDemo} {...view} />
      )}
      {(inExample || (state.sample && query.has("router"))) && (
        <ExampleChooser
          also={(next) =>
            next === "retiring" ? { router: RETIRING_ROUTER } : undefined
          }
          hint={t(
            "See how a router looks when it needs something. Your routers stay the same.",
          )}
          options={[
            { value: "yours", label: t("Your routers") },
            { value: "retiring", label: t("A model retires soon") },
          ]}
          value={inExample ? "retiring" : "yours"}
        />
      )}
    </>
  );
});

/** Keeps what happens in the example out of the visitor's account. */
function InExample(view: Console) {
  const [state, setState] = useState(() =>
    withRetiringModel(view.state, view.project.id),
  );
  return (
    <Pages {...view} account={view.state} state={state} update={setState} />
  );
}

function Pages({
  state,
  account,
  update,
  project,
  keys,
}: Console & {
  /** The visitor's own account, which has the requests. */
  account: DemoState;
  update: Update;
}) {
  const { t, to, count, ago, number } = useText();
  const query = useQuery();
  const now = useClock(30_000);
  const online = useOnline();
  const [created, setCreated] = useState<string | null>(null);
  const [deleted, setDeleted] = useState<Router | null>(null);
  const [removing, setRemoving] = useState<Router | null>(null);
  const [open, setOpen] = useState(false);
  const { busy, failed, failure, save, clear } = useSave();
  const notice = useRef<HTMLElement>(null);
  /** Set when the dialog deleted a router, and not when it was canceled. */
  const gone = useRef(false);
  const from = useRef<string>(undefined);

  const id = query.get("router");
  const allowed = may(viewerOf(state), "connections");
  const making = allowed && query.has("new");
  const note = <RoleNote ability="connections" state={state} />;
  const routers = routersOf(state, project.id);
  const router = routers.find((one) => one.id === id);
  const requests = useMemo(
    () => requestsOf(account, project.id, now),
    [account, project.id, now],
  );

  // Back on the list, focus goes to where the person came from.
  const page = making ? "new-router" : id ? `router-${id}` : null;
  useEffect(() => {
    if (page) {
      from.current = page;
      setDeleted(null);
      return;
    }
    if (from.current && !notice.current)
      (
        document.getElementById(from.current) ??
        document.getElementById("new-router")
      )?.focus();
    from.current = undefined;
  }, [page]);

  const back = (
    <button
      className="back"
      onClick={() => setQuery({ router: null, new: null }, true)}
      type="button"
    >
      <ChevronLeft aria-hidden size={16} strokeWidth={1.5} />
      {t("Model Routers")}
    </button>
  );
  const askToDelete = (next: Router) => {
    gone.current = false;
    setRemoving(next);
    clear();
    setOpen(true);
  };
  const remove = () =>
    removing &&
    save(() => {
      update((current) => deleteRouter(current, project.id, removing.id));
      gone.current = true;
      setOpen(false);
      setDeleted(removing);
      setQuery({ router: null }, true);
    });

  const use = routerUse(requests, removing?.id ?? "", now);
  const today = use.keys.filter(
    ({ usedAt }) => usedAt >= addDays(now, 0),
  ).length;

  return (
    <>
      {making ? (
        <NewRouter
          back={back}
          onCancel={() => setQuery({ new: null }, true)}
          onCreated={(next) => {
            setCreated(next);
            setQuery({ new: null, router: next });
          }}
          project={project}
          routers={routers}
          update={update}
        />
      ) : router ? (
        <RouterDetail
          allowed={allowed}
          back={back}
          fresh={created === router.id}
          key={router.id}
          note={note}
          onDelete={() => askToDelete(router)}
          project={project}
          router={router}
          update={update}
          use={routerUse(requests, router.id, now)}
        />
      ) : id && !deleted ? (
        <div className="console-stack">
          <div>{back}</div>
          <section className="empty">
            <h1>{t("We can't find this router")}</h1>
            <p>
              {t(
                "It may be deleted or belong to another project, or the link may be incomplete.",
              )}
            </p>
            <div className="empty-actions">
              <ButtonLink
                href={to(ROUTES.routers)}
                size="lg"
                variant="secondary"
              >
                {t("See all routers")}
              </ButtonLink>
            </div>
          </section>
        </div>
      ) : (
        <RouterList
          allowed={allowed}
          note={note}
          notice={
            deleted && (
              <Notice
                ref={notice}
                title={t("{name} was deleted", { name: deleted.name })}
                tone="success"
              >
                {t("Requests that still send {id} will fail.", {
                  id: deleted.id,
                })}
              </Notice>
            )
          }
          now={now}
          onDelete={askToDelete}
          requests={requests}
          routers={routers}
        />
      )}
      <Dialog
        actions={
          <>
            <Button
              blocked={busy}
              data-autofocus
              onClick={() => setOpen(false)}
              size="lg"
              variant="secondary"
            >
              {t("Cancel")}
            </Button>
            <Button
              blocked={busy || !online}
              busy={busy}
              onClick={remove}
              size="lg"
              variant="danger"
            >
              {busy
                ? t("Deleting…")
                : failed
                  ? t("Try again")
                  : t("Delete router")}
            </Button>
          </>
        }
        description={
          use.lastUsedAt === null
            ? `${t("No requests have used it in the last 30 days.")} ${t("If something still sends this ID, those requests will fail.")}`
            : `${
                today > 0
                  ? `${count(today, "{count} key used it today.", "{count} keys used it today.")} `
                  : ""
              }${t("Requests that send this ID will start failing right away, and it can't be undone.")}`
        }
        keepOpenOutside={busy}
        offline={!online}
        onClose={() => {
          if (!busy) setOpen(false);
        }}
        open={open}
        returnTo={() =>
          (gone.current ? notice.current : null) ??
          document.getElementById("delete-router") ??
          document.getElementById(`router-more-${removing?.id}`)
        }
        status={busy ? t("Deleting…") : ""}
        title={t("Delete {name}?", { name: removing?.name ?? "" })}
      >
        {failed && (
          <Failure ref={failure} title={t("The router wasn't deleted")}>
            {`${t("The connection dropped.")} ${t("It still works as before.")}`}
          </Failure>
        )}
        {use.lastUsedAt !== null && (
          <>
            <dl className="facts" data-boxed>
              {use.keys.map(({ id: keyId, usedAt }) => {
                const key = keys.find((one) => one.id === keyId);
                return (
                  key && (
                    <div key={keyId}>
                      <dt>
                        {t("{name}, ending {last4}", {
                          name: key.name,
                          last4: key.last4,
                        })}
                      </dt>
                      <dd>{t("Used {time}", { time: ago(usedAt) })}</dd>
                    </div>
                  )
                );
              })}
              <div>
                <dt>{t("Requests in 7 days")}</dt>
                <dd>{number(use.week)}</dd>
              </div>
            </dl>
            <p>
              {t(
                "To stop using it safely, take the ID out of your code first.",
              )}
            </p>
          </>
        )}
      </Dialog>
    </>
  );
}
