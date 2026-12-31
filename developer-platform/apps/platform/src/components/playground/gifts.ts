/** The one gift that works. The demo account is Maya Chen, and nobody can claim
 * their own gift, so someone else sends it. The amounts are proposals. */
export const GIFT = {
  code: "k3f9a",
  from: "Nina Rivera",
  firstName: "Nina",
  credits: 500,
  reward: 250,
  note: "Try it on your bike shop footage.",
};

/** The link image, which names the sender and the amount. */
export const GIFT_ART = {
  file: "gift",
  alt: {
    en: "500 credits are waiting for you. A gift from Nina Rivera. Runway Dev",
    ja: "500クレジットを受け取れます. Nina Riveraさんからのギフト. Runway Dev",
    ko: "500크레딧을 받을 수 있습니다. Nina Rivera님의 선물. Runway Dev",
    fr: "500 crédits vous attendent. Un cadeau de Nina Rivera. Runway Dev",
    "pt-br":
      "500 créditos esperam por você. Um presente de Nina Rivera. Runway Dev",
  },
};

export const giftPath = (code: string) => `/gift/${code}`;
