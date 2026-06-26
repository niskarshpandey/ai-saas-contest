"use client";

import React from "react";

interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  company: string;
  avatarUrl: string;
}

export function Testimonials() {
  const stats = [
    { value: "10K+", label: "Active Enterprises", desc: "Trusting our platform daily" },
    { value: "99.99%", label: "System Uptime", desc: "Backed by enterprise SLAs" },
    { value: "500M+", label: "Workflows Executed", desc: "With sub-millisecond lag" },
  ];

  const testimonialsList: TestimonialItem[] = [
    {
      quote:
        "OmniFlow transformed our database integrations. Pipelines that used to take days to build now run autonomously in seconds. The cost savings were immediate.",
      author: "Sarah Jenkins",
      role: "VP of Engineering",
      company: "CloudScale Inc.",
      avatarUrl: "SJ",
    },
    {
      quote:
        "The security guarantees are stellar. End-to-end webhook validation and auto-rotated keys gave our compliance team peace of mind from day one.",
      author: "Marcus Thorne",
      role: "Head of Security",
      company: "StripeX Labs",
      avatarUrl: "MT",
    },
    {
      quote:
        "Predictive forecasting allowed us to preempt cluster load spikes during black friday. It literally saved us millions in potential downtime costs.",
      author: "Elena Rostova",
      role: "Director of Data Operations",
      company: "VeloRetail",
      avatarUrl: "ER",
    },
  ];

  return (
    <section id="testimonials" className="py-24 md:py-32 relative bg-slate-950">
      {/* Glow backgrounds */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-indigo/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Company Logos bar */}
        <div className="border-y border-slate-900 py-10 mb-24">
          <p className="text-center text-xs font-bold uppercase tracking-widest text-slate-500 mb-8">
            TRUSTED BY INDUSTRY LEADERS WORLDWIDE
          </p>
          <div className="flex flex-wrap items-center justify-center gap-12 md:gap-20 opacity-40 grayscale contrast-200">
            {/* Acme Corp Logo */}
            <svg className="h-6 text-white" viewBox="0 0 120 24" fill="currentColor">
              <path d="M12 2L2 22h20L12 2zm0 4l6.5 13H5.5L12 6z" />
              <text x="32" y="18" className="font-bold tracking-wider text-sm">ACME CORP</text>
            </svg>
            {/* GlobalTech Logo */}
            <svg className="h-6 text-white" viewBox="0 0 120 24" fill="currentColor">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2.5" fill="none" />
              <path d="M12 2v20M2 12h20" />
              <text x="32" y="18" className="font-bold tracking-wider text-sm">GLOBETECH</text>
            </svg>
            {/* Initech Logo */}
            <svg className="h-6 text-white" viewBox="0 0 120 24" fill="currentColor">
              <rect x="2" y="2" width="20" height="20" rx="3" stroke="currentColor" strokeWidth="2.5" fill="none" />
              <path d="M7 7h10M7 12h10M7 17h6" />
              <text x="32" y="18" className="font-bold tracking-wider text-sm">INITECH</text>
            </svg>
            {/* Umbrella Corp */}
            <svg className="h-6 text-white" viewBox="0 0 120 24" fill="currentColor">
              <path d="M12 2a10 10 0 100 20 10 10 0 000-20zm0 18a8 8 0 110-16 8 8 0 010 16z" />
              <circle cx="12" cy="12" r="4" />
              <text x="32" y="18" className="font-bold tracking-wider text-sm">UMBRELLA</text>
            </svg>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24 max-w-5xl mx-auto">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="text-center p-8 rounded-3xl bg-slate-900/20 border border-slate-900/60 backdrop-blur-xs flex flex-col items-center"
            >
              <span className="text-5xl md:text-6xl font-black text-gradient mb-3 font-display">
                {stat.value}
              </span>
              <span className="text-sm font-bold text-white mb-1">{stat.label}</span>
              <span className="text-xs text-slate-500 font-medium">{stat.desc}</span>
            </div>
          ))}
        </div>

        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4 font-display">
            Loved by <span className="text-gradient-purple-cyan">Data Engineers</span>
          </h2>
          <p className="text-lg text-slate-400">
            Hear from operations leaders who automated their pipeline infrastructure using OmniFlow.
          </p>
        </div>

        {/* Testimonials Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonialsList.map((test, idx) => (
            <div
              key={idx}
              className="flex flex-col justify-between p-8 rounded-3xl bg-slate-900/40 border border-slate-800/80 hover:border-slate-700/60 backdrop-blur-md transition-all duration-300"
            >
              <div className="mb-8">
                {/* Rating Stars */}
                <div className="flex gap-1 mb-6 text-brand-purple">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-slate-300 text-sm leading-relaxed italic">
                  &ldquo;{test.quote}&rdquo;
                </p>
              </div>

              <div className="flex items-center gap-3.5 pt-4 border-t border-slate-900/60">
                <div className="w-10 h-10 rounded-full bg-linear-to-tr from-brand-purple/20 to-brand-indigo/20 border border-brand-purple/30 flex items-center justify-center text-brand-purple font-bold text-xs font-mono">
                  {test.avatarUrl}
                </div>
                <div>
                  <span className="block text-sm font-bold text-white">{test.author}</span>
                  <span className="block text-[11px] text-slate-500 font-semibold uppercase">
                    {test.role}, <span className="text-brand-cyan">{test.company}</span>
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
