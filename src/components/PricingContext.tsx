"use client";

import React, { createContext, useState, useContext, useCallback, useMemo } from "react";

export type BillingCycle = "monthly" | "annual";
export type CurrencyType = "USD" | "INR" | "EUR";

export interface PricingContextType {
  billingCycle: BillingCycle;
  currency: CurrencyType;
  setBillingCycle: (cycle: BillingCycle) => void;
  setCurrency: (currency: CurrencyType) => void;
}

const PricingContext = createContext<PricingContextType | null>(null);

export const PricingProvider = React.memo(({ children }: { children: React.ReactNode }) => {
  const [billingCycle, setBillingCycleState] = useState<BillingCycle>("monthly");
  const [currency, setCurrencyState] = useState<CurrencyType>("USD");

  const setBillingCycle = useCallback((cycle: BillingCycle) => {
    setBillingCycleState(cycle);
  }, []);

  const setCurrency = useCallback((curr: CurrencyType) => {
    setCurrencyState(curr);
  }, []);

  // Memoize context value to prevent unnecessary re-renders of direct context consumers
  const value = useMemo(
    () => ({
      billingCycle,
      currency,
      setBillingCycle,
      setCurrency,
    }),
    [billingCycle, currency, setBillingCycle, setCurrency]
  );

  return (
    <PricingContext.Provider value={value}>
      {children}
    </PricingContext.Provider>
  );
});

PricingProvider.displayName = "PricingProvider";

export const usePricing = () => {
  const context = useContext(PricingContext);
  if (!context) {
    throw new Error("usePricing must be used within a PricingProvider");
  }
  return context;
};
