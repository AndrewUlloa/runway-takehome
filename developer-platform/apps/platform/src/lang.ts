import { LANGS, type Lang } from "@repo/shared/content/locales";
import { notFound } from "next/navigation";

/** The language in a route's address. */
export async function langOf(params: Promise<{ lang: string }>): Promise<Lang> {
  const { lang } = await params;
  return LANGS.find((known) => known === lang) ?? notFound();
}
