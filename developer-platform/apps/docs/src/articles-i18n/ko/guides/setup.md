---
title: API 설정 및 구성
summary: 애플리케이션에 Runway Dev를 설정하세요. 인증, 환경, 초기 통합 설정에 대한 구성 가이드를 따르세요.
type: guide
updated: 2026-12-30
related:
  - /guides/quickstart: 첫 번째 동영상 만들기
  - /guides/api-keys: 키 저장, 교체, 비활성화
  - /usage/organizations-and-roles: 누가 무엇을 할 수 있는지 정하기
---

Runway는 최첨단 생성형 동영상 모델을 제공합니다. 몇 가지 간단한 단계만 거치면 애플리케이션에서 모델을 사용할 수 있습니다.

## 프로젝트 설정하기 {#set-up-a-project}

먼저 [개발자 포털](/console/keys)에서 계정에 가입하세요. 가입하면 새 프로젝트를 만드는 옵션이 표시됩니다. 프로젝트는 통합에 해당하며 API 키와 구성 같은 리소스를 포함합니다.

### 키 만들기 {#create-a-key}

프로젝트를 만들었으면 API Keys 탭을 클릭하세요. 새 키를 만들고 이름을 지정합니다. 나중에 필요할 때 키를 폐기할 수 있도록 "Matt 테스트"처럼 알아보기 쉬운 이름을 붙이세요. 키를 만들고 비활성화하려면 Admin 또는 Developer 역할이 필요합니다. [프로젝트와 역할](/usage/organizations-and-roles)을 참고하세요.

키는 한 번만 표시됩니다. 즉시 비밀번호 관리자 같은 안전한 곳에 복사하세요. 키가 평문으로 다시 표시되는 일은 없습니다. 키를 잃어버리면 비활성화하고 새 키를 만들어야 합니다.

프로젝트에서 사용자를 제거해도 해당 사용자의 API 키 접근 권한은 폐기되지 않습니다. 키는 사용자가 아니라 프로젝트에 속하므로 접근을 완전히 차단하려면 키를 별도로 비활성화해야 합니다.

### 크레딧 추가 {#add-credits}

API를 사용하려면 먼저 프로젝트에 크레딧을 추가해야 합니다. 크레딧은 모델이 사용하는 컴퓨팅 리소스에 대한 비용을 지불하는 데 사용됩니다. 개발자 포털의 Billing 탭에서 프로젝트에 크레딧을 추가하세요. 시작하려면 최소 $10(1 크레딧당 $0.01)를 결제해야 합니다. 크레딧을 추가하려면 Admin 또는 Billing admin 역할이 필요합니다.

## 통합 시작하기 {#start-your-integration}

이제 프로젝트와 키가 있으므로 Runway Dev로 개발을 시작할 수 있습니다.

### API 키 사용하기 {#using-your-api-key}

API에 요청할 때 헤더에 API 키를 포함해야 합니다. `RUNWAYML_API_SECRET` 환경 변수에 키를 지정하면 SDK가 자동으로 추가합니다. 테스트 목적으로 다음과 같이 셸에서 내보낼 수 있습니다.

::sample set-the-key-as-a-variable--macos-and-linux

::sample set-the-key-as-a-variable--windows

프로덕션 환경에서는 이렇게 키를 하드코딩하지 마세요. 대신 시크릿 관리자나 유사한 도구를 사용하여 키를 환경 변수로 안전하게 불러오세요.
