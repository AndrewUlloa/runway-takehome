import { ROUTES } from "@repo/shared/content/links";
import { localPath } from "@repo/shared/content/locales";
import { useText } from "@repo/shared/content/text";

/** The log in page, which comes back to this one. Only for parts that render
 * after the saved state has loaded, because the address is known only then. */
export function useLogIn(): string {
  const { lang } = useText();
  if (typeof location === "undefined") return localPath(ROUTES.logIn, lang);
  const next = encodeURIComponent(`${location.pathname}${location.search}`);
  return `${localPath(ROUTES.logIn, lang)}?next=${next}`;
}
