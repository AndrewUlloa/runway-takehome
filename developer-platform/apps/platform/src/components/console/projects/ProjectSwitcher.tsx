"use client";

import { ROUTES } from "@repo/shared/content/links";
import { localized, useText } from "@repo/shared/content/text";
import {
  isTeam,
  may,
  organizationOf,
  viewerOf,
} from "@repo/shared/sim/organization";
import {
  currentProject,
  keysOf,
  MAX_PROJECT_NAME_LENGTH,
  projectNameError,
  projectsOf,
} from "@repo/shared/sim/projects";
import { isArchived } from "@repo/shared/sim/settings";
import { updateDemo, useDemo } from "@repo/shared/sim/use-demo";
import { Alert } from "@repo/shared/ui/alert";
import { Button } from "@repo/shared/ui/button";
import { Combobox } from "@repo/shared/ui/combobox";
import { Dialog } from "@repo/shared/ui/dialog";
import { Input } from "@repo/shared/ui/field";
import { ChevronsUpDown, Plus } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { First } from "../../FirstPaint";
import { useOnline } from "../../playground/hooks";
import { overviewOf } from "../team/roles";
import { setQuery } from "../use-query";

const REQUEST_MS = 900;
const TRIGGER = "project-switcher";

/** As wide as the names the last page had. */
const Waiting = () => (
  <>
    <span aria-hidden className="project-organization" data-needs="team">
      <First word="organization" />/
    </span>
    <span aria-hidden className="project" data-needs="account">
      <First word="project" />
      <ChevronsUpDown size={16} strokeWidth={1.5} />
    </span>
  </>
);

/** The project in the header, and every page below it. */
export const ProjectSwitcher = localized(function ProjectSwitcher() {
  const { t, to, count } = useText();
  const state = useDemo();
  const router = useRouter();
  const online = useOnline();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const created = useRef(false);
  if (!state) return <Waiting />;
  if (!state.account) return null;

  const projects = projectsOf(state);
  const current = currentProject(state);
  const allowed = may(viewerOf(state), "projects");
  const error = projectNameError(name, projects, t) ?? "";

  const close = () => {
    if (!busy) setOpen(false);
  };

  const create = () => {
    setSubmitted(true);
    setFailed(false);
    if (error) {
      document.getElementById("project-name")?.focus();
      return;
    }
    setBusy(true);
    setTimeout(() => {
      setBusy(false);
      if (!navigator.onLine) {
        setFailed(true);
        return;
      }
      const project = { id: crypto.randomUUID(), name: name.trim() };
      updateDemo((before) => ({
        ...before,
        projects: [...before.projects, project],
        projectId: project.id,
      }));
      created.current = true;
      setOpen(false);
      router.push(`${to(ROUTES.console)}?new`);
    }, REQUEST_MS);
  };

  return (
    <>
      {isTeam(state) && (
        <span className="project-organization">
          <Link
            className="truncate"
            href={to(
              overviewOf(state) === "one"
                ? ROUTES.organization
                : ROUTES.overview,
            )}
          >
            {organizationOf(state).name}
          </Link>
          <span aria-hidden>/</span>
        </span>
      )}
      <Combobox
        action={
          allowed
            ? {
                label: t("New project"),
                icon: <Plus aria-hidden size={16} strokeWidth={1.5} />,
                onClick: () => {
                  setName("");
                  setSubmitted(false);
                  setFailed(false);
                  created.current = false;
                  setOpen(true);
                },
              }
            : undefined
        }
        empty={(query) =>
          allowed
            ? t(
                "No projects match “{query}”. Check the spelling, or create it.",
                { query },
              )
            : t("No projects match “{query}”. Check the spelling.", { query })
        }
        heading={t("Projects")}
        onChange={(projectId) => {
          updateDemo((before) => ({ ...before, projectId }));
          // Keys, tags and requests belong to the project that was left.
          setQuery({ key: null, tag: null, request: null });
        }}
        options={[...projects]
          .sort(
            (a, b) =>
              Number(isArchived(state, a.id)) - Number(isArchived(state, b.id)),
          )
          .map(({ id, name: label }) => ({
            value: id,
            label,
            detail: isArchived(state, id)
              ? t("Archived")
              : count(keysOf(state, id).length, "{count} key", "{count} keys"),
          }))}
        placeholder={t("Search projects")}
        trigger={{
          id: TRIGGER,
          "aria-label": t("Project, {name}", { name: current.name }),
          className: "project",
          children: (
            <>
              <span className="truncate">{current.name}</span>
              <ChevronsUpDown aria-hidden size={16} strokeWidth={1.5} />
            </>
          ),
        }}
        value={current.id}
      />
      <Dialog
        actions={
          <>
            <Button
              blocked={busy}
              onClick={close}
              size="lg"
              variant="secondary"
            >
              {t("Cancel")}
            </Button>
            <Button
              blocked={busy || !online}
              busy={busy}
              busyLabel={t("Creating…")}
              form="project-form"
              size="lg"
              type="submit"
              variant="primary"
            >
              {failed ? t("Try again") : t("Create project")}
            </Button>
          </>
        }
        description={`${t("Each project has its own keys, usage and settings.")} ${t("Credits are shared.")}`}
        keepOpenOutside={busy}
        offline={!online}
        onClose={close}
        open={open}
        returnTo={() =>
          created.current
            ? document.querySelector<HTMLElement>("main h1")
            : document.getElementById(TRIGGER)
        }
        status={busy ? t("Creating…") : ""}
        title={t("New project")}
      >
        <form
          className="form"
          id="project-form"
          noValidate
          onSubmit={(event) => {
            event.preventDefault();
            if (!busy && online) create();
          }}
        >
          {failed && (
            <Alert live title={t("The project wasn't created")} tone="danger">
              {t("The connection dropped.")}{" "}
              {t("The name is still here, so you can try again.")}
            </Alert>
          )}
          <Input
            data-autofocus
            error={submitted ? error : ""}
            hint={t("You can rename it later.")}
            id="project-name"
            label={t("Project name")}
            maxLength={MAX_PROJECT_NAME_LENGTH}
            onChange={(event) => setName(event.target.value)}
            readOnly={busy}
            value={name}
          />
        </form>
      </Dialog>
    </>
  );
});
