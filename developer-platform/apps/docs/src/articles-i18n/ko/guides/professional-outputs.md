---
title: 전문가용 출력
summary: Gen-4.5나 HappyWan Prime으로 HDR을 생성하고, Gen-4.5와 Aleph 2.0으로 파이프라인 형식을 선택하거나, 기존 동영상을 업스케일하고 프레임 속도를 변경하고 SDR을 HDR로 변환하세요.
type: reference
updated: 2026-12-30
related:
  - /guides/upscale-hdr: 이미 있는 동영상 변환하기
  - /guides/pricing#professional-and-hdr-output-formats: 형식별 추가 요금
  - /assets/outputs: 파일을 다운로드하는 방법
---

전문 영화 및 동영상 작업에서는 보통 생성된 클립이 이미 갖춘 것 이상의 해상도, 프레임 속도, 색 보정을 요구합니다. 또한 파이프라인에는 ProRes나 PNG 시퀀스처럼 바로 열 수 있는 컨테이너가 필요한 경우가 많습니다.

Runway Dev는 둘 다 지원합니다. [Gen-4.5](/models/gen4.5)와 [Aleph 2.0](/models/aleph2)은 이러한 형식을 직접 생성합니다. 또한 이미 있는 동영상을 업스케일하거나, 프레임 속도를 변경하거나, SDR을 HDR로 변환할 수 있는 후반 작업 모델도 있습니다.

## 편집용 컨테이너 {#editorial-containers}

