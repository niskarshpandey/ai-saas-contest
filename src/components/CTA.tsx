"use client";

import React, { useState } from "react";

export function CTA() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      setEmail("");
    }
  };

  return (
    <section id="cta" className="py-24 md:py-32 relative bg-slate-950 overflow-hidden">
      {/* Dynamic background lights */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-purple/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <div className="relative glass-panel rounded-3xl p-8 md:p-16 border border-slate-800/90 text-center overflow-hidden">
          {/* Inner radial gradient glow */}
          <div className="absolute inset-0 bg-radial-glow opacity-30 pointer-events-none" />

          <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-purple bg-brand-purple/10 px-3 py-1 rounded-full border border-brand-purple/20 mb-6 font-mono">
              Get Started Today
            </span>

            <h2 className="text-4xl md:text-5xl font-extrabold mb-4 font-display text-white">
              Ready to Supercharge Your <span className="text-gradient">Data Flows</span>?
            </h2>

            <p className="text-slate-300 text-base md:text-lg mb-10 leading-relaxed max-w-xl">
              Join thousands of data teams automating their pipelines. Get started with a 14-day free trial. Setup takes under 3 minutes.
            </p>

            {submitted ? (
              <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-2xl p-6 max-w-md w-full animate-fade-in">
                <p className="text-emerald-400 font-bold text-sm mb-1 flex items-center justify-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                  </svg>
                  Demo Registered Successfully!
                </p>
                <p className="text-slate-400 text-xs font-medium">
                  We sent an invitation link to your inbox. Check it to start your workspace.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-stretch gap-3 w-full max-w-md">
                <input
                  type="email"
                  required
                  placeholder="Enter your enterprise email..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 px-5 py-4 bg-slate-950/80 border border-slate-800 rounded-xl text-sm font-medium text-white placeholder-slate-500 focus:outline-hidden focus:border-brand-purple focus:ring-1 focus:ring-brand-purple transition-all duration-200"
                />
                <button
                  type="submit"
                  className="px-6 py-4 text-sm font-semibold text-white bg-linear-to-r from-brand-purple to-brand-indigo rounded-xl shadow-lg hover:shadow-brand-purple/20 transition-all duration-250 cursor-pointer text-center whitespace-nowrap"
                >
                  Start Free Trial
                </button>
              </form>
            )}

            <div className="mt-8 flex flex-col sm:flex-row gap-x-6 gap-y-2 items-center text-xs text-slate-500 font-semibold">
              <span className="flex items-center gap-1.5">
                <svg className="w-4 h-4 text-brand-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                No credit card required
              </span>
              <span className="hidden sm:inline text-slate-800">•</span>
              <span className="flex items-center gap-1.5">
                <svg className="w-4 h-4 text-brand-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                14-day full platform access
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
