"use client";

import React, { useMemo } from "react";
import { usePricing, CurrencyType } from "./PricingContext";

const pricingConfig = {
  currencies: { USD: 1, INR: 83, EUR: 0.93 },
  annualDiscount: 0.8,
  tiers: {
    starter: 29,
    pro: 79,
    enterprise: 199,
  },
};

const currencyLocaleMap: Record<CurrencyType, string> = {
  USD: "en-US",
  INR: "en-IN",
  EUR: "de-DE",
};

interface PriceTextProps {
  tier: "starter" | "pro" | "enterprise";
}

export const PriceText = React.memo(({ tier }: PriceTextProps) => {
  const { billingCycle, currency } = usePricing();

  const formattedPrice = useMemo(() => {
    const basePrice = pricingConfig.tiers[tier];
    const multiplier = pricingConfig.currencies[currency];
    let price = basePrice * multiplier;

    if (billingCycle === "annual") {
      price = price * pricingConfig.annualDiscount;
    }

    return new Intl.NumberFormat(currencyLocaleMap[currency], {
      style: "currency",
      currency: currency,
      maximumFractionDigits: 0, // Cleans up decimal places for enterprise look
    }).format(price);
  }, [tier, billingCycle, currency]);

  return (
    <span className="font-mono font-bold text-5xl text-white tabular-nums">
      {formattedPrice}
    </span>
  );
});

PriceText.displayName = "PriceText";
