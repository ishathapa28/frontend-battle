export const pricingMatrix = {
  USD: { symbol: "$", multiplier: 1, tariff: 1 },
  INR: { symbol: "₹", multiplier: 83, tariff: 1 },
  EUR: { symbol: "€", multiplier: 0.92, tariff: 1.08 },
};

export const tiers = {
  starter: { name: "Starter", baseMonthly: 29 },
  pro: { name: "Pro", baseMonthly: 79 },
  enterprise: { name: "Enterprise", baseMonthly: 199 },
};

export const billing = {
  monthly: 1,
  annual: 12 * 0.8,
};