import { ROUTES } from "@repo/shared/content/links";
import { useText } from "@repo/shared/content/text";
import { YEAR_STARTS } from "@repo/shared/sim/contract";
import { DOMAIN, ORGANIZATION } from "@repo/shared/sim/organization";
import { Button, ButtonLink } from "@repo/shared/ui/button";
import { type ReactNode, useRef, useState } from "react";
import { useOnline } from "../../playground/hooks";
import { Message } from "../Message";
import { Meter } from "../Meter";
import { Notice } from "../Notice";
import { Offline } from "../Offline";
import {
  ADMIN,
  CONTACT,
  DONE,
  FIRST_KEY,
  MANAGER,
  PROJECT,
  STEPS,
  type Step,
} from "./examples";
import { ContractFacts, DoneBadge, Row } from "./rows";
import { SetupDialog, type SetupStep } from "./SetupDialog";

/** What each step says before and after it's done. */
function useSteps() {
  const { t, count } = useText();
  const steps: Record<Step, { title: string; todo: string; done: string }> = {
    "sign-on": {
      title: t("Connect single sign-on"),
      todo: t("So people log in with your company account"),
      done: t("Okta, required for {domain}", { domain: DOMAIN }),
    },
    contact: {
      title: t("Add an invoice contact"),
      todo: t("Invoices go to Dana Wells until you do"),
      done: CONTACT,
    },
    team: {
      title: t("Invite your team"),
      todo: t("You're the only person so far"),
      done: count(4, "{count} person", "{count} people"),
    },
    project: {
      title: t("Move your current project"),
      todo: t("{project} still uses purchased credits", { project: PROJECT }),
      done: t("{project} uses contract credits", { project: PROJECT }),
    },
    key: {
      title: t("Create your first production key"),
      todo: t("It will use contract credits"),
      done: t("{key}, used a minute ago", { key: FIRST_KEY }),
    },
  };
  return steps;
}

