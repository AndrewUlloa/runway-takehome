// Where the site lives, and whether search engines and AI crawlers may use it.

export const SITE = "https://developer-platform-concept.vercel.app";
export const SITE_NAME = "Runway Dev concept by Andrew Ulloa";
export const AUTHOR = "Andrew Ulloa";
/** The code of this site. */
export const REPOSITORY = "https://github.com/AndrewUlloa/runway-takehome";
/** Who wrote the docs' text. */
export const COMPANY = { name: "Runway", url: "https://runwayml.com" };
/** For files that only machines read. Pages and copied text leave it out. */
export const SOURCE = "Sample docs, not Runway's official ones.";
export const OFFICIAL_DOCS = "https://docs.dev.runwayml.com";

/** Keeps every page out of search. Making the site public is Andrew's choice.
 * vercel.json sends the same rule as a header, and a test keeps them equal. */
export const HIDDEN = true;

export const absolute = (path: string) => new URL(path, SITE).href;
