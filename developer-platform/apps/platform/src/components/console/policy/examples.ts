export const EXAMPLES = [
  "clear",
  "notice",
  "warning",
  "model",
  "lifted",
  "suspended",
  "serious",
  "removed",
  "already",
  "question",
  "restored",
  "stays",
  "model-restored",
  "model-stays",
  "removed-restored",
  "removed-stays",
  "serious-stays",
  "contract-stays",
  "contract-serious",
] as const;
export type Example = (typeof EXAMPLES)[number];

/** What a visitor did in this example. A reload starts it again. */
export type Done = "disabled" | "sent" | "answered" | null;

/** The examples with something to appeal. */
export const APPEALS: readonly Example[] = [
  "model",
  "suspended",
  "serious",
  "removed",
];

export const KEY = "Production web";
export const MODEL = "Gen-4.5";
export const TAG = "spring-campaign";
export const PERSON = "Maya Chen";
export const MANAGER = "Priya Nair";

const at = (month: number, date: number, hours = 12, minutes = 0) =>
  new Date(2027, month - 1, date, hours, minutes).getTime();
export const TIMES = {
  shared: at(1, 8),
  firstBlock: at(1, 12),
  noticeEnd: at(1, 14),
  warningEnd: at(1, 15),
  disabled: at(1, 15, 5, 48),
  modelOff: at(1, 15, 6, 30),
  modelOn: at(1, 22, 6, 30),
  suspended: at(1, 18, 10, 5),
  received: at(1, 19, 4, 40),
  answered: at(1, 20, 11, 26),
  decided: at(1, 21, 8, 15),
  removed: at(1, 10, 9, 20),
  removedReceived: at(1, 11, 5, 20),
  removedDecided: at(1, 13, 6, 5),
  accessEnds: at(2, 20),
};
