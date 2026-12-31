---
title: 워크플로 게시하기
summary: Runway 앱 워크스페이스를 Runway Dev 프로젝트에 연결하고, 워크플로를 엔드포인트로 게시하고, 개발자 포털에서 버전 ID와 입력 노드 ID를 찾으세요.
type: guide
updated: 2026-12-30
related:
  - /workflows/running: 게시한 워크플로 실행하기
  - /usage/organizations-and-roles: 워크스페이스를 연결할 수 있는 사람
---

워크플로는 [Runway 앱](https://app.runwayml.com/workflows)에서 만들고 Runway Dev 프로젝트에 게시합니다. 게시하려면 Runway 앱 워크스페이스와 프로젝트를 한 번 연결해야 합니다.

## Runway 앱 워크스페이스 연결하기 {#link-a-runway-app-workspace}

워크스페이스는 하나의 Runway Dev 프로젝트에 연결할 수 있습니다. 연결하려면 양쪽에 관리자가 있어야 합니다. 프로젝트 관리자가 코드를 만들고 워크스페이스 관리자가 그 코드를 사용합니다.

1. [개발자 포털](/console/keys)에서 **Manage**, **Connections**를 차례로 여세요. **Link Runway app account**에서 **Get started**(이미 연결된 것이 있으면 **Link a new workspace**)를 선택하고 일회용 코드를 복사하세요. 코드는 6시간 후에 만료됩니다.
2. Runway 앱에서 **Workspace Settings**를 열고 **Developer account**에서 **Link**를 선택한 다음 코드를 붙여 넣으세요. 엔터프라이즈 플랜에서는 대신 **Organization Settings**에서 연결합니다. [개발자 계정과 웹 앱 계정 연결하기](https://help.runwayml.com/hc/en-us/articles/50682640721555-Linking-Developer-and-Web-App-accounts)를 참고하세요.

계정이 연결되면 워크스페이스의 Editor와 Admin이 프로젝트에 워크플로를 게시할 수 있습니다. 실행할 때는 해당 프로젝트의 API 키를 사용하세요.

## 엔드포인트 게시하기 {#publish-an-endpoint}

Runway 앱에서 워크플로를 만들고 테스트하세요. [워크플로 소개](https://help.runwayml.com/hc/en-us/articles/45763528999699-Introduction-to-Workflows)를 참고하세요. 그런 다음 **Publish**, **Publish new endpoint**를 차례로 선택하고 엔드포인트에 공개할 입력과 출력을 고르세요. 공개된 출력만 실행의 `output`에 나타납니다. 워크플로가 다른 워크스페이스의 에셋을 사용하여 게시가 실패하면 워크플로를 자신의 워크스페이스로 복제하고 복제본을 게시하세요.

입력을 숨기면 개발자 포털의 양식에서만 사라집니다. 그 값은 여전히 `GET /v1/workflows/{id}`로 읽을 수 있고 요청에서 설정할 수도 있습니다.

## 개발자 포털에서 찾기 {#find-it-in-the-developer-portal}

개발자 포털에서 **Workflows**를 여세요. 각 워크플로에는 게시된 버전이 **Endpoint ID**별로 나열됩니다. 버전 페이지에는 공개된 각 입력의 라벨과 **노드 ID**, 테스트 입력으로 버전을 실행하는 양식, cURL, Node.js, Python 샘플이 있는 **Get code**가 표시됩니다. 요청에서는 노드 ID로 입력을 지정합니다. [워크플로 실행하기](/workflows/running)를 참고하세요.

## 버전 {#versions}

통합을 업데이트하려면 워크플로를 다시 게시하고 새 버전을 테스트한 다음 통합이 호출하는 ID를 바꾸세요. ID를 코드가 아니라 설정에 두면 릴리스 없이도 바꿀 수 있습니다.

이전 버전도 계속 사용할 수 있습니다. `GET /v1/workflows`는 게시된 모든 워크플로와 그 버전을 최신순으로 나열합니다.
