---
title: 프로덕션 출시 체크리스트
summary: Runway Dev 통합을 프로덕션에 맞게 준비하세요. 출시 전에 보안, 성능, 모범 사례에 대한 체크리스트를 검토하세요.
type: guide
updated: 2026-12-30
related:
  - /usage/tiers: 티어별 한도
  - /usage/autobilling: 크레딧이 떨어지지 않게 하기
  - /errors/errors: 다시 시도할 오류
---

출시하기 전에 모든 것이 제대로 준비되었는지 거듭 확인하세요. 이 체크리스트는 미처 생각하지 못할 수 있는 항목을 담고 있습니다.

## 1. 사용량 관리하기 {#1-manage-your-usage}

### 등급 올리기 {#tier-up}

프로젝트의 한도는 [등급](/usage/tiers)에 따라 정해집니다. 테스트를 많이 하지 않았거나 프로젝트에 크레딧을 많이 추가하지 않았다면, 현재 등급의 하루 생성 수나 [동시 생성 수](/usage/tiers#concurrency-limit)가 사용자 수요를 충족하지 못할 수 있습니다.

등급을 올리려면 크레딧을 추가하고 (등급에 따라 정해진) 일정 기간을 기다려야 합니다. 생성할 개수를 예상할 수 있다면 하루에 그만큼의 생성을 허용하는 등급까지 올리세요.

### 자동 청구 설정하기 {#set-up-autobilling}

프로젝트에 자동 청구를 설정했는지 확인하세요. 자동 청구는 통합의 크레딧이 예기치 않게 소진되지 않도록 해 줍니다. 자동 청구를 설정하려면 청구할 결제 수단을 등록하고, 크레딧 잔액이 충전되는 기준값과 추가할 크레딧 수를 지정합니다.

자동 청구에 대한 자세한 내용은 [자동 청구 문서](/usage/autobilling)를 참고하세요.

## 2. 통합 테스트하기 {#2-test-your-integration}

통합을 철저히 테스트했는지 확인하세요. `429 Too Many Requests` 오류(통합이 속도 제한에 도달했음을 나타냄)와 `503 Service Unavailable` 오류(서비스 중단을 나타냄) 등 다양한 실패를 견딜 수 있어야 합니다.

전체 오류 목록은 [오류 페이지](/errors/errors)에 문서화되어 있습니다.

### 통합의 검증 확인하기 {#check-your-integrations-validation}

[API 문서](/api)도 확인하여 전달하는 입력이 검증되도록 하세요. 예를 들어 너무 큰 이미지나 지원되지 않는 코덱을 참조하는 `promptImage`를 전달하면 `400 Bad Request` 오류가 발생합니다. 다양한 입력으로 테스트하여 예외 상황을 놓치지 않았는지 확인하세요.

전달하는 모든 URL은 [입력 문서](/assets/inputs)의 지침을 따라야 합니다.

## 3. 통합 보호하기 {#3-secure-your-integration}

키가 악용되지 않도록 통합을 안전하게 유지하는 것이 중요합니다. 통합을 안전하게 구축하기 위한 몇 가지 중요한 단계가 있습니다.

안전하지 않게 저장된 키를 발견하면 즉시 해당 키를 비활성화하세요. 개발자 포털의 API Keys 탭에서 할 수 있습니다.

### 키가 안전하게 저장되어 있는지 확인하기 {#ensure-your-key-is-stored-securely}

API 키를 애플리케이션에 하드코딩하지 마세요. 대신 시크릿 관리자 같은 안전한 저장소나 안전하게 설정된 환경 변수에서 키를 불러오세요.

키가 코드베이스에 저장되어 있지 않은지 다시 확인하세요. 소스 코드에 접근할 수 있는 사람(또는 사본을 얻은 사람)은 누구나 키를 악용할 수 있습니다. `git grep`으로 키를 쉽게 검색할 수 있습니다.

::sample find-a-leaked-key--git

권장 키 저장 방법:

* [HashiCorp Vault](https://www.hashicorp.com/products/vault)
* [AWS Secrets Manager](https://aws.amazon.com/secrets-manager/)
* [Google Cloud Secret Manager](https://cloud.google.com/secret-manager)
* [Azure Key Vault](https://azure.microsoft.com/en-us/services/key-vault/)
* [Render 환경 변수](https://docs.render.com/configure-environment-variables)
* [Heroku 구성 변수](https://devcenter.heroku.com/articles/config-vars)

### 키 공유 중단하기 {#stop-sharing-keys}

API 키는 필요한 만큼 자유롭게 만들고 더 이상 필요하지 않으면 폐기하세요. 스테이징 환경이 있다면 프로덕션 API 키와 별도로 새 API 키를 만드세요. 개발자가 로컬 컴퓨터에서 테스트할 키를 만든다면 개발자마다 각자의 키가 있어야 합니다.

개인이나 환경 간에 공유되는 키는 모두 비활성화하고 교체해야 합니다.

## 4. 통합 모니터링하기 {#4-monitor-your-integration}

프로덕션에서 통합이 어떻게 동작하는지 아는 것은 문제를 진단하는 데 중요합니다. 다음과 같은 지표를 측정할 것을 권장합니다.

1. **API 오류율**: 일부 오류는 예상되지만(예: 멱등적인 작업 삭제 요청의 `404 Not Found` 오류) 프로덕션에서 오류가 발생하지 않는지 확인해야 합니다. `429 Too Many Requests` 같은 오류는 통합이 한도에 도달하여 일시적으로 차단되었음을 나타냅니다.
2. **API 요청 수**: 통합이 하루에 얼마나 많은 요청을 보내는지 알아야 합니다. 사용 중인 크레딧 수와 등급 한도에 얼마나 가까운지 파악하는 데 도움이 됩니다.
3. **제한된 작업 수**: 상태가 `THROTTLED`인 작업은 `PENDING`처럼 취급해도 안전하지만, 제한된 작업이 너무 많다면 통합이 생성 한도에 가까워지고 있다는 신호일 수 있습니다.

크레딧 사용량을 팀, 환경, 캠페인별로 나누려면 각 요청에 태그를 지정하고 사용량 보고서를 태그별로 그룹화하세요. [요청 태그](/usage/request-tags)를 참고하세요.

### 이메일을 받고 있는지 확인하기 {#ensure-youre-receiving-emails}

통합에 대한 이메일은 개발자 포털에 가입할 때 사용한 이메일 주소로 발송됩니다. 이 주소를 확인하고 있는지, Runway의 이메일이 스팸으로 분류되지 않는지 확인하세요. 자동 청구 결제와 결제 실패에 대한 이메일을 받게 되며, 이러한 알림을 받지 못하면 통합의 크레딧이 소진될 수 있습니다.

### 계정 정지 방지하기 {#avoid-account-suspension}

Runway는 [안전하지 않은 요청을 검토](/api-details/moderation)합니다. 검토로 차단된 요청이 너무 많으면 계정이 정지됩니다.

통합의 사용 사례가 [검토 대상 범주](/api-details/moderation#moderated-content-categories)에 해당하지 않는지 확인하세요. 필요한 경우 Runway에 요청하기 전에 콘텐츠 검토를 구현하세요.
