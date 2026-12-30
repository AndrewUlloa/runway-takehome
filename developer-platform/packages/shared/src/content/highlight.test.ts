import { expect, it } from "vitest";
import { highlight } from "./highlight";

const numbers = (code: string) =>
  highlight(code, "cli")
    .filter(({ kind }) => kind === "number")
    .map(({ text }) => text);

it("keeps a shortened key in one color, and still colors numbers", () => {
  expect(numbers("RUNWAYML_API_SECRET=key_6f1c2b3a4…4821")).toEqual([]);
  expect(numbers("--duration 10")).toEqual(["10"]);
});
