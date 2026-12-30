"use client";

import { ROUTES } from "@repo/shared/content/links";
import { localized, useText } from "@repo/shared/content/text";
import { cn } from "@repo/shared/lib/utils";
import { presetFor } from "@repo/shared/sim/presets";
import {
  currentProject,
  projectNameError,
  projectsOf,
} from "@repo/shared/sim/projects";
import { MODELS } from "@repo/shared/sim/request";
import { SAMPLE_PROJECT } from "@repo/shared/sim/store";
import { updateDemo, useDemo } from "@repo/shared/sim/use-demo";
import { Button } from "@repo/shared/ui/button";
import { Checkbox } from "@repo/shared/ui/checkbox";
import { Dialog } from "@repo/shared/ui/dialog";
import { Input } from "@repo/shared/ui/field";
import { RadioCards } from "@repo/shared/ui/radio-cards";
import { useRef, useState } from "react";
import { CheckRow } from "./CheckRow";
import { clipUri, LIBRARY } from "./clips";
import { useGate } from "./use-gate";

/** Copies sample files from the Runway app, and opens one as a draft. */
export const Import = localized(function Import() {
  const { t, to } = useText();
  const state = useDemo();
  const button = useRef<HTMLDivElement>(null);
  const { gate, gateDialog } = useGate(
    () =>
      document.getElementById("import-title") ??
      document.getElementById("import-connect"),
  );
  const [chosen, setChosen] = useState<string[]>([]);
  const [target, setTarget] = useState<"current" | "new">("current");
  const [name, setName] = useState("");
  const [rights, setRights] = useState(false);
  const [checked, setChecked] = useState(false);
  const [done, setDone] = useState<{ project: string; ids: string[] } | null>(
    null,
  );

  const project = state?.account ? currentProject(state).name : SAMPLE_PROJECT;
  const projects = state?.account ? projectsOf(state) : [];
  const nameError =
    target === "new" ? (projectNameError(name, projects, t) ?? "") : "";
  const many = (count: number, one: string, more: string) =>
    count === 1 ? one : more.replace("{count}", String(count));

  const open = (id: string) => {
    const clip = LIBRARY.find((item) => item.id === id);
    if (!clip) return;
    const request = {
      model: "aleph2",
      videoUri: clipUri(clip),
      promptText: clip.prompt,
    } as const;
    const { id: start } = presetFor(request);
    updateDemo((current) => ({
      ...current,
      // The run belongs to the project that the file went into.
      projectId: current.imports?.[id] ?? current.projectId,
      drafts: { ...current.drafts, [start]: request },
    }));
    location.assign(`${to(ROUTES.playground)}?start=${start}`);
  };

  const bringIn = () => {
    if (!state) return;
    setChecked(true);
    if (nameError) {
      document.getElementById("import-project")?.focus();
      return;
    }
    const added =
      target === "new" ? { id: crypto.randomUUID(), name: name.trim() } : null;
    const goal = added?.id ?? currentProject(state).id;
    updateDemo((current) => ({
      ...current,
      projects: added ? [...current.projects, added] : current.projects,
      imports: {
        ...current.imports,
        ...Object.fromEntries(chosen.map((id) => [id, goal])),
      },
    }));
    setDone({ project: added?.name ?? project, ids: chosen });
    setTarget("current");
    setName("");
    setChosen([]);
    setRights(false);
    setChecked(false);
  };

  if (!state) return null;

  if (!state.imports) {
    return (
      <div className="flex h-full items-center px-(--space-gutter) py-(--space-page-block)">
        <div className="empty">
          <h1 className="font-medium text-heading-5 tracking-heading">
            {t("Connect your Runway app account")}
          </h1>
          <p>
            {t(
              "You choose what to copy, and you can disconnect at any time. This demo connects to sample files.",
            )}
          </p>
          <Button
            id="import-connect"
            onClick={() =>
              gate(
                {
                  signUp: {
                    title: t("Sign up to bring in files"),
                    description: t("Your files need a project to go into."),
                  },
                },
                () => {
                  updateDemo((current) => ({ ...current, imports: {} }));
                  requestAnimationFrame(() =>
                    document.getElementById("import-title")?.focus(),
                  );
                },
              )
            }
            size="lg"
            variant="primary"
          >
            {t("Connect")}
          </Button>
        </div>
        {gateDialog}
      </div>
    );
  }

  const { imports } = state;
  return (
    <div className="flex h-full flex-col lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,336px)]">
      <div className="grid min-h-0 content-start gap-6 px-(--space-gutter) py-(--space-page-block) max-md:px-(--space-panel-padding) md:max-lg:flex-1 md:overflow-y-auto">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="grid flex-1 basis-60 gap-1">
            <h1
              className="font-medium text-heading-4 tracking-heading outline-none md:text-heading-2"
              id="import-title"
              tabIndex={-1}
            >
              {t("Bring in from Runway")}
            </h1>
            <p className="text-text-secondary">
              {t(
                "We copy your choice into this account. The original stays in the Runway app. Copying is free.",
              )}
            </p>
          </div>
          <Button
            onClick={() => {
              updateDemo((current) => ({ ...current, imports: null }));
              setChosen([]);
              requestAnimationFrame(() =>
                document.getElementById("import-connect")?.focus(),
              );
            }}
            size="lg"
            variant="secondary"
          >
            {t("Disconnect")}
          </Button>
        </div>
        <ul className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {LIBRARY.map((clip) => {
            const { id, title, still, seconds, uploaded } = clip;
            const picked = chosen.includes(id);
            const place = projects.find((one) => one.id === imports[id])?.name;
            return (
              <li
                className={cn(
                  "relative grid content-start gap-3 rounded-2xl border bg-bg-secondary p-2 max-md:grid-cols-[112px_minmax(0,1fr)] max-md:items-center",
                  picked ? "border-focus-solid" : "border-transparent",
                )}
                key={id}
              >
                <label className="contents cursor-pointer" htmlFor={id}>
                  <img
                    alt=""
                    className="aspect-video w-full rounded-lg object-cover"
                    height={still.height}
                    src={still.src}
                    width={still.width}
                  />
                  <span className="grid px-1 pb-1 max-md:pe-9">
                    <span className="font-medium" id={`${id}-title`}>
                      {t(title)}
                    </span>
                    <span
                      className="text-secondary text-text-secondary"
                      id={`${id}-about`}
                    >
                      {uploaded
                        ? t("Video, {count} seconds, uploaded", {
                            count: String(seconds),
                          })
                        : t("Video, {count} seconds, {model}", {
                            count: String(seconds),
                            model: MODELS.aleph2.name,
                          })}
                      {place && (
                        <span className="block">
                          {t("In {project}", { project: place })}
                        </span>
                      )}
                    </span>
                  </span>
                </label>
                <span className="absolute max-md:end-3 max-md:top-1/2 max-md:-translate-y-1/2 md:start-4 md:top-3.5">
                  <Checkbox
                    aria-describedby={`${id}-about`}
                    aria-labelledby={`${id}-title`}
                    checked={picked}
                    id={id}
                    onCheckedChange={(on) =>
                      setChosen((ids) =>
                        on ? [...ids, id] : ids.filter((other) => other !== id),
                      )
                    }
                  />
                </span>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="flex min-h-0 flex-col border-border-default max-lg:flex-none max-lg:border-t lg:border-s">
        <div className="grid min-h-0 flex-1 content-start gap-4 overflow-y-auto p-(--space-panel-padding)">
          <h2 className="font-medium text-title" id="import-target">
            {t("Where should these go?")}
          </h2>
          <RadioCards
            labelledBy="import-target"
            onChange={setTarget}
            options={[
              {
                value: "current",
                label: project,
                hint: t("Your current project"),
              },
              {
                value: "new",
                label: t("New project"),
                hint: t("You name it here"),
              },
            ]}
            value={target}
          />
          {target === "new" && (
            <Input
              error={checked && nameError ? nameError : undefined}
              id="import-project"
              label={t("Project name")}
              maxLength={64}
              onChange={(event) => setName(event.target.value)}
              value={name}
            />
          )}
        </div>
        <div
          className="grid gap-3 border-border-default border-t bg-bg-primary p-(--space-panel-padding) max-md:sticky max-md:bottom-0 [@media(height<480px)]:max-md:static [html[data-keyboard]_&]:max-md:static"
          ref={button}
        >
          <CheckRow
            checked={rights}
            label={t("I have the rights to use these files.")}
            onChange={setRights}
          />
          <p className="text-secondary text-text-secondary" id="import-hint">
            {chosen.length === 0
              ? t("Choose at least one file.")
              : rights
                ? t(
                    "New runs use this account's credits, not credits from the Runway app.",
                  )
                : t("Check the box to continue.")}
          </p>
          <Button
            aria-describedby="import-hint"
            blocked={chosen.length === 0 || !rights}
            data-bring-in
            onClick={bringIn}
            size="lg"
            variant="primary"
          >
            {chosen.length === 0
              ? t("Bring in files")
              : many(
                  chosen.length,
                  t("Bring in 1 file"),
                  t("Bring in {count} files"),
                )}
          </Button>
        </div>
      </div>
      <Dialog
        actions={
          <Button
            data-autofocus
            onClick={() => setDone(null)}
            size="lg"
            variant="secondary"
          >
            {t("Done")}
          </Button>
        }
        description={t("Open one to edit it. Nothing runs yet.")}
        onClose={() => setDone(null)}
        open={done !== null}
        returnTo={() =>
          button.current?.querySelector<HTMLElement>("[data-bring-in]") ?? null
        }
        title={many(
          done?.ids.length ?? 0,
          t("1 file is in {project}", { project: done?.project ?? "" }),
          t("{count} files are in {project}", {
            project: done?.project ?? "",
          }),
        )}
      >
        <ul className="border-border-default border-t">
          {LIBRARY.filter(({ id }) => done?.ids.includes(id)).map(
            ({ id, title }) => (
              <li
                className="flex items-center justify-between gap-4 border-border-default border-b py-2"
                key={id}
              >
                {t(title)}
                <Button
                  aria-label={t("Open: {title}", { title: t(title) })}
                  onClick={() => open(id)}
                  variant="secondary"
                >
                  {t("Open")}
                </Button>
              </li>
            ),
          )}
        </ul>
      </Dialog>
    </div>
  );
});
