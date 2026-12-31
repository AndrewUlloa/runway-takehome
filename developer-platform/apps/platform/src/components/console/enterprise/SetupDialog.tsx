import { useText } from "@repo/shared/content/text";
import { ORGANIZATION } from "@repo/shared/sim/organization";
import { Button } from "@repo/shared/ui/button";
import { Dialog, type DialogStep } from "@repo/shared/ui/dialog";
import { Input } from "@repo/shared/ui/field";
import { useOnline } from "../../playground/hooks";
import { Facts } from "../Facts";
import { Failure, useSave } from "../settings/use-save";
import { CONTACT, ORDER, PROJECT, PURCHASED } from "./examples";

export type SetupStep = "contact" | "project";

/** Adds who gets invoices, or changes what pays for a project. */
export function SetupDialog({
  step,
  open,
  onClose,
  onDone,
  returnTo,
}: {
  step: SetupStep;
  open: boolean;
  onClose: () => void;
  onDone: (step: SetupStep) => void;
  returnTo: () => HTMLElement | null;
}) {
  const { t, number } = useText();
  const online = useOnline();
  const { busy, failed, failure, save } = useSave();
  const close = () => {
    if (!busy) onClose();
  };
  const submit = () => {
    if (online) save(() => onDone(step));
  };
  const actions = (label: string, working: string) => (
    <>
      <Button blocked={busy} onClick={close} size="lg" variant="secondary">
        {t("Cancel")}
      </Button>
      <Button
        blocked={busy || !online}
        busy={busy}
        busyLabel={working}
        onClick={submit}
        size="lg"
        variant="primary"
      >
        {failed ? t("Try again") : label}
      </Button>
    </>
  );

  const steps: Record<SetupStep, () => DialogStep> = {
    contact: () => ({
      title: t("Add an invoice contact"),
      description: t(
        "They get invoices and payment reminders by email. They don't need a Runway account, and they can't log in.",
      ),
      status: busy ? t("Saving…") : "",
      actions: actions(t("Add contact"), t("Saving…")),
      children: (
        <>
          {failed && (
            <Failure ref={failure} title={t("The contact wasn't added")}>
              {`${t("The connection dropped.")} ${t("Nothing has changed.")}`}
            </Failure>
          )}
          <Input
            hint={t(
              "A shared address works well, so invoices still arrive if someone leaves.",
            )}
            id="invoice-email"
            label={t("Email")}
            readOnly
            value={CONTACT}
          />
          <Input
            hint={t("We print it on every invoice.")}
            id="invoice-order"
            label={t("Purchase order number (optional)")}
            readOnly
            value={ORDER}
          />
          <p className="text-secondary text-text-secondary">
            {t("These are samples, and you can't type your own here.")}
          </p>
        </>
      ),
    }),
    project: () => ({
      title: t("Move {project} to your contract", { project: PROJECT }),
      description: t("This takes a few seconds. Your app keeps running."),
      status: busy ? t("Moving…") : "",
      actions: actions(t("Move project"), t("Moving…")),
      children: (
        <>
          {failed && (
            <Failure ref={failure} title={t("We couldn't move the project")}>
              {t("Nothing changed. {project} still uses purchased credits.", {
                project: PROJECT,
              })}
            </Failure>
          )}
          <Facts
            rows={[
              [
                t("API keys"),
                t("All keep working. Nothing changes in your code"),
              ],
              [t("Credits"), t("New requests use contract credits")],
              [
                t("{credits} purchased credits", {
                  credits: number(PURCHASED),
                }),
                t("Stay in {organization}. Ask Priya how you can use them", {
                  organization: ORGANIZATION,
                }),
              ],
              [t("Autobilling"), t("Turns off, so your card isn't charged")],
              [t("Limits"), t("Your contract limits apply")],
              [
                t("Training"),
                t(
                  "New content isn't used for training. Earlier content came under the Terms of Use",
                ),
              ],
            ]}
          />
        </>
      ),
    }),
  };

  return (
    <Dialog
      {...steps[step]()}
      keepOpenOutside={busy}
      offline={!online}
      onClose={close}
      open={open}
      returnTo={returnTo}
    />
  );
}
