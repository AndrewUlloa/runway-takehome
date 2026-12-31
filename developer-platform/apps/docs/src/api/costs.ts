// What each page's sample request costs, so the example response beside it
// agrees. Rates come from Runway's price list, in credits, for the size and
// options that the sample asks for or gets by default.

import type { Text } from "./text";

/** Samples link to a clip or recording without saying how long it is. */
const INPUT_SECONDS = 5;

interface Request {
  model?: string;
  promptText?: string;
  duration?: number;
}
type Price = number | ((request: Request) => number);

const perSecond =
  (rate: number, extra = 0): Price =>
  ({ duration = INPUT_SECONDS }) =>
    rate * duration + extra;
const perCharacter =
  (rate: number): Price =>
  ({ promptText = "" }) =>
    promptText.length * rate;
const ofInput = (rate: number): Price => rate * INPUT_SECONDS;

const VIDEO = {
  "gen4.5": 12,
  "veo3.1": 40,
  "veo3.1_fast": 15,
  klingO3_4k: 43,
  klingO3_pro: 17,
  klingO3_standard: 13,
  "kling3.0_4k": 43,
  "kling3.0_pro": 17,
  "kling3.0_standard": 13,
  "kling2.5_turbo_pro": 12,
  kling_4: 15.7,
  kling_4_flash: 9.4,
  hailuo3: 10,
  h3_max: 8,
  happyhorse_1_0: 15,
  seedance2: 30,
  seedance2_fast: 24,
  seedance2_mini: 15,
  seedance2_5: 30,
  seedance2_5_flash: 20,
  seedance2_6: 32,
  gemini_omni_flash: 10,
  "gemini_omni_flash_1.1": 10,
  "gemini_omni_flash_1.2": 7,
  grok_imagine_1_5: 10,
  wan3: 10,
  wan3_prime: 14,
  happywan: 10,
  happywan_prime: 14,
  pixverse_v7: 7.104,
};
const video = Object.fromEntries(
  Object.entries(VIDEO).map(([model, rate]) => [model, perSecond(rate)]),
);

