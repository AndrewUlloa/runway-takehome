---
title: AWS Marketplace
summary: Subscribe to Runway Dev through AWS Marketplace and bill usage to your AWS account. Learn how onboarding works and what changes for your project.
type: guide
updated: 2026-12-30
related:
  - /usage/tiers: Your tier still goes up with use
  - /guides/enterprise: Get a private offer
---

You can subscribe to Runway Dev through [AWS Marketplace](https://aws.amazon.com/marketplace) and have your usage billed to your AWS account.

## How it works

An AWS Marketplace subscription links a Runway Dev project you own — new or existing — to your AWS account.

While the subscription is active, the project's API usage is reported to AWS periodically and appears on your AWS bill. Existing Runway credits in the project are spent first. AWS billing applies once those credits run out. A subscription through the public listing becomes active only after we approve it. See [Approval](#approval).

Reported AWS Marketplace usage counts toward the spend criteria for automatic [usage tier](/usage/tiers) upgrades. Qualifying credit purchases made before the subscription was attached continue to count toward your project's tier.

To request higher limits, select **Request exception** on your project's Usage page in the Developer Portal. The process is the same for projects billed through AWS Marketplace.

## Subscribing

Subscribe to the [Runway Dev listing](https://aws.amazon.com/marketplace/pp/prodview-iruhzes2gogto) in AWS Marketplace. AWS then redirects you to the Developer Portal, where you log in (or create an account) and choose or create the project to attach the subscription to.

For general AWS guidance, see [Subscribing to SaaS products](https://docs.aws.amazon.com/marketplace/latest/buyerguide/saas-subscriptions.html).

## Approval

If you subscribe through the public Runway Dev listing, we need to approve your subscription before AWS billing starts. When you link your project, the Developer Portal shows a notice that your subscription is waiting for approval.

Until we approve your subscription, your project keeps spending its Runway credits as usual. If the credits run out, you can't create new generations until you buy more credits or we approve the subscription. You can buy credits while you wait.

If you subscribe through a private offer, your subscription does not need approval.

## Using the API

Linking a subscription does not change how you access or use the API. You continue to [use Runway Dev](/guides/using-the-api) and your project as before: existing API keys continue to work, and your access to models and features remains unchanged.

## Limitations

* Existing Runway Dev credits in the project are spent first. AWS billing applies only once those credits run out.
* You cannot purchase additional credits once the subscription is active.
* You cannot set up [autobilling](/usage/autobilling) while a subscription is attached.

## Unsubscribing

Cancel your subscription from the AWS Marketplace console — see [Canceling your SaaS subscription](https://docs.aws.amazon.com/marketplace/latest/buyerguide/cancel-subscription.html#cancel-saas-subscription).

Canceling stops future AWS Marketplace billing after the cancellation is processed, and the project then returns to standard credit-based billing. Canceling does not refund usage already billed to your AWS account.
