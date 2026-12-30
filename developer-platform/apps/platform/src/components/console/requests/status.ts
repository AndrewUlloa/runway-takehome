import type { Text } from "@repo/shared/content/text";
import type {
  ApiRequest,
  RequestStatus,
} from "@repo/shared/sim/console/ledger";
import type { Tone } from "@repo/shared/ui/badge";

export const STATUSES: readonly RequestStatus[] = [
  "running",
  "queued",
  "succeeded",
  "failed",
  "refused",
  "cancelled",
];

export const TONES: Record<RequestStatus, Tone> = {
  running: "info",
  queued: "neutral",
  succeeded: "success",
  failed: "warning",
  refused: "danger",
  cancelled: "neutral",
};

export function statusName(status: RequestStatus, { t }: Text) {
  switch (status) {
    case "running":
      return t("Running");
    case "queued":
      return t("Queued");
    case "succeeded":
      return t("Succeeded");
    case "failed":
      return t("Failed");
    case "refused":
      return t("Refused");
    case "cancelled":
      return t("Cancelled");
  }
}

/** The start and end of an ID, which is how the list and support name it. */
export const shortId = (id: string) => `${id.slice(0, 4)}…${id.slice(-4)}`;

/** The first time in "Sent" is short, because most of the list is today. */
export const sentAt = (time: number, now: number, { clock, shortDay }: Text) =>
  new Date(time).toDateString() === new Date(now).toDateString()
    ? clock(time, true)
    : `${shortDay(time)}, ${clock(time)}`;

export const chargeOf = ({ credits, trial }: ApiRequest, text: Text): string =>
  trial ? text.trialCredits(credits) : text.credits(credits);
