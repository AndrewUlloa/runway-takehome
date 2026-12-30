---
title: 모델별 사용 규칙
summary: Runway의 사용 정책은 모든 모델에 적용됩니다. 모델을 만든 회사가 자체 규칙을 더하기도 합니다.
type: policy
updated: 2026-12-30
related:
  - /api-details/moderation: Runway가 확인하고 차단하는 것
  - /usage/attribution: 앱에 Runway 출처 표시하기
  - /guides/choose-a-model: 모델 비교
---

## 모든 모델에 적용되는 규칙 {#rules-for-every-model}

- **키에 대한 책임은 여러분에게 있습니다.** 사용자가 그 키로 만든 것도 포함됩니다.
- **사용자를 위한 약관도 필요합니다.** 사용자는 여러분과의 최종 사용자 계약에 동의해야 합니다.
- **허락을 받으세요.** 얼굴이나 목소리를 사용하는 모든 사람에게 받아야 합니다. 18세 미만인 사람의 얼굴이나 목소리로 캐릭터를 만들면 안 됩니다.
- **경쟁 모델을 학습시키지 마세요.** 만든 결과물을 그런 학습에 쓸 수 없습니다.
- **사용자는 13세 이상이어야 합니다.** 18세 미만이면 부모나 보호자의 허락이 필요합니다.

전체 [사용 정책](https://runway.com/safety/usage-policy)과 [이용 약관](https://runway.com/terms-of-use)을 읽어 보세요.

## 모델 제작사의 규칙 {#rules-from-the-models-maker}

각 회사가 자사 서비스에 대해 정한 규칙입니다. 이 가운데 어떤 규칙이 Runway API 사용자에게도 적용되는지는 공개되어 있지 않으므로 출시 전에 확인하세요.

| 회사 | 자체 규칙이 다루는 내용 |
| --- | --- |
| Google | 사용자는 18세 이상이어야 하고, 어린이를 대상으로 한 앱이면 안 됩니다. [약관 읽기](https://ai.google.dev/gemini-api/terms) |
| OpenAI | 일부 모델은 인증된 조직이 필요합니다. [인증 알아보기](https://help.openai.com/en/articles/10910291) |
| ByteDance | 실제 사람의 얼굴에는 본인의 명확한 동의가 필요할 수 있습니다. [규칙 읽기](https://docs.byteplus.com/en/docs/ModelArk/BytePlus_Real_Person_Verification_H5_and_API_Usage_Rules) |
| ElevenLabs | 복제한 목소리와 사칭. [정책 읽기](https://elevenlabs.io/use-policy) |

다른 회사에 대해서는 여기에 게시된 추가 규칙이 없습니다. 규칙이 없다는 뜻은 아닙니다.

## 앱에서 동의 구하기 {#ask-for-consent-in-your-app}

누군가 얼굴이나 목소리를 업로드하면 본인의 것이거나 허락을 받았다는 확인을 받으세요. 등장하는 사람에 따라 답이 달라지므로 매번 물어보세요. 동의가 있어도 차단이 풀리지는 않습니다.
