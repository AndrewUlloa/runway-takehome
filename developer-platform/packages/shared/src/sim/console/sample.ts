// The Northlight example account from the console design. A visitor can load it
// to see the console in use. Every figure comes from these daily credits.

import type { Environment } from "../keys";
import { FIRST_PROJECT } from "../projects";

/** What is left to spend when the sample is loaded. */
export const SAMPLE_BALANCE = 12_480;
/** The most that the first project can use in a month. */
export const SAMPLE_CAP = 60_000;

export const CATALOG_PROJECT = "sample-catalog-tests";
export const TOOLS_PROJECT = "sample-internal-tools";

export interface SampleKey {
  id: string;
  name: string;
  projectId: string;
  environment: Environment;
  last4: string;
  /** Days before the sample was loaded. */
  created: number;
  /** Days until it expires. Negative once it has. */
  expires?: number;
  /** Days since a key without requests in the last 30 days was used. */
  used?: number;
  /** Credits on each of the last 30 days, oldest first. */
  daily: readonly number[];
  /** How much more it used than in the 30 days before, as a multiplier. */
  growth: number;
  /** The part of its credits that each model used. */
  mix: { video: number; edit: number };
  /** Exact totals by model for the last 30 days, then the 30 before. */
  exact?: readonly { video: number; edit: number; total: number }[];
  /** The most credits it can use in a month. */
  cap?: number;
  tags: readonly (readonly [tag: string, share: number])[];
}

const none = (count: number) => Array<number>(count).fill(0);

