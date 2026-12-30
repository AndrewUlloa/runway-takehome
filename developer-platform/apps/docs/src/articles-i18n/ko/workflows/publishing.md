---
outdated: true
title: 워크플로 게시하기
summary: Runway 워크스페이스를 프로젝트에 연결한 다음, 코드에서 호출할 수 있게 워크플로를 게시하세요.
type: guide
updated: 2026-12-30
related:
  - /workflows/running: 게시한 워크플로 실행하기
  - /usage/organizations-and-roles: 워크스페이스를 연결할 수 있는 사람
---

## 워크스페이스 연결하기 {#link-your-workspace}

한 번만 하면 됩니다. 개발자 프로젝트의 관리자와 워크스페이스의 관리자가 필요합니다. 한 사람이 둘 다여도 됩니다.

1. 개발자 포털에서 **Manage**를 열고 **Connections**를 여세요. **Get started**를 선택하고 코드를 복사하세요. 코드는 한 번만 쓸 수 있고 6시간 동안 유효합니다.
2. [Runway 앱](https://app.runwayml.com/workflows)에서 **Workspace Settings**를 여세요. **Developer account** 옆의 **Link**를 선택하고 코드를 붙여 넣으세요.

Enterprise 요금제에서는 두 번째 단계를 **Organization Settings**에서 합니다. 워크스페이스는 프로젝트 하나에만 연결할 수 있습니다.

## 게시하기 {#publish-it}

워크스페이스의 Editor나 Admin이어야 합니다.

1. 결과가 마음에 들 때까지 Runway 앱에서 워크플로를 테스트하세요.
2. **Publish**를 선택한 다음 **Publish new endpoint**를 선택하세요.
3. 표시할 입력과 출력을 고르세요. 코드는 표시한 출력만 받습니다.

일부 파일이 다른 워크스페이스에 속한다고 나오면, 워크플로를 내 워크스페이스로 복제한 다음 복제본을 게시하세요.

> [!WARNING] 숨긴 입력은 비밀이 아닙니다
> 입력을 숨기면 개발자 포털의 양식에서만 사라집니다. 프로젝트의 키가 있는 사람은 여전히 읽고 바꿀 수 있으므로 비공개 글을 넣지 마세요.

## ID 찾기 {#find-the-id}

개발자 포털에서 **Workflows**를 여세요. 버전마다 **Endpoint ID**가 있으며, 이것이 코드에서 보낼 ID입니다. 버전 페이지에는 각 입력의 ID, 테스트용 양식, 복사할 코드도 있습니다.

## 새 버전으로 옮기기 {#move-to-a-new-version}

1. 다시 게시하세요. 새 ID를 받습니다.
2. 새 버전을 테스트하세요.
3. 앱 설정에서 ID를 바꾸세요.

ID를 코드가 아닌 설정에 두면 새로 배포하지 않고 되돌릴 수 있습니다. 이전 버전도 계속 쓸 수 있으며 `GET /v1/workflows`로 모두 볼 수 있습니다.
