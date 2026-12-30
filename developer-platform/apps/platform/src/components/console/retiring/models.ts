import { REPLACEMENT_MODEL, RETIRING_MODEL } from "@repo/shared/sim/routers";

/** Made-up models, in the emails too. */
export const OLD = RETIRING_MODEL.name;
export const NEW = REPLACEMENT_MODEL.name;
export const THIRD = "Example Model 3";
export const NEW_ID = REPLACEMENT_MODEL.id;

const on = (month: number, date: number, hours = 12, minutes = 0) =>
  new Date(2027, month - 1, date, hours, minutes).getTime();
export const RETIRES = on(3, 31);
export const REQUEST_AT = on(1, 13, 14, 8);
export const LOAD_TEST_SWITCHED = on(2, 18);
export const LAST_REQUEST = on(3, 12);
