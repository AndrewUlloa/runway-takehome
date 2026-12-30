export const EXAMPLES = [
  "review",
  "prices",
  "autobilling",
  "failed",
  "unknown",
  "passed",
  "passed-prices",
  "passed-autobilling",
  "organization",
  "member",
  "passed-organization",
  "passed-member",
  "passed-waiting",
  "error",
] as const;
export type Example = (typeof EXAMPLES)[number];

export interface Situation {
  /** March 1 has passed. */
  passed?: boolean;
  /** Something in the changes that pauses autobilling. */
  about?: "prices" | "autobilling";
  /** An owner answers for everyone, a member only for themselves. */
  who?: "owner" | "member";
  /** The member has agreed, and the organization hasn't. */
  agreed?: boolean;
  /** What goes wrong the first time. */
  fault?: "failed" | "unknown" | "load";
}

export const SITUATIONS: Record<Example, Situation> = {
  review: {},
  prices: { about: "prices" },
  autobilling: { about: "autobilling" },
  failed: { fault: "failed" },
  unknown: { fault: "unknown" },
  passed: { passed: true },
  "passed-prices": { passed: true, about: "prices" },
  "passed-autobilling": { passed: true, about: "autobilling" },
  organization: { who: "owner" },
  member: { who: "member" },
  "passed-organization": { passed: true, who: "owner" },
  "passed-member": { passed: true, who: "member" },
  "passed-waiting": { passed: true, who: "member", agreed: true },
  error: { fault: "load" },
};

export const OWNER = "Maya Chen";
export const ADMIN = "Dana Wells";
export const MEMBER = "Jonas Weber";

const at = (month: number, date: number, hours = 12, minutes = 0) =>
  new Date(2027, month - 1, date, hours, minutes).getTime();
export const STARTS = at(3, 1);
export const REJECT_BY = at(3, 31);
/** When someone agrees in an example after the date. */
export const AGREED_LATE = at(3, 2, 9, 14);
