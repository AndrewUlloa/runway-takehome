2026년 12월 30일에 https://docs.dev.runwayml.com/changelog/ 에 게시된 Runway 변경 내역의 한국어 번역입니다. 원문의 권리는 Runway에 있습니다. runway.ts가 읽습니다.

## Muse Video 2의 참조 동영상과 참조 오디오

Dec 21, 2026 · Models

이제 Muse Video 2(`muse_video_2`)의 [텍스트를 동영상으로](/api#tag/Start-generating/paths/~1v1~1text_to_video/post)에서 이미지 `references`와 함께 `referenceVideos`와 `referenceAudio`를 사용할 수 있습니다. 참조 동영상은 최대 5개까지 추가할 수 있으며, 각각 4초 이상, 합계 30초 이하여야 합니다. 동영상은 출력 비율에 맞게 크기가 조정되고 잘립니다. MP3 또는 WAV 오디오 클립도 최대 5개까지 추가할 수 있습니다. `promptText` 안에서는 `@Video1`, `@Video2`, `@Audio1`, `@Audio2`처럼 지정하세요.

출력은 그대로 생성된 오디오가 있는 720p, 4~30초이며, 출력 초당 8 크레딧입니다. 참조에는 추가 요금이 없습니다. [참조 필드와 한도](/guides/models#muse-video-2-references)를 확인하세요.

[플레이그라운드에서 사용해 보기](https://dev.runway.com/endpoints/text_to_video?modelId=muse_video_2) · [요금](/guides/pricing#price-muse_video_2)

## Runway Dev에 Tripo H3.5 추가

Dec 21, 2026 · Models

이제 Runway Dev에서 Tripo H3.5(`tripo3d_h3_5`) 모델을 사용할 수 있습니다. `POST /v1/text_to_mesh`에서는 최대 1,024자의 텍스트 설명으로, `POST /v1/image_to_mesh`에서는 같은 물체를 찍은 1~4개의 이미지로 3D 메시를 GLB 파일로 생성합니다. `textureQuality`는 `standard`(기본값), `detailed`, `extreme` 중에서, `geometryQuality`는 `standard` 또는 `detailed` 중에서 설정하세요. `faceLimit`는 1,000개 면부터 표준 지오메트리에서는 2,000,000개, 상세 지오메트리에서는 5,000,000개까지 설정할 수 있으며, 필요하면 `autoSize`나 `upscale`를 켜세요. 이미지를 메시로 만들 때는 `textureAlignment`(`original_image` 또는 `geometry`)와 `orientation`(`default` 또는 `align_image`)로 메시가 참조 이미지를 따르는 방식을 조절합니다. 메시 하나의 요금은 기본인 표준 텍스처에서 40 크레딧($0.40), 텍스처 없이 30, 상세 텍스처에서 50, 최고 품질 텍스처에서 60입니다. 상세 지오메트리는 15 크레딧이 더해져 최대 75 크레딧($0.75)입니다. [모델 가이드](/guides/models#3d-mesh-generation), [요금](/guides/pricing#3d-generation-pricing), [이미지 입력](/assets/inputs#3d-mesh-inputs)을 확인하세요.

[플레이그라운드에서 사용해 보기](https://dev.runway.com/endpoints/text_to_mesh?modelId=tripo3d_h3_5) · [요금](/guides/pricing#price-tripo3d_h3_5)

## Runway Dev에 Seedance 2.6 추가

Dec 18, 2026 · Models

이제 Runway Dev에서 Seedance 2.6(`seedance2_6`) 모델을 사용할 수 있습니다. ByteDance의 최신 Seedance 모델로, 텍스트, 첫 프레임(마지막 프레임은 선택 사항) 또는 동영상으로 720p, 1080p, 4K의 4~30초 동영상을 생성합니다. 오디오 생성은 선택 사항입니다. `ratio`는 `1280:720`(기본값), `1920:1080`, `3840:2160` 등 22가지 픽셀 크기 중에서 설정하세요. 480p 출력은 없습니다. `duration`은 4~30초 또는 `auto`로 설정하세요. 프롬프트는 최대 15,000자입니다. 참조 한도는 이미지 30개, 동영상 10개, 오디오 클립 10개입니다. 동영상을 동영상으로 만들 때는 동영상 자리 하나를 `promptVideo`가 사용하며 `reference`, `extend`, `edit` 모드를 지원합니다. 기본값인 `.mp4` 대신 `.mov`를 받으려면 `outputFormat: "mov"`를 설정하세요. 초안 모드는 지원하지 않으므로 필요하면 `seedance2_5`를 사용하세요. 요금은 출력 초당 720p에서 32 크레딧, 1080p에서 72, 4K에서 117이며, 입력 및 참조 동영상에는 초당 16(720p), 36(1080p), 61(4K) 크레딧이 더해집니다. 참조 이미지와 오디오는 무료입니다. 생성 한 번에 최소 128 크레딧입니다. 시작하려면 [텍스트를 동영상으로](/api#tag/Start-generating/paths/~1v1~1text_to_video/post), [이미지를 동영상으로](/api#tag/Start-generating/paths/~1v1~1image_to_video/post) 및 [동영상을 동영상으로](/api#tag/Start-generating/paths/~1v1~1video_to_video/post) 엔드포인트를 사용하세요.

[플레이그라운드에서 사용해 보기](https://dev.runway.com/endpoints/text_to_video?modelId=seedance2_6) · [요금](/guides/pricing#price-seedance2_6)

## HappyWan Prime의 4K SDR 및 HDR 출력

Dec 18, 2026 · Models

HappyWan Prime(`happywan_prime`)은 텍스트를 동영상으로, 이미지를 동영상으로, 동영상을 동영상으로에서 네이티브 4K SDR과 HDR을 지원합니다. `ratio`를 `auto_4k` 또는 지원되는 픽셀 크기로, `dynamicRange`를 `sdr`(기본값) 또는 `hdr`로 설정하세요. 텍스트와 참조에는 UHD(`3840:2160`)와 DCI(`4096:2160`)를 쓸 수 있지만, 키프레임에는 둘 다 쓸 수 없습니다. 편집과 연장에는 `auto_4k`를 사용합니다. 두 범위 모두 10비트 HEVC MP4를 반환합니다. 길이는 그대로 2~45초입니다. 출력 초당 SDR은 51 크레딧, HDR은 59 크레딧이며, 입력 동영상에는 초당 31 크레딧이 더해집니다. [4K 비율과 예시](/guides/models#happywan-prime-4k-output)를 확인하세요.

[플레이그라운드에서 사용해 보기](https://dev.runway.com/endpoints/text_to_video?modelId=happywan_prime) · [요금](/guides/pricing#price-happywan_prime-4k-sdr)

## Runway Dev에 Krea Image 3 추가

Dec 17, 2026 · Models

이제 Runway Dev에서 Krea Image 3(`krea_image_3`) 모델을 사용할 수 있습니다. 최대 5,000자의 프롬프트로 2K 이미지를 생성하고 편집합니다. 참조 이미지는 최대 7개까지 쓸 수 있으며, 프롬프트에서 첫 번째 이미지, 두 번째 이미지처럼 순서로 가리킵니다. `ratio`는 `3136:1344`(21:9)부터 `1536:2736`(9:16)까지 10가지 픽셀 크기 중 하나 또는 `auto`입니다. `auto`는 첫 번째 참조 이미지의 모양을 따르며, 참조 이미지가 없으면 `2048:2048`입니다. `thinkingMode`를 `high`로 설정하면 복잡한 장면과 레이아웃을 더 세밀하게 계획합니다(기본값은 `fast`). `variant`를 `jam`으로 설정하면 품질보다 속도를 우선합니다(기본값은 `berry`). `negativePromptText`는 최대 1,024자의 힌트이며, `seed`를 쓰면 같은 결과를 다시 얻을 수 있습니다. 요금은 비율, 사고 모드, 변형, 참조 개수와 상관없이 이미지당 6 크레딧입니다. [이미지 입력](/assets/inputs#krea-image-3-inputs)과 [텍스트를 이미지로 엔드포인트](/api#tag/Start-generating/paths/~1v1~1text_to_image/post)를 확인하세요.

[플레이그라운드에서 사용해 보기](https://dev.runway.com/endpoints/text_to_image?modelId=krea_image_3) · [요금](/guides/pricing#price-krea_image_3)

## Runway Dev에 Fish Audio S2.1 Pro 추가

Dec 17, 2026 · Models

이제 Runway Dev에서 Fish Audio S2.1 Pro(`fish_s2_1_pro`) 모델을 사용할 수 있습니다. 최대 5,000자의 대본으로 표현력 있는 음성을 생성하고, `[curious]`나 `[confident]` 같은 대괄호 지시로 말투를 조절하세요. `voice: { "type": "fish-preset", "presetId": "<voice>" }`로 일곱 가지 프리셋 목소리인 `sarah`(기본값), `adrian`, `selene`, `ethan`, `hannah`, `jordan`, `laura` 중 하나를 고릅니다. `format`은 `mp3`(기본값) 또는 `wav`로 설정하세요. 요금은 1,000자당 4 크레딧(250자당 1 크레딧)이며, 요청마다 정수 크레딧으로 올림하고 최소 1 크레딧입니다. 시작하려면 [텍스트를 음성으로](/api#tag/Start-generating/paths/~1v1~1text_to_speech/post) 엔드포인트를 사용하세요.

[플레이그라운드에서 사용해 보기](https://dev.runway.com/endpoints/text_to_speech?modelId=fish_s2_1_pro) · [요금](/guides/pricing#price-fish_s2_1_pro)

## Runway Dev에 Fish Audio Drama 3 추가

Dec 17, 2026 · Models

이제 Runway Dev에서 Fish Audio Drama 3(`fish_drama_3`) 모델을 사용할 수 있습니다. 최대 5,000자의 대본에서 표현력 있는 음성을 한 줄씩 연출하세요. `[barely holding it together]`나 `[small laugh]` 같은 대괄호 지시를 넣거나 단어를 `<whisper>...</whisper>`로 감싸면 됩니다. `voice: { "type": "preset", "presetId": "<voice>" }`로 일곱 가지 프리셋 목소리인 `sarah`(기본값), `adrian`, `selene`, `ethan`, `hannah`, `jordan`, `laura` 중 하나를 고릅니다. `outputFormat`은 `mp3`(기본값) 또는 `wav`로 설정하세요. 요금은 1,000자당 4 크레딧(250자당 1 크레딧)이며, 요청마다 정수 크레딧으로 올림하고 최소 1 크레딧입니다. 시작하려면 [텍스트를 음성으로](/api#tag/Start-generating/paths/~1v1~1text_to_speech/post) 엔드포인트를 사용하세요.

[플레이그라운드에서 사용해 보기](https://dev.runway.com/endpoints/text_to_speech?modelId=fish_drama_3) · [요금](/guides/pricing#price-fish_drama_3)

## Runway Dev에 Muse Image 2 추가

Dec 16, 2026 · Models

이제 Runway Dev에서 Muse Image 2(`muse_image_2`) 모델을 사용할 수 있습니다. Meta의 이미지 모델로, 텍스트로 이미지를 생성하거나 참조 이미지를 최대 10개까지 편집하고 결합합니다. 프롬프트는 최대 32,000자입니다. `outputCount`는 1~10(기본값 1)으로, `outputFormat`는 `png`(기본값), `jpeg`, `webp` 중 하나로 설정하세요.

필수 항목인 `ratio`에는 `2464:1056`, `2048:1152`, `1920:1280`, `1792:1344`, `1760:1408`, `1600:1600`, `1408:1760`, `1344:1792`, `1280:1920`, `1152:2048`, `1056:2464` 또는 프롬프트에 따라 구도를 정하는 `auto`를 쓸 수 있습니다. 요금은 이미지당 1 크레딧이며 참조 이미지에는 추가 요금이 없습니다. [텍스트를 이미지로](/api#tag/Start-generating/paths/~1v1~1text_to_image/post)를 사용하고 [입력 요구 사항](/assets/inputs#muse-image-2-inputs)을 확인하세요.

[플레이그라운드에서 사용해 보기](https://dev.runway.com/endpoints/text_to_image?modelId=muse_image_2) · [요금](/guides/pricing#price-muse_image_2)

## Runway Dev에 Muse Video 2 추가

Dec 16, 2026 · Models

이제 Runway Dev에서 Muse Video 2(`muse_video_2`) 모델을 사용할 수 있습니다. Meta의 동영상 모델로, 텍스트 프롬프트와 최대 20개의 참조 이미지로 생성된 오디오가 있는 720p 동영상을 4~30초로 만듭니다. 프롬프트는 최대 32,000자입니다. `duration`의 기본값은 10초입니다. `ratio`는 `1680:720`, `1280:720`(기본값), `960:720`, `720:720`, `720:960`, `720:1280` 중 하나로 설정하세요.

요금은 출력 초당 8 크레딧입니다. [텍스트를 동영상으로](/api#tag/Start-generating/paths/~1v1~1text_to_video/post)를 사용하고, 현재 참조 필드와 입력 한도는 [Muse Video 2](/guides/models#muse-video-2-references)에서 확인하세요.

[플레이그라운드에서 사용해 보기](https://dev.runway.com/endpoints/text_to_video?modelId=muse_video_2) · [요금](/guides/pricing#price-muse_video_2)

## Runway Dev에 ACE Music v1 추가

Dec 16, 2026 · Models

이제 Runway Dev에서 ACE Music v1(`ace_music_v1`) 모델을 사용할 수 있습니다. 장르, 분위기, 악기, 템포, 보컬 스타일을 최대 2,000자로 설명하면 최대 6분 길이의 완전한 노래를 생성합니다. 최대 5,000자의 `lyrics`를 직접 전달하고 `[Verse]`, `[Chorus]` 같은 구간 태그로 노래의 구성을 잡거나, 생략하면 모델이 가사를 씁니다. 보컬이 없는 곡을 만들려면 `instrumental`를 `true`로 설정하세요. `lyrics`와 함께 쓸 수는 없습니다. `duration`은 30~360의 정수 초를 받으며, 생략하면 모델이 프롬프트와 가사에 맞는 길이를 고릅니다. `format`은 `mp3`(기본값), `wav`, `flac` 중 하나로 설정하세요. 요금은 노래당 12 크레딧입니다. 시작하려면 [텍스트를 음악으로](/api#tag/Start-generating/paths/~1v1~1text_to_music/post) 엔드포인트를 사용하세요. 프롬프트만 있는 요청은 [오디오 Model Router](/model-routers/generating#generate-audio)에서 `input.type: "music"`로 라우팅할 수도 있습니다. `lyrics`, `instrumental`, `format`를 전달하려면 텍스트를 음악으로 엔드포인트를 직접 호출하세요.

[플레이그라운드에서 사용해 보기](https://dev.runway.com/endpoints/text_to_music?modelId=ace_music_v1) · [요금](/guides/pricing#price-ace_music_v1)

## Runway Dev에 Mirelo SFX 2.1 추가

Dec 15, 2026 · Models

이제 Runway Dev에서 Mirelo SFX 2.1(`mirelo_sfx_2_1`) 모델을 사용할 수 있습니다. Mirelo의 최신 효과음 모델입니다. 최대 2,000자의 설명으로 고품질 스테레오 사운드를 빠르게 생성합니다. 동영상을 오디오로 엔드포인트에서는 최대 600초 길이의 동영상에 맞춘 소리를 만들며, 오디오만 반환합니다. `duration`은 필수이며, 텍스트에서는 0.1~600초, 동영상에서는 1~600초이고 동영상보다 길 수 없습니다. `numVariants`로 최대 4개의 변형을 요청하고, `negativePrompt`에 피하고 싶은 소리를 나열하고, `format`을 `mp3`(기본값) 또는 `wav`로 설정하고, `seed`를 설정해 같은 결과를 다시 얻을 수 있습니다. 동영상에서 만들 때 `promptText`는 선택 사항이며, `preserveSpeech`를 쓰면 동영상의 대사가 유지됩니다. 요금은 변형마다 오디오 초당 2 크레딧이며, 다음 크레딧으로 올림하고 최소 1 크레딧입니다. 시작하려면 [효과음](/api#tag/Start-generating/paths/~1v1~1sound_effect/post) 또는 [동영상을 오디오로](/api#tag/Start-generating/paths/~1v1~1video_to_audio/post) 엔드포인트를 사용하세요.

[플레이그라운드에서 사용해 보기](https://dev.runway.com/endpoints/sound_effect?modelId=mirelo_sfx_2_1) · [요금](/guides/pricing#price-mirelo_sfx_2_1)

## Runway Dev에 PixVerse V7 추가

Dec 15, 2026 · Models

이제 Runway Dev에서 PixVerse V7(`pixverse_v7`) 모델을 사용할 수 있습니다. `480p`, `720p`(기본값), `1080p`, `2k`로 3~60초의 동영상을 생성합니다. 네이티브 오디오는 켜고 끌 수 있습니다(`audio`의 기본값은 `true`이며 추가 요금 없음). [텍스트를 동영상으로](/api#tag/Start-generating/paths/~1v1~1text_to_video/post)에는 프롬프트만 쓰거나 참조를 이미지 30개, 동영상 5개, 오디오 5개까지 쓸 수 있습니다. [이미지를 동영상으로](/api#tag/Start-generating/paths/~1v1~1image_to_video/post)에는 첫 프레임을 씁니다. [동영상을 동영상으로](/api#tag/Start-generating/paths/~1v1~1video_to_video/post)에는 기본 MP4 또는 MOV 클립과 함께 추가 참조 동영상 4개, 이미지 30개, 오디오 클립 5개까지 쓸 수 있습니다. `promptText` 안에서는 `@Image1`, `@<tag>`, `@Video1`, `@Audio1`로 참조를 가리킵니다. 요금은 출력과 참조 동영상을 합친 시간에 대해 초당 480p에서 3.552 크레딧, 720p에서 7.104, 1080p에서 14.208, 2k에서 26.64이며 정수 크레딧으로 올림합니다. 이미지와 오디오 참조에는 요금이 없습니다. [PixVerse V7 참조와 엔드포인트](/guides/models#pixverse-v7-references-and-endpoints)를 확인하세요.

[플레이그라운드에서 사용해 보기](https://dev.runway.com/endpoints/text_to_video?modelId=pixverse_v7) · [요금](/guides/pricing#price-pixverse_v7) · [플레이그라운드에서 사용해 보기](https://dev.runway.com/endpoints/text_to_video?modelId=pixverse_v7)

## Runway Dev에 Kling 4.5 추가

Dec 14, 2026 · Models

이제 Runway Dev에서 Kling 4.5(`kling_4_5`) 모델을 사용할 수 있습니다. 텍스트 또는 첫 프레임과 마지막 프레임으로 네이티브 오디오가 있는 3~45초의 1080p 동영상을 생성합니다. `duration: "auto"`를 쓰면 프롬프트에서 길이를 알아내며 기본값은 30초입니다. 프롬프트는 영어로 최대 52,000자, 영어가 아닌 언어로 최대 22,000자입니다(섞어 쓰면 한도를 공유합니다). 텍스트를 동영상으로에서는 480p와 1080p의 12가지 픽셀 `ratio` 값(기본값 `1920:1080`)과, 프롬프트에 따라 구도를 정하는 `auto_480p`, `auto_1080p`를 쓸 수 있습니다. 이미지를 동영상으로에서는 `auto_1080p`(기본값) 또는 `auto_480p`를 쓸 수 있으며 입력 프레임의 비율을 유지합니다. 미리보기를 만들려면 `draft: true` 또는 480p 비율을 설정하세요. 14일 안에 텍스트를 동영상으로에서 `draftTaskId`를 사용해 1080p로 완성할 수 있습니다. 요금은 480p(초안)에서 초당 6.6 크레딧, 1080p(직접 생성 또는 완성)에서 초당 24.6 크레딧이며 다음 크레딧으로 올림합니다. [Kling 4.5 초안 모드](/guides/models#kling-45-draft-mode)를 확인하세요. 시작하려면 [텍스트를 동영상으로](/api#tag/Start-generating/paths/~1v1~1text_to_video/post) 및 [이미지를 동영상으로](/api#tag/Start-generating/paths/~1v1~1image_to_video/post) 엔드포인트를 사용하세요.

[플레이그라운드에서 사용해 보기](https://dev.runway.com/endpoints/text_to_video?modelId=kling_4_5) · [요금](/guides/pricing#price-kling_4_5)

## Nano Banana 3의 마스크 편집, 배경, SVG 디자인

Dec 11, 2026 · Models

이제 Nano Banana 3(`nano_banana_3`)이 PNG 이미지를 반환합니다. 참조 이미지 하나의 일부를 편집하는 `maskUri`, `background`(`transparent` 또는 `opaque`), 텍스트와 도형이 SVG 요소로 된 편집 가능한 디자인을 만드는 `outputFormat: "svg"`도 쓸 수 있습니다. 마스크 편집은 1K로 렌더링되고 1K 요금이 청구됩니다. SVG 디자인은 1K 또는 2K이며 하나당 24 크레딧입니다. [마스크 편집, 배경, SVG 디자인](/guides/models#nano-banana-3-mask-edits-backgrounds-and-svg-designs)을 확인하세요.

[플레이그라운드에서 사용해 보기](https://dev.runway.com/endpoints/text_to_image?modelId=nano_banana_3) · [요금](/guides/pricing#price-nano_banana_3)

## Runway Dev에 Nano Banana 3 Layers 추가

Dec 8, 2026 · Models

이제 Runway Dev에서 Nano Banana 3 Layers(`nano_banana_3_layers`) 모델을 사용할 수 있습니다. Google의 레이어 모델로, 원본 이미지 하나를 편집 가능한 투명 PNG 레이어로 나눕니다. 어떤 요소를 나눌지 프롬프트로 설명할 수도 있습니다. 완료된 작업의 `layers` 필드에 원본 이미지에서 각 레이어의 위치가 들어 있습니다. 요금은 반환되는 레이어 수와 상관없이 분해 한 번에 24 크레딧입니다. [레이어 출력](/guides/models#nano-banana-3-layers)을 확인하세요. 시작하려면 [텍스트를 이미지로](/api#tag/Start-generating/paths/~1v1~1text_to_image/post) 엔드포인트를 사용하세요.

## Runway Dev에 Nano Banana 3 Upscale 추가

Dec 8, 2026 · Models

이제 Runway Dev에서 Nano Banana 3 Upscale(`nano_banana_3_upscale`) 모델을 사용할 수 있습니다. Google의 업스케일 모델로, 이미지 하나와 `2k`(기본값), `4k`, `8k` 중 하나의 `resolution`을 받고 이미지의 비율을 유지합니다. 이미지는 고른 크기보다 작아야 하며, 이미 그 크기에 도달한 이미지로 요청하면 400을 반환합니다. 요금은 이미지당 2K에서 6 크레딧, 4K에서 12, 8K에서 35입니다. 시작하려면 [이미지 업스케일](/api#tag/Start-generating/paths/~1v1~1image_upscale/post) 엔드포인트를 사용하세요.

## Runway Dev에 Nano Banana 3 추가

Dec 8, 2026 · Models

이제 Runway Dev에서 Nano Banana 3(`nano_banana_3`) 모델을 사용할 수 있습니다. Google의 이미지 모델로, 최대 45,000자의 프롬프트로 이미지를 생성하고 참조 이미지를 최대 14개까지 편집하거나 결합합니다. 각 참조 이미지에는 프롬프트에서 가리킬 수 있는 `tag`를 선택적으로 붙일 수 있습니다. 출력은 1K, 2K, 4K, 8K입니다. `ratio`는 정확한 출력 픽셀 크기로, 예를 들어 1K 16:9는 `1344:756`, 정사각형 8K 이미지는 `8192:8192`입니다. Nano Banana 3의 크기는 Nano Banana 2.1과 조금 다릅니다. `thinkingLevel`은 `minimal`, `medium`(기본값), `high` 중 하나이고, `outputCount`는 1~4입니다. 요금은 이미지당 1K에서 4 크레딧, 2K에서 6, 4K에서 12, 8K에서 35이며 `outputCount`를 곱합니다. 시작하려면 [텍스트를 이미지로](/api#tag/Start-generating/paths/~1v1~1text_to_image/post) 엔드포인트를 사용하세요.

[플레이그라운드에서 사용해 보기](https://dev.runway.com/endpoints/text_to_image?modelId=nano_banana_3) · [요금](/guides/pricing#price-nano_banana_3)

## Runway Dev에 HappyWan 추가

Dec 7, 2026 · Models

이제 Runway Dev에서 HappyWan(`happywan`) 모델을 사용할 수 있습니다. Alibaba의 WAN 3.0 후속 모델로, 텍스트 프롬프트, 시작 프레임 또는 첫 키프레임과 마지막 키프레임으로 네이티브 오디오가 있는 2~45초의 동영상을 생성합니다. 이미지 50개, 동영상 10개, 오디오 10개까지 참조로 전달해 인물과 스타일을 일관되게 유지하거나, 입력 동영상을 편집하고 연장하세요. 출력은 480p, 720p, 1080p입니다. 요금은 출력과 입력 동영상 각각에 대해 초당 480p에서 5 크레딧, 720p에서 10, 1080p에서 20입니다. 시작하려면 [텍스트를 동영상으로](/api#tag/Start-generating/paths/~1v1~1text_to_video/post), [이미지를 동영상으로](/api#tag/Start-generating/paths/~1v1~1image_to_video/post) 및 [동영상을 동영상으로](/api#tag/Start-generating/paths/~1v1~1video_to_video/post) 엔드포인트를 사용하세요.

[플레이그라운드에서 사용해 보기](https://dev.runway.com/endpoints/text_to_video?modelId=happywan) · [요금](/guides/pricing#price-happywan)

## Runway Dev에 HappyWan Prime 추가

Dec 7, 2026 · Models

이제 Runway Dev에서 HappyWan Prime(`happywan_prime`) 모델을 사용할 수 있습니다. 더 빠르게 생성하는 HappyWan의 가속 버전으로, 입력은 같습니다. 네이티브 오디오가 있는 2~45초의 동영상, 키프레임, 이미지, 동영상, 오디오 참조, 동영상 편집과 연장을 지원합니다. 출력은 480p, 720p, 1080p입니다. 요금은 출력 초당 480p에서 6.8 크레딧, 720p에서 14, 1080p에서 28이며, 입력 동영상에는 초당 4.08, 8.4, 16.8 크레딧이 더해집니다. 시작하려면 [텍스트를 동영상으로](/api#tag/Start-generating/paths/~1v1~1text_to_video/post), [이미지를 동영상으로](/api#tag/Start-generating/paths/~1v1~1image_to_video/post) 및 [동영상을 동영상으로](/api#tag/Start-generating/paths/~1v1~1video_to_video/post) 엔드포인트를 사용하세요.

[플레이그라운드에서 사용해 보기](https://dev.runway.com/endpoints/text_to_video?modelId=happywan_prime) · [요금](/guides/pricing#price-happywan_prime)

## API 키의 마지막 사용

Dec 3, 2026 · Features

[개발자 포털](https://dev.runway.com)의 API 키 페이지에 **마지막 사용** 열이 새로 생겼습니다. 지난 30일 동안 각 키가 마지막으로 요청을 보낸 시점을 보여 줍니다.

## Kling 4.0의 4K 및 HDR

Dec 1, 2026 · Models

이제 Kling 4.0(`kling_4`)이 네이티브 4K와 10비트 HDR 동영상을 생성합니다. 4K로 만들려면 `ratio`를 `3840:2160`, `2160:3840`, `2880:2880`, `4396:1884`, `auto_4k` 중 하나로 설정하세요. 1080p나 4K에서 HDR로 출력하려면 `hdr`를 `true`로 설정하세요. 4K 요금은 입력 동영상이 없으면 초당 54.9 크레딧, 있으면 32.9 크레딧입니다. HDR은 출력 초당 1080p에서 4.7 크레딧, 4K에서 7.8 크레딧이 더해집니다. 시작하려면 [텍스트를 동영상으로](/api#tag/Start-generating/paths/~1v1~1text_to_video/post), [이미지를 동영상으로](/api#tag/Start-generating/paths/~1v1~1image_to_video/post) 및 [동영상을 동영상으로](/api#tag/Start-generating/paths/~1v1~1video_to_video/post) 엔드포인트를 사용하세요.

[플레이그라운드에서 사용해 보기](https://dev.runway.com/endpoints/text_to_video?modelId=kling_4) · [요금](/guides/pricing#price-kling_4)

## 개발자 포털 상단 바의 크레딧 잔액

Dec 1, 2026 · Features

[개발자 포털](https://dev.runway.com)의 모든 페이지 상단 바에 프로젝트의 크레딧 잔액이 표시됩니다. 선택하면 크레딧을 추가하거나 결제를 열 수 있습니다.

## 개발자 포털의 새 탐색 메뉴

Nov 25, 2026 · Features

[개발자 포털](https://dev.runway.com)의 상단 탐색 바가 사이드바로 바뀌었습니다. API 키와 사용량은 최상위에 있고, Characters, Model Routers, Workflows는 개발 아래에, 결제, 멤버, 요청 기록, 연결은 설정 아래에 있습니다. 페이지 URL은 바뀌지 않았습니다.

## Runway Dev에 Hunyuan 3D 3.1 Pro 추가

Nov 23, 2026 · Models

이제 Runway Dev에서 Hunyuan 3D 3.1 Pro(`hunyuan_3d_3_1_pro`) 모델을 사용할 수 있습니다. `POST /v1/text_to_mesh`에서는 텍스트 설명으로, `POST /v1/image_to_mesh`에서는 같은 물체를 찍은 1~8개의 이미지로 3D 메시를 GLB 파일로 생성합니다. 텍스처 없는 지오메트리, PBR 재질, 40,000~1,500,000개의 면 수를 선택할 수 있습니다. 요금은 메시당 38~83 크레딧입니다. [모델 가이드](/guides/models#3d-mesh-generation), [요금](/guides/pricing#3d-generation-pricing), [이미지 입력](/assets/inputs#3d-mesh-inputs)을 확인하세요.

[플레이그라운드에서 사용해 보기](https://dev.runway.com/endpoints/text_to_mesh?modelId=hunyuan_3d_3_1_pro) · [요금](/guides/pricing#price-hunyuan_3d_3_1_pro)

## Runway Dev에 Trellis 2 추가

Nov 23, 2026 · Models

이제 Runway Dev에서 Trellis 2(`trellis_2`) 모델을 사용할 수 있습니다. `POST /v1/image_to_mesh`에서 이미지 하나로 3D 메시를 GLB 파일로 생성합니다. 지오메트리용 `resolution`은 512, 1024(기본값), 1536 중에서, 텍스처용 `textureSize`는 1024, 2048(기본값), 4096 중에서 설정하세요. 요금은 `resolution`에 따라 메시당 25, 30, 35 크레딧입니다. [모델 가이드](/guides/models#3d-mesh-generation), [요금](/guides/pricing#3d-generation-pricing), [이미지 입력](/assets/inputs#3d-mesh-inputs)을 확인하세요.

[플레이그라운드에서 사용해 보기](https://dev.runway.com/endpoints/image_to_mesh?modelId=trellis_2) · [요금](/guides/pricing#price-trellis_2)

## Runway Dev에 Tripo H3.1 추가

Nov 20, 2026 · Models

이제 Runway Dev에서 Tripo H3.1(`tripo3d_h3_1`) 모델을 사용할 수 있습니다. `POST /v1/text_to_mesh`에서는 텍스트 설명으로, `POST /v1/image_to_mesh`에서는 같은 물체를 찍은 1~4개의 이미지로 3D 메시를 GLB 파일로 생성합니다. `textureQuality`와 `geometryQuality`는 `standard` 또는 `detailed`로 설정하세요. 요금은 메시당 10~60 크레딧이며, 기본값은 텍스트에서 20, 이미지에서 30입니다. [모델 가이드](/guides/models#3d-mesh-generation), [요금](/guides/pricing#3d-generation-pricing), [이미지 입력](/assets/inputs#3d-mesh-inputs)을 확인하세요.

[플레이그라운드에서 사용해 보기](https://dev.runway.com/endpoints/text_to_mesh?modelId=tripo3d_h3_1) · [요금](/guides/pricing#price-tripo3d_h3_1)

## Runway Dev에 MiniMax H3 Image 추가

Nov 20, 2026 · Models

이제 Runway Dev에서 MiniMax H3 Image(`minimax_h3_image`) 모델을 사용할 수 있습니다. 최대 32,000자의 프롬프트로 이미지를 생성합니다. 참조 이미지는 최대 16개, `outputCount`는 1~10입니다. `ratio`는 1K, 2K, 4K의 `width:height` 크기로 `1:1`, `5:4`, `4:5`, `4:3`, `3:4`, `3:2`, `2:3`, `16:9`, `9:16`, `2:1`, `1:2`, `21:9`, `9:21`, `3:1`, `1:3`를 지원하며, `auto_1k`, `auto_2k`, `auto_4k`를 쓰면 모델이 구도를 고릅니다. 프롬프트에서는 참조 이미지를 업로드 순서대로 이미지 1, 이미지 2처럼 가리키세요. 더 빠른 Highspeed 모델을 쓰려면 `highspeed`를 `true`로 설정하세요. 요금은 해상도와 보내는 참조 이미지 수에 따라 이미지당 3~18 크레딧, Highspeed는 4~27 크레딧입니다. 텍스트만 쓴 1K 또는 2K 이미지는 3 크레딧입니다. [요금](/guides/pricing#minimax-h3-image), [이미지 입력](/assets/inputs#minimax-h3-image-inputs), [텍스트를 이미지로 엔드포인트](/api#tag/Start-generating/paths/~1v1~1text_to_image/post)를 확인하세요.

[플레이그라운드에서 사용해 보기](https://dev.runway.com/endpoints/text_to_image?modelId=minimax_h3_image) · [요금](/guides/pricing#price-minimax_h3_image)

## 워크스페이스 멤버

Nov 20, 2026 · Features

`GET /v1/organization/webapp/members`는 조직이 관리하는 Runway 웹 앱 워크스페이스의 멤버를 나열합니다. 현재 멤버, 대기 중인 초대, 삭제된 멤버가 포함됩니다. 각 행에는 그 사람의 역할과 상태, 추가되거나 삭제된 시점, 마지막으로 활동한 시점이 있습니다. 시작하려면 [워크스페이스 멤버의 스냅샷 만들기](/usage/workspace-reporting#take-a-snapshot-of-workspace-members)를 확인하세요.

## 요청 태그

Nov 18, 2026 · Features

이제 생성 요청의 `X-Runway-Tags` 헤더에 태그를 붙일 수 있고, `POST /v1/organization/usage`에서 그 태그로 크레딧 사용량을 필터링하고 나누어 볼 수 있습니다. 태그는 `campaign-q4` 같은 라벨이나 `team:growth` 같은 `key:value` 쌍입니다. Workflow를 실행하면 시작하는 모든 생성에 태그가 복사됩니다. 같은 내역을 개발자 포털의 [사용량 페이지](https://dev.runway.com/usage)에서도 볼 수 있습니다. 시작하려면 [요청 태그](/usage/request-tags)와 [Organization API 레퍼런스](/api#tag/Organization)를 확인하세요.

## Runway Dev에 Seedance 2.5 Flash 추가

Nov 16, 2026 · Models

이제 Runway Dev에서 Seedance 2.5 Flash(`seedance2_5_flash`) 모델을 사용할 수 있습니다. Seedance 2.5의 더 빠르고 저렴한 버전으로, 텍스트, 첫 프레임(마지막 프레임은 선택 사항) 또는 동영상으로 480p나 720p의 4~30초 동영상을 생성합니다. 오디오 생성은 선택 사항입니다. 프롬프트는 최대 15,000자입니다. 참조 한도는 이미지 10개, 동영상 5개, 오디오 클립 5개이며, 동영상을 동영상으로 만들 때는 동영상 자리 하나를 `promptVideo`가 사용합니다. 기본값인 `.mp4` 대신 `.mov`를 받으려면 `outputFormat: "mov"`를 설정하세요. 1080p와 4K는 지원하지 않으므로 필요하면 `seedance2_5`를 사용하세요. 요금은 출력 초당 720p에서 20 크레딧, 480p에서 13이며, 입력 및 참조 동영상에는 초당 10(720p) 또는 7(480p) 크레딧이 더해집니다. 참조 이미지와 오디오는 무료입니다. 생성 한 번에 최소 52 크레딧입니다. 시작하려면 [텍스트를 동영상으로](/api#tag/Start-generating/paths/~1v1~1text_to_video/post), [이미지를 동영상으로](/api#tag/Start-generating/paths/~1v1~1image_to_video/post) 및 [동영상을 동영상으로](/api#tag/Start-generating/paths/~1v1~1video_to_video/post) 엔드포인트를 사용하세요.

[플레이그라운드에서 사용해 보기](https://dev.runway.com/endpoints/text_to_video?modelId=seedance2_5_flash)

## Runway Dev에 Seedream 5.5와 Seedream 5.5 Layers 추가

Nov 12, 2026 · Models

이제 Runway Dev에서 Seedream 5.5(`seedream5.5`)와 Seedream 5.5 Layers(`seedream5.5_layers`)를 사용할 수 있습니다. 둘 다 [텍스트를 이미지로 엔드포인트](/api#tag/Start-generating/paths/~1v1~1text_to_image/post)에서 씁니다.

Seedream 5.5는 최대 4,000자의 프롬프트로 이미지를 생성하고 편집합니다. 참조 이미지는 최대 10개, `outputCount`는 1~4입니다. `ratio`는 1K, 1.5K, 2K의 `width:height` 크기로 여덟 가지 비율(`1:1`, `4:3`, `3:4`, `16:9`, `9:16`, `3:2`, `2:3`, `21:9`)을 지원하며, `auto_1k`, `auto_1.5k`, `auto_2k`를 쓰면 모델이 비율을 고릅니다. `outputFormat`는 `png`(기본값) 또는 `jpeg`이고, `background`는 `transparent`(PNG만) 또는 `opaque`입니다. 요금은 이미지당 1K나 1.5K에서 2 크레딧, 2K에서 4 크레딧이며, 참조 이미지당 0.8 크레딧이 더해집니다. [이미지 입력 요구 사항](/assets/inputs#seedream-55-inputs)을 확인하세요.

Seedream 5.5 Layers는 PNG 또는 JPEG 원본 이미지 하나를 기본 이미지와 편집 가능한 투명 PNG 레이어로 나눕니다. 프롬프트는 선택 사항이고, 해상도는 `auto`, `1k`, `1.5k`, `2k` 중에서 고르며, `maxImages`(2~100, 기본값 30)로 반환되는 이미지 수를 제한할 수 있습니다. 요금은 반환된 이미지마다 같은 단가로 청구되고 auto는 2K 단가입니다. 분해할 때마다 `maxImages`만큼의 크레딧을 잡아 둔 뒤 실제로 반환된 이미지 수로 정산합니다. [레이어 출력](/guides/models#seedream-55-layers)과 [요금](/guides/pricing#image-generation-pricing)을 확인하세요.

[플레이그라운드에서 사용해 보기](https://dev.runway.com/endpoints/text_to_image?modelId=seedream5.5) · [요금](/guides/pricing#price-seedream5.5)

## 텍스트를 음성으로에 쓰는 맞춤 목소리

Nov 11, 2026 · Models

이제 Eleven v4(`eleven_v4`), Eleven v3(`eleven_v3`), Eleven Multilingual v2(`eleven_multilingual_v2`)의 텍스트를 음성으로에서 맞춤 목소리를 쓸 수 있습니다. Voices API로 텍스트 프롬프트에서 목소리를 디자인하거나 오디오 샘플에서 복제하세요. 목소리가 `READY` 상태가 되면 그 ID를 `voice: { "type": "custom", "id": "<voice-id>" }`로 `POST /v1/text_to_speech`에 전달하세요. 목소리는 요청과 같은 API 프로젝트에 속해야 합니다. 음성을 음성으로에서는 여전히 프리셋 목소리만 쓸 수 있습니다. 시작하려면 [맞춤 목소리](/characters/custom-voice)와 [텍스트를 음성으로 엔드포인트](/api#tag/Start-generating/paths/~1v1~1text_to_speech/post)를 확인하세요.

[플레이그라운드에서 사용해 보기](https://dev.runway.com/endpoints/text_to_speech?modelId=eleven_v4) · [요금](/guides/pricing#price-eleven_v4)

## Seedance 2.5 4K 지원

Nov 11, 2026 · Models

이제 Seedance 2.5(`seedance2_5`)가 텍스트를 동영상으로, 이미지를 동영상으로, 참조 모드의 동영상을 동영상으로에서 4K 출력을 지원합니다. `ratio`를 `3840:2160`(16:9)나 `2160:3840`(9:16) 같은 4K 픽셀 크기로 설정하세요. 요금은 출력 초당 110 크레딧이며, 입력 및 참조 동영상에는 초당 57 크레딧이 더해집니다. 최소 요금은 같은 80 크레딧입니다. 초안 미리보기는 480p, 완성한 초안은 1080p로 유지됩니다. [요금](/guides/pricing#video-generation-pricing), [입력 요구 사항](/assets/inputs), [텍스트를 동영상으로 엔드포인트](/api#tag/Start-generating/paths/~1v1~1text_to_video/post)를 확인하세요.

[플레이그라운드에서 사용해 보기](https://dev.runway.com/endpoints/text_to_video?modelId=seedance2_5) · [요금](/guides/pricing#price-seedance2_5-4k)

## Seedream 5 Pro Layers 요금을 반환된 이미지별로 청구

Nov 11, 2026 · Models

이제 Seedream 5 Pro Layers(`seedream5_pro_layers`)는 분해 한 번에 18 크레딧이 아니라 반환된 이미지별로 청구됩니다. 이미지당 1K나 1.5K에서 3 크레딧, 2K나 auto에서 5 크레딧이며, 기본 이미지와 각 레이어를 모두 셉니다. 분해할 때마다 반환될 수 있는 최대 이미지 수(17개)만큼의 크레딧을 잡아 둔 뒤 실제로 반환된 이미지 수로 정산합니다. [요금](/guides/pricing#image-generation-pricing)을 확인하세요.

[플레이그라운드에서 사용해 보기](https://dev.runway.com/endpoints/text_to_image?modelId=seedream5_pro_layers) · [요금](/guides/pricing#price-seedream5_pro_layers)

## Runway Dev에 Eleven v4 Turbo 추가

Nov 10, 2026 · Models

이제 Runway Dev에서 Eleven v4 Turbo(`eleven_v4_turbo`) 모델을 사용할 수 있습니다. 표현력 있는 음성을 만드는 Eleven v4의 더 빠르고 저렴한 버전으로, 대본에 `[laughs]`, `[whispers]`, `[pause]` 같은 오디오 태그를 넣을 수 있습니다. 대본은 최대 2,500자이며, Runway 프리셋 목소리나 Voices API의 맞춤 목소리를 쓸 수 있습니다. 요금은 1,000자당 3 크레딧이며 최소 1 크레딧입니다. 시작하려면 [텍스트를 음성으로](/api#tag/Start-generating/paths/~1v1~1text_to_speech/post) 엔드포인트를 사용하세요.

[플레이그라운드에서 사용해 보기](https://dev.runway.com/endpoints/text_to_speech?modelId=eleven_v4_turbo) · [요금](/guides/pricing#price-eleven_v4_turbo)

## Runway Dev에 Seedream 5 Pro Layers 추가

Nov 10, 2026 · Models

이제 Runway Dev에서 Seedream 5 Pro Layers(`seedream5_pro_layers`) 모델을 사용할 수 있습니다. 이미지 편집 작업을 위해 이미지를 편집 가능한 레이어로 나눕니다. PNG 또는 JPEG 원본 이미지 하나를 [텍스트를 이미지로 엔드포인트](/api#tag/Start-generating/paths/~1v1~1text_to_image/post)에 보내세요. 프롬프트는 선택 사항이고 해상도는 `auto`, `1k`, `1.5k`, `2k` 중에서 고릅니다. 작업이 성공하면 기본 이미지와 편집 가능한 투명 PNG 레이어를 반환하며, 정보가 있으면 레이어 이름, 쌓인 순서, 경계도 함께 제공합니다. 요금은 해상도와 상관없이 분해 한 번에 18 크레딧입니다. [요금](/guides/pricing#image-generation-pricing)과 [이미지 입력 요구 사항](/assets/inputs#seedream-layers-inputs)을 확인하세요.

[플레이그라운드에서 사용해 보기](https://dev.runway.com/endpoints/text_to_image?modelId=seedream5_pro_layers) · [요금](/guides/pricing#price-seedream5_pro_layers)

## Runway Dev에 Kling 4.0 Flash 추가

Nov 5, 2026 · Models

이제 Runway Dev에서 Kling 4.0 Flash(`kling_4_flash`) 모델을 사용할 수 있습니다. 텍스트, 첫 프레임 또는 이미지와 동영상 참조로 3~20초의 720p 동영상(기본값 5초)을 생성하거나 원본 동영상을 편집합니다. 출력에는 오디오가 포함됩니다. 이미지는 첫 프레임을 포함해 최대 10개, 동영상은 최대 5개까지 쓸 수 있으며 원본 동영상을 포함해 합계 20초 이하여야 합니다. 요금은 입력 동영상이 없으면 출력 초당 9.4 크레딧입니다. 있으면 초당 6.3 크레딧이며, 출력 길이에 입력 동영상의 총 길이와 출력 길이 중 더 긴 쪽을 더한 시간에 청구되고 다음 크레딧으로 올림합니다. [요금](/guides/pricing#video-generation-pricing)과 [입력 요구 사항](/assets/inputs)을 확인하세요. 시작하려면 [텍스트를 동영상으로](/api#tag/Start-generating/paths/~1v1~1text_to_video/post), [이미지를 동영상으로](/api#tag/Start-generating/paths/~1v1~1image_to_video/post) 또는 [동영상을 동영상으로](/api#tag/Start-generating/paths/~1v1~1video_to_video/post) 엔드포인트를 사용하세요.

[플레이그라운드에서 사용해 보기](https://dev.runway.com/endpoints/text_to_video?modelId=kling_4_flash) · [요금](/guides/pricing#price-kling_4_flash)

## Runway Dev에 GPT Image 2.6 Flare 추가

Nov 5, 2026 · Models

이제 Runway Dev에서 GPT Image 2.6 Flare(`gpt_image_2_6_flare`) 모델을 사용할 수 있습니다. 최대 32,000자의 프롬프트로 PNG 이미지를 생성합니다. 참조 이미지는 최대 16개, `outputCount`는 1~10입니다. 1K, 2K, 4K의 30가지 픽셀 `width:height` 크기 또는 `auto` 중에서 고르세요. `quality`와 `reasoningEffort`는 모두 `low`, `medium`, `high`(기본값)를 지원합니다. 투명한 배경도 지원합니다. 요금은 이미지당 1~19 크레딧이며, 생성되는 이미지마다 참조 이미지당 1 크레딧이 더해집니다. [요금](/guides/pricing#image-generation-pricing)과 [텍스트를 이미지로 엔드포인트](/api#tag/Start-generating/paths/~1v1~1text_to_image/post)를 확인하세요.

[플레이그라운드에서 사용해 보기](https://dev.runway.com/endpoints/text_to_image?modelId=gpt_image_2_6_flare) · [요금](/guides/pricing#price-gpt_image_2_6_flare)

## Runway Dev에 GPT Image 2.6 Sunburst 추가

Nov 5, 2026 · Models

이제 Runway Dev에서 GPT Image 2.6 Sunburst(`gpt_image_2_6_sunburst`) 모델을 사용할 수 있습니다. 최대 32,000자의 프롬프트로 PNG 이미지를 생성합니다. 참조 이미지는 최대 16개, `outputCount`는 1~10입니다. 1K, 2K, 4K의 30가지 픽셀 `width:height` 크기 또는 `auto` 중에서 고르세요. `quality`와 `reasoningEffort`는 모두 `low`, `medium`, `high`(기본값)를 지원합니다. 투명한 배경도 지원합니다. 요금은 이미지당 1~19 크레딧이며, 생성되는 이미지마다 참조 이미지당 1 크레딧이 더해집니다. [요금](/guides/pricing#image-generation-pricing)과 [텍스트를 이미지로 엔드포인트](/api#tag/Start-generating/paths/~1v1~1text_to_image/post)를 확인하세요.

[플레이그라운드에서 사용해 보기](https://dev.runway.com/endpoints/text_to_image?modelId=gpt_image_2_6_sunburst) · [요금](/guides/pricing#price-gpt_image_2_6_sunburst)

## Runway Dev에 Gemini Omni 1.2 Flash 추가

Nov 5, 2026 · Models

이제 Runway Dev에서 Gemini Omni 1.2 Flash(`gemini_omni_flash_1.2`) 모델을 사용할 수 있습니다. 최대 4,000자의 프롬프트로 360p, 720p, 1080p, 4K의 3~15초 동영상을 생성합니다. 텍스트와 함께 참조 이미지 5개, 참조 동영상 3개까지 쓰거나, 첫 프레임을 움직이게 하거나(마지막 프레임은 선택 사항), 동영상을 동영상으로의 참조, 연장, 편집 모드를 사용하세요. 요금은 해상도에 따라 초당 2, 7, 10, 21 크레딧이며 이미지와 입력 동영상 요금이 더해집니다. [요금](/guides/pricing#video-generation-pricing)과 [입력 요구 사항](/assets/inputs)을 확인하세요. 시작하려면 [텍스트를 동영상으로](/api#tag/Start-generating/paths/~1v1~1text_to_video/post), [이미지를 동영상으로](/api#tag/Start-generating/paths/~1v1~1image_to_video/post) 또는 [동영상을 동영상으로](/api#tag/Start-generating/paths/~1v1~1video_to_video/post) 엔드포인트를 사용하세요.

[플레이그라운드에서 사용해 보기](https://dev.runway.com/endpoints/text_to_video?modelId=gemini_omni_flash_1.2) · [요금](/guides/pricing#price-gemini_omni_flash_1.2)

## Runway Dev 플러그인

Oct 28, 2026 · Features

이제 Codex, Cursor, Grok Bot, Claude Code에서 Runway Dev 플러그인을 사용할 수 있습니다. 한 번만 설치하면 코딩 에이전트가 Runway Dev로 개발할 준비를 마칩니다. 플러그인에는 Runway Dev MCP와 일곱 가지 스킬이 들어 있습니다. MCP는 에이전트를 계정에 연결해 프로젝트에서 쓸 수 있는 모델과 그 한도 및 요금을 확인하고, Model Routers를 설정하고, Characters를 관리하고, 실패한 작업을 조사할 수 있게 합니다. 스킬은 공식 SDK로 API를 연동하는 방법을 에이전트에게 알려 줍니다. 플러그인은 미디어를 생성하지 않습니다. 생성은 API를 통해 앱에서 실행됩니다. 시작하려면 [Runway Dev 플러그인 설치하기](/guides/plugin)를 확인하세요.

## Runway Dev에 Ideogram Vector 추가

Oct 28, 2026 · Models

이제 Runway Dev에서 Ideogram Vector(`ideogram_vector`) 모델을 사용할 수 있습니다. 최대 9,500자의 프롬프트로 크기를 자유롭게 조절할 수 있는 SVG 일러스트 하나를 생성합니다. 참조 이미지는 최대 5개까지 쓸 수 있고 `seed`는 선택 사항입니다. `quality`는 `low`, `medium`(기본값), `high`이며 SVG당 14, 17, 22 크레딧입니다. 참조 이미지를 쓰는 `high`에서는 35 크레딧입니다. 원본 이미지를 벡터 아트로 변환하려면 `imageUri` 하나를 `POST /v1/image_to_vector`로 보내고, `vectorizationMode`를 `default`(기본값) 또는 도형 수를 줄이는 `simple`로 설정하세요. 변환 요금은 SVG당 11 크레딧입니다. 시작하려면 [텍스트를 이미지로](/api#tag/Start-generating/paths/~1v1~1text_to_image/post) 엔드포인트를 사용하세요.

[플레이그라운드에서 사용해 보기](https://dev.runway.com/endpoints/text_to_image?modelId=ideogram_vector) · [요금](/guides/pricing#price-ideogram_vector)

## Seedance 2.0 비트레이트

Oct 27, 2026 · Models

이제 Seedance 2.0(`seedance2`), Seedance 2.0 Fast(`seedance2_fast`), Seedance 2.0 Mini(`seedance2_mini`)의 텍스트를 동영상으로, 이미지를 동영상으로, 동영상을 동영상으로에서 `bitrate`를 쓸 수 있습니다. `bitrate`의 기본값은 `standard`이며 이전 출력과 같습니다. `bitrate`를 `high`로 설정하면 파일은 커지지만 압축으로 생기는 깨짐이 줄고 디테일이 더 많이 남습니다. 두 설정의 요금은 같습니다. 시작하려면 [텍스트를 동영상으로](/api#tag/Start-generating/paths/~1v1~1text_to_video/post), [이미지를 동영상으로](/api#tag/Start-generating/paths/~1v1~1image_to_video/post) 및 [동영상을 동영상으로](/api#tag/Start-generating/paths/~1v1~1video_to_video/post) 엔드포인트를 사용하세요.

[플레이그라운드에서 사용해 보기](https://dev.runway.com/endpoints/text_to_video?modelId=seedance2) · [요금](/guides/pricing#price-seedance2)

## Runway Dev에 Eleven Music v2.5 추가

Oct 26, 2026 · Models

이제 Runway Dev에서 Eleven Music v2.5(`eleven_music_v2_5`) 모델을 사용할 수 있습니다. 장르, 분위기, 악기, 보컬을 최대 4,100자로 설명해 노래와 연주곡을 생성합니다. 길이는 3~600의 정수 초(기본값 30)이며, 보컬이 없는 곡을 만들려면 `instrumental`를 `true`로 설정하세요. 특정 아티스트나 노래 이름이 들어간 프롬프트는 거부됩니다. 요금은 요청한 길이 10분당 196 크레딧이며, 다음 크레딧으로 올림하고 최소 1 크레딧입니다. 시작하려면 [텍스트를 음악으로](/api#tag/Start-generating/paths/~1v1~1text_to_music/post) 엔드포인트를 사용하거나 [오디오 Model Router](/model-routers/generating#generate-audio)에서 `input.type: "music"`로 라우팅하세요.

[플레이그라운드에서 사용해 보기](https://dev.runway.com/endpoints/text_to_music?modelId=eleven_music_v2_5) · [요금](/guides/pricing#price-eleven_music_v2_5)

## Workflows 가이드

Oct 26, 2026 · Features

이제 Runway Dev에 Workflows 가이드가 있습니다. Runway 앱에서 여러 단계의 파이프라인을 노드 그래프로 만들고 버전이 있는 엔드포인트로 게시하면, `POST /v1/workflows/{id}`에 요청 하나를 보내 모든 단계를 실행할 수 있습니다. 시작하려면 [Workflows](/workflows)를 확인하세요.

## Runway Dev에 Mirelo SFX 2.0 추가

Oct 23, 2026 · Models

이제 Runway Dev에서 Mirelo SFX 2.0(`mirelo_sfx_2_0`) 모델을 사용할 수 있습니다. 최대 2,000자의 설명으로 효과음을 생성하거나, 새 동영상을 오디오로 엔드포인트로 동영상에 맞춘 소리를 생성합니다. 이 엔드포인트는 오디오만 반환합니다. `duration`은 필수이며, 텍스트에서는 0.1~600초, 동영상에서는 1~600초이고 동영상보다 길 수 없습니다. `numVariants`로 최대 4개의 변형을 요청하고, `negativePrompt`에 피하고 싶은 소리를 나열하고, `format`을 `mp3`(기본값), `wav`, `flac` 중 하나로 설정하고, `seed`를 설정해 같은 결과를 다시 얻을 수 있습니다. 동영상에서 만들 때 `promptText`는 선택 사항이며, `preserveSpeech`를 쓰면 동영상의 대사가 유지됩니다. 요금은 변형마다 오디오 초당 2 크레딧이며, 다음 크레딧으로 올림하고 최소 1 크레딧입니다. 시작하려면 [효과음](/api#tag/Start-generating/paths/~1v1~1sound_effect/post) 또는 [동영상을 오디오로](/api#tag/Start-generating/paths/~1v1~1video_to_audio/post) 엔드포인트를 사용하세요.

[플레이그라운드에서 사용해 보기](https://dev.runway.com/endpoints/sound_effect?modelId=mirelo_sfx_2_0) · [요금](/guides/pricing#price-mirelo_sfx_2_0)

## Runway Dev에 Kling 4.0 추가

Oct 23, 2026 · Models

이제 Runway Dev에서 Kling 4.0(`kling_4`) 모델을 사용할 수 있습니다. 텍스트, 첫 프레임(중간 프레임과 마지막 프레임은 선택 사항) 또는 이미지와 동영상 참조로 동영상을 생성하거나 원본 동영상을 편집합니다. 길이는 3~30초(기본값 5초)이고 `720p`(기본값) 또는 `1080p`입니다. 텍스트를 동영상으로의 출력 크기는 픽셀 기준 `ratio`(예: `1280:720`, `940:940`, `1920:1080`)로 고르거나, `auto_720p` / `auto_1080p`를 써서 모델이 구도를 고르게 하세요. 이미지를 동영상으로와 동영상을 동영상으로에서는 auto 값으로 품질을 고르고 구도는 입력을 따릅니다. 프레임과 참조 이미지는 합쳐서 최대 10개입니다. 참조 동영상은 최대 5개, 합계 30초 이하이며 스타일, 움직임, 카메라의 본보기로 쓸 수 있습니다. 동영상을 동영상으로에서는 원본 동영상의 길이와 구도를 따릅니다. 생성물에는 오디오가 포함됩니다. 요금은 입력 동영상이 없으면 초당 720p에서 15.7 크레딧, 1080p에서 23.5입니다. 입력 동영상이 있으면 초당 9.4와 14.1 크레딧이며, 출력 길이에 입력 동영상의 총 길이와 출력 길이 중 더 긴 쪽을 더한 시간에 청구되고 다음 크레딧으로 올림합니다. Kling 4.0은 2026년 11월 30일(UTC)까지 20% 할인됩니다. 입력 동영상이 없으면 초당 12.56과 18.8 크레딧, 있으면 7.52와 11.28 크레딧입니다. [요금](/guides/pricing)을 확인하세요. 시작하려면 [텍스트를 동영상으로](/api#tag/Start-generating/paths/~1v1~1text_to_video/post), [이미지를 동영상으로](/api#tag/Start-generating/paths/~1v1~1image_to_video/post) 및 [동영상을 동영상으로](/api#tag/Start-generating/paths/~1v1~1video_to_video/post) 엔드포인트를 사용하세요.

[플레이그라운드에서 사용해 보기](https://dev.runway.com/endpoints/text_to_video?modelId=kling_4) · [요금](/guides/pricing#price-kling_4)

## Runway Dev에 Nano Banana 2 Lite 추가

Oct 21, 2026 · Models

이제 Runway Dev에서 Nano Banana 2 Lite(`gemini_image3.1_flash_lite`) 모델을 사용할 수 있습니다. 최대 5,500자의 프롬프트로 이미지를 생성하거나 최대 14개의 참조 이미지(사람 최대 5개, 사물 최대 9개)로 편집합니다. `outputCount`는 1 또는 4입니다. 1K 출력 크기 열 가지를 지원합니다. 요금은 이미지당 4 크레딧이며 `outputCount`를 곱합니다. 시작하려면 [텍스트를 이미지로](/api#tag/Start-generating/paths/~1v1~1text_to_image/post) 엔드포인트를 사용하세요.

[플레이그라운드에서 사용해 보기](https://dev.runway.com/endpoints/text_to_image?modelId=gemini_image3.1_flash_lite) · [요금](/guides/pricing#price-gemini_image3.1_flash_lite)

## Seedance 2.5 MOV 출력

Oct 21, 2026 · Models

이제 Seedance 2.5(`seedance2_5`)가 기본값인 `.mp4` 대신 `.mov`를 반환할 수 있습니다. 텍스트를 동영상으로, 이미지를 동영상으로, 동영상을 동영상으로에서 `outputFormat: "mov"`를 설정하세요. MOV는 색보정과 합성을 위해 색 정밀도를 더 높게 유지하며 요금은 MP4와 같습니다. 초안 미리보기와 완성한 초안은 `.mp4`로 유지됩니다. [전문가용 출력](/guides/professional-outputs#editorial-containers)을 확인하세요. 시작하려면 [텍스트를 동영상으로](/api#tag/Start-generating/paths/~1v1~1text_to_video/post) 엔드포인트를 사용하세요.

## Runway Dev에 Seedream 5.0 Flash 추가

Oct 15, 2026 · Models

이제 Runway Dev에서 Seedream 5.0 Flash(`seedream5_flash`) 모델을 사용할 수 있습니다. 최대 4,000자의 프롬프트로 이미지를 생성하고 편집합니다. 참조 이미지는 최대 10개, `outputCount`는 1~4입니다. `ratio`는 1K와 2K의 `width:height` 크기로 여덟 가지 비율(`1:1`, `4:3`, `3:4`, `16:9`, `9:16`, `3:2`, `2:3`, `21:9`)을 지원하며, `auto_1k` / `auto_2k`를 쓰면 모델이 비율을 고릅니다. `outputFormat`는 `png`(기본값) 또는 `jpeg`입니다. 요금은 어느 해상도든 이미지당 2 크레딧이며 `outputCount`를 곱합니다. 시작하려면 [텍스트를 이미지로](/api#tag/Start-generating/paths/~1v1~1text_to_image/post) 엔드포인트를 사용하세요.

[플레이그라운드에서 사용해 보기](https://dev.runway.com/endpoints/text_to_image?modelId=seedream5_flash) · [요금](/guides/pricing#price-seedream5_flash)

## Runway Dev에 Kling 추가

Oct 13, 2026 · Models

이제 Runway Dev에서 Kling을 사용할 수 있습니다. Kling 2.5 Turbo Pro(`kling2.5_turbo_pro`)는 텍스트나 시작 프레임(마지막 프레임은 선택 사항)으로 5초 또는 10초(기본값 5초) 동영상을 생성합니다. 텍스트를 동영상으로의 `ratio`는 `1920:1080`(기본값), `1440:1440`, `1080:1920`입니다(`1280:720`, `720:720`, `720:1280`도 계속 쓸 수 있습니다). 이미지를 동영상으로에서는 입력 이미지를 따릅니다. 요금은 초당 12 크레딧입니다. Kling 3.0 Standard(`kling3.0_standard`), Kling 3.0 Pro(`kling3.0_pro`), Kling 3.0 4K(`kling3.0_4k`)는 텍스트 또는 첫 프레임과 마지막 프레임으로 3~15초(기본값 5초) 동영상을 생성합니다. 오디오는 선택 사항이며(`audio`의 기본값은 true), `providerSettings.multiPrompt`로 여러 장면의 프롬프트도 쓸 수 있습니다(최대 6개 구간, 합계 3~15초). 텍스트를 동영상으로의 `ratio`는 `1280:720`, `720:1280`, `960:960`(Standard), `1920:1080`, `1080:1920`, `1440:1440`(Pro), `3840:2160`, `2160:3840`, `2880:2880`(4K)입니다. 요금은 초당 Standard가 오디오 없이 9 크레딧, 오디오와 함께 13, Pro가 12와 17, 4K는 어느 쪽이든 43입니다. Kling O3 Standard(`klingO3_standard`), Kling O3 Pro(`klingO3_pro`), Kling O3 4K(`klingO3_4k`)는 같은 비율과 길이를 쓰며, 이미지를 동영상으로에서 참조 이미지를 최대 7개까지(키프레임도 개수에 포함), 동영상을 동영상으로에서 최대 10초 클립의 편집도 지원합니다. O3 요금은 초당 13, 17, 43 크레딧이며 `audio`가 `false`일 때도 같습니다. Kling O3의 동영상을 동영상으로는 입력 동영상의 초당으로 청구됩니다. `cfgScale`(0~1, 기본값 0.5)은 Kling 2.5 Turbo Pro와 Kling 3.0에서 쓸 수 있습니다. 시작하려면 [텍스트를 동영상으로](/api#tag/Start-generating/paths/~1v1~1text_to_video/post), [이미지를 동영상으로](/api#tag/Start-generating/paths/~1v1~1image_to_video/post) 및 [동영상을 동영상으로](/api#tag/Start-generating/paths/~1v1~1video_to_video/post) 엔드포인트를 사용하세요.

[플레이그라운드에서 사용해 보기](https://dev.runway.com/endpoints/text_to_video?modelId=kling2.5_turbo_pro) · [요금](/guides/pricing#price-kling2.5_turbo_pro)

## Runway Dev에 Ideogram 4.5 추가

Oct 12, 2026 · Models

이제 Runway Dev에서 Ideogram 4.5(`ideogram_4_5`) 모델을 사용할 수 있습니다. 최대 10,000자의 프롬프트로 글자가 잘 읽히고 레이아웃이 잘 잡힌 이미지를 생성합니다. 참조 이미지는 최대 5개, `outputCount`는 1~8입니다. `ratio`는 1K와 2K의 `width:height` 크기(예: `1024:1024`, `2560:1440`, `1440:2880`)이며, `auto`(기본값)를 쓰면 모델이 고릅니다. `preciseEdit: true`를 설정하면 구도와 크기를 유지하면서 첫 번째 참조 이미지를 편집하고, 흑백 `maskUri`를 전달하면 검은 부분만 편집합니다. `quality`는 `very_low`, `low`, `medium`, `high`이며 이미지당 1, 4, 8, 25 크레딧에 `outputCount`를 곱합니다. 기본값은 참조 이미지가 있으면 `medium`, 없으면 `high`입니다. 시작하려면 [텍스트를 이미지로](/api#tag/Start-generating/paths/~1v1~1text_to_image/post) 엔드포인트를 사용하세요.

[플레이그라운드에서 사용해 보기](https://dev.runway.com/endpoints/text_to_image?modelId=ideogram_4_5) · [요금](/guides/pricing#price-ideogram_4_5)

## Runway Dev에 Ideogram 4.0 추가

Oct 12, 2026 · Models

이제 Runway Dev에서 Ideogram 4.0(`ideogram_4_0`) 모델을 사용할 수 있습니다. 최대 4,000자의 프롬프트로 글자가 잘 읽히는 이미지를 생성하거나 참조 이미지 하나를 리믹스합니다. `outputCount`는 1~4입니다. `ratio`는 아홉 가지 2K `width:height` 크기 중 하나입니다(기본값 `2048:2048`, 그 밖에 `2560:1440`, `1440:2560`, `2304:1728`, `1728:2304`, `2496:1664`, `1664:2496`, `3072:1280`, `1280:3072`). `quality`는 `low`, `medium`(기본값), `high`이며 이미지당 4, 7, 11 크레딧에 `outputCount`를 곱합니다. 시작하려면 [텍스트를 이미지로](/api#tag/Start-generating/paths/~1v1~1text_to_image/post) 엔드포인트를 사용하세요.

[플레이그라운드에서 사용해 보기](https://dev.runway.com/endpoints/text_to_image?modelId=ideogram_4_0) · [요금](/guides/pricing#price-ideogram_4_0)

## Runway Dev에 FIBO 1.5 추가

Oct 8, 2026 · Models

이제 Runway Dev에서 Bria의 FIBO 1.5(`bria_fibo_1_5`)와 FIBO Edit 1.5(`bria_fibo_edit_1_5`)를 사용할 수 있습니다. 둘 다 라이선스를 받은 데이터로만 학습했습니다. FIBO 1.5는 최대 10,000자의 프롬프트와 선택적인 참조 이미지 하나로 이미지를 생성합니다. `ratio`는 아홉 가지 비율을 1MP(예: `1024:1024`, `1024:576`) 또는 4MP(예: `2048:2048`, `2048:1152`)로 지원하는 18가지 `width:height` 크기 중 하나입니다. FIBO Edit 1.5는 최대 10,000자의 지시로 참조 이미지 1~4개를 편집하고 1MP로 렌더링합니다. `ratio`를 생략하거나 `auto`를 전달하면 첫 번째 이미지의 구도를 유지합니다. 크기를 고르려면 이미지가 2개 이상 필요합니다. 둘 다 `seed`를 선택적으로 받으며, `outputFormat`는 `png`(기본값) 또는 `jpeg`입니다. FIBO 1.5의 요금은 1MP 이미지당 5 크레딧, 4MP 이미지당 10 크레딧이고, FIBO Edit 1.5는 이미지당 5 크레딧입니다. 시작하려면 [텍스트를 이미지로](/api#tag/Start-generating/paths/~1v1~1text_to_image/post) 엔드포인트를 사용하세요.

[플레이그라운드에서 사용해 보기](https://dev.runway.com/endpoints/text_to_image?modelId=bria_fibo_1_5) · [요금](/guides/pricing#price-bria_fibo_1_5)

## Runway Dev에 Nano Banana 2.1 추가

Oct 6, 2026 · Models

이제 Runway Dev에서 Nano Banana 2.1(`nano_banana_2.1`) 모델을 사용할 수 있습니다. 최대 45,000자의 프롬프트로 이미지를 생성합니다. 참조 이미지는 최대 14개(프롬프트에서 가리킬 수 있는 태그는 선택 사항), `outputCount`는 1~4입니다. `ratio`는 1K, 2K, 4K의 `width:height` 크기로, 14가지 비율(`1:1`, `2:3`, `3:2`, `3:4`, `4:3`, `4:5`, `5:4`, `9:16`, `16:9`, `21:9`, `1:4`, `4:1`, `1:8`, `8:1`)에 걸쳐 42가지가 있습니다. `thinkingLevel`은 `minimal`, `medium`(기본값), `high`입니다. 요금은 이미지당 1K에서 4 크레딧, 2K에서 6, 4K에서 12이며 `outputCount`를 곱합니다. 시작하려면 [텍스트를 이미지로](/api#tag/Start-generating/paths/~1v1~1text_to_image/post) 엔드포인트를 사용하세요.

[플레이그라운드에서 사용해 보기](https://dev.runway.com/endpoints/text_to_image?modelId=nano_banana_2.1) · [요금](/guides/pricing#price-nano_banana_2.1)

## Runway Dev에 Grok Imagine Video 1.5 Lite 추가

Oct 1, 2026 · Models

이제 Runway Dev에서 Grok Imagine Video 1.5 Lite(`grok_imagine_1_5_lite`) 모델을 사용할 수 있습니다. Grok Imagine Video 1.5의 더 빠르고 저렴한 버전으로, 텍스트나 시작 프레임 이미지로 동영상을 생성합니다. 텍스트를 동영상으로의 `ratio`에는 480p, 720p, 1080p의 `width:height` 크기(예: `848:480`, `1280:720`, `1904:1072`)를 씁니다. 이미지를 동영상으로는 `first` 프레임(`promptImage`) 하나를 쓰고 `ratio`는 `auto_480p`, `auto_720p`, `auto_1080p` 중 하나이며, 출력 비율은 입력 이미지를 따릅니다. 1080p는 720p로 렌더링한 뒤 업스케일합니다. 길이는 1~15초입니다. 참조 이미지와 오디오는 지원하지 않으므로 필요하면 `grok_imagine_1_5`를 사용하세요. 요금은 초당 480p에서 2 크레딧, 720p에서 3, 1080p에서 14이며, 이미지를 동영상으로의 시작 프레임에 1 크레딧이 더해집니다. 시작하려면 [텍스트를 동영상으로](/api#tag/Start-generating/paths/~1v1~1text_to_video/post) 및 [이미지를 동영상으로](/api#tag/Start-generating/paths/~1v1~1image_to_video/post) 엔드포인트를 사용하세요.

[플레이그라운드에서 사용해 보기](https://dev.runway.com/endpoints/text_to_video?modelId=grok_imagine_1_5_lite) · [요금](/guides/pricing#price-grok_imagine_1_5_lite)

## Runway Dev에 Eleven v4 추가

Sep 30, 2026 · Models

이제 Runway Dev에서 Eleven v4(`eleven_v4`) 모델을 사용할 수 있습니다. 대본에 `[laughs]`, `[whispers]`, `[pause]` 같은 오디오 태그를 넣어 표현력 있는 음성을 생성하세요. 대본은 최대 2,500자이며 Eleven v3와 같은 Runway 프리셋 목소리를 씁니다. 요금은 2026년 10월 12일(태평양 시간)까지 1,000자당 2.2 크레딧, 그 후에는 1,000자당 5 크레딧이며 최소 1 크레딧입니다. 시작하려면 [텍스트를 음성으로](/api#tag/Start-generating/paths/~1v1~1text_to_speech/post) 엔드포인트를 사용하세요.

[플레이그라운드에서 사용해 보기](https://dev.runway.com/endpoints/text_to_speech?modelId=eleven_v4) · [요금](/guides/pricing#price-eleven_v4)

## Seedance 2.5 초안 모드

Sep 28, 2026 · Models

이제 Seedance 2.5(`seedance2_5`)가 초안 모드를 지원합니다. [텍스트를 동영상으로](/api#tag/Start-generating/paths/~1v1~1text_to_video/post), [이미지를 동영상으로](/api#tag/Start-generating/paths/~1v1~1image_to_video/post), [동영상을 동영상으로](/api#tag/Start-generating/paths/~1v1~1video_to_video/post)에 `draft: true`를 전달하면 480p 요금으로 480p 미리보기를 만듭니다. 그 작업이 성공하면 `draftTaskId`만 텍스트를 동영상으로에 보내 1080p로 완성하세요. 완성할 때는 미리보기의 프롬프트, 참조, 길이, 시드, 오디오 설정을 다시 쓰고 1080p 요금이 청구됩니다. 미리보기는 만든 지 7일 안에 완성할 수 있습니다. [Seedance 2.5 초안 모드](/guides/models#seedance-25-draft-mode)를 확인하세요.

## Runway Dev에 Enhance Frame Rate 추가

Sep 17, 2026 · Models

이제 Runway Dev에서 Enhance Frame Rate(`enhance_frame_rate`) 모델을 사용할 수 있습니다. 동영상을 `24`, `25`, `30`, `48`, `50`, `60`, `120`, `23_98`(23.98 fps), `29_97`(29.97 fps), `59_94`(59.94 fps) 중 하나의 목표 프레임 레이트로 변환합니다. 입력은 최대 300초입니다. 요금은 2초당 1 크레딧입니다. 시작하려면 [동영상 업스케일 엔드포인트](/api#tag/Start-generating/paths/~1v1~1video_upscale/post)에서 `model: "enhance_frame_rate"`를 사용하세요.

[플레이그라운드에서 사용해 보기](https://dev.runway.com/endpoints/video_upscale?modelId=enhance_frame_rate) · [요금](/guides/pricing#price-enhance_frame_rate)

## Ruby ACEScg 시퀀스의 기준이 원본으로 변경

Sep 12, 2026 · Models

이제 [`/v1/video_to_hdr`](/api#tag/Start-generating/paths/~1v1~1video_to_hdr/post)의 `hdr_exr_acescg_sequence_1_3`와 `hdr_exr_acescg_sequence_2_0` 출력이 원본 플레이트로 만들어집니다. 플레이트를 역 ACES SDR(Rec.709) Output Transform으로 ACEScg에 가져온 뒤, Ruby가 복원한 하이라이트 디테일을 그 위에 더합니다. 기본 `ACES - ACEScg` 입력 변환으로 읽으면 ACES SDR 뷰는 원본을 그대로 재현하고, ACES HDR 뷰는 복원된 하이라이트와 함께 같은 장면을 렌더링합니다. 이전 시퀀스는 HDR10 화면을 ACES 1000-nit Output Transform으로 역변환한 것이어서, HDR 뷰에서는 `hdr10`와 일치했지만 SDR 뷰에서는 중간 톤이 밝아지고 채도가 떨어졌습니다. 이제 `colorimetry.json` 사이드카에 `construction: plate-referenced`가 기록됩니다. Gen-4.5 ACEScg 출력은 바뀌지 않았습니다.

## `/v1/video_to_hdr`의 알파 채널 지원

Sep 11, 2026 · Models

이제 Ruby가 [`/v1/video_to_hdr`](/api#tag/Start-generating/paths/~1v1~1video_to_hdr/post)에서 원본 동영상의 알파 채널을 유지합니다. 알파가 있는 원본(ProRes 4444, 알파가 있는 WebM, RGBA 코덱)은 자동으로 감지되므로 요청 매개변수가 필요 없습니다. EXR 결과물(`hdr_exr_sequence`, `hdr_exr_acescg_sequence_1_3`, `hdr_exr_acescg_sequence_2_0`)은 알파를 `A` 채널로 기록하고, `hdr_prores`는 `proresProfile` 설정과 상관없이 알파 플레인이 있는 유일한 등급인 ProRes `4444`로 제공됩니다. 알파는 바뀌지 않고 그대로 전달되며 미리 곱해지지 않습니다. `hdr10`와 `hlg`는 알파를 담을 수 없어 알파 없이 동영상을 제공합니다. 요금은 바뀌지 않았습니다.

## Runway Dev에 GPT Image 2.5 추가

Sep 8, 2026 · Models

이제 Runway Dev에서 OpenAI의 GPT Image 2.5 Flare(`gpt_image_2_5_flare`)와 GPT Image 2.5 Sunburst(`gpt_image_2_5_sunburst`)를 사용할 수 있습니다. 둘 다 최대 32,000자의 프롬프트로 이미지를 생성하고, 참조 이미지를 최대 16개까지 받으며(프롬프트에서 가리킬 수 있는 태그는 선택 사항), 1K, 2K, 4K의 30가지 `width:height`와 `auto` 해상도를 지원하고, `outputCount`는 1~10입니다. `quality`는 `low`, `medium`, `high`(기본값), `xhigh`, `max`입니다. Sunburst는 `background: "transparent"`로 투명한 배경을 반환할 수 있고, Flare는 `opaque`와 `auto`만 지원합니다. 요금은 품질과 해상도에 따라 이미지당 1~76 크레딧이며, 생성되는 이미지마다 참조 이미지당 1 크레딧이 더해집니다. 시작하려면 [텍스트를 이미지로](/api#tag/Start-generating/paths/~1v1~1text_to_image/post) 엔드포인트를 사용하세요.

[플레이그라운드에서 사용해 보기](https://dev.runway.com/endpoints/text_to_image?modelId=gpt_image_2_5_flare) · [요금](/guides/pricing#price-gpt_image_2_5_flare)

## Runway Dev에 MiniMax H3 Max 추가

Sep 3, 2026 · Models

이제 Runway Dev에서 MiniMax H3 Max(`h3_max`) 모델을 사용할 수 있습니다. 텍스트 프롬프트나 시작 프레임 이미지로 동영상을 생성합니다. 마지막 프레임 키프레임은 선택 사항입니다. 길이는 5~15초이고 `480p` 또는 `768p`입니다. `promptExpansionMode`로 프롬프트를 쓴 그대로 유지하거나(`disabled`), 짧게 다듬거나(`balanced`, 기본값), 시간을 더 들여 다시 쓰게(`quality`) 할 수 있습니다. 요금은 `480p`에서 초당 5 크레딧, `768p`에서 초당 8 크레딧입니다. 시작하려면 [텍스트를 동영상으로](/api#tag/Start-generating/paths/~1v1~1text_to_video/post) 및 [이미지를 동영상으로](/api#tag/Start-generating/paths/~1v1~1image_to_video/post) 엔드포인트를 사용하세요.

[플레이그라운드에서 사용해 보기](https://dev.runway.com/endpoints/text_to_video?modelId=h3_max) · [요금](/guides/pricing#price-h3_max)

## Seedance 2.5 편집 모드

Sep 1, 2026 · Models

이제 Seedance 2.5(`seedance2_5`)가 동영상을 동영상으로에서 `mode: "edit"`를 지원해 입력 동영상을 그 자리에서 바꿉니다. 편집 모드에는 `promptText`와 `duration: "auto"`가 필요하고 `ratio`는 쓸 수 없으며, 입력 동영상의 비율을 유지합니다. [Seedance 2.5의 동영상을 동영상으로 모드](/guides/models#seedance-25-video-to-video-modes)를 확인하세요. 시작하려면 [동영상을 동영상으로](/api#tag/Start-generating/paths/~1v1~1video_to_video/post) 엔드포인트를 사용하세요.

## ACEScg EXR 제공

Aug 31, 2026 · Models

이제 [`/v1/video_to_hdr`](/api#tag/Start-generating/paths/~1v1~1video_to_hdr/post)와 Gen-4.5 HDR 생성에서 HDR 출력을 장면 기준 ACEScg OpenEXR 시퀀스로 받을 수 있습니다. ACES 1.3과 ACES 2.0 버전이 모두 있으며, 파이프라인 구성의 버전에 맞춰 `outputFormat: "hdr_exr_acescg_sequence_1_3"` 또는 `"hdr_exr_acescg_sequence_2_0"`를 쓰세요. 제공되는 화면은 일치하는 ACES Output Transform(Rec.2100 PQ, 1000-nit)으로 역변환되어 ACEScg 작업 공간에 들어가므로, 프레임을 ACES로 구성한 합성 작업에 바로 넣을 수 있습니다. 기본 `ACES - ACEScg` 입력 변환으로 읽으면 ACES 보기 파이프라인이 제공된 화면을 재현합니다. ZIP 구성은 `hdr_exr_sequence`와 같고(측색 정보와 출처 사이드카, 원본에 오디오가 있으면 `audio.wav`), 요금도 다른 HDR 프로필과 같은 초당 20 / 40 크레딧입니다.

## Runway Dev에 WAN 3.0 추가

Aug 26, 2026 · Models

이제 Runway Dev에서 WAN 3.0(`wan3`) 모델을 사용할 수 있습니다. 텍스트 프롬프트나 시작 프레임 이미지로 네이티브 오디오가 있는 동영상을 최대 30초까지 생성합니다. WAN 3.0은 참조를 활용하는 장면에 맞게 만들어졌습니다. 이미지, 동영상, 오디오를 전달해 인물과 스타일을 일관되게 유지하거나, 첫 키프레임과 마지막 키프레임으로 편집점을 고정하세요. 출력은 480p, 720p, 1080p입니다. 요금은 초당 480p에서 5 크레딧, 720p에서 10, 1080p에서 20입니다. 시작하려면 [텍스트를 동영상으로](/api#tag/Start-generating/paths/~1v1~1text_to_video/post) 및 [이미지를 동영상으로](/api#tag/Start-generating/paths/~1v1~1image_to_video/post) 엔드포인트를 사용하세요.

[플레이그라운드에서 사용해 보기](https://dev.runway.com/endpoints/text_to_video?modelId=wan3) · [요금](/guides/pricing#price-wan3)

## Runway Dev에 Muse Image 추가

Aug 26, 2026 · Models

이제 Runway Dev에서 Meta Muse Image(`muse_image`) 모델을 사용할 수 있습니다. 텍스트로 이미지를 생성합니다. 참조 이미지는 선택 사항이며, 제공하면 모델이 프롬프트의 설명대로 편집하고 결합합니다. 프롬프트는 최대 4,000자, 참조 이미지는 최대 10개, `outputCount`는 1~10이며, 여덟 가지 `width:height`와 `auto`를 지원합니다. 요금은 이미지당 1 크레딧이며 `outputCount`를 곱합니다. 시작하려면 [텍스트를 이미지로](/api#tag/Start-generating/paths/~1v1~1text_to_image/post) 엔드포인트를 사용하세요.

[플레이그라운드에서 사용해 보기](https://dev.runway.com/endpoints/text_to_image?modelId=muse_image) · [요금](/guides/pricing#price-muse_image)

## Runway API의 SDR을 HDR로 변환

Aug 20, 2026 · Models

이제 Runway API에서 Ruby(`ruby`)를 사용할 수 있습니다. 업로드한 동영상이든 어떤 모델로 생성한 동영상이든 SDR 동영상을 진짜 HDR로 변환합니다. 결과물은 BT.2020 신호 정보와 측정된 HDR10 메타데이터가 있는 10비트 HEVC로 HDR10(`outputFormat: "hdr10"`, 기본값) 또는 HLG(`"hlg"`), BT.2020 + PQ ProRes `.mov` 편집용 메자닌(`"hdr_prores"`, 등급은 `proresProfile`로 `422`, `422 HQ`, `4444` 중에서 선택하며 기본값은 `422 HQ`), 또는 합성을 위해 변환된 신호를 선형 BT.2020 광으로 담은 하프 플로트 OpenEXR 프레임의 `.zip`(`"hdr_exr_sequence"`, ZIP에는 측색 정보와 출처 사이드카, 원본에 오디오가 있으면 `audio.wav`도 포함)로 제공됩니다. 변환은 원본의 픽셀과 오디오를 그대로 유지합니다. 색을 보존하는 제한된 보정으로 밝기를 HDR 여유 범위까지 넓힐 뿐, 아무것도 다시 렌더링하지 않습니다. 입력은 SDR이어야 하고(HDR 태그가 있는 동영상은 거부됩니다), 최대 30초, 각 변이 4096픽셀 미만이어야 합니다. 요금은 초당 20 크레딧이며, 원본이 4메가픽셀(약 4K)보다 크면 초당 40 크레딧입니다. 시작하려면 [`/v1/video_to_hdr`](/api#tag/Start-generating/paths/~1v1~1video_to_hdr/post) 엔드포인트를 사용하세요.

## Gen-4.5와 Aleph 2.0의 HDR 출력 형식

Aug 20, 2026 · Models

이제 Gen-4.5의 텍스트를 동영상으로와 이미지를 동영상으로에서 `outputFormat`으로 HDR과 후반 작업용 형식을 바로 받을 수 있습니다. 스트리밍 HDR용 `hdr10`와 `hlg`, 10비트 SDR 색보정용 `sdr_rec709_10bit`, 마스터링 등급의 `hdr_pq_12bit_master`(12비트 무손실), `hdr_prores`(ProRes 422 HQ), `hdr_png_sequence`(비트 단위로 정확한 16비트 프레임), `hdr_exr_sequence`(선형 BT.2020 광을 담은 하프 플로트 OpenEXR 프레임, 합성 프로그램에서 바로 사용 가능)가 있습니다. HDR 출력은 나중에 톤 매핑한 것이 아니라, 측정된 HDR10 메타데이터와 함께 BT.2020으로 그레이딩한 진짜 HDR 렌더링입니다. Aleph 2.0에는 10비트 SDR 제공을 위한 `sdr_rec709_10bit`가 추가되었습니다. Aleph 편집을 HDR로 받으려면 [`/v1/video_to_hdr`](/api#tag/Start-generating/paths/~1v1~1video_to_hdr/post)에 이어서 처리하세요. 이 형식들은 계정별로 차례로 활성화됩니다. mp4가 아닌 형식은 `prores`와 `png_sequence`에서 초당 5 크레딧, 10비트 이상의 프로필(EXR 포함)에서 초당 20 크레딧이 더해지며, 출력이 4메가픽셀(약 4K)보다 크면 초당 40 크레딧으로 올라갑니다. 시작하려면 [HDR 동영상 생성하기](/guides/professional-outputs#generate-hdr-video)를 확인하세요.

## Seedance 2.5 1080p 지원

Aug 15, 2026 · Models

이제 Seedance 2.5(`seedance2_5`)가 텍스트를 동영상으로, 이미지를 동영상으로, 동영상을 동영상으로에서 1080p 출력을 지원합니다. `1920:1080`(16:9)나 `1080:1920`(9:16) 같은 1080p `ratio`를 전달하세요. 4K는 계속 Seedance 2.0에서 쓸 수 있습니다. 요금은 출력 초당 68 크레딧, 입력 및 참조 동영상 초당 34 크레딧입니다. 최소 요금 80 크레딧은 바뀌지 않았습니다. 시작하려면 [텍스트를 동영상으로](/api#tag/Start-generating/paths/~1v1~1text_to_video/post), [이미지를 동영상으로](/api#tag/Start-generating/paths/~1v1~1image_to_video/post) 및 [동영상을 동영상으로](/api#tag/Start-generating/paths/~1v1~1video_to_video/post) 엔드포인트를 사용하세요.

[플레이그라운드에서 사용해 보기](https://dev.runway.com/endpoints/text_to_video?modelId=seedance2_5) · [요금](/guides/pricing#price-seedance2_5-1080p)

## Runway Dev에 Grok Imagine Image 2 추가

Aug 11, 2026 · Models

이제 Runway Dev에서 Grok Imagine Image 2(`grok_imagine_image_2`) 모델을 사용할 수 있습니다. 텍스트로 이미지를 생성하며 참조 이미지는 선택 사항입니다. 이미지를 직접 편집하거나 참조를 결합하는 `edit` 모드, `low` 또는 `medium`의 `quality`(기본값 `medium`), 1~4의 `outputCount`, 1K와 2K의 고정 `width:height`와 `auto_1k`, `auto_2k`를 지원합니다. 참조 이미지는 최대 3개입니다. 요금은 품질과 해상도에 따라 이미지당 4~8 크레딧이며, 참조 이미지당 1 크레딧이 출력마다가 아니라 요청당 한 번 더해집니다. 시작하려면 [텍스트를 이미지로](/api#tag/Start-generating/paths/~1v1~1text_to_image/post) 엔드포인트를 사용하세요.

[플레이그라운드에서 사용해 보기](https://dev.runway.com/endpoints/text_to_image?modelId=grok_imagine_image_2) · [요금](/guides/pricing#price-grok_imagine_image_2)

## Runway Dev에 Grok Imagine Video 1.5 추가

Aug 7, 2026 · Models

이제 Runway Dev에서 Grok Imagine Video 1.5(`grok_imagine_1_5`) 모델을 사용할 수 있습니다. 텍스트나 시작 프레임 이미지로 동영상을 생성합니다. 네이티브 오디오, 프롬프트에서 가리킬 수 있는 참조 이미지, 참조 오디오를 선택적으로 쓸 수 있습니다. 텍스트를 동영상으로의 `ratio`는 `1:1`, `16:9`, `9:16`, `4:3`, `3:4`, `3:2`, `2:3`를, `resolution`은 `480p`, `720p`, `1080p`(기본값 `480p`)를 지원합니다. 길이는 1~15초입니다. 참조는 이미지 최대 7개, 오디오 최대 3개(각 3~15초)입니다. 참조 오디오에는 참조 이미지가 하나 이상 필요하고, 참조 이미지가 있는 요청은 720p까지입니다. 이미지를 동영상으로는 `first` 프레임(`promptImage`) 하나를 쓰며 출력 비율은 입력 이미지를 따릅니다. 요금은 초당 480p에서 10 크레딧, 720p에서 16, 1080p에서 29이며, 참조 이미지나 오디오당 1 크레딧이 더해집니다(이미지를 동영상으로의 시작 프레임 포함). 시작하려면 [텍스트를 동영상으로](/api#tag/Start-generating/paths/~1v1~1text_to_video/post) 및 [이미지를 동영상으로](/api#tag/Start-generating/paths/~1v1~1image_to_video/post) 엔드포인트를 사용하세요.

[플레이그라운드에서 사용해 보기](https://dev.runway.com/endpoints/text_to_video?modelId=grok_imagine_1_5) · [요금](/guides/pricing#price-grok_imagine_1_5)

## Runway Dev에 Seedance 2.5 추가

Aug 7, 2026 · Models

이제 Runway Dev에서 Seedance 2.5(`seedance2_5`) 모델을 사용할 수 있습니다. 텍스트, 이미지, 동영상으로 영화 같은 동영상을 생성합니다. 오디오 생성은 선택 사항이고, 참조를 더 많이 쓸 수 있으며, 480p나 720p에서 길이는 4~30초입니다. 텍스트를 동영상으로는 참조만으로도 실행할 수 있습니다(이미지, 동영상, 오디오 참조가 하나 이상 있으면 `promptText`를 생략하세요). 동영상을 동영상으로에는 `mode: "reference"`(기본값) 또는 `mode: "extend"`를 쓸 수 있습니다. 연장에는 `promptText`가 필요하고 입력 비율을 따르므로 `ratio`는 지정할 수 없습니다. 참조 한도는 이미지 30개, 동영상 10개, 오디오 클립 10개입니다(참조 동영상과 오디오의 합계 길이는 30초 미만이어야 하며, 동영상을 동영상으로에서는 동영상 자리 하나를 `promptVideo`가 사용합니다). 입력 동영상은 480p 이상이어야 합니다. 480p에서 비율 `864:496`와 `496:864`는 적힌 픽셀 수가 아니라 표준 854×480 / 480×854로 출력됩니다. 요금은 출력 초당 720p에서 30 크레딧, 480p에서 20이며, 입력 및 참조 동영상에는 초당 15(720p) 또는 10(480p) 크레딧이 더해집니다. 참조 이미지와 오디오는 무료입니다. 생성 한 번에 최소 80 크레딧입니다. 시작하려면 [텍스트를 동영상으로](/api#tag/Start-generating/paths/~1v1~1text_to_video/post), [이미지를 동영상으로](/api#tag/Start-generating/paths/~1v1~1image_to_video/post) 및 [동영상을 동영상으로](/api#tag/Start-generating/paths/~1v1~1video_to_video/post) 엔드포인트를 사용하세요.

[플레이그라운드에서 사용해 보기](https://dev.runway.com/endpoints/text_to_video?modelId=seedance2_5) · [요금](/guides/pricing#price-seedance2_5)

## Runway Dev에 Hailuo 3.0 추가

Aug 5, 2026 · Models

이제 Runway Dev에서 Hailuo 3.0(`hailuo3`) 모델을 사용할 수 있습니다. 텍스트, 이미지, 동영상으로 동영상을 생성하며 키프레임 제어, 참조 이미지, 참조 동영상, 참조 오디오를 지원합니다. Hailuo 3.0은 텍스트를 동영상으로, 이미지를 동영상으로, 동영상을 동영상으로 생성 모드를 지원하고, 길이는 5~15초, 출력은 `768P` 또는 `2K`입니다. 요금은 초당 `768P`에서 10 크레딧, `2K`에서 15 크레딧이며 참조 이미지당 2 크레딧이 더해집니다. 참조 동영상은 출력과 같은 초당 요금으로 청구됩니다(최대 15초). 시작하려면 [텍스트를 동영상으로](/api#tag/Start-generating/paths/~1v1~1text_to_video/post), [이미지를 동영상으로](/api#tag/Start-generating/paths/~1v1~1image_to_video/post) 및 [동영상을 동영상으로](/api#tag/Start-generating/paths/~1v1~1video_to_video/post) 엔드포인트를 사용하세요.

[플레이그라운드에서 사용해 보기](https://dev.runway.com/endpoints/text_to_video?modelId=hailuo3) · [요금](/guides/pricing#price-hailuo3)

## Gen-3 Alpha Turbo와 Gen-4 Aleph 지원 종료

Jul 30, 2026 · Models

Gen-3 Alpha Turbo(`gen3a_turbo`)와 Gen-4 Aleph(`gen4_aleph`)는 더 이상 Runway Dev에서 사용할 수 없습니다. 이 모델 ID를 쓰는 요청은 실패합니다. Gen-3 Alpha Turbo는 Gen-4.5(최고 품질)나 Gen-4 Turbo(가장 빠름)로, Gen-4 Aleph는 Aleph 2.0(`aleph2`)으로 업그레이드하세요. 현재 선택할 수 있는 모델은 [사용 가능한 모델](/guides/models)과 [요금](/guides/pricing)에서 확인하세요.

## Runway Dev에 Eleven v3 추가

Jul 30, 2026 · Models

이제 Runway Dev에서 Eleven v3(`eleven_v3`) 모델을 사용할 수 있습니다. 대본에 `[laughs]`, `[whispers]` 같은 오디오 태그를 넣어 표현력 있는 음성을 생성하세요. Runway 프리셋 목소리는 Multilingual v2와 같습니다. 요금은 50자당 1 크레딧이며 최소 1 크레딧입니다. 시작하려면 [텍스트를 음성으로](/api#tag/Start-generating/paths/~1v1~1text_to_speech/post) 엔드포인트를 사용하세요.

[플레이그라운드에서 사용해 보기](https://dev.runway.com/endpoints/text_to_speech?modelId=eleven_v3) · [요금](/guides/pricing#price-eleven_v3)

## 조직의 워크스페이스 보고서

Jul 28, 2026 · Features

이제 엔터프라이즈 요금제를 쓰는 조직은 API 프로젝트에 연결된 Runway 웹 앱 워크스페이스의 생성별 크레딧 사용량과 감사 로그 기록을 내보낼 수 있습니다. `/v1/organization/webapp/usage`는 생성마다 한 행과 그 비용 크레딧을 반환하고, `/v1/organization/webapp/audit_logs`는 `actions`, `actorEmails`, `workspaceIds`로 필터링할 수 있는 감사 항목을 반환합니다. 이벤트 하나의 전체 세부 정보를 가져오는 엔드포인트도 함께 제공합니다. 시작하려면 [워크스페이스 보고서 가이드](/usage/workspace-reporting)와 [Organization API 레퍼런스](/api#tag/Organization)를 확인하세요.

## Model Router

Jul 23, 2026 · Features

이제 Runway Dev에서 Model Router를 사용할 수 있습니다. 라우팅 구성을 한 번 저장해 두고 `configId`로 참조하면 동영상, 이미지, 오디오 생성을 용도에 가장 맞는 모델로 보냅니다. 라우터는 조건에 맞는 모델을 추린 뒤 최적화 기준(비용, 지연 시간, 품질)에 따라 하나를 고르므로 모델 이름을 지정할 필요가 없습니다. 모델 허용 목록과 차단 목록, 유형별 크레딧 상한(`video`, `image`, `audio`, 선택 사항)을 설정하고, 생성하기 전에 `dryRun`로 라우팅 결과를 미리 볼 수 있습니다. 시작하려면 [Model Routers](/model-routers)와 [Model Router API 레퍼런스](/api#tag/Model-Router)를 확인하세요.

## Veo 네거티브 프롬프트

Jul 10, 2026 · Models

이제 `veo3`, `veo3.1`, `veo3.1_fast`의 텍스트를 동영상으로와 이미지를 동영상으로 요청에서 `negativePrompt`를 선택적으로 쓸 수 있습니다. 출력에 나오지 않아야 할 것을 설명하는 텍스트(최대 1,000자)를 전달하세요. 필드를 생략하면 Runway의 기본 네거티브 프롬프트를 사용합니다. 시작하려면 [텍스트를 동영상으로](/api#tag/Start-generating/paths/~1v1~1text_to_video/post) 및 [이미지를 동영상으로](/api#tag/Start-generating/paths/~1v1~1image_to_video/post) 엔드포인트를 사용하세요.

## Runway Dev에 Seedream 5.0 Lite 추가

Jul 10, 2026 · Models

이제 Runway Dev에서 Seedream 5.0 Lite(`seedream5_lite`) 모델을 사용할 수 있습니다. 텍스트로 이미지를 생성하며, 참조 이미지를 선택적으로 써서 여러 이미지를 융합하고 대화식으로 편집할 수 있습니다. 프롬프트는 최대 4,000자, 참조 이미지는 최대 14개, `outputCount`는 1~4, 선택 사항인 `outputFormat`은 `png` 또는 `jpeg`(기본값 `png`)입니다. `ratio` 값은 2K와 3K에서 16가지이며 여덟 가지 비율(`1:1`, `4:3`, `3:4`, `16:9`, `9:16`, `3:2`, `2:3`, `21:9`)을 지원합니다. 요금은 해상도와 상관없이 이미지당 4 크레딧이며 `outputCount`를 곱합니다. 시작하려면 [텍스트를 이미지로](/api#tag/Start-generating/paths/~1v1~1text_to_image/post) 엔드포인트를 사용하세요.

[플레이그라운드에서 사용해 보기](https://dev.runway.com/endpoints/text_to_image?modelId=seedream5_lite) · [요금](/guides/pricing#price-seedream5_lite)

## Runway Dev에 Seedream 5.0 Pro 추가

Jul 8, 2026 · Models

이제 Runway Dev에서 Seedream 5.0 Pro(`seedream5_pro`) 모델을 사용할 수 있습니다. 텍스트로 이미지를 생성하며, 참조 이미지를 선택적으로 써서 여러 이미지를 융합하고 대화식으로 편집할 수 있습니다. 프롬프트는 최대 4,000자, 참조 이미지는 최대 10개, `outputCount`는 1~4, 선택 사항인 `outputFormat`은 `png` 또는 `jpeg`(기본값 `png`)입니다. 고정된 `ratio` 값은 1K와 2K에서 14가지이며 일곱 가지 비율(`1:1`, `4:3`, `3:4`, `16:9`, `9:16`, `3:2`, `2:3`)을 지원합니다. `auto_1k`와 `auto_2k`를 쓰면 정해진 해상도에서 모델이 비율을 고릅니다. 요금은 1K 이미지당 5 크레딧, 2K 이미지당 9 크레딧이며 `outputCount`를 곱합니다. 시작하려면 [텍스트를 이미지로](/api#tag/Start-generating/paths/~1v1~1text_to_image/post) 엔드포인트를 사용하세요.

[플레이그라운드에서 사용해 보기](https://dev.runway.com/endpoints/text_to_image?modelId=seedream5_pro) · [요금](/guides/pricing#price-seedream5_pro)

## Runway Dev에 Gemini Omni Flash 추가

Jul 1, 2026 · Models

이제 Runway Dev에서 Gemini Omni Flash(`gemini_omni_flash`) 모델을 사용할 수 있습니다. 텍스트, 첫 프레임 이미지 또는 기존 동영상으로 720p 동영상을 생성합니다. 오디오 생성은 선택 사항입니다. 텍스트를 동영상으로와 이미지를 동영상으로는 가로 `1280:720` 또는 세로 `720:1280`에서 3~10초(기본값 5초)를 지원합니다. 동영상을 동영상으로는 최대 10초의 입력 동영상을 편집합니다. 출력은 입력의 길이와 방향을 따르며, 편집을 안내할 참조 이미지를 최대 5개까지 쓸 수 있습니다. 요금은 텍스트를 동영상으로와 이미지를 동영상으로가 초당 10 크레딧(이미지를 동영상으로는 첫 프레임 이미지에 1 크레딧 추가), 동영상을 동영상으로가 입력 동영상 초당 11 크레딧에 참조 이미지당 1 크레딧을 더한 금액입니다. 시작하려면 [텍스트를 동영상으로](/api#tag/Start-generating/paths/~1v1~1text_to_video/post), [이미지를 동영상으로](/api#tag/Start-generating/paths/~1v1~1image_to_video/post) 및 [동영상을 동영상으로](/api#tag/Start-generating/paths/~1v1~1video_to_video/post) 엔드포인트를 사용하세요.

[플레이그라운드에서 사용해 보기](https://dev.runway.com/endpoints/text_to_video?modelId=gemini_omni_flash) · [요금](/guides/pricing#price-gemini_omni_flash)

## Runway Dev에 Seed Audio 1.0 추가

Jun 30, 2026 · Models

이제 Runway Dev에서 Seed Audio 1.0(`seed_audio`) 모델을 사용할 수 있습니다. 텍스트로 음성과 효과음을 생성합니다. 최대 30초의 참조 오디오를 선택적으로 써서 출력을 안내할 수 있습니다. Seed Audio 1.0은 최대 120초의 오디오를 생성하며 WAV, MP3, Ogg Opus 형식으로 출력할 수 있습니다. 요금은 초당 0.25 크레딧이며 생성 한 번에 최소 5 크레딧입니다. 시작하려면 [텍스트를 음성으로](/api#tag/Start-generating/paths/~1v1~1text_to_speech/post) 및 [효과음](/api#tag/Start-generating/paths/~1v1~1sound_effect/post) 엔드포인트를 사용하세요.

[플레이그라운드에서 사용해 보기](https://dev.runway.com/endpoints/text_to_speech?modelId=seed_audio) · [요금](/guides/pricing#price-seed_audio)

## Runway Dev에 Seedance 2.0 Mini 추가

Jun 26, 2026 · Models

이제 Runway Dev에서 Seedance 2.0 Mini(`seedance2_mini`) 모델을 사용할 수 있습니다. 텍스트, 이미지, 동영상으로 동영상을 생성하며 키프레임 제어, 참조 이미지, 참조 동영상, 오디오 생성을 지원합니다. Seedance 2.0 Mini는 이미지를 동영상으로, 텍스트를 동영상으로, 동영상을 동영상으로 생성 모드를 지원하고, 길이는 4~15초, 출력은 480p 또는 720p입니다. 요금은 초당 16 크레딧이며 생성 한 번에 최소 64 크레딧입니다. 시작하려면 [텍스트를 동영상으로](/api#tag/Start-generating/paths/~1v1~1text_to_video/post), [이미지를 동영상으로](/api#tag/Start-generating/paths/~1v1~1image_to_video/post) 및 [동영상을 동영상으로](/api#tag/Start-generating/paths/~1v1~1video_to_video/post) 엔드포인트를 사용하세요.

[플레이그라운드에서 사용해 보기](https://dev.runway.com/endpoints/text_to_video?modelId=seedance2_mini) · [요금](/guides/pricing#price-seedance2_mini)

## Ad Localization 레시피

Jun 25, 2026 · Features

이제 Runway Dev에서 Ad Localization 레시피(`ad_localization`)를 사용할 수 있습니다. 비주얼과 레이아웃을 유지하면서 기존 광고 이미지를 원하는 언어로 현지화합니다. 요금은 현지화한 이미지당 21 크레딧입니다. 시작하려면 [Ad Localization 레시피](/recipes/ad-localization) 가이드와 [API 레퍼런스](/api#tag/Recipes/paths/~1v1~1recipes~1ad_localization/post)를 확인하세요.

## Seedance 2.0의 4K 지원

Jun 24, 2026 · Models

이제 Seedance 2.0(`seedance2`)이 4K 출력을 지원합니다. [텍스트를 동영상으로](/api#tag/Start-generating/paths/~1v1~1text_to_video/post), [이미지를 동영상으로](/api#tag/Start-generating/paths/~1v1~1image_to_video/post), [동영상을 동영상으로](/api#tag/Start-generating/paths/~1v1~1video_to_video/post) 엔드포인트에서 새로운 4K `ratio` 값 여섯 가지를 쓸 수 있습니다. `3840:1646`(21:9), `3840:2160`(16:9), `3840:2880`(4:3), `3840:3840`(1:1), `2880:3840`(3:4), `2160:3840`(9:16)입니다. 기존의 480p, 720p, 1080p 옵션에 추가된 것이며, `ratio`의 기본값은 그대로 `1280:720`입니다. 4K 생성 요금은 초당 150 크레딧입니다.

[플레이그라운드에서 사용해 보기](https://dev.runway.com/endpoints/text_to_video?modelId=seedance2) · [요금](/guides/pricing#price-seedance2-4k)

## Magnific Video Upscaler

Jun 11, 2026 · Models

이제 Runway Dev에서 Magnific Video Upscaler(`magnific_video_upscaler_creative`) 모델을 사용할 수 있습니다. 최대 30초의 입력 동영상을 `720p`, `1k`, `2k`(기본값), `4k` 해상도로 업스케일합니다. 창의성, 선명도, 스마트 그레인, 플레이버, fps 향상을 선택적으로 조절할 수 있습니다. [동영상 업스케일 엔드포인트](/api#tag/Start-generating/paths/~1v1~1video_upscale/post)에서는 항상 `model`을 `magnific_video_upscaler_creative`로 설정하세요. 요금은 출력 프레임별로 청구됩니다. [동영상 업스케일 요금](/guides/pricing#video-upscale-pricing)을 확인하세요.

## Runway Dev에 Seedance 2.0 Fast 추가

Jun 5, 2026 · Models

이제 Runway Dev에서 Seedance 2.0 Fast(`seedance2_fast`) 모델을 사용할 수 있습니다. 텍스트, 이미지, 동영상으로 동영상을 더 빠르게 생성하며 키프레임 제어, 참조 이미지, 참조 동영상, 오디오 생성을 지원합니다. Seedance 2.0 Fast는 이미지를 동영상으로, 텍스트를 동영상으로, 동영상을 동영상으로 생성 모드를 지원하고, 길이는 4~15초, 출력은 480p 또는 720p입니다. 시작하려면 [텍스트를 동영상으로](/api#tag/Start-generating/paths/~1v1~1text_to_video/post), [이미지를 동영상으로](/api#tag/Start-generating/paths/~1v1~1image_to_video/post) 및 [동영상을 동영상으로](/api#tag/Start-generating/paths/~1v1~1video_to_video/post) 엔드포인트를 사용하세요.

[플레이그라운드에서 사용해 보기](https://dev.runway.com/endpoints/text_to_video?modelId=seedance2_fast) · [요금](/guides/pricing#price-seedance2_fast)

## Runway Dev에 Aleph 2.0 추가

Jun 2, 2026 · Models

이제 Runway Dev에서 Aleph 2.0을 사용할 수 있습니다. 텍스트 프롬프트와, 특정 시점에 배치한 선택적인 키프레임 이미지로 기존 동영상을 편집하세요. Aleph 2.0은 2~30초의 입력 동영상, 최대 5개의 키프레임 이미지, 선택적인 콘텐츠 검토 설정을 지원합니다. [동영상을 동영상으로 엔드포인트](/api#tag/Start-generating/paths/~1v1~1video_to_video/post)에서 모델 ID `aleph2`를 사용하세요. `aleph2_alpha` ID도 지원 중단 예정인 별칭으로 계속 쓸 수 있습니다.

[플레이그라운드에서 사용해 보기](https://dev.runway.com/endpoints/video_to_video?modelId=aleph2) · [요금](/guides/pricing#price-aleph2)

## HappyHorse 1.0

May 29, 2026 · Models

이제 Runway Dev에서 HappyHorse 1.0(`happyhorse_1_0`) 모델을 사용할 수 있습니다. 텍스트나 첫 프레임 이미지로 3~15초의 동영상을 생성합니다. 텍스트를 동영상으로는 720p와 1080p에서 10가지 출력 크기를 지원합니다. 이미지를 동영상으로는 입력 비율을 유지하고 움직임 프롬프트를 선택적으로 받습니다. 시작하려면 [텍스트를 동영상으로](/api#tag/Start-generating/paths/~1v1~1text_to_video/post) 및 [이미지를 동영상으로](/api#tag/Start-generating/paths/~1v1~1image_to_video/post) 엔드포인트를 사용하세요.

[플레이그라운드에서 사용해 보기](https://dev.runway.com/endpoints/text_to_video?modelId=happyhorse_1_0) · [요금](/guides/pricing#price-happyhorse_1_0)

## Runway Dev에 Seedance 2.0 추가

May 28, 2026 · Models

이제 Runway Dev에서 Seedance 2.0을 사용할 수 있습니다. 텍스트, 이미지, 동영상으로 고품질 동영상을 생성하며 키프레임 제어, 참조 이미지, 참조 동영상, 오디오 생성을 지원합니다. Seedance 2.0은 이미지를 동영상으로, 텍스트를 동영상으로, 동영상을 동영상으로 생성 모드를 지원하고, 길이는 4~15초입니다.

[플레이그라운드에서 사용해 보기](https://dev.runway.com/endpoints/text_to_video?modelId=seedance2) · [요금](/guides/pricing#price-seedance2)

## Gemini 3 Pro Image(Nano Banana Pro)

Apr 30, 2026 · Models

이제 Runway Dev에서 Nano Banana Pro라고도 하는 Gemini 3 Pro Image(`gemini_image3_pro`)를 사용할 수 있습니다. 최대 5,500자의 프롬프트와 최대 14개의 참조 이미지로 1K, 2K, 4K 해상도와 10가지 비율의 이미지를 생성합니다. 시작하려면 [텍스트를 이미지로](/api#tag/Start-generating/paths/~1v1~1text_to_image/post) 엔드포인트를 사용하세요.

[플레이그라운드에서 사용해 보기](https://dev.runway.com/endpoints/text_to_image?modelId=gemini_image3_pro) · [요금](/guides/pricing#price-gemini_image3_pro)

## GPT Image 2

Apr 23, 2026 · Models

이제 Runway Dev에서 OpenAI의 GPT Image 2(`gpt_image_2`)를 사용할 수 있습니다. 참조 이미지를 최대 16개까지(프롬프트에서 가리킬 수 있는 태그는 선택 사항), 1K, 2K, 4K의 30가지 `width:height`와 `auto` 해상도를 지원하며, 요금은 해상도와 품질에 따라 단계별로 달라집니다. `gpt_image_1`와 달리 투명한 배경은 지원하지 않습니다. 시작하려면 [텍스트를 이미지로](/api#tag/Start-generating/paths/~1v1~1text_to_image/post) 엔드포인트를 사용하세요.

[플레이그라운드에서 사용해 보기](https://dev.runway.com/endpoints/text_to_image?modelId=gpt_image_2) · [요금](/guides/pricing#price-gpt_image_2)

## Runway Dev에 Gen-4.5 추가

Feb 10, 2026 · Models

이제 Runway Dev에서 Gen-4.5를 사용할 수 있습니다. 텍스트만으로 또는 이미지로 품질과 제어가 향상된 고품질 동영상을 생성하세요. Gen-4.5는 텍스트를 동영상으로와 이미지를 동영상으로 생성 모드를 모두 지원하며 길이는 2~10초입니다. 자세한 내용은 [Gen-4.5 발표](https://runwayml.com/research/introducing-runway-gen-4.5)에서 확인하세요.

## ElevenLabs 오디오 정리

Oct 16, 2025 · Models

ElevenLabs Voice Isolation을 Runway Dev에서 바로 사용할 수 있습니다. 어떤 녹음에서든 배경 소음을 없애고 또렷하고 선명한 음성을 분리하세요. 영화, 팟캐스트, 인터뷰 작업을 위해 만들어졌습니다.

## ElevenLabs 음성 더빙

Oct 16, 2025 · Models

ElevenLabs Dubbing을 Runway Dev에서 바로 사용할 수 있습니다. 원래 화자의 목소리 특징과 감정의 톤을 유지하는 AI 생성 음성으로 콘텐츠를 29개 언어로 번역하세요.

## Google Veo 3.1

Oct 15, 2025 · Models

이제 Runway Dev에서 Google Veo 3.1의 텍스트를 이미지로와 이미지를 동영상으로를 사용할 수 있습니다. 첫 키프레임과 마지막 키프레임, 새로운 참조를 동영상으로 기능, 완전한 1080p 출력을 지원해 더 높은 충실도와 제어로 생성하세요. 자세한 내용은 아래 링크에서 확인하세요.

## ElevenLabs 텍스트를 효과음으로

Oct 8, 2025 · Models

이제 Runway Dev에서 Runway 동영상 모델의 생성 길이를 자유롭게 정할 수 있습니다. Gen-4 Turbo로 2~10초 사이에서 원하는 길이를 고르세요. 생성한 만큼만 지불합니다.

## 자유로운 생성 길이

Oct 8, 2025 · Models

이제 Runway Dev에서 Runway 동영상 모델의 생성 길이를 자유롭게 정할 수 있습니다. Gen-4 Turbo로 2~10초 사이에서 원하는 길이를 고르세요. 생성한 만큼만 지불합니다.

## 텍스트를 음성으로

Sep 25, 2025 · Models

오늘부터 ElevenLabs의 Multilingual v2 텍스트를 음성으로를 Runway Dev에서 바로 사용할 수 있습니다. 목소리의 품질과 개성을 일관되게 유지하면서 감정이 담긴 자연스러운 음성을 29개 언어로 생성하세요.

## API 플레이그라운드

Sep 24, 2025 · Features

오늘 Runway Dev 플레이그라운드를 출시합니다. 개발자가 프로덕션에 배포하기 전에 연동을 시험하고 다듬을 수 있는 새로운 대화형 환경입니다. 자신 있게 만들고 더 빨리 출시하세요. Runway Dev 플레이그라운드는 최신 모델을 모두 갖춘 완전한 샌드박스 환경을 제공합니다.

## 서드파티 모델

Sep 23, 2025 · Models

이제 Runway Dev에서 엄선한 서드파티 모델을 사용할 수 있습니다. 모두 Runway에서 하는 창작 작업을 더 탄탄하고 제어하기 쉽게 만들어 줍니다. 먼저 Google Veo3와 Nano Banana(gemini_2.5_flash)로 시작합니다.

## Runway Dev에 Gen-4 Image Turbo 출시

Aug 19, 2025 · Models

Runway의 가장 빠른 이미지 모델을 소개합니다. 참조 이미지로 10초 이내에 생성하세요. Gen-4 Image Turbo는 비용이 일반 버전의 2.5~4분의 1이며, 표준 Gen-4 Image 생성과 비교해 93.3%의 Dreambench++ 품질 점수를 달성했습니다.

## Runway Dev에 Aleph 추가

Aug 1, 2025 · Models

이제 Runway Dev에서 [Aleph](https://runwayml.com/research/introducing-runway-aleph)를 사용할 수 있습니다. 동영상을 편집, 변환, 생성하는 완전히 새로운 방법을 앱, 제품, 플랫폼, 웹사이트에 바로 적용하세요.

## Runway Dev에 Act-Two 추가

Jul 21, 2025 · Models

이제 Runway Dev에서 Act-Two를 사용할 수 있습니다. Runway의 가장 발전된 모션 캡처를 앱, 제품, 플랫폼, 웹사이트에 바로 적용하세요.

## Runway MCP 서버

Jun 13, 2025 · Features

이제 GitHub에서 Runway의 [MCP 서버](https://github.com/runwayml/runway-api-mcp-server)를 받을 수 있습니다. Claude나 MCP를 지원하는 다른 어시스턴트를 Runway의 생성 기능에 바로 연결해, 자동화된 워크플로에서 동영상, 이미지 등을 생성하는 AI 에이전트를 만들 수 있습니다.

## Runway Dev에 Gen-4 Image 출시

May 16, 2025 · Models

이제 Runway Dev에서 Gen-4 Image를 사용할 수 있습니다. 누구나 강력한 멀티모달 생성 기능을 앱, 제품, 플랫폼, 웹사이트에 바로 통합할 수 있습니다.
