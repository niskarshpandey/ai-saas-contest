"use client";

import React from "react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 border-t border-slate-900 py-16 md:py-24 mt-auto">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 mb-16">
        {/* Brand Block */}
        <div className="md:col-span-4 flex flex-col items-start gap-4">
          <a href="#" className="flex items-center gap-2.5">
            <div className="w-8.5 h-8.5 rounded-xl bg-linear-to-tr from-brand-purple to-brand-cyan flex items-center justify-center">
              <svg className="w-4.5 h-4.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <span className="text-lg font-black text-white font-display">
              OmniFlow<span className="text-brand-purple">.</span>
            </span>
          </a>
          <p className="text-sm text-slate-400 leading-relaxed max-w-sm mt-2">
            The next-generation data orchestration platform powered by autonomous AI. Automate your pipelines with sub-second latency.
          </p>
          {/* Status Indicator */}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 border border-slate-850/80 text-[10px] font-bold text-emerald-400 mt-4">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            ALL SYSTEMS OPERATIONAL
          </div>
        </div>

        {/* Links Blocks */}
        <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-8">
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-5">Product</h4>
            <ul className="space-y-3.5">
              <li>
                <a href="#features" className="text-sm text-slate-400 hover:text-white transition-colors">
                  Features
                </a>
              </li>
              <li>
                <a href="#pricing" className="text-sm text-slate-400 hover:text-white transition-colors">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-slate-400 hover:text-white transition-colors flex items-center gap-1.5">
                  Changelog
                  <span className="px-1.5 py-0.5 rounded-md bg-brand-purple/10 text-brand-purple text-[9px] font-extrabold border border-brand-purple/20">
                    New
                  </span>
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-slate-400 hover:text-white transition-colors">
                  Documentation
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-5">Resources</h4>
            <ul className="space-y-3.5">
              <li>
                <a href="#" className="text-sm text-slate-400 hover:text-white transition-colors">
                  Community Hub
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-slate-400 hover:text-white transition-colors">
                  Guides & Tutorials
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-slate-400 hover:text-white transition-colors">
                  System Status
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-slate-400 hover:text-white transition-colors">
                  Open Source Core
                </a>
              </li>
            </ul>
          </div>

          <div className="col-span-2 sm:col-span-1">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-5">Company</h4>
            <ul className="space-y-3.5">
              <li>
                <a href="#" className="text-sm text-slate-400 hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-slate-400 hover:text-white transition-colors">
                  Contact Sales
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-slate-400 hover:text-white transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-slate-400 hover:text-white transition-colors">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Footer Copyright Bottom */}
      <div className="max-w-7xl mx-auto px-6 border-t border-slate-900 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-medium">
        <span>&copy; {currentYear} OmniFlow AI Inc. All rights reserved.</span>
        <div className="flex gap-6">
          <a href="#" className="hover:text-slate-300 transition-colors">
            GitHub
          </a>
          <a href="#" className="hover:text-slate-300 transition-colors">
            Twitter (X)
          </a>
          <a href="#" className="hover:text-slate-300 transition-colors">
            Discord
          </a>
        </div>
      </div>
    </footer>
  );
}
