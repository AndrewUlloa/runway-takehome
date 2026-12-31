import { describe, expect, test } from "vitest";
import { loadSample } from "./console/load-sample";
import { createKey, DAY_MS } from "./keys";
import { setCap } from "./limits";
import {
  type Ability,
  auditLog,
  breaking,
  changeOrganization,
  close,
  endOf,
  type Invitation,
  invitationsOf,
  isOutside,
  isTeam,
  join,
  keeperOf,
  kindOf,
  leavers,
  liveLinks,
  may,
  nextGuest,
  organizationOf,
  ownerOf,
  peopleOf,
  ROLE_NAMES,
  type Role,
  remove,
  reopen,
  reopenUntil,
  saveInvitation,
  startDates,
  startKeyRules,
  type Transfer,
  takeOver,
  transferOf,
  viewerOf,
  whoMay,
  workingKeysOf,
} from "./organization";
import { PRESETS } from "./presets";
import { FIRST_PROJECT } from "./projects";
import { leftLinks, leftPage } from "./sample-links";
import { type DemoState, emptyState, type Share, settle } from "./store";

const now = new Date(2026, 11, 29, 14).getTime();
const sample = loadSample(
  { ...emptyState(), account: { project: "Storyboard app" } },
  now,
);
const rules = { days: 90, creators: "admins" as const };

test("each role does what the permission table says", () => {
  const roles = {
    security: ["owner", "admin"],
    projects: ["owner", "admin"],
    connections: ["owner", "admin", "developer"],
    credits: ["owner", "admin", "billing"],
    keys: ["owner", "admin", "developer"],
    people: ["owner", "admin"],
    organization: ["owner"],
  } as const;
  for (const [ability, allowed] of Object.entries(roles))
    expect(
      Object.keys(ROLE_NAMES).filter((role) =>
        may({ role: role as Role }, ability as Ability),
      ),
    ).toEqual([...allowed]);
});

test("the audit log names who saved a cap or disabled a key", () => {
  const mei = changeOrganization(sample, {
    viewer: "mei@northlight.example",
  });
  const capped = setCap(mei, { projectId: FIRST_PROJECT }, 70_000, now);
  expect(auditLog(capped, now)).toContainEqual(
    expect.objectContaining({
      what: "cap",
      credits: 70_000,
      who: "Mei Tanaka",
    }),
  );
  const [key] = sample.keys;
  const off = {
    ...sample,
    keys: [{ ...key, disabledAt: now, disabledBy: "Jonas Weber" }],
  };
  expect(auditLog(off, now)).toContainEqual(
    expect.objectContaining({ what: "key-disabled", who: "Jonas Weber" }),
  );
});

test("removing people leaves the rest", () => {
  expect(peopleOf(sample)).toHaveLength(6);
  const after = changeOrganization(sample, { removed: ["sam@ortiz.example"] });
  expect(
    peopleOf(after)
      .filter(isOutside)
      .map(({ name }) => name),
  ).toEqual(["Alex Kim"]);
});

test("a rule finds keys that last too long, and leaves the others", () => {
  const [startsAt] = startDates(now);
  expect(new Date(startsAt)).toEqual(new Date(2027, 1, 1));
  const found = breaking(sample, rules, startsAt, now);
  expect(found.length).toBeGreaterThan(0);
  expect(found.every(({ expiresAt }) => expiresAt === null)).toBe(true);
  expect(breaking(sample, { ...rules, days: null }, startsAt, now)).toEqual([]);
});

test("keys that break the rule stop on its first day, and not before", () => {
  const [startsAt] = startDates(now);
  const planned = changeOrganization(
    sample,
    { next: { ...rules, startsAt } },
    [{ what: "rule-scheduled", startsAt }],
    now,
  );
  expect(startKeyRules(planned, startsAt - 1)).toBe(planned);
  const after = startKeyRules(planned, startsAt + DAY_MS);
  const { rules: current, next, started } = organizationOf(after);
  expect(current).toEqual(rules);
  expect(next).toBeNull();
  expect(started?.keys).toHaveLength(
    breaking(sample, rules, startsAt, startsAt).length,
  );
  expect(breaking(after, rules, startsAt, startsAt)).toEqual([]);
  // The keys share one line in the log.
  const log = auditLog(after, startsAt + DAY_MS);
  expect(log).toContainEqual(
    expect.objectContaining({ what: "rule-started", at: startsAt, who: null }),
  );
  expect(log.some(({ what }) => what === "key-disabled")).toBe(false);
});

