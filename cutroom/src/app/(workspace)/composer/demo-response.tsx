import Image from "next/image";
import Link from "next/link";
import { agentCutHref } from "../destinations";

export type DemoResult = {
  prompt: string;
  mode: string;
  model: string;
  quality: string;
  references: number;
};
export function DemoResponse({ result }: { result: DemoResult }) {
  return (
    <section
      aria-label="Demo response"
      className="mt-4 rounded-xl border border-line bg-panel p-4"
    >
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-sm font-semibold">
          {result.mode === "Storyboard"
            ? "Storyboard preview"
            : "An editorial starting point"}
        </h2>
        <span className="rounded-control bg-active px-2 py-1 text-xs text-accent">
          Simulated
        </span>
      </div>
      <p className="mt-2 break-words text-sm text-muted">{result.prompt}</p>
      {result.mode === "Storyboard" ? (
        <div className="mt-4 grid grid-cols-3 gap-2">
          {["moss", "aquarium", "hay"].map((shot, index) => (
            <figure key={shot}>
              <Image
                alt={`Prepared shot ${index + 1}: ${shot} truck`}
                className="aspect-video w-full rounded-control object-cover"
                height={180}
                src={`/stills/${shot}.webp`}
                unoptimized
                width={320}
              />
              <figcaption className="mt-1 text-xs text-muted">
                Shot {index + 1}
              </figcaption>
            </figure>
          ))}
        </div>
      ) : (
        <p className="mt-3 text-sm leading-relaxed">
          Use the sample sequence to compare direction, speed, and light across
          the cut. Keep a matching lead-in and tail when judging an alternative.
        </p>
      )}
      <p className="mt-3 text-xs text-muted">
        Prepared demo response · {result.quality} · {result.references}{" "}
        {result.references === 1 ? "reference" : "references"}. No model was
        run. {result.model !== "Auto" && `Preview model: ${result.model}.`}
      </p>
      <Link
        className="mt-3 inline-flex min-h-9 items-center text-sm font-medium text-accent underline underline-offset-4"
        href={agentCutHref}
      >
        Open sample sequence →
      </Link>
    </section>
  );
}
