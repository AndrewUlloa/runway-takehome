---
title: 나만의 캐릭터 만들기
summary: 이미지 한 장으로 나만의 Runway 캐릭터를 만들고 5분 만에 영상 통화를 해 보세요.
type: guide
updated: 2026-12-30
related:
  - /characters/custom-voice: 고유한 목소리 주기
  - /characters/documents: 제품에 대해 가르치기
  - /characters/concepts#creating-a-character: 코드로 똑같이 하기
---

이 튜토리얼에서는 나만의 캐릭터를 만들고 React 앱에서 영상 통화를 해 봅니다.

캐릭터 이미지 한 장만 있으면 학습 없이 바로 통화를 시작할 수 있습니다.

::video mXsi2ViqWP0 나만의 캐릭터 만들기 튜토리얼

**유용한 링크:**

* [Runway Dev 계정](/sign-up)
* [Runway 아바타 SDK 템플릿](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/nextjs-simple)

## 1. Runway Dev 계정 만들기 {#1-create-a-runway-dev-account}

[dev.runway.com](/sign-up)에서 계정을 만드세요.

![Runway Dev 로그인 페이지](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/1.png)

로그인하면 상단 바에 "Characters" 탭이 표시됩니다.

## 2. 나만의 캐릭터 만들기 {#2-create-your-own-character}

"Create a Character" 버튼을 클릭하세요.

![Create a Character 버튼이 있는 Characters 탭](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/2.png)

![아바타 생성 양식](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/10.png)

### 2-1. 캐릭터 이미지 업로드 {#2-1-upload-a-character-image}

좋은 캐릭터 이미지를 고르는 팁은 다음과 같습니다.

* 조명이 좋고 정면을 바라보는 고품질 사진을 사용하세요
* 얼굴이 뚜렷하게 보이고 가운데에 있는지 확인하세요
* 여러 사람이 있거나 가려진 이미지는 피하세요
* 권장: 화면 비율 16:9

![캐릭터 이미지 업로드](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/11.png)

### 2-2. 목소리 선택 {#2-2-choose-a-voice}

"재생" 버튼을 클릭해 각 목소리를 들어 본 후 마음에 드는 것을 선택하세요. 목소리를 맞춤 설정하는 옵션도 있습니다.

### 2-3. 지침 입력 {#2-3-input-instructions}

캐릭터의 "Instructions"를 입력하세요. 예: "당신의 이름은 xxx이고, xxx라는 회사의 고객 지원 담당자입니다. 사용자의 질문을 도와줍니다."

![지침 입력란](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/12.png)

### 2-4. 시작 스크립트 입력(선택 사항) {#2-4-input-a-starting-script-optional}

모든 대화를 시작할 때 캐릭터가 특정한 말을 하게 하려면 "Starting script"를 입력하세요. 예: "안녕하세요, 저는 xxx입니다. 무엇을 도와드릴까요?"

> [!NOTE] 통화별 재정의
> 여기에서 설정한 지침과 시작 스크립트는 모든 세션의 기본값이 됩니다. 통화별로 재정의하여 통화자의 이름이나 계정 정보 같은 사용자별 컨텍스트를 넣을 수 있습니다. 자세한 내용은 [통화별 재정의](/characters/concepts#per-call-overrides)를 참고하세요.

### 2-5. 지식 업로드(선택 사항) {#2-5-upload-knowledge-optional}

캐릭터가 알아야 할 긴 텍스트 파일이 있다면 `.txt` 파일을 업로드하세요. 예를 들어 캐릭터가 알아야 할 제품 정보를 담은 `.txt` 파일입니다.

### 2-6. 캐릭터 만들기 {#2-6-create-the-character}

"Create Character"를 클릭하세요.

다음과 같은 캐릭터 페이지가 표시되면 "Avatar ID"를 복사하세요. 32자리 16진수로 된 UUID입니다(예: `8be4df61-93ca-11d2-aa0d-00e098032b8c`).

![Avatar ID가 표시된 캐릭터 페이지](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/13.png)

## 3. React 앱에서 맞춤 캐릭터 사용하기 {#3-use-the-custom-character-in-your-react-app}

아직 하지 않았다면 [이전 빠른 시작 튜토리얼](/characters/quickstart) 또는 [React 앱 템플릿](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/nextjs-simple)을 확인하고 README의 안내에 따라 앱을 실행하세요.

앱이 실행되면 코드 두 곳을 업데이트하세요.

**1.** `my-avatar-app/app/page.tsx`로 이동하여 `MY_AVATAR`의 `id`를 방금 만든 아바타의 ID로 업데이트하세요. 원한다면 `name`이나 `imageUrl`도 업데이트할 수 있습니다.

::sample add-a-character-to-a-next-js-app--lib-my-avatar-ts

**2.** `my-avatar-app/app/api/avatar/connect/route.ts`로 이동하여 아바타 유형을 `"custom"`으로 업데이트하세요.

```ts TypeScript
const avatar = { type: "custom" as const, avatarId: avatarId };
```

이제 앱을 다시 실행하면 페이지에 나만의 캐릭터가 표시되고 대화를 시작할 수 있습니다.

![앱에 표시된 맞춤 캐릭터](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/14.png)

![맞춤 캐릭터와의 영상 통화](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/15.png)

끝났습니다! 맞춤 캐릭터의 활용 분야는 무궁무진합니다. 나만의 캐릭터를 만들어 보세요. 궁금한 점이 있으면 [Runway 지원팀](https://help.runwayml.com/hc/en-us/requests/new)에 문의하세요.

## 다음 단계 {#next-steps}

- [캐릭터에 지식 추가하기](/characters/documents): 문서를 업로드하여 캐릭터에게 분야별 전문 지식을 제공하세요.
