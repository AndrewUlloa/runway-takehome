---
title: Autobilling
summary: Buy credits automatically when your balance runs low, so your app doesn't stop.
type: guide
updated: 2026-12-30
related:
  - /usage/tiers: The most you can spend in 30 days
  - /usage/organizations-and-roles: Who can turn it on
---

## Turn it on

You need the Admin or Billing admin role. It stays off until you turn it on yourself.

1. Open [Billing](/console/billing) and set up autobilling.
2. Set **Recharge below**, the balance that starts a purchase.
3. Set **Recharge amount**, the credits to buy. The least is 1,000 credits, or $10.
4. Check the **Monthly cap**, the most it can spend in 30 days. You can set it lower than your tier allows.
5. Add a payment method, then turn autobilling on.

## Choose the numbers

Runway checks your balance once an hour. Set the first number higher than what you spend in your busiest hour, or you could run out between checks.

For example, 50 Gen-4.5 videos of five seconds take 3,000 credits. If you can make that many in an hour, recharge below at least 3,000.

## The most it can spend

It never goes over your monthly cap, or your [tier's](/usage/tiers) limit for 30 days. If less than the recharge amount is left, it buys what is left. If less than $10 is left, the purchase fails.

> [!NOTE] Proposed
> A cap of your own is our proposal. Today your tier's limit is the only one.

## Turn it off

Open [Billing](/console/billing) and turn autobilling off. It stops at once, and you keep the credits you bought. Your calls then fail when the balance reaches zero, so watch it or add credits yourself.

## If a payment fails

Runway emails you and tries again after 24 hours, then once more 24 hours later. After three failures it stops.

1. Find out why. An expired card needs replacing, but a card without funds may not.
2. Fix it in [Billing](/console/billing), then run the payment by hand.
3. When it works, autobilling starts again.
