import { type ComponentType, lazy } from "react";
import type MarkdownType from "./Markdown";

type Props = Parameters<typeof MarkdownType>[0];

let ready: ComponentType<Props> | undefined;

/** Loads apart from the page, so a page without questions stays light. */
export const loadMarkdown = () =>
  import("./Markdown").then((module) => {
    ready = module.default;
    return module;
  });

const Later = lazy(loadMarkdown);

/** React shows a fallback for at least 300 ms, also for a part that has loaded.
 * One that is here already doesn't need it. */
export const markdownView = () => ready ?? Later;
