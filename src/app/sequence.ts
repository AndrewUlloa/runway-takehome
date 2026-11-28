export type Shot = {
  id: string;
  name: string;
  image: string;
  frames: number;
};

export const framesPerSecond = 24;
export const shots: Shot[] = [
  {
    id: "moss",
    name: "Moss-covered truck",
    image: "/stills/moss.webp",
    frames: 96,
  },
  {
    id: "aquarium",
    name: "Aquarium truck",
    image: "/stills/aquarium.webp",
    frames: 120,
  },
  { id: "hay", name: "Hay truck", image: "/stills/hay.webp", frames: 96 },
];

export type Clip = {
  id: string;
  shot: Shot;
  offset: number;
  frames: number;
};

export const initialClips: Clip[] = shots.map((shot) => ({
  id: shot.id,
  shot,
  offset: 0,
  frames: shot.frames,
}));

export function timecode(frame: number) {
  const seconds = Math.floor(frame / framesPerSecond);
  return [Math.floor(seconds / 60), seconds % 60, frame % framesPerSecond]
    .map((part) => String(part).padStart(2, "0"))
    .join(":");
}

export function positionClips(clips: Clip[]) {
  let start = 0;
  return clips.map((clip) => {
    const positioned = { ...clip, start };
    start += clip.frames;
    return positioned;
  });
}

export function splitAt(clips: Clip[], frame: number) {
  const target = positionClips(clips).find(
    (clip) => frame > clip.start && frame < clip.start + clip.frames,
  );
  if (!target) {
    return clips;
  }

  const leftFrames = frame - target.start;
  return clips.flatMap((clip) =>
    clip.id === target.id
      ? [
          { ...clip, frames: leftFrames },
          {
            ...clip,
            id: `${clip.shot.id}-${clip.offset + leftFrames}`,
            offset: clip.offset + leftFrames,
            frames: clip.frames - leftFrames,
          },
        ]
      : [clip],
  );
}
