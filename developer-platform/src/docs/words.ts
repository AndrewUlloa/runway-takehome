// The words inside interactive parts. A page in another language passes them in,
// so the browser never downloads every translation.

import { fill } from "./locales";

export const WORDS = [
  "Code language",
  "Copied",
  "Copy",
  "Copy for LLMs",
  "Copy {language} code",
  "Couldn't copy",
  "Couldn't copy. Select the text instead.",
  "Dark",
  "Follow the device",
  "HTTP example",
  "Language",
  "Light",
  "More ways to use this page",
  "No",
  "Official SDK",
  "Runway CLI",
  "System",
  "Thanks. This demo doesn't send your answer.",
  "Theme",
  "View as Markdown",
  "Was this page helpful?",
  "Yes",
] as const;

export type Word = (typeof WORDS)[number];
export type Words = Record<Word, string>;

/** English when no words are passed in. */
export const say = (
  words: Words | undefined,
  word: Word,
  values?: Record<string, string>,
) => fill(words?.[word] ?? word, values);
