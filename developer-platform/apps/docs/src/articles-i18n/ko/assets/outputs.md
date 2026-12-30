---
title: API 출력 형식
summary: Runway Dev의 출력 형식과 응답에 대해 알아보세요. AI 생성 요청으로 만든 동영상, 이미지, 메타데이터를 처리하는 방법을 설명합니다.
type: concept
updated: 2026-12-30
related:
  - /guides/task-lifecycle: 작업이 끝났는지 알기
  - /guides/professional-outputs: ProRes, 이미지 시퀀스, HDR로 받기
---

작업이 성공하면 `GET /v1/tasks/:id` 엔드포인트가 다음과 같은 응답을 반환합니다.

::sample finished-task

`output` 멤버에는 생성 결과로 연결되는 URL이 하나 이상 포함됩니다.

이 URL은 임시 URL이므로 API에 접근한 후 24~48시간 이내에 만료된다는 점이 중요합니다. 이 엔드포인트의 데이터를 다운로드하여 자체 스토리지에 저장하세요. URL이 만료되므로 제품에 직접 노출하지 마세요.

## HappyWan Prime 4K 동영상 {#happywan-prime-4k-video}

[HappyWan Prime 4K](/models/happywan_prime#happywan-prime-4k-output)는 SDR과 HDR 모두 원본 10비트 HEVC(H.265) MP4를 반환합니다. 색상 메타데이터를 보존하려면 `output`에서 파일을 다운로드하세요. 변환 작업은 필요하지 않습니다. 4K에는 MOV 옵션이 없습니다.

비트 심도만으로는 HDR인지 알 수 없습니다. 파일의 색상 메타데이터를 확인하고, HEVC 호환 플레이어와 HDR 디스플레이로 HDR 출력을 검토하세요. 브라우저 미리보기는 전체 범위를 재현하지 못할 수 있습니다. `auto_4k`에서는 `3840:2160`이라고 가정하지 말고 반환된 파일에서 크기를 읽으세요.

## 3D 메시 {#3d-meshes}

Trellis 2(`trellis_2`), Tripo H3.1(`tripo3d_h3_1`), Hunyuan 3D 3.1 Pro(`hunyuan_3d_3_1_pro`)는 성공한 작업의 `output` 배열에 GLB 메시 하나를 반환합니다. 위의 만료 안내에 따라 GLB를 자체 스토리지에 다운로드하세요.

Trellis는 텍스처가 있는 메시를 생성합니다. Tripo와 Hunyuan은 요청 설정에 따라 텍스처가 있는 메시 또는 텍스처가 없는 지오메트리를 생성할 수 있습니다. 이 엔드포인트는 OBJ, FBX 또는 `outputFormat` 선택을 제공하지 않습니다. [3D 메시 생성](/guides/models#3d-mesh-generation)을 참고하세요.
