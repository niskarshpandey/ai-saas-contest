"use client";

import React from "react";
import { usePricing, CurrencyType } from "./PricingContext";

export const PricingControls = React.memo(() => {
  const { billingCycle, currency, setBillingCycle, setCurrency } = usePricing();

  return (
    <div className="flex flex-col md:flex-row items-center justify-center gap-6 mb-12 fade-in-load">
      {/* Billing Switcher */}
      <div className="relative flex items-center p-1 bg-slate-900/80 border border-slate-800/80 rounded-full backdrop-blur-md shadow-2xl">
        {/* Animated Sliding Background Indicator */}
        <div
          className={`absolute top-1 bottom-1 left-1 rounded-full bg-linear-to-r from-brand-purple to-brand-indigo transition-transform duration-300 ease-out shadow-lg shadow-brand-purple/20`}
          style={{
            width: "calc(50% - 4px)",
            transform: billingCycle === "annual" ? "translateX(100%)" : "translateX(0%)",
          }}
        />
        <button
          type="button"
          onClick={() => setBillingCycle("monthly")}
          className={`relative z-10 px-6 py-2.5 text-sm font-semibold rounded-full transition-colors duration-200 cursor-pointer ${
            billingCycle === "monthly" ? "text-white" : "text-slate-400 hover:text-white"
          }`}
        >
          Monthly
        </button>
        <button
          type="button"
          onClick={() => setBillingCycle("annual")}
          className={`relative z-10 px-6 py-2.5 text-sm font-semibold rounded-full transition-colors duration-200 cursor-pointer flex items-center gap-1.5 ${
            billingCycle === "annual" ? "text-white" : "text-slate-400 hover:text-white"
          }`}
        >
          <span>Annual</span>
          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-mono">
            -20%
          </span>
        </button>
      </div>

      {/* Currency Switcher */}
      <div className="relative flex items-center p-1 bg-slate-900/80 border border-slate-800/80 rounded-full backdrop-blur-md shadow-2xl">
        {/* Sliding Indicator */}
        <div
          className="absolute top-1 bottom-1 rounded-full bg-slate-800 transition-transform duration-300 ease-out border border-slate-700/50"
          style={{
            width: "calc(33.333% - 2.667px)",
            transform:
              currency === "USD"
                ? "translateX(0%)"
                : currency === "INR"
                ? "translateX(100%)"
                : "translateX(200%)",
          }}
        />
        {(["USD", "INR", "EUR"] as CurrencyType[]).map((curr) => (
          <button
            key={curr}
            type="button"
            onClick={() => setCurrency(curr)}
            className={`relative z-10 px-5 py-2.5 text-sm font-semibold rounded-full transition-colors duration-200 cursor-pointer ${
              currency === curr ? "text-white font-bold" : "text-slate-400 hover:text-white"
            }`}
            style={{ width: "70px" }}
          >
            {curr}
          </button>
        ))}
      </div>
    </div>
  );
});

PricingControls.displayName = "PricingControls";