test("the audit log is in order and agrees with the keys and the cap", () => {
  const log = auditLog(sample, now);
  expect(log.map(({ at }) => at)).toEqual(
    log.map(({ at }) => at).sort((a, b) => b - a),
  );
  expect(log).toContainEqual(
    expect.objectContaining({ what: "key-expired", last4: "9d44" }),
  );
  expect(log).toContainEqual(
    expect.objectContaining({ what: "cap", credits: 60_000 }),
  );
  expect(log.filter((event) => kindOf(event) === "webhooks")).toEqual([]);
});

describe("people", () => {
  const solo = { ...emptyState(), account: { project: "Storyboard app" } };
  const invite = (state = solo) => {
    const guest = nextGuest(state);
    const invitation: Invitation = {
      ...guest,
      id: "one",
      role: "developer",
      projects: null,
      by: viewerOf(state).name,
      sentAt: now,
      state: "open",
    };
    return {
      invitation,
      state: changeOrganization(state, saveInvitation(state, invitation), [
        { what: "invited", name: guest.email, role: "developer" },
      ]),
    };
  };

  test("someone on their own is not a team until a person joins", () => {
    expect(isTeam(solo)).toBe(false);
    const { state, invitation } = invite();
    expect(isTeam(state)).toBe(false);
    expect(endOf(invitation)).toBe(now + 7 * DAY_MS);
    const after = join(state, invitation);
    expect(isTeam(after)).toBe(true);
    expect(viewerOf(after)).toMatchObject({
      name: "Jonas Weber",
      role: "developer",
    });
    expect(invitationsOf(after)[0].state).toBe("joined");
    expect(auditLog(after, now)[0]).toMatchObject({
      what: "joined",
      who: "Jonas Weber",
    });
  });

  test("a new key belongs to who made it", () => {
    const { state, invitation } = invite();
    const before = join(state, invitation);
    const { key } = createKey(
      { name: "Mine", environment: "development", expiresAt: null },
      [],
    );
    const after = settle(before, { ...before, keys: [key] });
    expect(keeperOf(after, after.keys[0])).toBe("Jonas Weber");
  });

  test("the keys of someone who left wait until someone takes them", () => {
    const [jonas] = peopleOf(sample).filter(
      ({ name }) => name === "Jonas Weber",
    );
    expect(leavers(sample)).toEqual([]);
    const gone = remove(sample, jonas);
    expect(leavers(gone)).toEqual(["Jonas Weber"]);
    const keys = workingKeysOf(gone, "Jonas Weber", now);
    expect(keys.length).toBeGreaterThan(0);
    const given = changeOrganization(gone, {
      keepers: Object.fromEntries(keys.map(({ id }) => [id, "Dana Wells"])),
    });
    expect(leavers(given)).toEqual([]);
    // Who made a key stays in the log.
    expect(
      auditLog(given, now).some(
        ({ what, who }) => what === "key-created" && who === "Jonas Weber",
      ),
    ).toBe(true);
  });

  test("a role decides what someone can do", () => {
    const names = (ability: Parameters<typeof whoMay>[1]) =>
      whoMay(sample, ability).map(({ name }) => name);
    expect(names("people")).toEqual(["Maya Chen", "Dana Wells"]);
    expect(names("credits")).toEqual(["Maya Chen", "Dana Wells", "Mei Tanaka"]);
    expect(names("organization")).toEqual(["Maya Chen"]);
  });

  test("the person here can leave, and the owner's account opens", () => {
    const [jonas] = peopleOf(sample).filter(
      ({ name }) => name === "Jonas Weber",
    );
    const asJonas = changeOrganization(sample, { viewer: jonas.email });
    const after = remove(asJonas, jonas);
    expect(organizationOf(after).events[0]).toMatchObject({
      what: "left",
      who: "Jonas Weber",
    });
    expect(viewerOf(after).name).toBe("Maya Chen");
  });

  test("no invitation goes to an address twice", () => {
    let state = sample;
    const seen = new Set(peopleOf(state).map(({ email }) => email));
    seen.add("noor@northlight.example");
    for (let index = 0; index < 8; index += 1) {
      const guest = nextGuest(state);
      expect(seen.has(guest.email)).toBe(false);
      seen.add(guest.email);
      state = changeOrganization(
        state,
        saveInvitation(state, {
          ...guest,
          id: String(index),
          role: "viewer",
          projects: null,
          by: "Maya Chen",
          sentAt: now,
          state: "open",
        }),
      );
    }
  });
});

