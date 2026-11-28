"use client";

import {
  type ChangeEvent,
  type FormEvent,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import { cn } from "../../../lib/cn";
import { AccountRail } from "./account-rail";
import { AddToPrompt } from "./add-to-prompt";
import styles from "./composer.module.css";
import { ComposerModel, ComposerSettings } from "./composer-settings";
import { DemoResponse, type DemoResult } from "./demo-response";
import { Dictation } from "./dictation";
import { ComposerIcon } from "./icons";
import { type MediaReference, MediaReferences } from "./media-references";
import { PromptSuggestions } from "./prompt-suggestions";
import { SketchPad } from "./sketch-pad";
import { composerButton } from "./variants";

type ReferenceShortcut = { draft: string; offset: number };
const shortcutHint =
  "Reference menu open. Press Down Arrow to choose or Escape to keep typing.";

export default function HomeComposer() {
  const id = useId();
  const [prompt, setPrompt] = useState("");
  const [references, setReferences] = useState<MediaReference[]>([]);
  const [feedback, setFeedback] = useState("");
  const [sketchOpen, setSketchOpen] = useState(false);
  const [railVisible, setRailVisible] = useState(true);
  const [draggingFiles, setDraggingFiles] = useState(false);
  const [model, setModel] = useState("Auto");
  const [mode, setMode] = useState("Ask");
  const [quality, setQuality] = useState("Quality");
  const [result, setResult] = useState<DemoResult | null>(null);
  const [addOpen, setAddOpen] = useState(false);
  const [shortcut, setShortcut] = useState<ReferenceShortcut | null>(null);
  const promptRef = useRef<HTMLTextAreaElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const firstReferenceOption = useRef<HTMLButtonElement>(null);
  const pickerShortcut = useRef<ReferenceShortcut | null>(null);
  const composing = useRef(false);
  const sketchButtonRef = useRef<HTMLButtonElement>(null);
  const dragDepth = useRef(0);
  const atReferenceLimit = references.length >= 4;
  const ownedUrls = useRef(new Set<string>());
  const sequence = useRef(0);

  useEffect(() => {
    const urls = ownedUrls.current;
    return () => {
      for (const url of urls) URL.revokeObjectURL(url);
    };
  }, []);

  function closeSketch() {
    setSketchOpen(false);
    sketchButtonRef.current?.focus({ preventScroll: true });
  }

  function closeAddMenu() {
    setAddOpen(false);
    setFeedback((message) => (message === shortcutHint ? "" : message));
  }

  function changePrompt(event: ChangeEvent<HTMLTextAreaElement>) {
    const { selectionStart, value } = event.currentTarget;
    const input = event.nativeEvent as InputEvent;
    setPrompt(value);
    if (addOpen && shortcut) closeAddMenu();
    if (
      composing.current ||
      input.isComposing ||
      input.inputType !== "insertText" ||
      input.data !== "@"
    )
      return;
    const offset = selectionStart - 1;
    if (
      value[offset] !== "@" ||
      (offset > 0 && !/\s/.test(value[offset - 1])) ||
      (selectionStart < value.length && !/\s/.test(value[selectionStart]))
    )
      return;
    if (atReferenceLimit) {
      setFeedback("Remove a reference to add another.");
      return;
    }
    setShortcut({ draft: value, offset });
    setAddOpen(true);
    setFeedback(shortcutHint);
  }

  function consumeShortcut(used: ReferenceShortcut | null) {
    if (!used || prompt !== used.draft) return;
    const { draft, offset } = used;
    const text = draft.slice(0, offset) + draft.slice(offset + 1);
    setPrompt(text);
    requestAnimationFrame(() => {
      const input = promptRef.current;
      if (input?.value === text) {
        input.focus({ preventScroll: true });
        input.setSelectionRange(offset, offset);
      }
    });
  }

  function openFiles(used: ReferenceShortcut | null = null) {
    pickerShortcut.current = used;
    fileRef.current?.click();
  }

  function addSample() {
    if (atReferenceLimit) return;
    const sample: MediaReference = {
      id: `reference-${++sequence.current}`,
      name: "Sample sequence still",
      url: "/stills/moss.webp",
      kind: "image",
      detail: "Prepared demo media",
    };
    setReferences((current) => [...current, sample]);
    consumeShortcut(shortcut);
    setFeedback("Sample sequence still attached.");
  }

  function addFiles(
    files: FileList | null,
    used: ReferenceShortcut | null = null,
  ) {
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
    if (next.length) {
      setSketchOpen(false);
      consumeShortcut(used);
    }
    promptRef.current?.focus({ preventScroll: true });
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
    setSketchOpen(false);
    setResult({
      prompt: prompt.trim(),
      mode,
      model,
      quality,
      references: references.length,
    });
    setFeedback(
      "Demo response ready. Your draft and references remain available to edit.",
    );
  }

  return (
    <section aria-label="Creative composer" className={styles.root}>
      <AccountRail
        onDismiss={() => {
          promptRef.current?.focus({ preventScroll: true });
          setRailVisible(false);
          setFeedback("Account invitation dismissed.");
        }}
        visible={railVisible}
      />
      <form
        className={styles.surface}
        data-dragging={draggingFiles || undefined}
        onDragEnter={(event) => {
          if (!event.dataTransfer.types.includes("Files")) return;
          event.preventDefault();
          dragDepth.current += 1;
          setDraggingFiles(true);
        }}
        onDragLeave={() => {
          if (!dragDepth.current) return;
          dragDepth.current -= 1;
          if (!dragDepth.current) setDraggingFiles(false);
        }}
        onDragOver={(event) => {
          if (!event.dataTransfer.types.includes("Files")) return;
          event.preventDefault();
          event.dataTransfer.dropEffect = atReferenceLimit ? "none" : "copy";
        }}
        onDrop={(event) => {
          if (!event.dataTransfer.types.includes("Files")) return;
          event.preventDefault();
          dragDepth.current = 0;
          setDraggingFiles(false);
          addFiles(event.dataTransfer.files);
        }}
        onSubmit={submit}
        onKeyDown={(event) => {
          if (event.key === "Escape" && sketchOpen && !event.defaultPrevented) {
            event.preventDefault();
            closeSketch();
          }
        }}
      >
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <button
            className={composerButton({ intent: "outline" })}
            disabled={atReferenceLimit}
            onClick={() => openFiles()}
            type="button"
          >
            <ComposerIcon name="upload" />
            Reference
          </button>
          <button
            aria-controls={`${id}-sketch`}
            aria-expanded={sketchOpen}
            className={composerButton({ intent: "outline" })}
            disabled={atReferenceLimit && !sketchOpen}
            onClick={() => setSketchOpen(!sketchOpen)}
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
            addFiles(event.currentTarget.files, pickerShortcut.current);
            pickerShortcut.current = null;
            event.currentTarget.value = "";
          }}
          ref={fileRef}
          tabIndex={-1}
          type="file"
        />
        <MediaReferences items={references} onRemove={removeReference} />
        {sketchOpen && (
          <div className="mb-4" id={`${id}-sketch`}>
            <SketchPad
              onCancel={closeSketch}
              onSave={(url) => {
                if (references.length >= 4) {
                  setFeedback(
                    "Use up to four references. Remove one before adding a sketch.",
                  );
                  closeSketch();
                  return;
                }
                const number = ++sequence.current;
                const sketch: MediaReference = {
                  id: `reference-${number}`,
                  name: `Sketch ${number}`,
                  url,
                  kind: "image",
                  detail: "Local sketch",
                };
                setReferences((current) => [...current, sketch]);
                setFeedback("Sketch attached. Kept in this browser.");
                setSketchOpen(false);
                promptRef.current?.focus({ preventScroll: true });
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
          onChange={changePrompt}
          onCompositionEnd={() => {
            composing.current = false;
          }}
          onCompositionStart={() => {
            composing.current = true;
            if (addOpen && shortcut) closeAddMenu();
          }}
          onKeyDown={(event) => {
            if (composing.current || event.nativeEvent.isComposing) return;
            if (addOpen && shortcut) {
              if (event.key === "Escape") {
                event.preventDefault();
                closeAddMenu();
                return;
              }
              if (
                event.key === "ArrowDown" ||
                (event.key === "Tab" && !event.shiftKey)
              ) {
                event.preventDefault();
                firstReferenceOption.current?.focus();
                return;
              }
              if (event.key === "Enter" && !event.shiftKey) {
                event.preventDefault();
                return;
              }
            }
            if (event.key === "Enter" && !event.shiftKey) {
              event.preventDefault();
              event.currentTarget.form?.requestSubmit();
            }
          }}
          onPaste={(event) => {
            if (!event.clipboardData.files.length) return;
            if (!event.clipboardData.getData("text/plain"))
              event.preventDefault();
            addFiles(event.clipboardData.files);
          }}
          placeholder="Describe an image, a video, or the cut you want to change…"
          ref={promptRef}
          rows={3}
          value={prompt}
        />
        <PromptSuggestions
          hidden={Boolean(prompt) || sketchOpen}
          onRefresh={() => setFeedback("New prompt suggestions ready.")}
          onSelect={(suggestion, text) => {
            setPrompt(text);
            setFeedback(`Suggestion selected: ${suggestion}.`);
            promptRef.current?.focus({ preventScroll: true });
          }}
        />
        <div className={styles.toolbar}>
          <div className={styles.toolbarGroup}>
            <AddToPrompt
              atLimit={atReferenceLimit}
              firstOptionRef={firstReferenceOption}
              onAttach={() => openFiles(shortcut)}
              onOpenChange={(open) => {
                if (open) {
                  setShortcut(null);
                  setAddOpen(true);
                } else {
                  closeAddMenu();
                }
              }}
              onRestoreRail={
                railVisible
                  ? undefined
                  : () => {
                      setRailVisible(true);
                      setFeedback("Account invitation restored.");
                    }
              }
              onSample={addSample}
              open={addOpen}
              shortcutFocus={shortcut ? promptRef : undefined}
            />
            <ComposerModel model={model} onModelChange={setModel} />
          </div>
          <div className={styles.toolbarGroup}>
            <ComposerSettings
              mode={mode}
              onModeChange={setMode}
              onQualityChange={setQuality}
              quality={quality}
            />
            <Dictation
              onStatus={setFeedback}
              onTranscript={(transcript) => {
                setPrompt((draft) =>
                  `${draft.trimEnd()}${draft.trim() ? " " : ""}${transcript}`.slice(
                    0,
                    4000,
                  ),
                );
              }}
            />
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
      </form>
      <div className="px-1 pt-3 text-xs leading-relaxed text-muted">
        <p id={`${id}-demo`}>
          Local demo · nothing is uploaded. Type @ to add a reference. Enter to
          send, Shift + Enter for a new line.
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
