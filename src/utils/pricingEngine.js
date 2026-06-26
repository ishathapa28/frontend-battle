import { billing, pricingMatrix } from "../data/pricingMatrix";

export function calculatePrice(tier, currency, billingCycle) {
  const config = pricingMatrix[currency];
  const value =
    tier.baseMonthly * config.multiplier * config.tariff * billing[billingCycle];

  return `${config.symbol}${Math.round(value).toLocaleString("en-IN")}`;
}