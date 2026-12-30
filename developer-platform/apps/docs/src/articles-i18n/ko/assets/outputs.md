---
outdated: true
title: 출력 저장하기
summary: 완성된 파일의 링크는 24~48시간 후 작동하지 않습니다. 작업이 성공하면 바로 각 파일을 다운로드하세요.
type: concept
updated: 2026-12-30
related:
  - /guides/task-lifecycle: 작업이 끝났는지 알기
  - /guides/professional-outputs: ProRes, 이미지 시퀀스, HDR로 받기
---

## 파일 위치 {#where-the-file-is}

작업이 성공하면 `output`에 링크가 하나 이상 들어 있습니다.

::sample finished-task

각 링크는 키 없이도 열립니다. 그래서 사용자에게 보여 주면 안 됩니다. 링크는 작동을 멈추게 되고, 그때까지는 링크가 있는 사람이면 누구나 열 수 있습니다.

## 자체 저장소에 저장하기 {#save-it-to-your-own-storage}

1. 상태가 `SUCCEEDED`가 되면 `output`의 모든 링크를 다운로드하세요.
2. 이름에 작업 ID를 넣어 파일을 자신의 버킷에 저장하세요.
3. 사용자에게는 저장한 사본을 제공하세요.

링크가 만료되었다면 ID로 작업을 다시 조회해 새 링크를 받으세요. 이 방법을 저장 용도로 의존하지는 마세요.

## 받게 되는 결과 {#what-you-get}

| | |
| --- | --- |
| 동영상 | [전문가용 형식](/guides/professional-outputs)을 요청하지 않으면 MP4 |
| 이미지 | 이미지마다 링크 하나. 레이어 모델은 레이어마다 하나를 반환합니다. |
| 음성, 음악, 소리 | 오디오 파일 하나 |
| 3D | GLB 파일 하나 |

## HappyWan Prime의 4K {#4k-from-happywan-prime}

[HappyWan Prime](/models/happywan_prime)은 4K에서 표준 동영상과 HDR 동영상 모두 10비트 HEVC 파일을 반환합니다. 변환하면 색상 데이터가 손실될 수 있으므로 원본 파일을 보관하세요. `auto_4k`를 사용할 때는 파일 자체에서 크기를 읽으세요. HDR을 판단하려면 HDR을 지원하는 플레이어와 화면을 사용하세요.

## 3D 파일 {#3d-files}

[Trellis 2](/models/trellis_2)는 항상 텍스처를 추가합니다. [Tripo H3.1](/models/tripo3d_h3_1)과 [Hunyuan 3D 3.1 Pro](/models/hunyuan_3d_3_1_pro)는 형태만 반환할 수도 있습니다. OBJ나 FBX 옵션은 없으므로 필요하면 GLB를 변환하세요.
