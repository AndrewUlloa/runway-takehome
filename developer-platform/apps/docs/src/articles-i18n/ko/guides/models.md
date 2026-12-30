---
title: 사용 가능한 AI 모델
summary: Runway Dev에서 사용할 수 있는 AI 모델을 살펴보세요. 애플리케이션에서 동영상과 이미지를 만드는 Gen-4.5와 다른 주요 연구소의 모델을 알아보세요.
type: reference
updated: 2026-12-30
related:
  - /guides/choose-a-model: 만들고 싶은 것에서 시작하기
  - /guides/pricing: 모든 가격을 한곳에서 보기
  - /model-routers: 요청마다 Runway가 고르게 하기
---

API는 아래 모델을 지원합니다. 모델별 비용은 [요금](/guides/pricing)을 참고하세요. Runway Dev로 개발을 시작하려면 [계정을 만드세요](/sign-up).

HDR, 파이프라인 형식, 기존 동영상 업스케일은 [전문가용 출력](/guides/professional-outputs)에서 다룹니다.

> [!NOTE] 적합한 모델을 직접 고르고 싶지 않나요?
> [Model Router](/model-routers)를 사용하면 비용, 지연 시간, 품질 선호도에 따라 각 요청이 사용 가능한 최적의 모델로 자동 라우팅됩니다. 추가 비용은 없습니다.

::models

## 3D 메시 생성 {#3d-mesh-generation}

Trellis 2(`trellis_2`), Tripo H3.1(`tripo3d_h3_1`), Tripo H3.5(`tripo3d_h3_5`), Hunyuan 3D 3.1 Pro(`hunyuan_3d_3_1_pro`)는 GLB 메시를 생성합니다. 요청을 제출한 다음 성공할 때까지 `GET /v1/tasks/:id`를 폴링하고 `output`에서 메시를 다운로드하세요. [3D 입력 요구 사항](/assets/inputs#3d-mesh-inputs), [출력 처리](/assets/outputs#3d-meshes), [요금](/guides/pricing#3d-generation-pricing)을 참고하세요.

| 모델 | 텍스트를 메시로 | 이미지를 메시로 |
| - | - | - |
| Trellis 2 | 지원하지 않음 | `imageUri` 1개 |
| Tripo H3.1 | `promptText`, 최대 1,024자 | 1–4 `referenceImages` |
| Tripo H3.5 | `promptText`, 최대 1,024자 | 1–4 `referenceImages` |
| Hunyuan 3D 3.1 Pro | `promptText`, 최대 1,024자 | 1–8 `referenceImages` |

텍스트에는 `POST /v1/text_to_mesh`, 이미지에는 `POST /v1/image_to_mesh`를 사용하세요. 텍스트 프롬프트와 참조 이미지를 함께 사용하지 마세요.

예를 들어 Trellis 2의 경우 다음 본문을 `POST /v1/image_to_mesh`로 보내세요.

::sample trellis-mesh

Trellis 2는 `resolution`으로 512, 1024(기본값), 1536을, `textureSize`로 1024, 2048(기본값), 4096을 받습니다. 이 값은 출력 이미지의 크기가 아니라 지오메트리와 텍스처를 제어합니다. `decimationTarget`은 5,000~2,000,000(기본값 500,000)이며 `remesh`의 기본값은 `true`입니다.

Tripo나 Hunyuan의 경우 대신 `referenceImages`를 사용하세요.

::sample mesh-from-two-views

Tripo H3.1은 선택적 텍스처와 PBR 재질(둘 다 기본 활성화), `standard` 또는 `detailed` 텍스처 및 지오메트리 품질(둘 다 기본값 `standard`), 선택적 `faceLimit`(1,000부터 표준 지오메트리는 1,500,000, 상세 지오메트리는 2,000,000까지)을 지원합니다. 텍스처 없이 지오메트리를 생성하려면 `texture`와 `pbr`를 모두 `false`로 설정하세요.

Tripo H3.5는 동일한 옵션을 지원하지만 세 가지 차이가 있습니다. `textureQuality`는 `extreme`도 받습니다. `faceLimit`은 표준 지오메트리에서 2,000,000, 상세 지오메트리에서 5,000,000까지 가능합니다. `upscale`(기본값 `false`)은 생성 전에 참조 이미지 또는 텍스트 프롬프트에서 생성된 중간 이미지를 업스케일합니다. 두 버전 모두 `autoSize`를 받으며, 이미지를 메시로 생성할 때는 `textureAlignment`(`original_image` 또는 `geometry`)와 `orientation`(`default` 또는 `align_image`)도 받습니다.

Hunyuan은 `generateType: "Normal"`(텍스처 있음, 기본값) 또는 `"Geometry"`(텍스처 없음)를 지원합니다. `enablePbr`의 기본값은 `false`이며 `Normal`이 필요합니다. `faceCount`는 40,000~1,500,000(기본값 500,000)입니다.
