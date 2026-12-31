import { describe, expect, it } from "vitest";
import { readCap } from "./cap";

describe("readCap", () => {
  it("reads whole numbers in any of the five languages", () => {
    for (const typed of ["60000", "60,000", "60.000", "60 000", "６００００"])
      expect(readCap(typed)).toBe(60_000);
    expect(readCap(" 0 ")).toBe(0);
  });

  it("reads an empty field as no cap", () => {
    expect(readCap("  ")).toBeNull();
  });

  it("refuses anything that isn't a whole number", () => {
    for (const typed of ["60.5", "-1", "1,00", "lots", "6e4"])
      expect(readCap(typed)).toBeUndefined();
  });
});
