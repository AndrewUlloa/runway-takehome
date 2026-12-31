import assert from "node:assert/strict";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { test } from "node:test";
import sharp from "sharp";
import { createShareHandler, describe, renderShare } from "./share.mjs";

const media = readFileSync(
  new URL("../cutroom/public/stills/hay.webp", import.meta.url),
);
const creation = (over = {}) => ({
  creation: {
    status: "public",
    title: "A truck, now carrying hay",
    model: "Aleph 2.0",
    media,
    ...over,
  },
});
const gift = (over = {}) => ({
  gift: {
    status: "claimable",
    credits: 1000,
    sender: "Maya Chen",
    showSender: true,
    ...over,
  },
});
const save = process.env.SAVE_DIR;
const keep = (name, image) => {
  if (!save) return;
  mkdirSync(save, { recursive: true });
  writeFileSync(`${save}/${name}.jpg`, image);
};

// Text must sit inside the 64 px margin, with its last line near the bottom of it.
const inside = ({ box }) => {
  assert.ok(box.left >= 63 && box.top >= 63, JSON.stringify(box));
  assert.ok(box.right <= 1004 && box.bottom <= 566, JSON.stringify(box));
  assert.ok(box.bottom >= 545, JSON.stringify(box));
};

test("hidden states never reveal the creation", () => {
  for (const status of [
    "organization",
    "off",
    "removed",
    "review",
    undefined,
  ]) {
    assert.deepEqual(describe(creation({ status })), { state: "neutral" });
    assert.deepEqual(describe({ ...creation({ status }), ...gift() }), {
      state: "neutral",
    });
  }
  assert.deepEqual(describe(null), { state: "neutral" });
});

test("a gift shows only while it can be claimed", () => {
  assert.equal(describe(gift()).state, "gift");
  for (const status of ["held", "claimed", "expired", "cancelled"]) {
    assert.equal(describe(gift({ status })).state, "neutral");
  }
});

test("the sender is named only with permission", () => {
  assert.match(describe(gift()).kind, /Maya Chen/);
  assert.doesNotMatch(describe(gift({ showSender: false })).kind, /Maya Chen/);
});

test("every language renders at size and is readable", async () => {
  for (const lang of ["en", "ja", "ko", "fr", "pt-br"]) {
    for (const [name, record] of [
      ["share", creation()],
      ["gift", gift()],
    ]) {
      const made = await renderShare(record, lang);
      const { width, height } = await sharp(made.image).metadata();
      assert.deepEqual([width, height], [1200, 630]);
      assert.notEqual(made.state, "neutral");
      inside(made);
      assert.ok(made.contrast >= 4.5, `${name} ${lang} ${made.contrast}`);
      keep(`${name}-${lang}`, made.image);
    }
  }
});

test("a white creation still gets readable text", async () => {
  const white = await sharp({
    create: { width: 1600, height: 900, channels: 3, background: "#fff" },
  })
    .png()
    .toBuffer();
  const made = await renderShare(creation({ media: white }));
  keep("share-white", made.image);
  assert.ok(made.contrast >= 4.5, String(made.contrast));
});

test("a watermark at the bottom of a creation is not cropped", async () => {
  const marked = await sharp({
    create: { width: 1600, height: 900, channels: 3, background: "#000" },
  })
    .composite([
      {
        input: {
          create: { width: 120, height: 8, channels: 3, background: "#fff" },
        },
        left: 1440,
        top: 892,
      },
    ])
    .png()
    .toBuffer();
  const { image } = await renderShare(creation({ media: marked }));
  const corner = await sharp(image)
    .extract({ left: 1090, top: 625, width: 70, height: 4 })
    .toBuffer();
  const { channels } = await sharp(corner).stats();
  assert.ok(channels[0].mean > 40, String(channels[0].mean));
});

test("tall creations, long titles and unsupported scripts", async () => {
  const tall = await sharp(media)
    .resize(720, 1280, { fit: "cover" })
    .toBuffer();
  const made = await renderShare(
    creation({
      media: tall,
      title:
        "A very long description of a small white truck that was parked in an empty lot and is now carrying far too much hay",
    }),
  );
  keep("share-tall", made.image);
  assert.ok(made.contrast >= 4.5);
  inside(made);
  const arabic = await renderShare(creation({ title: "شاحنة تحمل القش" }));
  const plain = await renderShare(creation({ title: "" }));
  keep("share-unsupported", arabic.image);
  assert.ok(arabic.image.equals(plain.image));
});

test("a comparison names its models and shows two stills", async () => {
  const comparison = {
    creation: {
      status: "link",
      title: "Rainy truck, two models",
      models: ["Gen-4.5", "Kling 4.0"],
      stills: await Promise.all(
        ["#c00", "#00c"].map((background) =>
          sharp({
            create: { width: 1600, height: 900, channels: 3, background },
          })
            .png()
            .toBuffer(),
        ),
      ),
    },
  };
  for (const [lang, models] of [
    ["en", "Gen-4.5 and Kling 4.0"],
    ["ja", "Gen-4.5、Kling 4.0"],
    ["ko", "Gen-4.5 및 Kling 4.0"],
    ["fr", "Gen-4.5 et Kling 4.0"],
    ["pt-br", "Gen-4.5 e Kling 4.0"],
  ]) {
    assert.ok(describe(comparison, lang).kind.endsWith(models), lang);
    const made = await renderShare(comparison, lang);
    assert.equal(made.state, "creation");
    assert.ok(made.contrast >= 4.5, `${lang} ${made.contrast}`);
    assert.ok(made.box.right <= 598, `${lang} ${made.box.right}`);
    const at = (left) =>
      sharp(made.image)
        .extract({ left, top: 300, width: 1, height: 1 })
        .raw()
        .toBuffer();
    const [a, b] = await Promise.all([at(100), at(1100)]);
    assert.ok(a[0] > a[2] && b[2] > b[0]);
  }
  comparison.creation.status = "off";
  assert.equal(describe(comparison).state, "neutral");
});

test("shared creations keep their AI label in the file", async () => {
  const { image } = await renderShare(creation());
  assert.match(image.toString("latin1"), /trainedAlgorithmicMedia/);
});

test("the handler rejects odd ids and caches briefly", async () => {
  const asked = [];
  const handle = createShareHandler({
    load: async (id) => {
      asked.push(id);
      return creation();
    },
  });
  const ok = await handle(
    new Request("https://example.test/og/share/abcd1234?lang=ja"),
  );
  assert.equal(ok.headers.get("content-type"), "image/jpeg");
  assert.equal(ok.headers.get("cache-control"), "public, max-age=300");
  await handle(new Request("https://example.test/og/share/..%2Fsecret"));
  assert.deepEqual(asked, ["abcd1234"]);
});
