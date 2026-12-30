---
outdated: true
title: 전문가용 출력
summary: 편집이나 색 보정 도구에서 바로 쓸 수 있는 ProRes, 이미지 시퀀스, 10비트 색상, HDR로 받으세요.
type: reference
updated: 2026-12-30
related:
  - /guides/upscale-hdr: 이미 있는 동영상 변환하기
  - /guides/pricing#professional-formats: 형식별 추가 요금
  - /assets/outputs: 파일을 다운로드하는 방법
---

## 형식 고르기 {#choose-a-format}

요청에서 `outputFormat`을 설정하세요. [Gen-4.5](/models/gen4.5)는 여기 있는 모든 형식을, [Aleph 2.0](/models/aleph2)은 처음 네 가지를 지원합니다.

| outputFormat | 받는 결과 |
| --- | --- |
| `mp4` | H.264 동영상. 기본값입니다. |
| `prores` | ProRes `.mov` |
| `png_sequence` | PNG 프레임이 담긴 `.zip`. 소리가 있으면 `.wav`도 포함됩니다 |
| `sdr_rec709_10bit` | 표준 범위의 10비트 HEVC 동영상 |
| `hdr10` | 10비트 HEVC 동영상, BT.2020과 PQ |
| `hlg` | 10비트 HEVC 동영상, BT.2020과 HLG |
| `hdr_pq_12bit_master` | 무손실 12비트 4:4:4 `.mov`, BT.2020과 PQ |
| `hdr_prores` | ProRes `.mov`, BT.2020과 PQ |
| `hdr_png_sequence` | 16비트 PNG 프레임이 담긴 `.zip` |
| `hdr_exr_sequence` | 선형 BT.2020의 반정밀도 EXR 프레임이 담긴 `.zip`. 1.0은 100니트입니다 |
| `hdr_exr_acescg_sequence_1_3` | ACEScg의 EXR 프레임, ACES 1.3용 |
| `hdr_exr_acescg_sequence_2_0` | ACEScg의 EXR 프레임, ACES 2.0용 |

HDR 시퀀스에는 색상을 설명하는 파일이 함께 오고, 소리가 있으면 별도의 `.wav`도 옵니다.

## ProRes 프로필 설정하기 {#set-the-prores-profile}

`prores`에서는 `proresProfile`을 `422 Proxy`, `422 LT`, `422`, `422 HQ`, `4444`, `4444 XQ`로 설정할 수 있습니다. 기본값은 `4444`입니다.

`hdr_prores`에서는 `422`, `422 HQ`, `4444`로 설정할 수 있습니다. 기본값은 `422 HQ`입니다.

## ACES에서 작업하기 {#work-in-aces}

ACEScg 프레임은 표준 입력 변환 `ACES - ACEScg`로 읽으세요. 그러면 ACES 뷰가 Runway가 전달한 화면과 일치합니다. ACES 버전은 `colorimetry.json` 파일에 나와 있습니다.

## 다른 모델 {#other-models}

- **[HappyWan Prime](/models/happywan_prime)** 모델은 추가 단계 없이 표준 범위나 HDR로 4K를 만듭니다. `dynamicRange`를 `hdr`로 설정하고 4K `ratio`를 고르세요.
- **[Seedance 2.5](/models/seedance2_5)** 모델은 같은 가격에 색이 더 정밀한 `.mov`를 반환할 수 있습니다. `outputFormat`을 `mov`로 설정하세요.
- **Seedance 2.0**의 세 버전은 모두 `bitrate`를 `high`로 설정하면 세부 묘사가 더 잘 유지됩니다. 파일은 커지지만 가격은 같습니다.

::sample happywan-hdr

## 가지고 있는 동영상 변환하기 {#convert-a-video-you-have}

[Ruby](/models/ruby)는 Aleph로 편집한 것을 포함해 모든 표준 동영상을 HDR로 바꿉니다. 원본에 투명한 부분이 있으면 `hdr_prores`와 EXR 형식은 이를 유지합니다.
