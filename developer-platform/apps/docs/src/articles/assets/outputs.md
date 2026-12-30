---
title: Save your outputs
summary: Links to finished files stop working after 24 to 48 hours. Download each file as soon as the task succeeds.
type: concept
updated: 2026-12-30
related:
  - /guides/task-lifecycle: Know when a task is finished
  - /guides/professional-outputs: Get ProRes, image sequences and HDR
---

## Where the file is

When a task succeeds, `output` holds one or more links.

::sample finished-task

Each link works on its own, without a key. That is also why you shouldn't show it to your users: it stops working, and anyone who has it can open it until then.

## Save it to your own storage

1. Download every link in `output` when the status becomes `SUCCEEDED`.
2. Store the file in your own bucket, with the task ID in its name.
3. Serve your copy to your users.

If a link has expired, read the task again with its ID to get a new one. Don't rely on this for storage.

## What you get

| | |
| --- | --- |
| Video | An MP4, unless you ask for a [professional format](/guides/professional-outputs) |
| Image | One link for each image. Layer models return one for each layer. |
| Speech, music and sound | One audio file |
| 3D | One GLB file |

## 4K from HappyWan Prime

[HappyWan Prime](/models/happywan_prime) returns a 10-bit HEVC file at 4K, for both standard and HDR video. Keep the original file, because converting it can lose the color data. Read the size from the file itself when you use `auto_4k`. To judge HDR, use a player and a screen that support it.

## 3D files

[Trellis 2](/models/trellis_2) always adds textures. [Tripo H3.1](/models/tripo3d_h3_1) and [Hunyuan 3D 3.1 Pro](/models/hunyuan_3d_3_1_pro) can also return the shape alone. There is no option for OBJ or FBX, so convert the GLB if you need one.