export function Setup({ example }: { example: keyof typeof DONE }) {
  const { t, to, monthDay } = useText();
  const online = useOnline();
  const steps = useSteps();
  const [done, setDone] = useState<readonly Step[]>(DONE[example]);
  const [last, setLast] = useState<SetupStep | null>(
    example === "progress" ? "contact" : null,
  );
  const [step, setStep] = useState<SetupStep>("contact");
  const [open, setOpen] = useState(false);
  /** A new number starts the dialog again with nothing left over. */
  const [visit, setVisit] = useState(0);
  const changed = useRef(false);
  const notice = useRef<HTMLElement>(null);

  const show = (next: SetupStep) => {
    changed.current = false;
    setVisit((current) => current + 1);
    setStep(next);
    setOpen(true);
  };
  const next = STEPS.find((id) => !done.includes(id));
  const variant = (id: Step) => (id === next ? "primary" : "secondary");
  const link = (id: Step, href: string, label: string) => (
    <ButtonLink
      aria-label={steps[id].title}
      href={href}
      size="page"
      variant={variant(id)}
    >
      {label}
    </ButtonLink>
  );
  const opens = (id: SetupStep, label: string, more: string) => (
    <Button
      aria-label={more}
      blocked={!online}
      id={`setup-${id}`}
      onClick={() => show(id)}
      size="page"
      variant={variant(id)}
    >
      {label}
    </Button>
  );
  const actions: Record<Step, ReactNode> = {
    "sign-on": link("sign-on", to(ROUTES.security), t("Connect")),
    contact: opens("contact", t("Add"), steps.contact.title),
    team: link("team", to(ROUTES.members), t("Invite")),
    project: opens(
      "project",
      t("Review"),
      t("Review moving {project}", { project: PROJECT }),
    ),
    key: link("key", `${to(ROUTES.keys)}?create`, t("Create key")),
  };

  const finished = done.length === STEPS.length;
  const [title, body] = finished
    ? [
        t("Setup is finished"),
        t("{key} made its first request. This list goes away tomorrow.", {
          key: FIRST_KEY,
        }),
      ]
    : last === "project"
      ? [
          t("{project} uses contract credits now", { project: PROJECT }),
          t("Its keys kept working, and nothing changes in your code."),
        ]
      : last === "contact"
        ? [
            t("Invoice contact added"),
            t(
              "{email} gets the next invoice. They don't need a Runway account.",
              {
                email: CONTACT,
              },
            ),
          ]
        : [
            t("Your contract is active"),
            t("Contract credits and limits are on now."),
          ];

  return (
    <>
      <Notice
        action={
          finished && (
            <ButtonLink
              href={to(ROUTES.contract)}
              size="page"
              variant="secondary"
            >
              {t("Open billing")}
            </ButtonLink>
          )
        }
        ref={notice}
        title={title}
        tone="success"
      >
        {body}
      </Notice>
      <Offline>
        {t("You can't change anything until you're connected again.")}
      </Offline>
      <div className="console-head">
        <div>
          <h1>
            {t("Set up {organization} Enterprise", {
              organization: ORGANIZATION,
            })}
          </h1>
          <p>
            {t("Your contract started on {date}.", {
              date: monthDay(YEAR_STARTS),
            })}{" "}
            {t("{name} is your account manager.", { name: MANAGER })}
          </p>
        </div>
      </div>
      <div className="setup-steps">
        <Meter
          label={t("Setup")}
          max={STEPS.length}
          role="progressbar"
          text={t("{done} of {total} done", {
            done: String(done.length),
            total: String(STEPS.length),
          })}
          value={done.length}
        >
          {finished ? t("All done.") : t("Do these in any order.")}
        </Meter>
        <ol className="console-rows" data-beside>
          {STEPS.map((id) => {
            const ready = done.includes(id);
            return (
              <Row
                action={!ready && actions[id]}
                badge={ready && <DoneBadge />}
                key={id}
                title={steps[id].title}
              >
                {ready ? steps[id].done : steps[id].todo}
              </Row>
            );
          })}
        </ol>
      </div>
      <ContractFacts />
      <p className="text-text-secondary">
        {t("A contract also changes how an organization is closed.")}{" "}
        <a href={`${to(ROUTES.organization)}?example=contract`}>
          {t("See organization settings with a contract")}
        </a>
        .
      </p>
      <SetupDialog
        key={visit}
        onClose={() => setOpen(false)}
        onDone={(id) => {
          changed.current = true;
          setDone([...done, id]);
          setLast(id);
          setOpen(false);
        }}
        open={open}
        returnTo={() =>
          (changed.current ? notice.current : null) ??
          document.getElementById(`setup-${step}`)
        }
        step={step}
      />
    </>
  );
}

/** The same list for someone whose role can't do most of it. */
export function DeveloperSetup() {
  const { t, to, monthDay } = useText();
  const steps = useSteps();
  return (
    <>
      <div className="console-head">
        <div>
          <h1>
            {t("Set up {organization} Enterprise", {
              organization: ORGANIZATION,
            })}
          </h1>
          <p>
            {t("Your contract started on {date}.", {
              date: monthDay(YEAR_STARTS),
            })}
          </p>
        </div>
      </div>
      <section aria-labelledby="setup-title" className="console-section">
        <h2 id="setup-title">{t("Setup")}</h2>
        <ol className="console-rows" data-beside>
          {STEPS.map((id) => {
            const ready = id !== "project" && id !== "key";
            return (
              <Row
                action={
                  id === "key" && (
                    <ButtonLink
                      aria-label={steps.key.title}
                      href={`${to(ROUTES.keys)}?create`}
                      size="page"
                      variant="primary"
                    >
                      {t("Create key")}
                    </ButtonLink>
                  )
                }
                badge={ready && <DoneBadge />}
                key={id}
                title={steps[id].title}
              >
                {ready
                  ? steps[id].done
                  : id === "key"
                    ? t("You can do this one")
                    : t("For owners and admins")}
              </Row>
            );
          })}
        </ol>
      </section>
      <Message
        actions={
          <ButtonLink href={to(ROUTES.approvals)} size="lg" variant="secondary">
            {t("Ask {name}", { name: ADMIN })}
          </ButtonLink>
        }
        title={t("{name} is setting this up", { name: ADMIN })}
      >
        {t(
          "Your role is Developer, so the contract and invoices aren't shown to you.",
        )}
      </Message>
    </>
  );
}
