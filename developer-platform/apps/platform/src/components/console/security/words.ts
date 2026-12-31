import type { Text } from "@repo/shared/content/text";
import type { Change, KeyRules, Kind } from "@repo/shared/sim/organization";
import { roleName } from "../team/roles";

export const kindName = (kind: Kind, { t }: Text) =>
  ({
    people: t("Login and people"),
    keys: t("Keys"),
    money: t("Money and limits"),
    projects: t("Projects"),
    webhooks: t("Webhooks"),
  })[kind];

export const limitName = (days: KeyRules["days"], { t }: Text) =>
  days === null
    ? t("No limit")
    : days === 365
      ? t("1 year")
      : t("{count} days", { count: String(days) });

export const creatorsName = (creators: KeyRules["creators"], { t }: Text) =>
  creators === "admins" ? t("Admins only") : t("Admins and Developers");

/** One line of the audit log. */
export function changeText(change: Change, text: Text): string {
  const { t, count, credits, monthDay } = text;
  switch (change.what) {
    case "sso-connected":
      return t("Connected {provider}", { provider: change.name });
    case "sso-required":
      return t("Required single sign-on with {provider}", {
        provider: change.name,
      });
    case "sso-optional":
      return t("Stopped requiring single sign-on");
    case "removed":
      return t("Removed {name}", { name: change.name });
    case "left":
      return t("{name} left", { name: change.name });
    case "joined":
      return t("{name} joined", { name: change.name });
    case "projects-changed":
      return t("Changed the projects {name} can use", { name: change.name });
    case "withdrew":
      return t("Withdrew the invitation for {name}", { name: change.name });
    case "keys-given":
      return count(
        change.keys,
        "Gave {name} {count} key",
        "Gave {name} {count} keys",
        { name: change.name },
      );
    case "join-as":
      return t("New people join as {role}", {
        role: roleName(change.role, text),
      });
    case "code-used":
      return t("Logged in with a recovery code");
    case "codes-replaced":
      return t("Replaced the recovery codes");
    case "rule-scheduled":
      return t("Scheduled a key rule for {date}", {
        date: monthDay(change.startsAt),
      });
    case "rule-moved":
      return t("Moved the key rule to {date}", {
        date: monthDay(change.startsAt),
      });
    case "rule-changed":
      return t("Changed the key rules");
    case "rule-started":
      return change.keys === 0
        ? t("Key rule started")
        : `${t("Key rule started")}. ${count(change.keys, "{count} key stopped", "{count} keys stopped")}`;
    case "invited":
      return t("Invited {name} as {role}", {
        name: change.name,
        role: roleName(change.role, text),
      });
    case "role-changed":
      return t("Changed {name} from {from} to {to}", {
        name: change.name,
        from: roleName(change.from, text),
        to: roleName(change.to, text),
      });
    case "renamed":
      return t("Renamed the organization to {name}", { name: change.name });
    case "transfer-asked":
      return t("Asked {name} to become the owner", { name: change.name });
    case "transfer-cancelled":
      return t("Took back the request to {name}", { name: change.name });
    case "transfer-declined":
      return t("Declined to become the owner");
    case "owner-changed":
      return t("{name} became the owner", { name: change.name });
    case "closed":
      return `${t("Closed the organization")}. ${count(change.keys, "{count} key stopped", "{count} keys stopped")}`;
    case "reopened":
      return t("Reopened the organization");
    case "declined":
      return t("Declined a request from {name}", { name: change.name });
    case "credits-added":
      return t("Added {credits} that {name} asked for", {
        credits: credits(change.credits),
        name: change.name,
      });
    case "invoice":
      return t("Downloaded invoice {number}", { number: change.name });
    case "cap":
      return change.credits === null
        ? t("Removed the cap for {project}", { project: change.name })
        : t("Set the cap for {project} to {credits}", {
            project: change.name,
            credits: credits(change.credits),
          });
    case "key-created":
      return t("Created key {name} {last4}", change);
    case "key-expired":
      return t("Key {name} {last4} expired", change);
    case "key-disabled":
      return t("Disabled key {name} {last4}", change);
  }
}
