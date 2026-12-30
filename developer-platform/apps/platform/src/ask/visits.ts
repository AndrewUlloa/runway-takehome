// Slows down a person who asks very often. Each server counts for itself, so
// this is a first line only. The monthly budget on AI Gateway is the hard stop.

interface Window {
  time: number;
  most: number;
}

export const WINDOWS: readonly Window[] = [
  { time: 60 * 1000, most: 10 },
  { time: 24 * 60 * 60 * 1000, most: 100 },
];
/** Enough for a busy day, and it stops the list from growing forever. */
const MOST_PEOPLE = 5000;

export function visits(windows = WINDOWS, mostPeople = MOST_PEOPLE) {
  const longest = Math.max(...windows.map(({ time }) => time));
  const seen = new Map<string, number[]>();
  /** How many seconds to wait, or 0 when this question may go ahead. */
  return (person: string, now = Date.now()) => {
    const times = (seen.get(person) ?? []).filter(
      (time) => now - time < longest,
    );
    for (const { time, most } of windows) {
      const recent = times.filter((asked) => now - asked < time);
      if (recent.length >= most)
        return Math.ceil((recent[recent.length - most] + time - now) / 1000);
    }
    // The last to ask goes to the end, so the first one is the longest away.
    seen.delete(person);
    seen.set(person, [...times, now]);
    const [first] = seen.keys();
    if (seen.size > mostPeople && first !== undefined) seen.delete(first);
    return 0;
  };
}

/** Vercel sets the first header itself, so a visitor can't make one up. */
export const personOf = (headers: Headers) =>
  headers.get("x-real-ip") ??
  headers.get("x-forwarded-for")?.split(",")[0].trim() ??
  "unknown";
