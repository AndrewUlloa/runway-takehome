import { expect, test } from "vitest";
import { keyboardSpace, type Screen } from "./keyboard";

const open: Screen = {
  page: 844,
  height: 508,
  top: 0,
  scale: 1,
  tallest: 844,
  typing: true,
};

test("iPhone: the keyboard covers the page", () => {
  expect(keyboardSpace(open)).toEqual({ top: 0, bottom: 336, height: 508 });
});

test("iPhone: Safari has also moved the view down the page", () => {
  expect(keyboardSpace({ ...open, top: 100 })).toEqual({
    top: 100,
    bottom: 236,
    height: 508,
  });
});

test("Android: the page has shrunk, so nothing is covered", () => {
  expect(keyboardSpace({ ...open, page: 508 })).toEqual({
    top: 0,
    bottom: 0,
    height: 508,
  });
});

test("the browser's own bars, zooming in and no focus are not a keyboard", () => {
  expect(keyboardSpace({ ...open, height: 760 })).toBeNull();
  expect(keyboardSpace({ ...open, height: 422, scale: 2 })).toBeNull();
  expect(keyboardSpace({ ...open, typing: false })).toBeNull();
});
