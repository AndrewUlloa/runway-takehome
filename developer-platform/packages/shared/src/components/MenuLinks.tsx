import { ROUTES } from "../content/links";
import { type Lang, localPath } from "../content/locales";
import { translator } from "../content/translate";

const LINKS = [
  { label: "Docs", href: ROUTES.quickstart },
  { label: "API reference", href: "/api", englishOnly: true },
  { label: "Playground", href: ROUTES.playground },
  { label: "Console", href: ROUTES.keys },
];

/** The top of the phone menu: the parts of the site that the header leaves out. */
export function MenuLinks({ lang }: { lang: Lang }) {
  const t = translator(lang);
  return (
    <ul className="menu-links">
      {LINKS.map(({ label, href, englishOnly }) => (
        <li key={label}>
          <a
            className="nav-item"
            href={englishOnly ? href : localPath(href, lang)}
          >
            {t(label)}
          </a>
        </li>
      ))}
    </ul>
  );
}