describe("a new owner", () => {
  const asked = (becomes: Transfer["becomes"]) =>
    changeOrganization(sample, {
      transfer: { to: "mei@northlight.example", becomes, sentAt: now },
    });

  test("takes over only once they accept", () => {
    const waiting = asked("developer");
    expect(ownerOf(waiting).name).toBe("Maya Chen");
    const after = takeOver(waiting, now);
    expect(ownerOf(after).name).toBe("Mei Tanaka");
    expect(peopleOf(after).filter(({ role }) => role === "owner")).toHaveLength(
      1,
    );
    expect(peopleOf(after).find(({ name }) => name === "Maya Chen")?.role).toBe(
      "developer",
    );
    expect(transferOf(after, now)).toBeNull();
  });

  test("can't accept after 7 days, or after saying no", () => {
    const waiting = asked("admin");
    const later = now + 7 * DAY_MS;
    expect(transferOf(waiting, later)?.status).toBe("ended");
    expect(takeOver(waiting, later)).toBe(waiting);
    const declined = changeOrganization(waiting, {
      transfer: {
        to: "mei@northlight.example",
        becomes: "admin",
        sentAt: now,
        declined: true,
      },
    });
    expect(takeOver(declined, now)).toBe(declined);
  });

  test("manages the keys of an owner who leaves", () => {
    const after = takeOver(asked("leave"), now);
    expect(peopleOf(after).some(({ name }) => name === "Maya Chen")).toBe(
      false,
    );
    expect(leavers(after)).toEqual([]);
    expect(workingKeysOf(after, "Mei Tanaka", now).length).toBeGreaterThan(0);
  });
});

test("closing turns off public links, and reopening brings back the same ones", () => {
  const link = (id: string, on: boolean): Share => ({
    ...PRESETS[1].draft,
    id,
    title: id,
    alt: "",
    showPrompt: false,
    createdAt: now,
    on,
  });
  const state = {
    ...sample,
    shares: [link("on", true), link("off", false), link("reported", true)],
    reported: ["reported"],
  };
  const names = (state: DemoState) => liveLinks(state).map(({ id }) => id);
  const kept = leftLinks(state)[0].id;
  expect(names(state)).toEqual(["on", kept]);
  const shut = close(state, now);
  expect(names(shut)).toEqual([]);
  expect(names(reopen(shut, now))).toEqual(["on", kept]);
});

test("closing stops every key, and reopening leaves them off", () => {
  const shut = close(sample, now);
  expect(
    shut.keys.every(
      ({ disabledAt, expiresAt }) =>
        disabledAt !== null || (expiresAt !== null && expiresAt <= now),
    ),
  ).toBe(true);
  const { closed } = organizationOf(shut);
  expect(closed).toEqual({
    at: now,
    by: "Maya Chen",
    autobilled: false,
  });
  expect(closed && reopenUntil(closed)).toBe(now + 30 * DAY_MS);
  const log = auditLog(shut, now);
  expect(log.filter(({ what }) => what === "closed")).toHaveLength(1);
  expect(log.some(({ what }) => what === "key-disabled")).toBe(false);
  const open = reopen(shut, now);
  expect(organizationOf(open).closed).toBeNull();
  expect(open.keys).toEqual(shut.keys);
  expect(peopleOf(open)).toHaveLength(6);
});

test("only a link that was on when its owner left can be turned on again", () => {
  const [on, off] = leftLinks(sample);
  expect([on.on, on.returns, off.on, off.returns]).toEqual([
    true,
    true,
    false,
    false,
  ]);
  const after = { ...sample, turnedOff: [on.id] };
  expect(leftLinks(after)[0]).toMatchObject({ on: false, returns: true });
  expect(leftPage(sample, on.id)?.by).toBe("Leo Park");
  expect(leftPage(after, on.id)).toBeNull();
  expect(leftPage(sample, off.id)).toBeNull();
  expect(leftLinks({ ...sample, sample: null })).toEqual([]);
});

test("only some roles can run, share and gift", () => {
  const roles = Object.keys(ROLE_NAMES) as Role[];
  const who = (ability: Parameters<typeof may>[1]) =>
    roles.filter((role) => may({ role }, ability)).sort();
  expect(who("run")).toEqual(["admin", "billing", "developer", "owner"]);
  expect(who("share")).toEqual(["admin", "developer", "owner"]);
  expect(who("credits")).toEqual(["admin", "billing", "owner"]);
});
