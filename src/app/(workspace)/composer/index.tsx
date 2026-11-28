"use client";

import { type FormEvent, useEffect, useId, useRef, useState } from "react";
import { cn } from "../../../lib/cn";
import { AccountRail } from "./account-rail";
import styles from "./composer.module.css";
import { ComposerSettings } from "./composer-settings";
import { DemoResponse, type DemoResult } from "./demo-response";
import { ComposerIcon } from "./icons";
import { type MediaReference, MediaReferences } from "./media-references";
import { SketchPad } from "./sketch-pad";
import { composerButton } from "./variants";

const suggestionSets = [
  ["Carry the motion through", "Explore a new setting", "Build a short scene"],
  [
    "Match the light between shots",
    "Find a quieter ending",
    "Storyboard an opening",
  ],
  ["Follow the subject", "Make the cut feel seamless", "Try a wider view"],
] as const;
const prompts: Record<string, string> = {
  "Carry the motion through":
    "Carry the truck’s motion through the cut, keeping its direction and speed consistent.",
  "Explore a new setting":
    "Explore a forest setting for this scene, keeping the subject and camera movement.",
  "Build a short scene":
    "Build a short scene around a truck moving through an unexpected landscape.",
  "Match the light between shots":
    "Match the warm afternoon light across these shots.",
  "Find a quieter ending":
    "Find a quieter ending that holds on the landscape after the truck leaves.",
  "Storyboard an opening":
    "Storyboard an opening that introduces the landscape before revealing the truck.",
  "Follow the subject":
    "Follow the truck with a slow tracking shot, preserving its movement.",
  "Make the cut feel seamless":
    "Make this cut feel seamless by carrying the subject’s motion into the next shot.",
  "Try a wider view":
    "Try a wider view that shows more of the landscape around the truck.",
};