export const SAMPLE_KEYS: readonly SampleKey[] = [
  {
    id: "sample-production-web",
    name: "Production web",
    projectId: FIRST_PROJECT,
    environment: "production",
    last4: "4f2a",
    created: 168,
    // biome-ignore format: one line a key is easier to compare
    daily: [932, 909, 1020, 916, 1021, 619, 587, 1052, 964, 1060, 993, 1008, 678, 741, 1049, 1083, 1188, 1276, 1201, 725, 820, 1108, 1319, 1191, 1166, 1170, 763, 851, 1220, 1210],
    growth: 2.3007,
    mix: { video: 0.716, edit: 0.217 },
    exact: [
      { video: 21_360, edit: 6468, total: 29_840 },
      { video: 9288, edit: 2800, total: 12_970 },
    ],
    tags: [
      ["product-video", 0.3],
      ["trailer", 0.22],
      ["social", 0.16],
    ],
  },
  {
    id: "sample-render-worker",
    name: "Render worker",
    projectId: FIRST_PROJECT,
    environment: "production",
    last4: "a91c",
    created: 81,
    expires: 9,
    // biome-ignore format: one line a key is easier to compare
    daily: [482, 496, 466, 495, 434, 272, 288, 538, 508, 497, 543, 529, 317, 368, 585, 520, 577, 575, 638, 385, 344, 675, 537, 593, 657, 558, 386, 339, 666, 642],
    growth: 2.27634,
    mix: { video: 0.82, edit: 0.1 },
    tags: [
      ["customer-1182", 0.24],
      ["trailer", 0.2],
    ],
  },
  {
    id: "sample-mobile-app",
    name: "Mobile app",
    projectId: FIRST_PROJECT,
    environment: "production",
    last4: "07de",
    created: 120,
    // biome-ignore format: one line a key is easier to compare
    daily: [70, 66, 74, 61, 71, 43, 43, 67, 79, 83, 70, 76, 37, 49, 78, 90, 85, 70, 74, 52, 40, 78, 70, 69, 67, 92, 44, 47, 81, 84],
    growth: 2.42169,
    mix: { video: 0.72, edit: 0 },
    tags: [["social", 0.5]],
  },
  {
    id: "sample-staging",
    name: "Staging",
    projectId: FIRST_PROJECT,
    environment: "staging",
    last4: "c3b8",
    created: 166,
    // biome-ignore format: one line a key is easier to compare
    daily: [52, 32, 41, 44, 52, 10, 10, 37, 40, 39, 52, 54, 7, 7, 36, 36, 42, 45, 36, 6, 8, 39, 44, 54, 47, 43, 9, 11, 31, 36],
    growth: 1.5873,
    mix: { video: 0.6, edit: 0 },
    tags: [],
  },
  {
    id: "sample-load-test",
    name: "Load test",
    projectId: FIRST_PROJECT,
    environment: "staging",
    last4: "5e10",
    created: 3,
    daily: [...none(27), 180, 320, 0],
    growth: Number.POSITIVE_INFINITY,
    mix: { video: 0.96, edit: 0 },
    cap: 1000,
    tags: [],
  },
  {
    id: "sample-prototype",
    name: "Prototype",
    projectId: FIRST_PROJECT,
    environment: "development",
    last4: "b27f",
    created: 12,
    daily: none(30),
    growth: 1,
    mix: { video: 0, edit: 0 },
    tags: [],
  },
  {
    id: "sample-hackathon",
    name: "Hackathon",
    projectId: FIRST_PROJECT,
    environment: "development",
    last4: "9d44",
    created: 62,
    expires: -2,
    used: 41,
    daily: none(30),
    growth: 1,
    mix: { video: 0, edit: 0 },
    tags: [],
  },
  {
    id: "sample-catalog-web",
    name: "Catalog web",
    projectId: CATALOG_PROJECT,
    environment: "production",
    last4: "3e92",
    created: 96,
    // biome-ignore format: one line a key is easier to compare
    daily: [118, 116, 139, 132, 135, 80, 78, 132, 124, 132, 129, 121, 91, 99, 122, 126, 136, 131, 121, 84, 89, 126, 133, 215, 237, 234, 140, 164, 232, 238],
    growth: 1.12,
    mix: { video: 0.7, edit: 0.1 },
    tags: [["product-video", 0.6]],
  },
  {
    id: "sample-nightly-batch",
    name: "Nightly batch",
    projectId: CATALOG_PROJECT,
    environment: "production",
    last4: "a7f0",
    created: 90,
    // biome-ignore format: one line a key is easier to compare
    daily: [52, 49, 55, 53, 57, 36, 36, 61, 57, 58, 57, 58, 36, 39, 54, 53, 54, 61, 57, 35, 36, 51, 61, 102, 101, 87, 57, 72, 101, 100],
    growth: 1.08,
    mix: { video: 0.6, edit: 0 },
    tags: [["product-video", 0.8]],
  },
  {
    id: "sample-catalog-staging",
    name: "Staging",
    projectId: CATALOG_PROJECT,
    environment: "staging",
    last4: "5b2f",
    created: 95,
    // biome-ignore format: one line a key is easier to compare
    daily: [12, 12, 13, 13, 14, 8, 8, 15, 13, 14, 11, 13, 9, 9, 14, 14, 14, 13, 13, 8, 9, 13, 14, 21, 21, 22, 14, 16, 21, 20],
    growth: 1.05,
    mix: { video: 0, edit: 0 },
    tags: [],
  },
  {
    id: "sample-slack-bot",
    name: "Slack bot",
    projectId: TOOLS_PROJECT,
    environment: "production",
    last4: "d419",
    created: 140,
    // biome-ignore format: one line a key is easier to compare
    daily: [43, 40, 48, 44, 49, 31, 25, 49, 46, 44, 47, 46, 31, 34, 44, 46, 48, 52, 44, 29, 30, 41, 48, 46, 45, 46, 30, 32, 49, 52],
    growth: 1.02,
    mix: { video: 0.5, edit: 0 },
    tags: [],
  },
  {
    id: "sample-thumbnail-script",
    name: "Thumbnail script",
    projectId: TOOLS_PROJECT,
    environment: "development",
    last4: "f6c3",
    created: 77,
    // biome-ignore format: one line a key is easier to compare
    daily: [17, 18, 19, 19, 20, 12, 11, 20, 20, 20, 18, 17, 12, 13, 20, 21, 19, 21, 19, 13, 12, 17, 20, 18, 19, 18, 13, 13, 20, 17],
    growth: 0.97,
    mix: { video: 0, edit: 0 },
    tags: [],
  },
];
