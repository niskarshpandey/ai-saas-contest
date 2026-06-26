"use client";

import React from "react";
import { PricingProvider } from "./PricingContext";
import { PricingControls } from "./PricingControls";
import { PriceText } from "./PriceText";

interface PlanCardProps {
  name: string;
  tier: "starter" | "pro" | "enterprise";
  description: string;
  features: string[];
  ctaText: string;
  isPopular?: boolean;
}

const PricingCard = React.memo(({ name, tier, description, features, ctaText, isPopular }: PlanCardProps) => {
  return (
    <div
      className={`relative flex flex-col p-8 rounded-3xl transition-all duration-300 ${
        isPopular
          ? "bg-slate-900/80 border-2 border-brand-purple shadow-[0_0_50px_-12px_rgba(168,85,247,0.35)] md:scale-105 z-10"
          : "bg-slate-900/40 border border-slate-800/80 hover:border-slate-700/60"
      } backdrop-blur-md`}
    >
      {isPopular && (
        <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 text-xs font-bold uppercase tracking-wider rounded-full bg-linear-to-r from-brand-purple to-brand-indigo text-white border border-brand-purple/50 shadow-md font-mono">
          Most Popular
        </span>
      )}

      <div className="mb-6">
        <h3 className="text-xl font-bold text-white mb-2 font-display">{name}</h3>
        <p className="text-sm text-slate-400 min-h-[40px]">{description}</p>
      </div>

      <div className="flex items-baseline gap-1 mb-8">
        <PriceText tier={tier} />
        <span className="text-sm font-medium text-slate-400">/month</span>
      </div>

      <ul className="space-y-4 mb-8 flex-1">
        {features.map((feature, idx) => (
          <li key={idx} className="flex items-start gap-3 text-sm text-slate-300">
            <svg
              className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
            </svg>
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <button
        type="button"
        className={`w-full py-3 px-6 text-sm font-semibold rounded-xl transition-all duration-300 cursor-pointer ${
          isPopular
            ? "bg-white text-slate-950 hover:bg-slate-100 shadow-lg shadow-white/10"
            : "bg-slate-800 text-white hover:bg-slate-700 border border-slate-700 hover:border-slate-600"
        }`}
      >
        {ctaText}
      </button>
    </div>
  );
});

PricingCard.displayName = "PricingCard";

export function Pricing() {
  return (
    <PricingProvider>
      <section id="pricing" className="py-24 md:py-32 relative bg-radial-gradient-purple">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-extrabold mb-4 font-display">
              Simple, <span className="text-gradient">Transparent</span> Pricing
            </h2>
            <p className="text-lg text-slate-400">
              Scale your data operations efficiently. Choose the plan that fits your growth stage.
            </p>
          </div>

          <PricingControls />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
            <PricingCard
              name="Starter"
              tier="starter"
              description="Essential workflows for developers and small automation projects."
              features={[
                "5 active data pipelines",
                "10,000 runs per month",
                "Real-time analytics (1h window)",
                "Standard webhooks & integrations",
                "Community support",
              ]}
              ctaText="Start Free Trial"
            />
            <PricingCard
              name="Pro"
              tier="pro"
              description="Robust analytics and high-volume automated transformations."
              features={[
                "Unlimited data pipelines",
                "250,000 runs per month",
                "Real-time analytics (30-day window)",
                "Advanced secure API webhooks",
                "Predictive forecasting module",
                "Priority 24/7 support",
              ]}
              ctaText="Upgrade to Pro"
              isPopular
            />
            <PricingCard
              name="Enterprise"
              tier="enterprise"
              description="Dedicated performance, infinite scalability, and SLA guarantees."
              features={[
                "Infinite workflow runs & storage",
                "Isolated dedicated compute nodes",
                "Multi-tenant workspace control",
                "SSO, SAML & custom integrations",
                "Dedicated solutions engineer",
                "Custom uptime SLAs (99.99%)",
              ]}
              ctaText="Contact Enterprise"
            />
          </div>
        </div>
      </section>
    </PricingProvider>
  );
}
