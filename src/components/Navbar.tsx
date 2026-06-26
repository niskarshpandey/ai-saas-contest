"use client";

import React, { useState } from "react";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full glass-panel border-b border-slate-900/60 bg-slate-950/70 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-linear-to-tr from-brand-purple to-brand-cyan flex items-center justify-center shadow-lg shadow-brand-purple/20 transition-transform duration-300 group-hover:scale-105">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <span className="text-xl font-black text-white font-display">
            OmniFlow<span className="text-brand-purple">.</span>
          </span>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-sm font-semibold text-slate-400 hover:text-white transition-colors duration-200">
            Features
          </a>
          <a href="#pricing" className="text-sm font-semibold text-slate-400 hover:text-white transition-colors duration-200">
            Pricing
          </a>
          <a href="#testimonials" className="text-sm font-semibold text-slate-400 hover:text-white transition-colors duration-200">
            Testimonials
          </a>
        </nav>

        {/* CTA Button */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href="#pricing"
            className="px-5 py-2.5 text-sm font-semibold text-white bg-linear-to-r from-brand-purple to-brand-indigo rounded-xl shadow-md shadow-brand-purple/10 hover:shadow-brand-purple/25 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 cursor-pointer"
          >
            Start Free Trial
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-slate-400 hover:text-white transition-colors cursor-pointer"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      <div
        className={`md:hidden absolute top-20 left-0 w-full bg-slate-950/95 border-b border-slate-900/80 backdrop-blur-xl transition-all duration-300 ease-in-out overflow-hidden z-40 ${
          mobileMenuOpen ? "max-h-[300px] opacity-100 border-t border-slate-900" : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col p-6 gap-6">
          <a
            href="#features"
            onClick={() => setMobileMenuOpen(false)}
            className="text-base font-semibold text-slate-400 hover:text-white transition-colors duration-200"
          >
            Features
          </a>
          <a
            href="#pricing"
            onClick={() => setMobileMenuOpen(false)}
            className="text-base font-semibold text-slate-400 hover:text-white transition-colors duration-200"
          >
            Pricing
          </a>
          <a
            href="#testimonials"
            onClick={() => setMobileMenuOpen(false)}
            className="text-base font-semibold text-slate-400 hover:text-white transition-colors duration-200"
          >
            Testimonials
          </a>
          <a
            href="#pricing"
            onClick={() => setMobileMenuOpen(false)}
            className="w-full text-center py-3 text-sm font-semibold text-white bg-linear-to-r from-brand-purple to-brand-indigo rounded-xl shadow-lg cursor-pointer"
          >
            Start Free Trial
          </a>
        </div>
      </div>
    </header>
  );
}
