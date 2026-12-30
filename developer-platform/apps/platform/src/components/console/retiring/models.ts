/** Made-up models, in the emails too. */
export const OLD = "Example Model 1";
export const NEW = "Example Model 2";
export const THIRD = "Example Model 3";
export const NEW_ID = "example_model_2";

const on = (month: number, date: number, hours = 12, minutes = 0) =>
  new Date(2027, month - 1, date, hours, minutes).getTime();
export const RETIRES = on(3, 31);
export const REQUEST_AT = on(1, 13, 14, 8);
export const LOAD_TEST_SWITCHED = on(2, 18);
export const LAST_REQUEST = on(3, 12);
