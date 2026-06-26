"use client";

import React, { useState } from "react";

interface FeatureItem {
  id: number;
  title: string;
  badge: string;
  description: string;
  icon: React.ReactNode;
  mockup: React.ReactNode;
}

export function Features() {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const featuresList: FeatureItem[] = [
    {
      id: 0,
      title: "Smart AI Automation",
      badge: "Autonomous Agents",
      description:
        "Orchestrate complex pipelines that autonomously learn from data schemas, map API fields, and recover from failures without human intervention.",
      icon: (
        <svg className="w-6 h-6 text-brand-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.5"
            d="M9.813 15.904L9 21l8.904-4.813L21 9l-8.904 4.813L9 15.904z"
          />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 21h6M12 17v4" />
        </svg>
      ),
      mockup: (
        <div className="relative w-full h-full flex items-center justify-center bg-slate-950/80 rounded-2xl border border-slate-800/60 p-6 overflow-hidden min-h-[220px]">
          {/* AI node animation */}
          <svg className="w-full max-w-[280px] h-[160px]" viewBox="0 0 200 120">
            {/* Connection lines */}
            <path d="M20,60 L70,60" stroke="#334155" strokeWidth="2" />
            <path d="M70,60 L130,30" stroke="#334155" strokeWidth="2" />
            <path d="M70,60 L130,90" stroke="#334155" strokeWidth="2" />
            <path d="M130,30 L180,60" stroke="#334155" strokeWidth="2" />
            <path d="M130,90 L180,60" stroke="#334155" strokeWidth="2" />
            
            {/* Pulsing signal flows */}
            <path d="M20,60 L70,60" stroke="url(#cyanGlow)" strokeWidth="2" className="animate-dash-flow" />
            <path d="M70,60 L130,30" stroke="url(#purpleGlow)" strokeWidth="2" className="animate-dash-flow" />
            <path d="M70,60 L130,90" stroke="url(#purpleGlow)" strokeWidth="2" className="animate-dash-flow" />

            {/* Nodes */}
            <circle cx="20" cy="60" r="6" fill="#06b6d4" />
            <circle cx="70" cy="60" r="10" fill="#a855f7" className="animate-pulse" />
            <circle cx="130" cy="30" r="6" fill="#6366f1" />
            <circle cx="130" cy="90" r="6" fill="#6366f1" />
            <circle cx="180" cy="60" r="6" fill="#10b981" />

            <defs>
              <linearGradient id="cyanGlow" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#06b6d4" />
              </linearGradient>
              <linearGradient id="purpleGlow" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#a855f7" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#a855f7" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute bottom-3 right-3 text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
            Pipeline Active
          </div>
        </div>
      ),
    },
    {
      id: 1,
      title: "Real-time Analytics",
      badge: "Sub-Second Ingestion",
      description:
        "Process streams at scale. Monitor performance metrics, API endpoints latency, and throughput in high fidelity with custom dashboard filters.",
      icon: (
        <svg className="w-6 h-6 text-brand-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.5"
            d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
          />
        </svg>
      ),
      mockup: (
        <div className="relative w-full h-full flex flex-col justify-between bg-slate-950/80 rounded-2xl border border-slate-800/60 p-5 overflow-hidden min-h-[220px]">
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
            <span className="text-xs font-semibold text-slate-300">Throughput (Ops/sec)</span>
            <span className="flex items-center gap-1.5 text-[10px] font-bold text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              LIVE
            </span>
          </div>
          {/* Animated line chart */}
          <div className="flex-1 flex items-end gap-1.5 h-[100px] mt-4">
            <div className="w-full bg-slate-800 rounded-sm h-[30%] animate-pulse" />
            <div className="w-full bg-slate-800 rounded-sm h-[55%]" />
            <div className="w-full bg-slate-800 rounded-sm h-[40%]" />
            <div className="w-full bg-linear-to-t from-brand-cyan/20 to-brand-cyan rounded-sm h-[75%] transition-all duration-500" />
            <div className="w-full bg-slate-800 rounded-sm h-[65%]" />
            <div className="w-full bg-slate-800 rounded-sm h-[85%] animate-pulse" />
            <div className="w-full bg-linear-to-t from-brand-purple/20 to-brand-purple rounded-sm h-[95%]" />
          </div>
        </div>
      ),
    },
    {
      id: 2,
      title: "Secure API Integrations",
      badge: "End-to-End Cryptography",
      description:
        "Securely pipe data anywhere with AES-256 webhook encryptions, auto-rotated tokens, and enterprise firewall integration.",
      icon: (
        <svg className="w-6 h-6 text-brand-indigo" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.5"
            d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
          />
        </svg>
      ),
      mockup: (
        <div className="relative w-full h-full flex flex-col bg-slate-950/80 rounded-2xl border border-slate-800/60 p-4 font-mono text-[10px] text-slate-400 overflow-hidden min-h-[220px]">
          <div className="flex items-center justify-between bg-slate-900/60 px-3 py-1.5 rounded-t-lg border-b border-slate-800/80 -mx-4 -mt-4 mb-3">
            <span className="text-slate-500 font-semibold">POST /v1/webhook</span>
            <div className="flex gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
            </div>
          </div>
          <div className="space-y-1">
            <div>
              <span className="text-purple-400">headers</span>: &#123;
            </div>
            <div className="pl-4">
              <span className="text-cyan-400">&quot;Authorization&quot;</span>:{" "}
              <span className="text-emerald-400">&quot;Bearer omni_live_****f12c&quot;</span>,
            </div>
            <div className="pl-4">
              <span className="text-cyan-400">&quot;Signature&quot;</span>:{" "}
              <span className="text-emerald-400">&quot;sha256=a5b99a...&quot;</span>
            </div>
            <div>&#125;,</div>
            <div>
              <span className="text-purple-400">payload</span>: &#123; <span className="text-amber-400">status: &quot;success&quot;</span> &#125;
            </div>
          </div>
          <div className="absolute bottom-3 right-3 flex items-center gap-1 bg-indigo-500/10 border border-indigo-500/20 px-2 py-0.5 rounded text-indigo-400 font-sans font-bold">
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            AES-256 Secured
          </div>
        </div>
      ),
    },
    {
      id: 3,
      title: "Predictive Forecasting",
      badge: "Deep Learning Insights",
      description:
        "Leverage embedded ML classifiers to forecast system loads, data patterns, and prevent bottlenecks before they disrupt workflows.",
      icon: (
        <svg className="w-6 h-6 text-brand-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.5"
            d="M13 10V3L4 14h7v7l9-11h-7z"
          />
        </svg>
      ),
      mockup: (
        <div className="relative w-full h-full flex flex-col justify-between bg-slate-950/80 rounded-2xl border border-slate-800/60 p-5 overflow-hidden min-h-[220px]">
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
            <span className="text-xs font-semibold text-slate-300">Anomalous Peak Prediction</span>
            <span className="text-[10px] font-bold text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/20">
              Confidence: 98.4%
            </span>
          </div>
          {/* Graph showing forecasting line */}
          <div className="flex-1 relative h-[90px] mt-4">
            <svg className="w-full h-full" viewBox="0 0 200 80">
              {/* Grid lines */}
              <line x1="0" y1="20" x2="200" y2="20" stroke="#1e293b" strokeDasharray="2 2" />
              <line x1="0" y1="50" x2="200" y2="50" stroke="#1e293b" strokeDasharray="2 2" />
              
              {/* Actual history */}
              <path
                d="M 0 60 Q 20 45 40 55 T 80 30 T 120 45"
                fill="none"
                stroke="#6366f1"
                strokeWidth="3"
              />
              {/* Prediction */}
              <path
                d="M 120 45 Q 140 30 160 15 T 200 10"
                fill="none"
                stroke="#a855f7"
                strokeWidth="3"
                strokeDasharray="4 3"
              />
              
              {/* Forecast indicator */}
              <circle cx="160" cy="22" r="4" fill="#a855f7" className="animate-ping" />
              <circle cx="160" cy="22" r="3" fill="#a855f7" />
            </svg>
          </div>
        </div>
      ),
    },
  ];

  // Helper variables for row-based layout (Bento Grid)
  const isRow1Active = activeIndex === 0 || activeIndex === 1;
  const isRow2Active = activeIndex === 2 || activeIndex === 3;

  return (
    <section id="features" className="py-24 md:py-32 relative overflow-hidden bg-slate-950">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-brand-purple/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-brand-cyan/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-purple bg-brand-purple/10 px-3 py-1 rounded-full border border-brand-purple/20 font-mono">
            Platform Capabilities
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold mt-4 mb-4 font-display">
            Engineered for <span className="text-gradient">Critical Data Ops</span>
          </h2>
          <p className="text-lg text-slate-400">
            Supercharge your workflow efficiency. Our system combines speed, automation, security, and foresight.
          </p>
        </div>

        {/* ========================================================================= */}
        {/* DESKTOP BENTO GRID                                                        */}
        {/* ========================================================================= */}
        <div className="hidden md:flex flex-col gap-6 h-[650px] max-w-6xl mx-auto">
          {/* Row 1 */}
          <div
            className="flex gap-6 transition-all duration-350 ease-in-out"
            style={{ flex: isRow1Active ? 1.5 : 1 }}
          >
            {featuresList.slice(0, 2).map((item) => (
              <div
                key={item.id}
                onMouseEnter={() => setActiveIndex(item.id)}
                className={`relative flex flex-col justify-between p-8 rounded-3xl border transition-all duration-350 ease-in-out overflow-hidden cursor-pointer group ${
                  activeIndex === item.id
                    ? "bg-slate-900/80 border-slate-700 shadow-[0_10px_40px_-10px_rgba(168,85,247,0.15)]"
                    : "bg-slate-900/40 border-slate-800/80 hover:border-slate-800"
                }`}
                style={{ flex: activeIndex === item.id ? 1.8 : 1 }}
              >
                {/* Glowing effect inside active card */}
                {activeIndex === item.id && (
                  <div className="absolute top-0 right-0 w-64 h-64 bg-radial-gradient-purple opacity-40 pointer-events-none" />
                )}

                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-slate-900/80 border border-slate-850">
                      {item.icon}
                    </div>
                    <span className="text-[10px] font-bold tracking-wider text-slate-400 bg-slate-800/40 px-2 py-0.5 rounded border border-slate-800 font-mono">
                      {item.badge}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2 font-display">{item.title}</h3>
                    <p
                      className={`text-sm text-slate-400 leading-relaxed transition-opacity duration-300 ${
                        activeIndex === item.id ? "opacity-100" : "opacity-75"
                      }`}
                    >
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Animated Mockup Panel */}
                <div
                  className={`mt-6 w-full transform origin-bottom transition-all duration-350 ${
                    activeIndex === item.id ? "scale-100 opacity-100" : "scale-95 opacity-50 group-hover:opacity-70"
                  }`}
                >
                  {item.mockup}
                </div>
              </div>
            ))}
          </div>

          {/* Row 2 */}
          <div
            className="flex gap-6 transition-all duration-350 ease-in-out"
            style={{ flex: isRow2Active ? 1.5 : 1 }}
          >
            {featuresList.slice(2, 4).map((item) => (
              <div
                key={item.id}
                onMouseEnter={() => setActiveIndex(item.id)}
                className={`relative flex flex-col justify-between p-8 rounded-3xl border transition-all duration-350 ease-in-out overflow-hidden cursor-pointer group ${
                  activeIndex === item.id
                    ? "bg-slate-900/80 border-slate-700 shadow-[0_10px_40px_-10px_rgba(168,85,247,0.15)]"
                    : "bg-slate-900/40 border-slate-800/80 hover:border-slate-800"
                }`}
                style={{ flex: activeIndex === item.id ? 1.8 : 1 }}
              >
                {activeIndex === item.id && (
                  <div className="absolute top-0 right-0 w-64 h-64 bg-radial-gradient-purple opacity-40 pointer-events-none" />
                )}

                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-slate-900/80 border border-slate-850">
                      {item.icon}
                    </div>
                    <span className="text-[10px] font-bold tracking-wider text-slate-400 bg-slate-800/40 px-2 py-0.5 rounded border border-slate-800 font-mono">
                      {item.badge}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2 font-display">{item.title}</h3>
                    <p
                      className={`text-sm text-slate-400 leading-relaxed transition-opacity duration-300 ${
                        activeIndex === item.id ? "opacity-100" : "opacity-75"
                      }`}
                    >
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Animated Mockup Panel */}
                <div
                  className={`mt-6 w-full transform origin-bottom transition-all duration-350 ${
                    activeIndex === item.id ? "scale-100 opacity-100" : "scale-95 opacity-50 group-hover:opacity-70"
                  }`}
                >
                  {item.mockup}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ========================================================================= */}
        {/* MOBILE ACCORDION (Syncs activeIndex dynamically)                           */}
        {/* ========================================================================= */}
        <div className="flex md:hidden flex-col gap-4 max-w-md mx-auto">
          {featuresList.map((item) => {
            const isOpen = activeIndex === item.id;
            return (
              <div
                key={item.id}
                className={`border rounded-2xl overflow-hidden transition-all duration-300 ${
                  isOpen ? "bg-slate-900/80 border-slate-700 shadow-xl shadow-brand-purple/5" : "bg-slate-900/30 border-slate-850"
                }`}
              >
                {/* Accordion Trigger */}
                <button
                  type="button"
                  onClick={() => setActiveIndex(isOpen ? -1 : item.id)}
                  className="w-full flex items-center justify-between p-5 text-left cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-slate-950 border border-slate-800">{item.icon}</div>
                    <span className="font-bold text-white font-display">{item.title}</span>
                  </div>
                  <svg
                    className={`w-5 h-5 text-slate-400 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {/* Accordion Content */}
                <div
                  className="transition-all duration-300 ease-in-out overflow-hidden"
                  style={{
                    maxHeight: isOpen ? "420px" : "0px",
                    opacity: isOpen ? 1 : 0,
                  }}
                >
                  <div className="p-5 pt-0 border-t border-slate-850/60 bg-slate-900/20 space-y-4">
                    <span className="inline-block text-[10px] font-bold tracking-wider text-brand-purple bg-brand-purple/10 px-2.5 py-0.5 rounded border border-brand-purple/20 font-mono">
                      {item.badge}
                    </span>
                    <p className="text-sm text-slate-400 leading-relaxed">{item.description}</p>
                    <div className="pt-2">{item.mockup}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