const PRICES: Record<string, Price | Record<string, Price>> = {
  "text-to-video": {
    ...video,
    grok_imagine_1_5_lite: perSecond(3),
    kling_4_5: perSecond(24.6),
    muse_video_2: perSecond(8),
  },
  // Some models also charge for the first picture. Two samples ask for 480p.
  "image-to-video": {
    ...video,
    gen4_turbo: perSecond(5),
    hailuo3: perSecond(10, 2),
    gemini_omni_flash: perSecond(10, 1),
    "gemini_omni_flash_1.1": perSecond(10, 1),
    "gemini_omni_flash_1.2": perSecond(7, 1),
    grok_imagine_1_5: perSecond(10, 1),
    grok_imagine_1_5_lite: perSecond(2, 1),
    kling_4_5: perSecond(6.6),
  },
  // The new clip is as long as the input. Most models charge for both.
  "video-to-video": {
    aleph2: ofInput(28),
    klingO3_4k: ofInput(43),
    klingO3_pro: ofInput(17),
    klingO3_standard: ofInput(13),
    kling_4: ofInput(9.4 + 9.4),
    kling_4_flash: ofInput(6.3 + 6.3),
    hailuo3: ofInput(10 + 10),
    seedance2: ofInput(30),
    seedance2_fast: ofInput(24),
    seedance2_mini: ofInput(15),
    seedance2_5: ofInput(30 + 15),
    seedance2_5_flash: ofInput(20 + 10),
    seedance2_6: ofInput(32 + 16),
    gemini_omni_flash: ofInput(11),
    "gemini_omni_flash_1.1": ofInput(10 + 1),
    "gemini_omni_flash_1.2": ofInput(7 + 1),
    happywan: ofInput(20 + 20),
    happywan_prime: ofInput(28 + 16.8),
    pixverse_v7: ofInput(7.104 + 7.104),
  },
  "character-performance": ofInput(5),
  "video-to-hdr": ofInput(20),
  // 0.9 credits a frame at 2K, at 30 frames a second.
  "video-upscale": {
    magnific_video_upscaler_creative: ofInput(0.9 * 30),
    enhance_frame_rate: ofInput(1 / 2),
  },
  "text-to-image": {
    gen4_image: 5,
    gen4_image_turbo: 2,
    gpt_image_2: 41,
    gpt_image_2_5_flare: 11,
    gpt_image_2_5_sunburst: 11,
    gpt_image_2_6_flare: 11,
    gpt_image_2_6_sunburst: 5,
    "gemini_2.5_flash": 5,
    "gemini_image3.1_flash": 7,
    "gemini_image3.1_flash_lite": 4,
    gemini_image3_pro: 20,
    "nano_banana_2.1": 4,
    nano_banana_3: 4,
    nano_banana_3_layers: 24,
    muse_image: 1,
    muse_image_2: 1,
    seedream5_pro: 5,
    seedream5_lite: 4,
    seedream5_flash: 2,
    "seedream5.5": 4,
    // Layers hold the price of the most images they can return.
    seedream5_pro_layers: 85,
    "seedream5.5_layers": 121,
    grok_imagine_image_2: 6,
    minimax_h3_image: 3,
    krea_image_3: 6,
    bria_fibo_1_5: 5,
    bria_fibo_edit_1_5: 5,
    ideogram_4_0: 7,
    ideogram_4_5: 25,
    ideogram_4_6: 6,
    ideogram_vector: 17,
  },
  "image-upscale": {
    magnific_precision_upscaler_v2: 25,
    nano_banana_3_upscale: 6,
  },
  "image-to-vector": 11,
  "text-to-speech": {
    eleven_multilingual_v2: perCharacter(1 / 50),
    eleven_v3: perCharacter(1 / 50),
    eleven_v4: perCharacter(5 / 1000),
    eleven_v4_turbo: perCharacter(3 / 1000),
    fish_drama_3: perCharacter(1 / 250),
    fish_s2_1_pro: perCharacter(1 / 250),
    seed_audio: 5,
  },
  "sound-effect": {
    // Without a length, 30 credits are held and the rest comes back.
    eleven_text_to_sound_v2: ({ duration = 30 }) => duration,
    mirelo_sfx_2_0: perSecond(2),
    mirelo_sfx_2_1: perSecond(2),
    seed_audio: 5,
  },
  "video-to-audio": {
    mirelo_sfx_2_0: perSecond(2),
    mirelo_sfx_2_1: perSecond(2),
  },
  "text-to-music": {
    eleven_music_v2_5: perSecond(196 / 600),
    ace_music_v1: 12,
  },
  "speech-to-speech": ofInput(1 / 3),
  "voice-dubbing": ofInput(1 / 2),
  "voice-isolation": ofInput(1 / 6),
  "text-to-mesh": {
    tripo3d_h3_1: 20,
    tripo3d_h3_5: 40,
    hunyuan_3d_3_1_pro: 38,
  },
  "image-to-mesh": {
    tripo3d_h3_1: 30,
    tripo3d_h3_5: 40,
    hunyuan_3d_3_1_pro: 38,
    trellis_2: 30,
  },
  "product-ad": ({ duration = 10 }) => 200 + 36 * (duration - 4),
  "product-swap": ({ duration = 10 }) => 212 + 36 * (duration - 4),
  "product-ugc": ({ duration = 15 }) => 192 + 36 * (duration - 4),
  "multi-shot-video": perSecond(13),
  "ad-localization": 21,
  "marketing-stock-image": 88,
  "product-campaign-image": 4 * 36,
};

/** Pages whose sample links to a clip or recording that it gives no length. */
const FROM_INPUT = [
  "video-to-video",
  "character-performance",
  "video-to-hdr",
  "video-upscale",
  "speech-to-speech",
  "voice-dubbing",
  "voice-isolation",
];

export interface Cost {
  /** Missing when Runway's price list doesn't have the model. */
  credits?: number;
  note?: string;
}

/** The price of a sample's request body. */
export function costOf(t: Text, id: string, tag: string, json = "{}"): Cost {
  const found = PRICES[id];
  const price = typeof found === "object" ? found[tag] : found;
  if (price === undefined)
    return {
      note: t(
        "Runway's price list doesn't have this model, so this example leaves out the cost. A real response has it.",
      ),
    };
  const exact = typeof price === "number" ? price : price(JSON.parse(json));
  // Rates such as 0.1 don't add up exactly, so drop the error before rounding.
  const credits = Math.max(1, Math.ceil(Number(exact.toFixed(6))));
  return FROM_INPUT.includes(id)
    ? {
        credits,
        note: t("The cost is for an input that is {seconds} seconds long.", {
          seconds: t.number(INPUT_SECONDS),
        }),
      }
    : { credits };
}

/** The example response with the price of the request beside it. */
export function withCost(body: unknown, { credits }: Cost) {
  const { estimatedCost: _, ...rest } = body as Record<string, unknown>;
  return credits === undefined ? rest : { ...rest, estimatedCost: { credits } };
}
