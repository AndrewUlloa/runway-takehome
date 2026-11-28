"use client";

import { Mic, Square } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { composerButton } from "./variants";

type Recognition = {
  processLocally: boolean;
  lang: string;
  onresult:
    | ((event: {
        results: ArrayLike<ArrayLike<{ transcript: string }>>;
      }) => void)
    | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start(): void;
  stop(): void;
  abort(): void;
};
type OnDeviceSpeech = {
  new (): Recognition;
  available(options: {
    langs: string[];
    processLocally: true;
  }): Promise<string>;
};

const unavailable =
  "On-device dictation is unavailable in this browser. You can still type your prompt.";

export function Dictation({
  onTranscript,
  onStatus,
}: {
  onTranscript: (text: string) => void;
  onStatus: (message: string) => void;
}) {
  const recognition = useRef<Recognition | null>(null);
  const [state, setState] = useState<
    "idle" | "checking" | "listening" | "stopping"
  >("idle");

  useEffect(
    () => () => {
      const active = recognition.current;
      recognition.current = null;
      active?.abort();
    },
    [],
  );

  async function toggle() {
    const active = recognition.current;
    if (state === "listening" && active) {
      setState("stopping");
      onStatus("Finishing dictation…");
      try {
        active.stop();
      } catch {
        recognition.current = null;
        setState("idle");
        onStatus("No speech was added to your prompt.");
      }
      return;
    }
    const Speech = (window as Window & { SpeechRecognition?: OnDeviceSpeech })
      .SpeechRecognition;
    if (!Speech?.available || !("processLocally" in Speech.prototype)) {
      onStatus(unavailable);
      return;
    }
    const next = new Speech();
    const language = navigator.language || "en-US";
    recognition.current = next;
    setState("checking");
    try {
      const availability = await Speech.available({
        langs: [language],
        processLocally: true,
      });
      if (recognition.current !== next) return;
      if (availability !== "available") {
        recognition.current = null;
        setState("idle");
        onStatus(
          "Dictation needs an installed on-device language pack. You can still type your prompt.",
        );
        return;
      }
      next.processLocally = true;
      next.lang = language;
      let received = false;
      next.onresult = (event) => {
        if (recognition.current !== next) return;
        const transcript = event.results[0]?.[0]?.transcript.trim();
        if (!transcript) return;
        received = true;
        onTranscript(transcript);
      };
      next.onerror = ({ error }) => {
        if (recognition.current !== next) return;
        recognition.current = null;
        setState("idle");
        onStatus(
          error === "not-allowed"
            ? "Microphone access was declined."
            : "Dictation could not hear any speech. Try again or type your prompt.",
        );
      };
      next.onend = () => {
        if (recognition.current !== next) return;
        recognition.current = null;
        setState("idle");
        onStatus(
          received
            ? "Dictation added to your prompt."
            : "No speech was added to your prompt.",
        );
      };
      next.start();
      setState("listening");
      onStatus("Listening on this device…");
    } catch {
      if (recognition.current !== next) return;
      recognition.current = null;
      setState("idle");
      onStatus(unavailable);
    }
  }

  const listening = state === "listening";
  const label = listening ? "Stop dictation" : "Dictate prompt";
  return (
    <button
      aria-label={label}
      className={composerButton({
        icon: true,
        intent: listening ? "accent" : "quiet",
      })}
      disabled={state === "checking" || state === "stopping"}
      onClick={toggle}
      onKeyDown={(event) => {
        const active = recognition.current;
        if (event.key !== "Escape" || !active) return;
        event.preventDefault();
        event.stopPropagation();
        recognition.current = null;
        active.abort();
        setState("idle");
        onStatus("Dictation cancelled.");
      }}
      title={label}
      type="button"
    >
      {listening ? (
        <Square aria-hidden="true" className="workspace-icon" />
      ) : (
        <Mic aria-hidden="true" className="workspace-icon" />
      )}
    </button>
  );
}