[Gen-4.5](/models/gen4.5)와 [Aleph 2.0](/models/aleph2)은 생성 요청에서 ProRes, PNG 시퀀스 또는 기본 H.264 `.mp4`로 결과를 제공할 수 있습니다. 이 파일은 표준 다이내믹 레인지를 유지합니다. [HDR](#generate-hdr-video)은 별도의 형식으로 제공됩니다.

이러한 형식으로 출력을 생성하려면 요청에 `outputFormat`을 지정하기만 하면 됩니다.

| `outputFormat` | 제공 형식 |
| - | - |
| `mp4`(기본값) | H.264 `.mp4` |
| `prores` | ProRes `.mov` |
| `png_sequence` | PNG 프레임의 `.zip`(출력에 오디오가 있으면 별도의 `.wav` 포함) |

`prores`의 경우 선택적으로 `proresProfile`(`422 Proxy`, `422 LT`, `422`, `422 HQ`, `4444` 또는 `4444 XQ`, 기본값 `4444`)을 설정할 수 있습니다.

색 보정에 8비트 H.264보다 높은 정밀도가 필요하면 같은 두 모델에서 10비트 Rec.709 SDR도 제공할 수 있습니다. 이 파일도 SDR입니다.

| `outputFormat` | 제공 형식 | 모델 |
| - | - | - |
| `sdr_rec709_10bit` | HEVC Main 10, Rec.709 `.mp4` | Gen-4.5, Aleph 2.0 |

`prores`와 `png_sequence`는 초당 5 크레딧이 추가됩니다. 10비트 SDR에는 더 높은 초당 추가 요금이 적용됩니다. [요금](/guides/pricing#professional-and-hdr-output-formats)을 참고하세요.

[Seedance 2.5](/models/seedance2_5)는 기본 `.mp4` 대신 `.mov`를 제공할 수 있습니다. 텍스트를 동영상으로, 이미지를 동영상으로 또는 동영상을 동영상으로 생성할 때 `outputFormat: "mov"`로 설정하세요. 색 보정과 합성을 위해 더 높은 색 정밀도를 유지하며 비용은 `mp4`와 같습니다. [초안 미리보기](/models/seedance2_5#seedance-2-5-draft-mode)는 `.mp4`로만 제공됩니다.

[Seedance 2.0](/models/seedance2), Seedance 2.0 Fast, Seedance 2.0 Mini는 기본적으로 표준 비트레이트로 렌더링합니다. `bitrate: "high"`로 설정하면 파일 크기는 커지지만 압축 흔적이 줄고 디테일이 더 많이 유지됩니다. 두 설정의 비용은 같습니다.

## HDR 동영상 생성하기 {#generate-hdr-video}

HDR(하이 다이내믹 레인지)은 표준 다이내믹 레인지(SDR)보다 더 넓은 밝기 범위를 저장합니다. SDR 파일에서는 잘려 나갈 하이라이트의 디테일이 유지되며, 이는 HDR 재생, 방송, 극장 규격에서 요구하는 것입니다. 기본 H.264 `.mp4`는 SDR이며 이 범위를 담을 수 없습니다.

[Gen-4.5](/models/gen4.5)는 HDR을 직접 생성할 수 있습니다. `outputFormat`을 아래 HDR 값 중 하나로 설정하세요.

[Ruby](/models/ruby)는 Aleph 편집을 포함한 모든 SDR 동영상을 [`POST /v1/video_to_hdr`](/api/video-to-hdr)에서 HDR로 변환합니다. 입력은 SDR이어야 하며 최대 30초, 최대 4K입니다.

### HappyWan Prime의 네이티브 4K SDR 및 HDR {#native-4k-sdr-and-hdr-with-happywan-prime}

[HappyWan Prime](/models/happywan_prime#happywan-prime-4k-output)은 `outputFormat` 대신 `dynamicRange`를 사용합니다. 4K `ratio`를 선택하고 HDR을 원하면 `dynamicRange`를 `"hdr"`로 설정하세요. 생략하거나 `"sdr"`을 사용하면 SDR입니다. 둘 다 업스케일이나 변환 단계 없이 [10비트 HEVC MP4](/assets/outputs#happywan-prime-4k-video)를 바로 반환합니다. [4K 요율](/guides/pricing#video-generation-pricing)에는 선택한 다이내믹 레인지가 포함됩니다.

### HDR 및 높은 비트 심도(Gen-4.5 전용) {#hdr-and-high-bit-depth-gen-4-5-only}

Gen-4.5 HDR 출력은 진정한 HDR 렌더링으로, 측정된 HDR10 메타데이터와 함께 BT.2020으로 색 보정됩니다.

| `outputFormat` | 제공 형식 |
| - | - |
| `hdr10` | HEVC Main 10, BT.2020 + PQ `.mp4` |
| `hlg` | HEVC Main 10, BT.2020 + HLG `.mp4` |
| `hdr_pq_12bit_master` | 12비트 4:4:4 BT.2020 + PQ `.mov`(무손실) |
| `hdr_prores` | BT.2020 + PQ ProRes `.mov` |
| `hdr_png_sequence` | 16비트 PNG 프레임의 `.zip` + 측색 사이드카(출력에 오디오가 있으면 별도의 `.wav` 포함) |
| `hdr_exr_sequence` | 선형 BT.2020 광(1.0 = 100 nits)의 반정밀도 부동소수점 OpenEXR 프레임 `.zip` + 측색 사이드카(출력에 오디오가 있으면 별도의 `.wav` 포함) |
| `hdr_exr_acescg_sequence_1_3` | ACES 1.3 파이프라인을 위한 장면 참조 ACEScg EXR 제공 — 기본 `ACES - ACEScg` 입력 변환으로 읽을 수 있습니다 |
| `hdr_exr_acescg_sequence_2_0` | ACES 2.0 파이프라인을 위한 동일한 장면 참조 ACEScg 제공(ACES 2.0 Output Transform으로 역변환) |

`hdr_prores`의 경우 `proresProfile`은 `422`, `422 HQ` 또는 `4444`를 받습니다(기본값 `422 HQ`). `/v1/video_to_hdr`에서 알파 채널이 있는 원본은 `proresProfile`과 관계없이 `4444`로 제공됩니다.

ACEScg EXR은 장면 참조입니다. 제공된 영상은 ACES 1.3 Output Transform(Rec.2100 PQ, 1000-nit)으로 역변환되어 있으므로, 기본 `ACES - ACEScg` 입력 변환으로 프레임을 읽고 ACES 파이프라인으로 보면 제공된 영상이 그대로 재현됩니다. Read 노드를 변경할 필요가 없습니다. `colorimetry.json` 사이드카에 ACES 버전과 역변환이 표시됩니다.

이러한 형식에는 더 높은 초당 추가 요금이 적용됩니다. [요금](/guides/pricing#professional-and-hdr-output-formats)을 참고하세요.

## 해상도와 프레임 속도 높이기 {#upscale-resolution-and-frame-rate}

이미 있는 클립도 타임라인, 방송 규격 또는 재생 대상에서 요구하는 해상도나 프레임 속도에 미치지 못할 수 있습니다.

* **더 높은 해상도.** [Magnific Video Upscaler](/models/magnific_video_upscaler_creative)는 동영상을 4K로 높입니다. 입력은 최대 30초입니다. 전체 사양은 [동영상 업스케일 레퍼런스](/api/video-upscale)에 있습니다.
* **지정된 프레임 속도.** [Enhance Frame Rate](/models/enhance_frame_rate)는 드롭 프레임 속도를 포함하여 클립의 프레임 속도를 변환합니다. 입력은 최대 300초입니다. 전체 사양은 [동영상 업스케일 레퍼런스](/api/video-upscale)에 있습니다.