export default function HomeComposer() {
  const id = useId();
  const [prompt, setPrompt] = useState("");
  const [suggestionSet, setSuggestionSet] = useState(0);
  const [references, setReferences] = useState<MediaReference[]>([]);
  const [feedback, setFeedback] = useState("");
  const [panel, setPanel] = useState<"add" | "settings" | "sketch" | null>(
    null,
  );
  const [mode, setMode] = useState("Ask");
  const [quality, setQuality] = useState("Quality");
  const [result, setResult] = useState<DemoResult | null>(null);
  const promptRef = useRef<HTMLTextAreaElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const sketchButtonRef = useRef<HTMLButtonElement>(null);
  const addRef = useRef<HTMLButtonElement>(null);
  const settingsRef = useRef<HTMLButtonElement>(null);
  const ownedUrls = useRef(new Set<string>());
  const sequence = useRef(0);

  useEffect(() => {
    const urls = ownedUrls.current;
    return () => {
      for (const url of urls) URL.revokeObjectURL(url);
    };
  }, []);

  function closePanel() {
    if (panel === "sketch") sketchButtonRef.current?.focus();
    if (panel === "add") addRef.current?.focus();
    if (panel === "settings") settingsRef.current?.focus();
    setPanel(null);
  }

  function addFiles(files: FileList | null) {
    if (!files?.length) return;
    const next: MediaReference[] = [];
    const problems: string[] = [];
    for (const file of Array.from(files)) {
      if (references.length + next.length >= 4) {
        problems.push("Use up to four references.");
        break;
      }
      const kind = file.type.startsWith("image/")
        ? "image"
        : file.type.startsWith("video/")
          ? "video"
          : null;
      if (!kind) {
        problems.push(`${file.name}: choose an image or video.`);
        continue;
      }
      if (file.size > 25 * 1024 * 1024) {
        problems.push(`${file.name}: the local preview limit is 25 MB.`);
        continue;
      }
      const url = URL.createObjectURL(file);
      ownedUrls.current.add(url);
      next.push({
        id: `reference-${++sequence.current}`,
        name: file.name,
        kind,
        url,
        detail: `${file.size < 1024 * 1024 ? `${Math.max(1, Math.round(file.size / 1024))} KB` : `${(file.size / (1024 * 1024)).toFixed(1)} MB`} · local ${kind}`,
      });
    }
    setReferences((current) => [...current, ...next]);
    setFeedback(
      [
        next.length
          ? `${next.length} ${next.length === 1 ? "reference added" : "references added"}. Kept in this browser.`
          : "",
        ...problems,
      ]
        .filter(Boolean)
        .join(" "),
    );
    setPanel(null);
    promptRef.current?.focus();
  }

  function removeReference(referenceId: string) {
    const item = references.find((reference) => reference.id === referenceId);
    if (item && ownedUrls.current.delete(item.url))
      URL.revokeObjectURL(item.url);
    setReferences((current) =>
      current.filter((reference) => reference.id !== referenceId),
    );
    setFeedback(`${item?.name ?? "Reference"} removed.`);
    promptRef.current?.focus();
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    if (!prompt.trim()) {
      promptRef.current?.focus();
      return;
    }
    setPanel(null);
    setResult({
      prompt: prompt.trim(),
      mode,
      quality,
      references: references.length,
    });
    setFeedback(
      "Demo response ready. Your draft and references remain available to edit.",
    );
  }

  return (
    <section aria-label="Creative composer" className={styles.root}>
      <AccountRail onDismiss={() => promptRef.current?.focus()} />
      <form
        className={styles.surface}
        onSubmit={submit}
        onKeyDown={(event) => {
          if (event.key === "Escape" && panel) {
            event.preventDefault();
            closePanel();
          }
        }}
      >
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <button
            className={composerButton({ intent: "outline" })}
            onClick={() => fileRef.current?.click()}
            type="button"
          >
            <ComposerIcon name="upload" />
            Reference
          </button>
          <button
            aria-controls={`${id}-sketch`}
            aria-expanded={panel === "sketch"}
            className={composerButton({ intent: "outline" })}
            onClick={() => setPanel(panel === "sketch" ? null : "sketch")}
            ref={sketchButtonRef}
            type="button"
          >
            <ComposerIcon name="sketch" />
            Sketch
          </button>
          {prompt && (
            <button
              className={cn(composerButton(), "ml-auto")}
              onClick={() => {
                setPrompt("");
                setResult(null);
                setFeedback("Prompt cleared.");
                promptRef.current?.focus();
              }}
              type="button"
            >
              Clear prompt
            </button>
          )}
        </div>
        <input
          accept="image/*,video/*"
          className="hidden"
          multiple
          onChange={(event) => {
            addFiles(event.currentTarget.files);
            event.currentTarget.value = "";
          }}
          ref={fileRef}
          tabIndex={-1}
          type="file"
        />
        <MediaReferences items={references} onRemove={removeReference} />
        {panel === "sketch" && (
          <div className="mb-4" id={`${id}-sketch`}>
            <SketchPad
              onCancel={closePanel}
              onSave={(url) => {
                if (references.length >= 4) {
                  setFeedback(
                    "Use up to four references. Remove one before adding a sketch.",
                  );
                  closePanel();
                  return;
                }
                setReferences((current) => [
                  ...current,
                  {
                    id: `reference-${++sequence.current}`,
                    name: `Sketch ${sequence.current}`,
                    url,
                    kind: "image",
                    detail: "Local sketch",
                  },
                ]);
                setFeedback("Sketch attached. Kept in this browser.");
                closePanel();
              }}
            />
          </div>
        )}
        <label className="sr-only" htmlFor="cutroom-composer-prompt">
          Describe your image, video, or edit
        </label>
        <textarea
          aria-describedby={`${id}-demo ${id}-feedback`}
          className={styles.prompt}
          id="cutroom-composer-prompt"
          maxLength={4000}
          onChange={(event) => setPrompt(event.currentTarget.value)}
          onKeyDown={(event) => {
            if (
              event.key === "Enter" &&
              !event.shiftKey &&
              !event.nativeEvent.isComposing
            ) {
              event.preventDefault();
              event.currentTarget.form?.requestSubmit();
            }
          }}
          placeholder="Describe an image, a video, or the cut you want to change…"
          ref={promptRef}
          rows={3}
          value={prompt}
        />
        <fieldset
          aria-label="Prompt suggestions"
          className={styles.suggestions}
        >
          {suggestionSets[suggestionSet].map((suggestion) => (
            <button
              className={cn(
                composerButton({ intent: "outline" }),
                "min-h-8 rounded-full px-3 font-normal",
              )}
              key={suggestion}
              onClick={() => {
                setPrompt(prompts[suggestion]);
                setFeedback(`Suggestion selected: ${suggestion}.`);
                promptRef.current?.focus();
              }}
              type="button"
            >
              {suggestion}
            </button>
          ))}
          <button
            aria-label="Refresh prompt suggestions"
            className={composerButton({ icon: true })}
            onClick={() => {
              setSuggestionSet(
                (current) => (current + 1) % suggestionSets.length,
              );
              setFeedback("New prompt suggestions ready.");
            }}
            type="button"
          >
            <ComposerIcon name="refresh" />
          </button>
        </fieldset>
        <div className={styles.toolbar}>
          <button
            aria-controls={`${id}-add`}
            aria-expanded={panel === "add"}
            aria-label="Add to prompt"
            className={composerButton({ icon: true })}
            onClick={() => setPanel(panel === "add" ? null : "add")}
            ref={addRef}
            type="button"
          >
            <ComposerIcon name="plus" />
          </button>
          <div className="ml-auto flex min-w-0 items-center gap-2">
            <button
              aria-controls={`${id}-settings`}
              aria-expanded={panel === "settings"}
              className={composerButton()}
              onClick={() => setPanel(panel === "settings" ? null : "settings")}
              ref={settingsRef}
              type="button"
            >
              <ComposerIcon name="settings" />
              <span>
                {mode} <span className="text-muted">· {quality}</span>
              </span>
            </button>
            <button
              aria-label="Send prompt"
              className={composerButton({ intent: "accent", icon: true })}
              disabled={!prompt.trim()}
              type="submit"
            >
              <ComposerIcon name="arrow" />
            </button>
          </div>
        </div>
        {panel === "add" && (
          <section
            aria-label="Add to prompt"
            className="mt-3 flex flex-wrap gap-2 rounded-control border border-line bg-canvas p-3"
            id={`${id}-add`}
          >
            <button
              className={composerButton({ intent: "outline" })}
              onClick={() => fileRef.current?.click()}
              type="button"
            >
              Add image or video
            </button>
            <button
              className={composerButton({ intent: "outline" })}
              disabled={references.length >= 4}
              onClick={() => {
                setReferences((current) => [
                  ...current,
                  {
                    id: `reference-${++sequence.current}`,
                    name: "Sample sequence still",
                    url: "/stills/moss.webp",
                    kind: "image",
                    detail: "Prepared demo media",
                  },
                ]);
                setFeedback("Sample sequence still attached.");
                closePanel();
              }}
              type="button"
            >
              Use sample reference
            </button>
            <button
              className={composerButton()}
              onClick={closePanel}
              type="button"
            >
              Cancel
            </button>
          </section>
        )}
        {panel === "settings" && (
          <ComposerSettings
            id={`${id}-settings`}
            mode={mode}
            quality={quality}
            onModeChange={setMode}
            onQualityChange={setQuality}
            onDone={closePanel}
          />
        )}
      </form>
      <div className="px-1 pt-3 text-xs leading-relaxed text-muted">
        <p id={`${id}-demo`}>
          Local demo · prepared media · nothing is uploaded. Enter to send,
          Shift + Enter for a new line.
        </p>
        <p
          aria-live="polite"
          className="mt-1 min-h-5"
          id={`${id}-feedback`}
          role="status"
        >
          {feedback}
        </p>
      </div>
      {result && <DemoResponse result={result} />}
    </section>
  );
}
