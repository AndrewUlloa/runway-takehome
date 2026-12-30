import { expect, test } from "vitest";
import { hasKey, hideKeys } from "./secrets";

const LONG = `key_${"0a1b2c3d".repeat(16)}`;

test("hides the middle of a key and keeps the words around it", () => {
  expect(hideKeys(`Why does ${LONG.slice(0, -4)}4f2a fail?`)).toBe(
    "Why does key_••••••••4f2a fail?",
  );
  expect(hideKeys(`RUNWAYML_API_SECRET=${LONG}`)).toBe(
    "RUNWAYML_API_SECRET=key_••••••••2c3d",
  );
  expect(hideKeys(`${LONG} and ${LONG}`)).toBe(
    "key_••••••••2c3d and key_••••••••2c3d",
  );
});

test("finds every kind of key", () => {
  for (const key of [
    LONG,
    LONG.toUpperCase(),
    LONG.slice(4),
    "key_demo_0123456789abcdef0123456789abcdef",
    "sk-proj-abc123def456",
    `キーは${LONG}です`,
  ]) {
    expect(hasKey(key), key).toBe(true);
    expect(hideKeys(key), key).toContain("••••••••");
  }
});

test("leaves questions about keys, codes and tasks alone", () => {
  for (const text of [
    "Where should I keep my key?",
    "What does 402 key_cap_reached mean?",
    "Is it key_ or key_demo_?",
    "Task 17f20503-6c24-4c16-946b-35dbbce2af2f failed",
    "task-17f20503-6c24-4c16-946b-35dbbce2af2f",
    "seedance2_6 at 1280:720",
    "• one point",
  ])
    expect(hasKey(text), text).toBe(false);
});

test("a hidden key counts until it is gone, and can be deleted", () => {
  let text = hideKeys(LONG);
  for (let left = text.length; left > 0; left -= 1) {
    expect(hideKeys(text)).toBe(text);
    text = text.slice(0, -1);
  }
  expect(hasKey("key_••••••••")).toBe(true);
  expect(hasKey("key_")).toBe(false);
  // More typed after it is hidden too.
  expect(hideKeys("key_••••••••4f2ab7")).toBe("key_••••••••2ab7");
});
