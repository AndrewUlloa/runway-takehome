---
title: 빠른 시작
summary: 5분 만에 Runway 캐릭터와 영상 통화하는 React 앱을 만드세요.
type: guide
updated: 2026-12-30
related:
  - /characters/create-your-own: 내 캐릭터 사용하기
  - /characters/integration: 이미 있는 앱에 통화 추가하기
---

이 튜토리얼에서는 5분 안에 Runway 캐릭터와 영상 통화하는 React 웹 앱을 만듭니다.

::video IRxGEaap4Wc 빠른 시작 튜토리얼

**유용한 링크:**

* [Runway Dev 계정](/sign-up)
* [Runway 아바타 SDK 템플릿](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/nextjs-simple)

## 1. Runway Dev 계정 만들기 {#1-create-a-runway-dev-account}

[dev.runway.com](/sign-up)에서 계정을 만드세요.

![Runway Dev 로그인 페이지](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/1.png)

로그인하면 상단 바에 "Characters" 탭이 표시되고 몇 가지 프리셋 캐릭터가 있습니다. 여기서는 "Mina"라는 캐릭터와 영상 통화를 해 보겠습니다.

![Mina 캐릭터가 표시된 Characters 탭](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/2.png)

## 2. 새 API 키 만들기 {#2-create-a-new-api-key}

상단 바의 **Manage** 탭으로 이동한 다음 오른쪽 위의 **New API key** 버튼을 클릭하세요.

![New API key 버튼이 있는 Manage 탭](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/3.png)

키에 이름을 지정하고 안전한 곳에 복사하세요. 팝업을 닫으면 키 값을 다시 볼 수 없습니다. 필요하면 언제든지 새 키를 만들 수 있습니다.

![API 키 이름 입력란](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/4.png)

![API 키 복사 대화상자](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/5.png)

## 3. 크레딧 추가하기 {#3-add-credits}

**Manage** 탭의 왼쪽 사이드바에서 **Billing**을 클릭하고 계정에 크레딧을 추가하세요.

![Billing 페이지](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/6.png)

![크레딧 추가](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/7.png)

## 4. React 앱 템플릿 다운로드 {#4-download-the-react-app-template}

터미널에서 다음 명령을 실행하여 [템플릿](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/nextjs-simple)을 로컬 디렉터리에 복사하세요.

::sample start-from-a-characters-template--next-js

## 5. 패키지 설치 {#5-install-packages}

**Node.js 18 이상**을 사용하는지 확인한 후 종속성을 설치하세요.

```bash 터미널
npm install
```

## 6. API 키 설정 {#6-set-your-api-key}

`.env.example` 파일을 `.env`로 복사하고 API 키를 붙여 넣으세요.

::sample set-the-key-as-a-variable--env

## 7. 앱 실행 {#7-run-the-app}

```bash 터미널
npm run dev
```

서버는 [http://localhost:3000](http://localhost:3000/)에서 시작됩니다. Mina 캐릭터를 클릭해 대화를 시작하세요.

![캐릭터 선택 화면](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/8.png)

![진행 중인 영상 통화](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/9.png)

## 문제 해결 {#troubleshooting}

* **API 키 오류:**
  * API 키 전체를 올바르게 복사했는지 확인하세요. 키는 `key_`로 시작하고 그 뒤에 128개의 16진수 문자가 이어집니다.
  * 키가 현재 활성 상태인지 확인하세요. 비활성화된 키는 거부됩니다.
* **크레딧 없음:** 통화를 시작하기 전에 Runway Dev 계정에 크레딧이 있는지 확인하세요.

## 다음 단계 {#next-steps}

- [나만의 캐릭터 만들기](/characters/create-your-own): 이미지 한 장으로 나만의 캐릭터를 만드세요. 학습이 필요하지 않습니다.
