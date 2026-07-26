import React from 'react';
import { Sparkles, ArrowRight, ShieldCheck, Zap, Globe, Users } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroProps {
  onGetStarted: () => void;
  onExploreFeatures: () => void;
}

export default function Hero({ onGetStarted, onExploreFeatures }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-radial from-slate-50 via-white to-blue-50/30 py-20 lg:py-28" id="home">
      {/* Visual Backdrop Accents */}
      <div className="absolute top-1/4 left-10 w-72 h-72 rounded-full bg-blue-200/20 blur-3xl mix-blend-multiply filter animate-pulse" />
      <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-emerald-200/20 blur-3xl mix-blend-multiply filter animate-pulse" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Text Core Content Column */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-6 text-left">
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 border border-blue-200 text-blue-700 rounded-full text-xs font-semibold uppercase tracking-wider"
            >
              <Sparkles className="w-3.5 h-3.5 text-blue-600 animate-spin" />
              Empowering Global Non-Profits
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-800 tracking-tight leading-none"
            >
              Empowering NGOs Through <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-emerald-500">Artificial Intelligence</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg text-slate-600 max-w-xl leading-relaxed"
            >
              Helping non-profit organizations save time, raise funds, create campaigns, and maximize social impact using AI-powered automation and smart analytics.
            </motion.p>

            {/* CTA action buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center gap-4 pt-2 w-full sm:w-auto"
            >
              <button
                onClick={onGetStarted}
                id="hero-cta-get-started"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-base font-semibold text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 shadow-lg shadow-blue-200 cursor-pointer hover:-translate-y-0.5 transition-all duration-200"
              >
                Get Started
                <ArrowRight className="w-5 h-5" />
              </button>
              
              <button
                onClick={onExploreFeatures}
                id="hero-cta-explore"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-base font-semibold text-slate-600 bg-white border border-slate-200 hover:bg-slate-50 hover:text-blue-600 cursor-pointer transition-all duration-200"
              >
                Explore Features
              </button>
            </motion.div>

            {/* Quick trust metrics */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="grid grid-cols-3 gap-6 pt-8 border-t border-slate-200 w-full"
            >
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-blue-600 font-mono">1,240+</span>
                <span className="text-xs text-slate-400">NGOs Enabled</span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-emerald-500 font-mono">85%</span>
                <span className="text-xs text-slate-400">Time Saved</span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-slate-800 font-mono">$12.4M</span>
                <span className="text-xs text-slate-400">Funds Secured</span>
              </div>
            </motion.div>
          </div>

          {/* Interactive Core Graphic Column */}
          <div className="lg:col-span-5 relative w-full flex justify-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative w-full max-w-md bg-white rounded-3xl border border-slate-200 p-6 shadow-2xl shadow-slate-200/50 overflow-hidden"
            >
              {/* Modern Graphic Dashboard Representation representing NGOAI */}
              <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-slate-200" />
                  <div className="w-3 h-3 rounded-full bg-slate-300" />
                  <div className="w-3 h-3 rounded-full bg-blue-500 animate-pulse" />
                </div>
                <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider flex items-center gap-1">
                  <Zap className="w-3 h-3 text-amber-500 animate-bounce" /> LIVE AI STATUS
                </div>
              </div>

              {/* Status block simulation in hero widget */}
              <div className="space-y-4">
                <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 flex items-start gap-3">
                  <Globe className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <div className="text-left">
                    <div className="text-xs font-semibold text-slate-800">Smart Campaign Synthesizer</div>
                    <div className="text-[11px] text-slate-500">Drafting ecological climate advocacy strategy...</div>
                  </div>
                </div>

                <div className="p-3.5 bg-blue-50/50 rounded-2xl border border-blue-100 flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                  <div className="text-left">
                    <div className="text-xs font-semibold text-blue-800">Proposal Scannability Optimizer</div>
                    <div className="text-[11px] text-blue-600">Grant structure matches strict Gates Trust criteria.</div>
                  </div>
                </div>

                <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 flex items-start gap-3">
                  <Users className="w-5 h-5 text-slate-600 shrink-0 mt-0.5" />
                  <div className="text-left">
                    <div className="text-xs font-semibold text-slate-800">Donor Communications Engine</div>
                    <div className="text-[11px] text-slate-500">Appeal templates loaded & configured in 18 languages.</div>
                  </div>
                </div>
              </div>

              {/* Graphical overlay elements */}
              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest font-mono">NGOAI Core V3</span>
                <span className="inline-flex px-2 py-0.5 rounded text-[10px] font-mono font-medium bg-emerald-100 text-emerald-800">
                  99.9% Efficiency Rate
                </span>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
