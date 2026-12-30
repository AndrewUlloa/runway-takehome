import { useText } from "@repo/shared/content/text";
import { type AuditEvent, addressOf } from "@repo/shared/sim/organization";
import { changeText } from "./words";

/** A table, or a list on phones. */
export function AuditTable({ events }: { events: readonly AuditEvent[] }) {
  const text = useText();
  const { t, shortDay, clock } = text;
  const rows = events.map((event) => ({
    id: `${event.at} ${changeText(event, text)}`,
    when: `${shortDay(event.at)}, ${clock(event.at)}`,
    who: event.who ?? "Runway",
    change: changeText(event, text),
    from: addressOf(event) ?? t("Automatic"),
  }));
  return (
    <>
      <table className="figures max-md:hidden" data-kind="audit">
        <caption className="visually-hidden">{t("Audit log")}</caption>
        <thead>
          <tr>
            <th scope="col">{t("When")}</th>
            <th scope="col">{t("Who")}</th>
            <th scope="col">{t("What changed")}</th>
            <th scope="col">{t("From")}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(({ id, when, who, change, from }) => (
            <tr key={id}>
              <td>{when}</td>
              <td>{who}</td>
              <th scope="row">{change}</th>
              <td>{from}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <ul className="audit-list md:hidden">
        {rows.map(({ id, when, who, change }) => (
          <li key={id}>
            <p className="font-medium">{change}</p>
            <p className="row-body">
              {who}, {when}
            </p>
          </li>
        ))}
      </ul>
    </>
  );
}
