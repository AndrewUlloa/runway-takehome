"use client";

import Image from "next/image";
import { useState } from "react";
import {
  initialClips,
  positionClips,
  shots,
  splitAt,
  timecode,
} from "../../sequence";

const control =
  "rounded-control border border-line px-3 py-2 text-xs font-medium motion-safe:transition-colors ease-editor hover:bg-hover disabled:opacity-40 disabled:hover:bg-transparent";

export default function Editor() {
  const [edits, setEdits] = useState([initialClips]);
  const [frame, setFrame] = useState(48);
  const clips = edits.at(-1) ?? initialClips;
  const positioned = positionClips(clips);
  const duration = clips.reduce((total, clip) => total + clip.frames, 0);
  const active = positioned.find(
    (clip) => frame >= clip.start && frame < clip.start + clip.frames,
  );
  const canSplit = active && frame > active.start;

  return (
    <div className="mx-auto flex max-w-[104rem] flex-col gap-4 p-4 sm:p-6 lg:p-8">
      <header className="flex min-w-0 items-center justify-between gap-3 border-b border-line pb-4">
        <div className="flex min-w-0 items-center gap-3">
          <p className="font-semibold tracking-tight text-accent">Cutroom</p>
          <span aria-hidden="true" className="text-muted">
            /
          </span>
          <h1 className="truncate text-sm font-medium">Sample sequence</h1>
        </div>
        <p className="shrink-0 text-xs text-muted">Local workspace</p>
      </header>

      <div className="grid min-w-0 gap-4 lg:grid-cols-[13rem_minmax(0,1fr)] xl:grid-cols-[15rem_minmax(0,1fr)]">
        <section
          aria-labelledby="media-heading"
          className="order-2 min-w-0 rounded-lg border border-line bg-panel p-4 lg:order-1"
        >
          <h2 id="media-heading" className="mb-4 text-sm font-medium">
            Source shots
          </h2>
          <ul className="grid grid-cols-3 gap-2 lg:grid-cols-1">
            {shots.map((shot) => (
              <li key={shot.id}>
                <button
                  className="group w-full text-left text-xs text-muted hover:text-ink"
                  type="button"
                  onClick={() => {
                    const firstClip = positioned.find(
                      (clip) => clip.shot.id === shot.id,
                    );
                    if (firstClip) {
                      setFrame(firstClip.start);
                    }
                  }}
                >
                  <span className="relative mb-1.5 block aspect-video overflow-hidden rounded-control bg-canvas">
                    <Image
                      fill
                      alt=""
                      className="object-cover motion-safe:transition-opacity group-hover:opacity-80"
                      sizes="(min-width: 1024px) 14rem, 33vw"
                      src={shot.image}
                      unoptimized
                    />
                  </span>
                  {shot.name}
                </button>
              </li>
            ))}
          </ul>
        </section>

        <section
          aria-label="Preview"
          className="order-1 flex min-w-0 flex-col items-center justify-center rounded-lg border border-line bg-panel p-3 sm:p-5 lg:order-2"
        >
          <figure className="w-full max-w-[54rem]">
            <div className="relative aspect-video overflow-hidden rounded-control bg-canvas">
              {active && (
                <Image
                  fill
                  alt={active.shot.name}
                  loading="eager"
                  className="object-cover"
                  sizes="(min-width: 1280px) 54rem, 100vw"
                  src={active.shot.image}
                  unoptimized
                />
              )}
            </div>
            <figcaption className="mt-2 flex justify-between gap-2 text-xs text-muted">
              <span>{active?.shot.name}</span>
              <span>Storyboard preview</span>
            </figcaption>
          </figure>
        </section>
      </div>

      <section
        aria-labelledby="timeline-heading"
        className="min-w-0 rounded-lg border border-line bg-panel p-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="timeline-heading" className="text-sm font-medium">
            Timeline
          </h2>
          <div className="flex items-center gap-2">
            <output
              className="mr-1 font-mono text-xs tabular-nums text-muted"
              htmlFor="playhead"
            >
              {timecode(frame)} / {timecode(duration)}
            </output>
            <button
              className={control}
              type="button"
              disabled={edits.length < 2}
              onClick={() => setEdits(edits.slice(0, -1))}
            >
              Undo
            </button>
            <button
              className={`${control} text-accent`}
              type="button"
              disabled={!canSplit}
              onClick={() => setEdits([...edits, splitAt(clips, frame)])}
            >
              Split
            </button>
          </div>
        </div>

        <input
          aria-label="Playhead"
          aria-valuetext={timecode(frame)}
          className="mt-4 block w-full cursor-pointer accent-accent"
          id="playhead"
          max={duration - 1}
          min={0}
          onChange={(event) => setFrame(event.currentTarget.valueAsNumber)}
          type="range"
          value={frame}
        />
        <div className="mt-3 flex gap-1 overflow-x-auto pb-1">
          {positioned.map((clip) => (
            <button
              aria-pressed={clip.id === active?.id}
              className="min-w-12 basis-0 truncate rounded-control border border-line bg-canvas px-2 py-3 text-left text-xs text-muted hover:text-ink aria-pressed:border-accent aria-pressed:text-ink"
              key={clip.id}
              onClick={() => setFrame(clip.start)}
              style={{ flexGrow: clip.frames }}
              type="button"
            >
              {clip.shot.name}
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
