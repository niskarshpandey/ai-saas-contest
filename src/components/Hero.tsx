"use client";

import React from "react";

export function Hero() {
  return (
    <section className="relative min-h-[calc(100vh-80px)] flex items-center py-20 md:py-28 overflow-hidden bg-radial-glow">
      {/* Premium Background Glow Particles */}
      <div className="absolute inset-0 pointer-events-none -z-10">
        {/* Pulsing purple ambient glow */}
        <div
          className="absolute top-[15%] left-[5%] w-[350px] h-[350px] rounded-full bg-brand-purple/15 blur-[90px] animate-pulse-glow"
          style={{ animationDuration: "8s" }}
        />
        {/* Pulsing cyan ambient glow */}
        <div
          className="absolute bottom-[15%] right-[5%] w-[450px] h-[450px] rounded-full bg-brand-cyan/15 blur-[120px] animate-pulse-glow"
          style={{ animationDuration: "12s" }}
        />
        {/* Floating tiny particles using SVGs */}
        <svg className="absolute inset-0 w-full h-full opacity-30" xmlns="http://www.w3.org/2000/svg">
          <circle cx="15%" cy="25%" r="2" fill="#a855f7" className="animate-float" style={{ animationDelay: "0s" }} />
          <circle cx="85%" cy="30%" r="3" fill="#06b6d4" className="animate-float" style={{ animationDelay: "1.5s" }} />
          <circle cx="50%" cy="75%" r="2.5" fill="#6366f1" className="animate-float" style={{ animationDelay: "3s" }} />
          <circle cx="70%" cy="15%" r="1.5" fill="#a855f7" className="animate-float" style={{ animationDelay: "0.5s" }} />
          <circle cx="25%" cy="80%" r="3" fill="#06b6d4" className="animate-float" style={{ animationDelay: "2.2s" }} />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        {/* Left Side Info */}
        <div className="lg:col-span-6 flex flex-col items-start text-left max-w-2xl fade-in-load">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wider text-brand-cyan bg-brand-cyan/10 border border-brand-cyan/20 mb-6 font-mono">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            OMNIFLOW V2 IS NOW LIVE
          </span>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight text-white mb-6 font-display">
            Automate Your <span className="text-gradient">Data Pipeline</span> with AI
          </h1>

          <p className="text-lg md:text-xl text-slate-300 leading-relaxed mb-10">
            Seamlessly orchestrate complex workflows, transform streaming files, and generate predictive analytics
            with our ultra-secure, sub-second latency data platform.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
            <a
              href="#pricing"
              className="px-8 py-4 text-center text-sm font-semibold text-white bg-linear-to-r from-brand-purple to-brand-indigo rounded-xl shadow-xl shadow-brand-purple/20 hover:shadow-brand-purple/35 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 cursor-pointer"
            >
              Start Free Trial
            </a>
            <a
              href="#features"
              className="px-8 py-4 text-center text-sm font-semibold text-slate-300 hover:text-white bg-slate-900/60 hover:bg-slate-800/80 rounded-xl border border-slate-800 hover:border-slate-700/80 transition-all duration-200 cursor-pointer"
            >
              Explore Features
            </a>
          </div>

          {/* Mini Tech stack tags */}
          <div className="mt-12 flex flex-wrap gap-x-6 gap-y-3 items-center text-xs text-slate-500 font-semibold border-t border-slate-900 pt-6 w-full font-mono">
            <span>PLATFORM SECURITY</span>
            <span className="text-slate-700">•</span>
            <span>AES-256 ENCRYPTED</span>
            <span className="text-slate-700">•</span>
            <span>GDPR & SOC2 COMPLIANT</span>
          </div>
        </div>

        {/* Right Side Dashboard Mockup */}
        <div className="lg:col-span-6 w-full max-w-2xl mx-auto lg:mx-0 fade-in-load" style={{ animationDelay: "0.15s" }}>
          <div className="relative group">
            {/* Soft decorative shadow behind mockup */}
            <div className="absolute -inset-1 rounded-3xl bg-linear-to-r from-brand-purple to-brand-cyan opacity-20 blur-xl group-hover:opacity-30 transition-opacity duration-500 pointer-events-none" />

            <div className="relative glass-panel rounded-3xl overflow-hidden border border-slate-800/90 shadow-2xl bg-slate-950/90">
              {/* Browser Window Header */}
              <div className="flex items-center justify-between px-6 py-4 bg-slate-900/40 border-b border-slate-900/80">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                </div>
                <span className="text-[10px] font-semibold text-slate-500 tracking-wider font-mono select-none">
                  app.omniflow.ai/pipelines
                </span>
                <span className="w-10" /> {/* Spacing spacer */}
              </div>

              {/* Mockup Dashboard Content */}
              <div className="p-6 md:p-8 space-y-6">
                {/* Metrics header */}
                <div className="grid grid-cols-3 gap-4">
                  <div className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800/80">
                    <span className="block text-[10px] font-bold text-slate-500 uppercase mb-1 font-mono">Active Streams</span>
                    <span className="text-xl font-bold text-white font-mono tabular-nums">24/24</span>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800/80">
                    <span className="block text-[10px] font-bold text-slate-500 uppercase mb-1 font-mono">Inflow Speed</span>
                    <span className="text-xl font-bold text-brand-cyan font-mono tabular-nums">1.2 GB/s</span>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800/80">
                    <span className="block text-[10px] font-bold text-slate-500 uppercase mb-1 font-mono">CPU Load</span>
                    <span className="text-xl font-bold text-brand-purple font-mono tabular-nums">18.4%</span>
                  </div>
                </div>

                {/* Animated Flowchart Area */}
                <div className="relative p-6 rounded-2xl bg-slate-950 border border-slate-850/80 flex flex-col items-center justify-center min-h-[180px]">
                  <svg className="w-full max-w-[420px] h-[130px]" viewBox="0 0 300 100">
                    {/* Grid pattern background */}
                    <defs>
                      <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                        <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.02)" strokeWidth="1" />
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#grid)" />

                    {/* Connecting lines */}
                    <path d="M 40 50 L 140 50" stroke="#1f2937" strokeWidth="2" />
                    <path d="M 140 50 L 240 50" stroke="#1f2937" strokeWidth="2" />

                    {/* Active flowing gradient paths */}
                    <path d="M 40 50 L 140 50" stroke="url(#heroFlowCyan)" strokeWidth="2.5" className="animate-dash-flow" />
                    <path d="M 140 50 L 240 50" stroke="url(#heroFlowPurple)" strokeWidth="2.5" className="animate-dash-flow" />

                    {/* Left node (Data Sources) */}
                    <g transform="translate(40, 50)">
                      <circle cx="0" cy="0" r="14" fill="#090d16" stroke="#06b6d4" strokeWidth="2" />
                      {/* Database symbol */}
                      <path d="M-6 -4 A6 3 0 0 0 6 -4 M-6 -1 A6 3 0 0 0 6 -1 M-6 2 A6 3 0 0 0 6 2 M-6 -4 L-6 2 A6 3 0 0 0 6 2 L6 -4" stroke="#06b6d4" strokeWidth="1.5" fill="none" />
                    </g>
                    <text x="40" y="80" textAnchor="middle" fill="#94a3b8" fontSize="8" fontWeight="bold" fontFamily="sans-serif">
                      INGEST
                    </text>

                    {/* Center Node (AI Transformer) */}
                    <g transform="translate(140, 50)">
                      <circle cx="0" cy="0" r="18" fill="#090d16" stroke="#a855f7" strokeWidth="2" className="animate-pulse" />
                      {/* Sparkle/AI icon */}
                      <path d="M0 -8 L2 -2 L8 0 L2 2 L0 8 L-2 2 L-8 0 L-2 -2 Z" fill="#a855f7" />
                    </g>
                    <text x="140" y="85" textAnchor="middle" fill="#c084fc" fontSize="9" fontWeight="extrabold" fontFamily="sans-serif">
                      AI PROCESS
                    </text>

                    {/* Right Node (Destination Webhook/API) */}
                    <g transform="translate(240, 50)">
                      <circle cx="0" cy="0" r="14" fill="#090d16" stroke="#10b981" strokeWidth="2" />
                      {/* Checkmark symbol */}
                      <path d="M-4 0 L-1 3 L5 -3" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                    </g>
                    <text x="240" y="80" textAnchor="middle" fill="#94a3b8" fontSize="8" fontWeight="bold" fontFamily="sans-serif">
                      DELIVER
                    </text>

                    {/* Definitions */}
                    <defs>
                      <linearGradient id="heroFlowCyan" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.1" />
                        <stop offset="100%" stopColor="#06b6d4" />
                      </linearGradient>
                      <linearGradient id="heroFlowPurple" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#a855f7" stopOpacity="0.1" />
                        <stop offset="100%" stopColor="#a855f7" />
                      </linearGradient>
                    </defs>
                  </svg>

                  {/* Flow Speed Label Overlay */}
                  <div className="absolute top-2 right-2 text-[9px] font-mono text-slate-500 bg-slate-900/60 px-2 py-0.5 rounded border border-slate-850/80">
                    Latency: 4.8ms
                  </div>
                </div>

                {/* Status Bar */}
                <div className="flex items-center justify-between text-xs text-slate-400 bg-slate-900/30 px-4 py-3 rounded-xl border border-slate-900/80">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>Agent status: Idle, listening to events</span>
                  </div>
                  <span className="font-mono text-slate-500 text-[10px]">v2.4.1-stable</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
