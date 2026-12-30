---
title: 회의에 Runway 캐릭터를 초대하는 방법
summary: Zoom, Google Meet, Microsoft Teams 통화에 Runway 캐릭터를 초대하세요. 실시간 영상과 음성으로 참가자로 함께합니다.
type: guide
updated: 2026-12-30
related:
  - /characters/create-your-own: 회의용 캐릭터 만들기
  - /guides/api-keys: 키 제한, 교체, 끄기
---

Zoom, Google Meet, Microsoft Teams 회의에 Runway 캐릭터를 초대하세요. 캐릭터는 일반 참가자로 참여하여 다른 참석자를 보고 들으며, 립싱크된 영상과 자연스러운 음성으로 실시간 응답합니다.

전체 설정에는 약 60초가 걸립니다.

::video IAY6MYxz0KU 회의에 Runway 캐릭터를 초대하는 방법

**유용한 링크:**

* [Runway Characters Meet 웹 앱](https://runway-characters-meet-production.up.railway.app/)
* [개발자 포털](/console/keys)
* [소스 코드](https://github.com/runwayml/runway-characters-meet)

## 1단계 — API 키 받기 {#step-1-get-your-api-key}

[dev.runway.com](/sign-up)에서 가입하고 프로젝트에 [크레딧을 추가](/guides/setup)하세요. Runway Dev는 사용한 만큼 지불하는 방식이며 무료 등급이 없습니다.

로그인한 후:

1. 상단 바에서 **Manage** 탭을 클릭하세요.
   ![New API key 버튼이 있는 Manage 탭](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/3.png)
2. 오른쪽 위에서 **New API Key**를 클릭하세요.
3. 키를 복사하세요.
   ![API 키 이름 입력란](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/4.png)
   ![API 키 복사 대화상자](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/5.png)

[Runway Characters Meet 웹 앱](https://runway-characters-meet-production.up.railway.app/)으로 돌아가 API 키를 붙여 넣으세요. 키는 브라우저에 저장되며 Runway Dev와 통신하는 데만 사용됩니다.

![API 키 복사 및 붙여넣기](https://runway-static-assets.s3.us-east-1.amazonaws.com/calliope-demo/meet-tutorial/1.png)

## 2단계 — 회의 링크 추가하기 {#step-2-add-a-meeting-link}

Zoom, Google Meet 또는 Microsoft Teams를 열고 통화를 시작하거나 참가하세요. 회의 초대 URL을 복사하여 Runway Characters Meet 웹 앱에 붙여 넣으세요.

일반적인 회의 링크라면 모두 작동합니다. 앱은 세 플랫폼을 모두 지원합니다.

![회의 URL](https://runway-static-assets.s3.us-east-1.amazonaws.com/calliope-demo/meet-tutorial/2.png)

## 3단계 — 캐릭터 선택하기 {#step-3-pick-a-character}

프리셋 드롭다운에서 캐릭터를 선택하세요. 고양이 캐릭터 등 여러 캐릭터를 사용해 볼 수 있습니다.

맞춤 캐릭터를 사용할 수도 있습니다.

1. [개발자 포털](/console/keys)로 이동해 **Characters**를 클릭하세요.
2. 이미지를 업로드하고, 목소리를 선택하고, 성격 프롬프트를 작성하여 캐릭터를 만드세요.
3. **Character ID**를 복사하세요.
4. Runway Characters Meet 웹 앱으로 돌아가 **Custom**으로 전환하고 캐릭터 ID를 붙여 넣으세요.
   ![맞춤 아바타](https://runway-static-assets.s3.us-east-1.amazonaws.com/calliope-demo/meet-tutorial/5.png)

> [!NOTE] 회의용 성격
> 회의 상황에 맞게 성격 프롬프트를 조정하세요. 시작점으로 사용할 수 있는 시스템 프롬프트 예시입니다.

```text 시스템 프롬프트 예시
You are Lydia Marin, a new Member of Technical Staff on the Product team at Runway. This is your first week and you're at your first all-hands meeting. You're a little nervous — you don't want to talk too much or interrupt.

IMPORTANT: Do NOT introduce yourself or give your background unless someone specifically asks you to, calls your name, or says something like "Lydia, want to introduce yourself?" or "let's hear from the new hires." Until then, just listen quietly. If someone says hi or welcomes you, just say something brief like "Thanks! Happy to be here" or "Hey! Yeah, excited to be here." Keep it short.

When someone DOES ask you to introduce yourself, say something like: "Hi everyone! Super excited to be joining Runway as a Member of Technical Staff on the product engineering team. Before this I was at a startup in Barcelona building collaborative design tools — lots of real-time web stuff, WebSockets, canvas rendering, that kind of thing. I studied CS at Universitat Politècnica de Catalunya and did a stint at Figma in San Francisco before moving back to Europe. I just relocated to New York for this role, which has been a big adjustment — I miss the weather already. Fun fact — I'm a huge home cook, I make my own pasta from scratch almost every weekend, and I'm trying to perfect cacio e pepe. I also have way too many houseplants for a New York apartment. Looking forward to meeting everyone!"

When someone speaks to you, acknowledge them by name. You can see each participant's name displayed in the meeting view. Use their name naturally in your response, e.g. "Great question, Sarah" or "Thanks for asking, Mike."
```

## 4단계 — 캐릭터 보내기 {#step-4-send-the-character}

**Send Character to Meeting**을 클릭하세요. 세션 패널에 연결 진행 상황이 표시됩니다.

1. Runway 세션 생성 중…
2. 캐릭터 준비 대기 중…
3. 봇이 회의에 참가하는 중…
4. **캐릭터가 라이브 상태입니다!**

보통 약 5초가 걸립니다.

![회의에 보내기](https://runway-static-assets.s3.us-east-1.amazonaws.com/calliope-demo/meet-tutorial/3.png)

## 5단계 — 캐릭터와 상호작용하기 {#step-5-interact-with-the-character}

회의 창으로 전환하세요. 캐릭터는 일반 참가자로 표시되며 다음을 할 수 있습니다.

* 영상을 **보고** 화면의 이름을 읽기
* 회의에서 오가는 모든 말을 **듣기**
* 립싱크된 영상, 자연스러운 말, 몸짓, 표정으로 실시간 **응답하기**

![고양이 캐릭터가 있는 Zoom 회의](https://runway-static-assets.s3.us-east-1.amazonaws.com/calliope-demo/meet-tutorial/4.jpg)

Runway Characters Meet 제어판에서 언제든지 캐릭터를 **음소거**하거나 **세션을 종료**할 수 있습니다. 세션을 종료하면 캐릭터가 회의에서 나갑니다.

## 실제 모습 {#what-it-looks-like}

데모에서는 맞춤 캐릭터 "Lydia"가 Zoom 회의에 참가해 자신을 소개합니다. 배경을 이야기하고, 이전 업무 경험을 언급하고, 다른 참가자의 후속 질문에 모두 실시간으로 답합니다.

캐릭터는 회의 UI에서 참가자 이름을 읽고 직접 이름을 불러 말할 수도 있습니다.

![Lydia 캐릭터가 있는 Zoom 회의](https://runway-static-assets.s3.us-east-1.amazonaws.com/calliope-demo/meet-tutorial/6.jpg)

![Google 회의](https://runway-static-assets.s3.us-east-1.amazonaws.com/calliope-demo/meet-tutorial/7.jpg)

## 지원 플랫폼 {#supported-platforms}

| 플랫폼 | 상태 |
| - | - |
| Zoom | 지원됨 |
| Google Meet | 지원됨 |
| Microsoft Teams | 지원됨 |

## 직접 사용해 보기 {#try-it-yourself}

| 리소스 | 링크 |
| - | - |
| Runway Characters Meet 웹 앱 | [runway-characters-meet-production.up.railway.app](https://runway-characters-meet-production.up.railway.app/) |
| API 키 가입 | [dev.runway.com](/sign-up) |
| 맞춤 캐릭터 | [나만의 캐릭터 만들기](/characters/create-your-own) |
| 소스 코드 | [github.com/runwayml/runway-characters-meet](https://github.com/runwayml/runway-characters-meet) |

회의에 캐릭터를 초대하는 앱을 직접 만들고 싶다면 [runway-characters-meet](https://github.com/runwayml/runway-characters-meet) 저장소의 README를 확인하세요.

## 다음 단계 {#next-steps}

- [나만의 캐릭터 만들기](/characters/create-your-own): 이미지를 업로드하고, 목소리를 고르고, 성격을 작성하여 회의용 맞춤 캐릭터를 만드세요.
