---
title: AWS Marketplace
summary: AWS Marketplace를 통해 Runway Dev를 구독하고 사용량을 AWS 계정으로 청구하세요. 온보딩 방식과 프로젝트에서 달라지는 점을 알아보세요.
type: guide
updated: 2026-12-30
related:
  - /usage/tiers: 사용량에 따라 티어는 계속 올라갑니다
  - /guides/enterprise: 프라이빗 오퍼 받기
---

[AWS Marketplace](https://aws.amazon.com/marketplace)를 통해 Runway Dev를 구독하고 사용량을 AWS 계정으로 청구할 수 있습니다.

## 작동 방식 {#how-it-works}

AWS Marketplace 구독은 새 프로젝트든 기존 프로젝트든 소유한 Runway Dev 프로젝트를 AWS 계정에 연결합니다.

구독이 활성 상태인 동안 프로젝트의 API 사용량은 주기적으로 AWS에 보고되어 AWS 청구서에 표시됩니다. 프로젝트에 남아 있는 Runway 크레딧이 먼저 사용되고, 크레딧이 소진되면 AWS 청구가 적용됩니다. 공개 목록을 통한 구독은 승인된 후에만 활성화됩니다. [승인](#approval)을 참고하세요.

보고된 AWS Marketplace 사용량은 [사용 등급](/usage/tiers) 자동 업그레이드의 지출 기준에 포함됩니다. 구독을 연결하기 전에 이루어진 적격 크레딧 구매도 계속 프로젝트의 등급에 반영됩니다.

더 높은 한도를 요청하려면 개발자 포털의 프로젝트 Usage 페이지에서 **Request exception**을 선택하세요. AWS Marketplace로 청구되는 프로젝트도 절차는 같습니다.

## 구독하기 {#subscribing}

AWS Marketplace의 [Runway Dev 목록](https://aws.amazon.com/marketplace/pp/prodview-iruhzes2gogto)에서 구독하세요. 그러면 AWS가 개발자 포털로 리디렉션하며, 여기에서 로그인하거나 계정을 만들고 구독을 연결할 프로젝트를 선택하거나 만듭니다.

일반적인 AWS 안내는 [SaaS 제품 구독하기](https://docs.aws.amazon.com/marketplace/latest/buyerguide/saas-subscriptions.html)를 참고하세요.

## 승인 {#approval}

공개된 Runway Dev 목록을 통해 구독하면 AWS 청구가 시작되기 전에 당사의 승인이 필요합니다. 프로젝트를 연결하면 개발자 포털에 구독이 승인 대기 중이라는 알림이 표시됩니다.

구독이 승인될 때까지 프로젝트는 평소처럼 Runway 크레딧을 사용합니다. 크레딧이 소진되면 크레딧을 더 구매하거나 구독이 승인될 때까지 새로 생성할 수 없습니다. 기다리는 동안 크레딧을 구매할 수 있습니다.

비공개 제안을 통해 구독하면 승인이 필요하지 않습니다.

## API 사용하기 {#using-the-api}

구독을 연결해도 API에 접근하거나 사용하는 방식은 달라지지 않습니다. 이전과 같이 [Runway Dev](/guides/using-the-api)와 프로젝트를 계속 사용하면 됩니다. 기존 API 키는 계속 작동하고, 모델과 기능에 대한 접근 권한도 그대로입니다.

## 제한 사항 {#limitations}

* 프로젝트에 남아 있는 Runway Dev 크레딧이 먼저 사용됩니다. AWS 청구는 그 크레딧이 소진된 후에만 적용됩니다.
* 구독이 활성화되면 추가 크레딧을 구매할 수 없습니다.
* 구독이 연결되어 있는 동안에는 [자동 청구](/usage/autobilling)를 설정할 수 없습니다.

## 구독 취소하기 {#unsubscribing}

AWS Marketplace 콘솔에서 구독을 취소하세요. [SaaS 구독 취소하기](https://docs.aws.amazon.com/marketplace/latest/buyerguide/cancel-subscription.html#cancel-saas-subscription)를 참고하세요.

취소하면 취소가 처리된 후부터 AWS Marketplace 청구가 중단되고, 프로젝트는 표준 크레딧 기반 청구로 돌아갑니다. 취소해도 이미 AWS 계정으로 청구된 사용량은 환불되지 않습니다.
