"use client";

import Image from "next/image";
import { ComposerIcon } from "./icons";
import { composerButton } from "./variants";

export type MediaReference = {
  id: string;
  name: string;
  url: string;
  kind: "image" | "video";
  detail: string;
};

export function MediaReferences({
  items,
  onRemove,
}: {
  items: MediaReference[];
  onRemove: (id: string) => void;
}) {
  if (!items.length) return null;
  return (
    <ul
      aria-label="Attached references"
      className="mb-4 grid gap-2 sm:grid-cols-2"
    >
      {items.map((item) => (
        <li
          className="flex min-w-0 items-center gap-3 rounded-control border border-line bg-canvas p-2"
          key={item.id}
        >
          {item.kind === "image" ? (
            <Image
              alt=""
              className="size-12 rounded-control object-cover"
              height={48}
              src={item.url}
              unoptimized
              width={48}
            />
          ) : (
            <video
              aria-label={`Preview of ${item.name}`}
              className="h-12 w-16 rounded-control object-cover"
              controls
              preload="metadata"
              src={item.url}
            >
              <track kind="captions" />
            </video>
          )}
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-medium" title={item.name}>
              {item.name}
            </p>
            <p className="text-xs text-muted">{item.detail}</p>
          </div>
          <button
            aria-label={`Remove ${item.name}`}
            className={composerButton({ icon: true })}
            onClick={() => onRemove(item.id)}
            type="button"
          >
            <ComposerIcon name="close" />
          </button>
        </li>
      ))}
    </ul>
  );
}
