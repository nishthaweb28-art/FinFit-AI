/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, ShieldCheck, Sparkles, Database, Layers, CheckCircle2, 
  HelpCircle, AlertCircle, Activity, ChevronRight, Cpu, Play, X,
  TrendingUp, BarChart3, FileText, Users, Landmark, Lock, RefreshCw, Check
} from 'lucide-react';

interface LandingPageProps {
  onStartWorkflow: () => void;
}

export default function LandingPage({ onStartWorkflow }: LandingPageProps) {
  const [demoState, setDemoState] = useState<'calculating' | 'completed'>('calculating');
  const [demoScore, setDemoScore] = useState<number>(0);
  const [demoStepText, setDemoStepText] = useState<string>('Syncing GSTIN tax registries...');
  const [isDemoModalOpen, setIsDemoModalOpen] = useState<boolean>(false);

  // Simulated live demo animation in the Hero Mockup
  useEffect(() => {
    let interval: NodeJS.Timeout;
    const steps = [
      'Establishing secure OAuth API handshake...',
      'Syncing GSTR-1 & GSTR-3B tax registries...',
      'Aggregating 24-month bank transaction logs...',
      'Validating UPI micro-transaction velocity...',
      'Parsing corporate records via MCA node...',
      'Calibrating multi-dimensional AI scoring engine...'
    ];
    
    let currentStepIdx = 0;
    
    const runDemoSequence = () => {
      setDemoState('calculating');
      setDemoScore(0);
      currentStepIdx = 0;
      setDemoStepText(steps[0]);

      // Change steps every 600ms
      const stepInterval = setInterval(() => {
        currentStepIdx++;
        if (currentStepIdx < steps.length) {
          setDemoStepText(steps[currentStepIdx]);
        } else {
          clearInterval(stepInterval);
          setDemoState('completed');
          
          // Animate score from 0 to 86
          let start = 0;
          const end = 86;
          const duration = 1200; // ms
          const stepTime = Math.abs(Math.floor(duration / end));
          
          const scoreTimer = setInterval(() => {
            start += 1;
            setDemoScore(start);
            if (start >= end) {
              clearInterval(scoreTimer);
            }
          }, stepTime);
        }
      }, 700);
    };

    runDemoSequence();

    // Repeat the sequence every 10 seconds for continuous live feel
    const mainLoop = setInterval(() => {
      runDemoSequence();
    }, 12000);

    return () => {
      clearInterval(mainLoop);
    };
  }, []);

  return (
    <div id="landing-page-root" className="min-h-screen bg-slate-50/50 text-slate-900 selection:bg-blue-100 selection:text-blue-900 scroll-smooth">
      
      {/* 1. Sticky Navigation Bar */}
      <header id="sticky-nav" className="sticky top-0 z-50 bg-white/70 backdrop-blur-md border-b border-slate-200/50 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 h-18 flex items-center justify-between">
          
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-blue-600 flex items-center justify-center text-white font-black text-lg shadow-md shadow-blue-500/20">
              F
            </div>
            <div className="flex flex-col">
              <span className="font-sans font-extrabold text-base tracking-tight text-slate-900 leading-tight">
                FinFit <span className="text-blue-600">AI</span>
              </span>
              <span className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-widest leading-none">
                Enterprise Underwriting
              </span>
            </div>
          </div>

          {/* Desktop Links */}
          <nav className="hidden md:flex items-center gap-8 text-xs font-bold text-slate-600">
            <a href="#features" className="hover:text-blue-600 transition">Features</a>
            <a href="#challenge" className="hover:text-blue-600 transition">The Challenge</a>
            <a href="#process" className="hover:text-blue-600 transition">How It Works</a>
            <a href="#why-finfit" className="hover:text-blue-600 transition">Why Us</a>
            <a href="#technology" className="hover:text-blue-600 transition">Technology</a>
          </nav>

          {/* Nav Right CTA */}
          <div className="flex items-center gap-3">
            <span className="hidden lg:inline-flex items-center gap-1 text-[10px] font-mono font-bold text-blue-700 bg-blue-50 border border-blue-100/60 px-2 py-1 rounded">
              IDBI Hackathon Track 3
            </span>
            <button
              onClick={onStartWorkflow}
              className="px-4.5 py-2.5 bg-blue-600 hover:bg-blue-500 hover:scale-[1.02] text-white font-bold text-xs rounded-xl shadow-md shadow-blue-500/10 transition duration-150 cursor-pointer"
            >
              Generate Health Card
            </button>
          </div>

        </div>
      </header>

      {/* 2. Hero Section */}
      <section id="hero" className="relative pt-12 pb-24 md:pt-20 md:pb-32 overflow-hidden bg-gradient-to-b from-white via-slate-50/20 to-slate-50">
        <div className="absolute top-0 right-0 h-150 w-150 bg-gradient-to-b from-blue-100/20 to-indigo-100/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 left-0 h-100 w-100 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Left Info */}
          <div className="lg:col-span-7 space-y-6 md:space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 border border-blue-100 rounded-full text-[10px] font-bold text-blue-700 uppercase tracking-wide font-mono">
              <Sparkles className="h-3 w-3 animate-pulse text-blue-600" />
              Cognitive Alternative Data Underwriting Engine
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-[54px] font-extrabold tracking-tight text-slate-900 leading-[1.08] font-sans">
              AI-Powered <span className="text-blue-600">Financial Health Cards</span> for Smarter MSME Lending
            </h1>

            <p className="text-sm md:text-base text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium">
              Transform alternate business data into explainable credit insights, empowering banks to assess New-to-Credit and New-to-Bank MSMEs with confidence.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button
                onClick={onStartWorkflow}
                className="w-full sm:w-auto px-6 py-3.5 bg-blue-600 hover:bg-blue-500 hover:scale-[1.03] text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 shadow-[0_8px_30px_rgb(37,99,235,0.2)] hover:shadow-[0_8px_30px_rgb(37,99,235,0.35)] transition-all duration-200 cursor-pointer"
              >
                Generate Financial Health Card
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                onClick={() => setIsDemoModalOpen(true)}
                className="w-full sm:w-auto px-6 py-3.5 bg-white hover:bg-slate-50 hover:scale-[1.02] text-slate-700 font-bold text-xs rounded-xl border border-slate-200/80 flex items-center justify-center gap-2 shadow-xs transition-all duration-200 cursor-pointer"
              >
                <Play className="h-3.5 w-3.5 text-blue-600 fill-blue-50" />
                Watch Demo
              </button>
            </div>

            {/* Quick stats / trust chips */}
            <div className="pt-6 border-t border-slate-200/40 grid grid-cols-3 gap-4 max-w-lg mx-auto lg:mx-0 text-center lg:text-left font-mono">
              <div>
                <p className="text-xl md:text-2xl font-black text-slate-900">100%</p>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Consent-Backed</p>
              </div>
              <div>
                <p className="text-xl md:text-2xl font-black text-slate-900">&lt; 3 mins</p>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Instant Scoring</p>
              </div>
              <div>
                <p className="text-xl md:text-2xl font-black text-indigo-600">Zero</p>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Collateral Barriers</p>
              </div>
            </div>
          </div>

          {/* Hero Right: Floating Interactive Animated Mockup */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="w-full max-w-sm bg-slate-950 text-white rounded-3xl border border-slate-800 shadow-[0_20px_50px_rgba(15,23,42,0.25)] overflow-hidden"
            >
              {/* Card top gradient line */}
              <div className="h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-emerald-500 w-full" />
              
              <div className="p-6.5 space-y-5">
                {/* Header inside mockup */}
                <div className="flex items-center justify-between pb-3.5 border-b border-slate-800/80">
                  <div className="flex items-center gap-2">
                    <div className="h-6.5 w-6.5 rounded-lg bg-blue-600 flex items-center justify-center text-[10px] font-black text-white">F</div>
                    <span className="text-[10px] font-mono tracking-wider text-slate-400 uppercase font-bold">FinFit Underwriting</span>
                  </div>
                  <span className="text-[9px] font-mono font-bold text-slate-400 bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                    REALTIME DEMO
                  </span>
                </div>

                {/* Animated calculating sequence / completed scorecard */}
                <div className="space-y-4">
                  <div className="bg-[#111625] rounded-2xl p-5 border border-slate-800/50 flex flex-col items-center justify-center text-center min-h-[140px] relative overflow-hidden">
                    
                    <AnimatePresence mode="wait">
                      {demoState === 'calculating' ? (
                        <motion.div
                          key="calculating"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="space-y-3.5 py-2"
                        >
                          {/* Pulsing visual */}
                          <div className="flex items-center justify-center">
                            <span className="relative flex h-10 w-10">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-500 opacity-75"></span>
                              <span className="relative inline-flex rounded-full h-10 w-10 bg-blue-600/20 border border-blue-500 flex items-center justify-center">
                                <Cpu className="h-5 w-5 text-blue-400 animate-spin" />
                              </span>
                            </span>
                          </div>
                          <div>
                            <span className="text-[10px] font-mono font-bold text-blue-400 uppercase tracking-widest block">Scoring In Progress</span>
                            <p className="text-xs text-slate-300 font-medium mt-1 leading-snug animate-pulse">
                              {demoStepText}
                            </p>
                          </div>
                        </motion.div>
                      ) : (
                        <motion.div
                          key="completed"
                          initial={{ scale: 0.95, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          className="w-full flex items-center justify-between gap-4 text-left"
                        >
                          <div className="space-y-2">
                            <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block">AI DIAGNOSTIC HEALTH</span>
                            <div className="flex items-baseline gap-1">
                              <span className="text-5xl font-black text-white">{demoScore}</span>
                              <span className="text-slate-400 text-lg font-bold">/100</span>
                            </div>
                            <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                              <span className="px-2 py-0.5 bg-emerald-950/80 border border-emerald-900/60 text-emerald-400 text-[9px] font-mono font-bold rounded-full">
                                LOW RISK ✓
                              </span>
                              <span className="px-2 py-0.5 bg-slate-900 border border-slate-800 text-slate-300 text-[9px] font-mono font-bold rounded-full">
                                Credit Ready
                              </span>
                            </div>
                          </div>

                          {/* Mini dynamic circle ring */}
                          <div className="h-20 w-20 flex items-center justify-center rounded-full bg-slate-900 border border-slate-800 relative">
                            <svg className="absolute inset-0 transform -rotate-90 w-full h-full" viewBox="0 0 100 100">
                              <circle cx="50" cy="50" r="42" stroke="#1e293b" strokeWidth="6" fill="transparent" />
                              <circle cx="50" cy="50" r="42" stroke="#10b981" strokeWidth="6" fill="transparent" strokeDasharray={2 * Math.PI * 42} strokeDashoffset={2 * Math.PI * 42 * (1 - 86 / 100)} />
                            </svg>
                            <span className="text-[10px] font-mono text-slate-400 font-bold">94% PROB</span>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                  </div>

                  {/* Core Dimensions list mockup */}
                  <div className="space-y-2.5">
                    <span className="text-[9px] font-mono font-bold text-slate-500 uppercase tracking-widest block">
                      Underwriting Parameters
                    </span>

                    <div className="space-y-2">
                      {/* Cash flow dimension */}
                      <div className="bg-slate-900/40 p-2.5 rounded-xl border border-slate-900 flex items-center justify-between gap-3 text-xs">
                        <div className="flex items-center gap-2">
                          <Activity className="h-3.5 w-3.5 text-blue-400" />
                          <span className="font-semibold text-slate-200 text-[11px]">Cash Flow Stability</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-16 bg-slate-800 h-1 rounded-full overflow-hidden">
                            <div className="bg-blue-500 h-full rounded-full transition-all duration-1000" style={{ width: demoState === 'completed' ? '88%' : '15%' }} />
                          </div>
                          <span className="font-mono text-[10px] text-slate-300 font-bold">{demoState === 'completed' ? '88/100' : '—'}</span>
                        </div>
                      </div>

                      {/* Compliance dimension */}
                      <div className="bg-slate-900/40 p-2.5 rounded-xl border border-slate-900 flex items-center justify-between gap-3 text-xs">
                        <div className="flex items-center gap-2">
                          <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                          <span className="font-semibold text-slate-200 text-[11px]">GSTR & MCA Compliance</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-16 bg-slate-800 h-1 rounded-full overflow-hidden">
                            <div className="bg-emerald-500 h-full rounded-full transition-all duration-1000" style={{ width: demoState === 'completed' ? '92%' : '15%' }} />
                          </div>
                          <span className="font-mono text-[10px] text-slate-300 font-bold">{demoState === 'completed' ? '92/100' : '—'}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* AI Recommendation Mockup */}
                  <div className="bg-slate-900 p-3 rounded-xl border border-slate-800/80 text-[11px]">
                    <span className="text-[8px] font-mono text-blue-400 uppercase font-bold tracking-wider block">AI Structured Recommendation</span>
                    <p className="font-bold text-white mt-0.5 leading-snug">
                      {demoState === 'completed' ? 'IDBI Quick Merchant Overdraft' : 'Awaiting diagnostic streams...'}
                    </p>
                    <p className="text-[10px] text-slate-400 leading-normal mt-1">
                      {demoState === 'completed' 
                        ? 'Interest Rate: 8.45% p.a. Pre-approved loan limit ₹45 Lakhs based on high GSTR ledger velocity.' 
                        : 'Simulating data ingestion. Full assessment takes less than 3 seconds.'}
                    </p>
                  </div>
                </div>

                <button
                  onClick={onStartWorkflow}
                  className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 shadow-md shadow-blue-500/10 cursor-pointer transition"
                >
                  Configure My Profile Now
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.div>
          </div>

        </div>
      </section>

      {/* 3. Problem Section */}
      <section id="challenge" className="py-20 md:py-28 bg-white border-y border-slate-200/50">
        <div className="max-w-7xl mx-auto px-6 space-y-16">
          
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-[10px] font-mono tracking-wider text-red-500 uppercase font-bold bg-red-50 border border-red-100 px-3 py-1 rounded-full">
              Lending Hurdles
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 font-sans">
              The Challenges in MSME Lending
            </h2>
            <p className="text-xs md:text-sm text-slate-500 leading-relaxed">
              Traditional underwriting processes rely on heavy collateral and historical balance sheets, cutting off millions of thriving yet formal-credit-deprived businesses.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Challenge 1 */}
            <div className="bg-slate-50 border border-slate-200/40 hover:border-red-200/50 rounded-2xl p-6.5 hover:shadow-lg hover:shadow-red-500/1 transition-all duration-300 space-y-4">
              <div className="h-10 w-10 rounded-xl bg-red-50 text-red-600 border border-red-100/50 flex items-center justify-center">
                <AlertCircle className="h-5 w-5" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-sm font-bold text-slate-800 font-sans tracking-tight">Credit Invisible Businesses</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Many MSMEs lack sufficient traditional credit history, leading to high rejection rates or predatory borrowing.
                </p>
              </div>
            </div>

            {/* Challenge 2 */}
            <div className="bg-slate-50 border border-slate-200/40 hover:border-red-200/50 rounded-2xl p-6.5 hover:shadow-lg hover:shadow-red-500/1 transition-all duration-300 space-y-4">
              <div className="h-10 w-10 rounded-xl bg-red-50 text-red-600 border border-red-100/50 flex items-center justify-center">
                <Database className="h-5 w-5" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-sm font-bold text-slate-800 font-sans tracking-tight">Fragmented Data</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Financial information exists across disconnected systems: GST, UPI transaction feeds, Account Aggregator networks, and EPFO.
                </p>
              </div>
            </div>

            {/* Challenge 3 */}
            <div className="bg-slate-50 border border-slate-200/40 hover:border-red-200/50 rounded-2xl p-6.5 hover:shadow-lg hover:shadow-red-500/1 transition-all duration-300 space-y-4">
              <div className="h-10 w-10 rounded-xl bg-red-50 text-red-600 border border-red-100/50 flex items-center justify-center">
                <Activity className="h-5 w-5" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-sm font-bold text-slate-800 font-sans tracking-tight">Manual Credit Assessment</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Loan officers spend significant time manually reviewing physical documents, checking ledgers, and assessing risks.
                </p>
              </div>
            </div>

            {/* Challenge 4 */}
            <div className="bg-slate-50 border border-slate-200/40 hover:border-red-200/50 rounded-2xl p-6.5 hover:shadow-lg hover:shadow-red-500/1 transition-all duration-300 space-y-4">
              <div className="h-10 w-10 rounded-xl bg-red-50 text-red-600 border border-red-100/50 flex items-center justify-center">
                <Layers className="h-5 w-5" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-sm font-bold text-slate-800 font-sans tracking-tight">Missed Opportunities</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Highly creditworthy, active businesses with high transactional cash flow are rejected due to incomplete assessments.
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 4. Solution Section */}
      <section id="solution" className="py-20 md:py-28 bg-[#fafafc] overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 space-y-16">
          
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-[10px] font-mono tracking-wider text-blue-600 uppercase font-bold bg-blue-50 border border-blue-100 px-3 py-1 rounded-full">
              Introducing FinFit AI
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 font-sans">
              Transforming MSME Credit Ingestion
            </h2>
            <p className="text-xs md:text-sm text-slate-500 leading-relaxed">
              We connect alternative operational data registries to produce an instant, multi-dimensional Credit Diagnostic Scorecard.
            </p>
          </div>

          {/* Solution Connected Steps Illustration */}
          <div className="relative grid grid-cols-1 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {/* Connection lines background */}
            <div className="hidden md:block absolute top-12 left-12 right-12 h-0.5 bg-gradient-to-r from-blue-200 via-indigo-200 to-emerald-200 z-0" />

            {/* Step 1 */}
            <div className="bg-white border border-slate-200/60 rounded-2xl p-6 relative z-10 text-center space-y-4 shadow-xs">
              <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 h-7 w-7 rounded-full bg-slate-900 text-white font-mono text-xs font-bold flex items-center justify-center">1</span>
              <div className="mx-auto h-12 w-12 rounded-xl bg-blue-50 text-blue-600 border border-blue-100/40 flex items-center justify-center">
                <Database className="h-6 w-6" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-400 uppercase font-mono tracking-wider">Step 1</h4>
                <h3 className="text-sm font-bold text-slate-900 mt-0.5">Business Data</h3>
                <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                  Seamless API consent integration with GSTIN, checking account logs, and payroll networks.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="bg-white border border-slate-200/60 rounded-2xl p-6 relative z-10 text-center space-y-4 shadow-xs">
              <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 h-7 w-7 rounded-full bg-slate-900 text-white font-mono text-xs font-bold flex items-center justify-center">2</span>
              <div className="mx-auto h-12 w-12 rounded-xl bg-indigo-50 text-indigo-600 border border-indigo-100/40 flex items-center justify-center animate-pulse">
                <Cpu className="h-6 w-6" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-400 uppercase font-mono tracking-wider">Step 2</h4>
                <h3 className="text-sm font-bold text-slate-900 mt-0.5">AI Analysis</h3>
                <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                  Gemini models analyze transaction velocity, tax compliance consistency, and ledger integrity.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="bg-white border border-slate-200/60 rounded-2xl p-6 relative z-10 text-center space-y-4 shadow-xs">
              <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 h-7 w-7 rounded-full bg-slate-900 text-white font-mono text-xs font-bold flex items-center justify-center">3</span>
              <div className="mx-auto h-12 w-12 rounded-xl bg-violet-50 text-violet-600 border border-violet-100/40 flex items-center justify-center">
                <Activity className="h-6 w-6" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-400 uppercase font-mono tracking-wider">Step 3</h4>
                <h3 className="text-sm font-bold text-slate-900 mt-0.5">Financial Health Card</h3>
                <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                  Generation of a multi-dimensional health scorecard with Explainable AI reasoning indicators.
                </p>
              </div>
            </div>

            {/* Step 4 */}
            <div className="bg-white border border-slate-200/60 rounded-2xl p-6 relative z-10 text-center space-y-4 shadow-xs">
              <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 h-7 w-7 rounded-full bg-slate-900 text-white font-mono text-xs font-bold flex items-center justify-center">4</span>
              <div className="mx-auto h-12 w-12 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-100/40 flex items-center justify-center">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-400 uppercase font-mono tracking-wider">Step 4</h4>
                <h3 className="text-sm font-bold text-slate-900 mt-0.5">Credit Recommendation</h3>
                <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                  Tailored credit facilities matched directly with low-risk repayment caps and rate discounts.
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 5. Key Features */}
      <section id="features" className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6 space-y-16">
          
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-[10px] font-mono tracking-wider text-blue-600 uppercase font-bold bg-blue-50 border border-blue-100 px-3 py-1 rounded-full">
              Platform Capabilities
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 font-sans">
              Designed for Enterprise Underwriting
            </h2>
            <p className="text-xs md:text-sm text-slate-500 leading-relaxed">
              Every card, reasoning factor, and stress-tested loan parameter traces back to transparent alternative data feeds.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Feature 1 */}
            <div className="bg-slate-50/50 border border-slate-200/50 hover:border-blue-500/20 hover:bg-white rounded-2xl p-6.5 hover:shadow-xl hover:shadow-blue-500/1 transition-all duration-300 space-y-4">
              <div className="h-10 w-10 rounded-xl bg-blue-50 text-blue-600 border border-blue-100/50 flex items-center justify-center">
                <Activity className="h-5 w-5" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-sm font-bold text-slate-800 font-sans tracking-tight">AI Financial Health Card</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Explainable multi-dimensional scoring across liquidity, cash flow stability, compliance, and growth capacity.
                </p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="bg-slate-50/50 border border-slate-200/50 hover:border-blue-500/20 hover:bg-white rounded-2xl p-6.5 hover:shadow-xl hover:shadow-blue-500/1 transition-all duration-300 space-y-4">
              <div className="h-10 w-10 rounded-xl bg-blue-50 text-blue-600 border border-blue-100/50 flex items-center justify-center">
                <Cpu className="h-5 w-5" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-sm font-bold text-slate-800 font-sans tracking-tight">Explainable AI</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Transparency first: every credit recommendation includes direct reasoning pointers and cryptographic source backings.
                </p>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="bg-slate-50/50 border border-slate-200/50 hover:border-blue-500/20 hover:bg-white rounded-2xl p-6.5 hover:shadow-xl hover:shadow-blue-500/1 transition-all duration-300 space-y-4">
              <div className="h-10 w-10 rounded-xl bg-blue-50 text-blue-600 border border-blue-100/50 flex items-center justify-center">
                <Database className="h-5 w-5" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-sm font-bold text-slate-800 font-sans tracking-tight">Alternate Data Ready</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Deeply configured to ingest GSTIN filings, UPI velocity data, Account Aggregator (AA) flows, and EPFO records.
                </p>
              </div>
            </div>

            {/* Feature 4 */}
            <div className="bg-slate-50/50 border border-slate-200/50 hover:border-blue-500/20 hover:bg-white rounded-2xl p-6.5 hover:shadow-xl hover:shadow-blue-500/1 transition-all duration-300 space-y-4">
              <div className="h-10 w-10 rounded-xl bg-blue-50 text-blue-600 border border-blue-100/50 flex items-center justify-center">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-sm font-bold text-slate-800 font-sans tracking-tight">Risk Intelligence</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Proactively flags financial friction points, tax file delays, and customer dependency exposure in real time.
                </p>
              </div>
            </div>

            {/* Feature 5 */}
            <div className="bg-slate-50/50 border border-slate-200/50 hover:border-blue-500/20 hover:bg-white rounded-2xl p-6.5 hover:shadow-xl hover:shadow-blue-500/1 transition-all duration-300 space-y-4">
              <div className="h-10 w-10 rounded-xl bg-blue-50 text-blue-600 border border-blue-100/50 flex items-center justify-center">
                <BarChart3 className="h-5 w-5" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-sm font-bold text-slate-800 font-sans tracking-tight">What-If Simulator</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Equip relationship managers to dynamically modify rates, stress-test limits, and see potential revenue impact on the fly.
                </p>
              </div>
            </div>

            {/* Feature 6 */}
            <div className="bg-slate-50/50 border border-slate-200/50 hover:border-blue-500/20 hover:bg-white rounded-2xl p-6.5 hover:shadow-xl hover:shadow-blue-500/1 transition-all duration-300 space-y-4">
              <div className="h-10 w-10 rounded-xl bg-blue-50 text-blue-600 border border-blue-100/50 flex items-center justify-center">
                <FileText className="h-5 w-5" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-sm font-bold text-slate-800 font-sans tracking-tight">Executive Credit Summary</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Generate concise, audit-ready digital loan memo summaries explaining the underwritten MSME's risk factors.
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 6. How It Works Section (Timeline) */}
      <section id="process" className="py-20 md:py-28 bg-[#fafafc] border-y border-slate-200/50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 space-y-16">
          
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-[10px] font-mono tracking-wider text-blue-600 uppercase font-bold bg-blue-50 border border-blue-100 px-3 py-1 rounded-full">
              Operation Guide
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 font-sans">
              End-to-End Underwriting Lifecycle
            </h2>
            <p className="text-xs md:text-sm text-slate-500 leading-relaxed">
              Step-by-step interactive workflow from initial firmography to structured sanction memo generation.
            </p>
          </div>

          {/* Timeline */}
          <div className="max-w-5xl mx-auto relative pt-8">
            {/* Connecting line */}
            <div className="hidden lg:block absolute top-1/2 left-4 right-4 h-0.5 bg-slate-200/80 -translate-y-6 z-0" />

            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-4">
              
              {/* Step 1 */}
              <div className="bg-white border border-slate-200/50 rounded-2xl p-5 relative z-10 space-y-3 shadow-xs">
                <div className="h-8 w-8 rounded-full bg-blue-600 text-white font-mono text-xs font-bold flex items-center justify-center shadow-md">1</div>
                <div>
                  <h4 className="text-[10px] font-mono font-bold text-blue-600 uppercase">Input Profile</h4>
                  <h3 className="text-xs font-bold text-slate-800 mt-0.5">1. Business Profile</h3>
                  <p className="text-[11px] text-slate-500 mt-1">
                    Provide basic firmography, years of operation, and requested loan amount.
                  </p>
                </div>
              </div>

              {/* Step 2 */}
              <div className="bg-white border border-slate-200/50 rounded-2xl p-5 relative z-10 space-y-3 shadow-xs">
                <div className="h-8 w-8 rounded-full bg-blue-600 text-white font-mono text-xs font-bold flex items-center justify-center shadow-md">2</div>
                <div>
                  <h4 className="text-[10px] font-mono font-bold text-blue-600 uppercase">Ingest Registry</h4>
                  <h3 className="text-xs font-bold text-slate-800 mt-0.5">2. Connect Financial Data</h3>
                  <p className="text-[11px] text-slate-500 mt-1">
                    Link tax returns, UPI streams, payroll registers, and bank accounts.
                  </p>
                </div>
              </div>

              {/* Step 3 */}
              <div className="bg-white border border-slate-200/50 rounded-2xl p-5 relative z-10 space-y-3 shadow-xs">
                <div className="h-8 w-8 rounded-full bg-blue-600 text-white font-mono text-xs font-bold flex items-center justify-center shadow-md">3</div>
                <div>
                  <h4 className="text-[10px] font-mono font-bold text-blue-600 uppercase">Underwrite</h4>
                  <h3 className="text-xs font-bold text-slate-800 mt-0.5">3. AI Assessment</h3>
                  <p className="text-[11px] text-slate-500 mt-1">
                    Wait for Gemini to calibrate parameters and compile diagnostic dimensions.
                  </p>
                </div>
              </div>

              {/* Step 4 */}
              <div className="bg-white border border-slate-200/50 rounded-2xl p-5 relative z-10 space-y-3 shadow-xs">
                <div className="h-8 w-8 rounded-full bg-blue-600 text-white font-mono text-xs font-bold flex items-center justify-center shadow-md">4</div>
                <div>
                  <h4 className="text-[10px] font-mono font-bold text-blue-600 uppercase">Analyze Score</h4>
                  <h3 className="text-xs font-bold text-slate-800 mt-0.5">4. Financial Health Card</h3>
                  <p className="text-[11px] text-slate-500 mt-1">
                    View multi-dimensional risk score, pre-approved loan limits, and AI reasoning.
                  </p>
                </div>
              </div>

              {/* Step 5 */}
              <div className="bg-white border border-slate-200/50 rounded-2xl p-5 relative z-10 space-y-3 shadow-xs">
                <div className="h-8 w-8 rounded-full bg-blue-600 text-white font-mono text-xs font-bold flex items-center justify-center shadow-md">5</div>
                <div>
                  <h4 className="text-[10px] font-mono font-bold text-blue-600 uppercase">Decisioning</h4>
                  <h3 className="text-xs font-bold text-slate-800 mt-0.5">5. Smart Credit Decision</h3>
                  <p className="text-[11px] text-slate-500 mt-1">
                    Simulate rate adjustments, stress-test terms, and export the formal memo.
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* 7. Why FinFit AI (Split Layout) */}
      <section id="why-finfit" className="py-20 md:py-28 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Why Left: Abstract illustration */}
          <div className="lg:col-span-5 bg-gradient-to-tr from-slate-950 to-slate-900 rounded-3xl p-6.5 border border-slate-800 shadow-2xl space-y-4">
            <span className="text-[10px] font-mono tracking-wider text-blue-400 uppercase font-bold bg-blue-950 border border-blue-900/60 px-2.5 py-1 rounded-md block w-fit">
              Underwriting Diagnostic
            </span>
            <div className="space-y-2">
              <span className="text-xs text-slate-400 font-mono block">DIAGNOSTIC RADAR FLOW</span>
              <h3 className="text-lg font-bold text-white font-sans">Multi-Dimensional Mapping</h3>
            </div>
            
            {/* Small abstract graph / radar layout representation */}
            <div className="bg-slate-900 rounded-2xl p-5 border border-slate-800/60 space-y-4 font-mono text-[10px]">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <span className="text-slate-400">GST Verification Status</span>
                <span className="text-emerald-400 font-bold">100% Compliant</span>
              </div>
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <span className="text-slate-400">Primary Bank Statements</span>
                <span className="text-emerald-400 font-bold">Synced 24m</span>
              </div>
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <span className="text-slate-400">Average Daily Balances</span>
                <span className="text-blue-400 font-bold">₹4,20,000 Verified</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Audited Financials</span>
                <span className="text-amber-400 font-bold">Staggered Ingestion</span>
              </div>
            </div>

            <p className="text-slate-400 text-[11px] leading-relaxed font-mono">
              The platform continuously updates the risk parameters against the connected API pipeline, adjusting underwriting limits automatically.
            </p>
          </div>

          {/* Why Right: Copy points */}
          <div className="lg:col-span-7 space-y-6 md:space-y-8">
            <div className="space-y-3">
              <span className="text-[10px] font-mono tracking-wider text-blue-600 uppercase font-bold bg-blue-50 border border-blue-100 px-3 py-1 rounded-full">
                Value Proposition
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 font-sans">
                Why Underwriters Prefer FinFit AI
              </h2>
              <p className="text-xs md:text-sm text-slate-500 leading-relaxed">
                By replacing subjective physical document scans with cryptographic API ingestions, banks reduce default rates while extending formal credit to millions of eligible enterprises.
              </p>
            </div>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              <li className="flex items-start gap-2.5">
                <div className="h-5.5 w-5.5 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Check className="h-3.5 w-3.5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-800">Faster Underwriting</h4>
                  <p className="text-[11px] text-slate-500 mt-0.5">Ingest, scan, score, and issue structured recommendations in under 3 minutes.</p>
                </div>
              </li>

              <li className="flex items-start gap-2.5">
                <div className="h-5.5 w-5.5 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Check className="h-3.5 w-3.5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-800">Explainable AI</h4>
                  <p className="text-[11px] text-slate-500 mt-0.5">Every score and risk level links directly to transparent financial ledgers.</p>
                </div>
              </li>

              <li className="flex items-start gap-2.5">
                <div className="h-5.5 w-5.5 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Check className="h-3.5 w-3.5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-800">Reduced Manual Analysis</h4>
                  <p className="text-[11px] text-slate-500 mt-0.5">Let loan officers focus on relationship building instead of spreadsheets.</p>
                </div>
              </li>

              <li className="flex items-start gap-2.5">
                <div className="h-5.5 w-5.5 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Check className="h-3.5 w-3.5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-800">Better Portfolio Quality</h4>
                  <p className="text-[11px] text-slate-500 mt-0.5">Higher resolution multi-dimensional assessment reduces NPAs drastically.</p>
                </div>
              </li>

              <li className="flex items-start gap-2.5">
                <div className="h-5.5 w-5.5 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Check className="h-3.5 w-3.5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-800">Financial Inclusion</h4>
                  <p className="text-[11px] text-slate-500 mt-0.5">Open formal banking pathways for credit-resilient New-to-Bank MSMEs.</p>
                </div>
              </li>

              <li className="flex items-start gap-2.5">
                <div className="h-5.5 w-5.5 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Check className="h-3.5 w-3.5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-800">Scalable for Banks</h4>
                  <p className="text-[11px] text-slate-500 mt-0.5">Engineered to integrate seamlessly with standard core banking nodes.</p>
                </div>
              </li>

            </ul>
          </div>

        </div>
      </section>

      {/* 8. Technology Section */}
      <section id="technology" className="py-20 md:py-28 bg-[#fafafc] border-t border-slate-200/50">
        <div className="max-w-7xl mx-auto px-6 space-y-12">
          
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-[10px] font-mono tracking-wider text-blue-600 uppercase font-bold bg-blue-50 border border-blue-100 px-3 py-1 rounded-full">
              Enterprise Stack
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 font-sans">
              Integrations & Architecture
            </h2>
            <p className="text-xs md:text-sm text-slate-500 leading-relaxed">
              Leveraging advanced language models, modern hosting networks, and secure financial data exchange specifications.
            </p>
          </div>

          <div className="max-w-4xl mx-auto flex flex-wrap justify-center gap-2.5">
            {/* Tech chips */}
            <span className="px-3.5 py-1.5 bg-white border border-slate-200/60 rounded-xl text-xs font-bold text-slate-700 flex items-center gap-1.5 shadow-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
              Google AI Studio
            </span>
            <span className="px-3.5 py-1.5 bg-white border border-slate-200/60 rounded-xl text-xs font-bold text-slate-700 flex items-center gap-1.5 shadow-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
              Gemini
            </span>
            <span className="px-3.5 py-1.5 bg-white border border-slate-200/60 rounded-xl text-xs font-bold text-slate-700 flex items-center gap-1.5 shadow-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
              Cloud Run
            </span>
            <span className="px-3.5 py-1.5 bg-white border border-slate-200/60 rounded-xl text-xs font-bold text-slate-700 flex items-center gap-1.5 shadow-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
              React
            </span>
            <span className="px-3.5 py-1.5 bg-white border border-slate-200/60 rounded-xl text-xs font-bold text-slate-700 flex items-center gap-1.5 shadow-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
              Tailwind CSS
            </span>
            <span className="px-3.5 py-1.5 bg-white border border-slate-200/60 rounded-xl text-xs font-bold text-slate-700 flex items-center gap-1.5 shadow-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Account Aggregator Ready
            </span>
            <span className="px-3.5 py-1.5 bg-white border border-slate-200/60 rounded-xl text-xs font-bold text-slate-700 flex items-center gap-1.5 shadow-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              GST Ready
            </span>
            <span className="px-3.5 py-1.5 bg-white border border-slate-200/60 rounded-xl text-xs font-bold text-slate-700 flex items-center gap-1.5 shadow-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              UPI Ready
            </span>
            <span className="px-3.5 py-1.5 bg-white border border-slate-200/60 rounded-xl text-xs font-bold text-slate-700 flex items-center gap-1.5 shadow-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
              OCEN Compatible
            </span>
            <span className="px-3.5 py-1.5 bg-white border border-slate-200/60 rounded-xl text-xs font-bold text-slate-700 flex items-center gap-1.5 shadow-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
              ULI Compatible
            </span>
          </div>

          <p className="text-[10px] text-slate-400 font-mono text-center">
            * Note: Core APIs, GSTIN, UPI, and Account Aggregator feeds are fully simulated ready-to-plug architectures designed to show production compliance.
          </p>

        </div>
      </section>

      {/* 9. Call to Action (CTA) */}
      <section id="cta" className="py-20 md:py-24 max-w-7xl mx-auto px-6">
        <div className="bg-gradient-to-br from-[#0a0d14] via-[#0f1423] to-[#04060a] text-white border border-slate-800 rounded-3xl p-10 md:p-16 text-center space-y-6 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 h-48 w-48 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
          
          <div className="max-w-2xl mx-auto space-y-4">
            <span className="text-[9px] font-mono tracking-wider text-blue-400 uppercase font-bold bg-blue-950 border border-blue-900/60 px-2.5 py-1 rounded-md">
              Secure Sandbox Launch
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white font-sans leading-tight">
              Ready to Transform MSME Credit Assessment?
            </h2>
            <p className="text-xs md:text-sm text-slate-300 leading-relaxed font-medium">
              Experience the fast-track diagnostic health card. Evaluate alternative registries, run stress-test limits, and generate printable Credit Committee memos in minutes.
            </p>
          </div>

          <div className="pt-4">
            <button
              onClick={onStartWorkflow}
              className="px-8 py-4 bg-blue-600 hover:bg-blue-500 hover:scale-[1.03] text-white font-bold text-xs rounded-xl shadow-lg shadow-blue-500/20 transition duration-200 cursor-pointer"
            >
              Launch FinFit AI
            </button>
          </div>

        </div>
      </section>

      {/* 10. Footer */}
      <footer className="bg-white border-t border-slate-200/50 py-12 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          <div className="md:col-span-4 space-y-3">
            <div className="flex items-center gap-2">
              <div className="h-6 w-6 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold text-xs">
                F
              </div>
              <span className="font-bold text-sm tracking-tight text-slate-800">
                FinFit AI
              </span>
            </div>
            <p className="text-[11px] text-slate-400 font-mono leading-relaxed">
              Track 3 – AI-Driven MSME Financial Health Card<br />
              Designed for the IDBI Bank Hackathon 2026.
            </p>
          </div>

          <div className="md:col-span-4 space-y-2">
            <span className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-widest block">Team Details</span>
            <ul className="space-y-1.5 text-slate-500 font-mono text-[11px]">
              <li>Team Name: <strong>FinTech Avengers</strong></li>
              <li>Focus Area: MSME Risk & Financial Health Analysis</li>
              <li>Technology: Gemini models & Alternate Data registries</li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-2 text-left md:text-right">
            <span className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-widest block">Project Repository</span>
            <div className="flex flex-wrap md:justify-end gap-2 text-[10px] font-mono">
              <span className="px-2 py-1 bg-slate-50 border border-slate-200 rounded">GitHub</span>
              <span className="px-2 py-1 bg-slate-50 border border-slate-200 rounded">IDBI Sandbox v3</span>
              <span className="px-2 py-1 bg-slate-50 border border-slate-200 rounded">Track 3</span>
            </div>
          </div>

        </div>

        <div className="max-w-7xl mx-auto px-6 mt-8 pt-8 border-t border-slate-100 text-center text-slate-400 text-[10px] font-mono">
          <p>© 2026 FinFit AI Underwriting Platform. Secure institutional workspace. compliance-status: sandbox-ready.</p>
        </div>
      </footer>

      {/* Watch Demo Modal */}
      <AnimatePresence>
        {isDemoModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-lg w-full p-6 space-y-5"
            >
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-blue-50 text-blue-600 border border-blue-100/50">
                    <Sparkles className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">Watch Demonstration</h3>
                    <p className="text-[10px] text-slate-400 font-mono">Interactive Walkthrough Sequence</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsDemoModalOpen(false)}
                  className="text-slate-400 hover:text-slate-600 p-1 rounded-full hover:bg-slate-50 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="space-y-3.5">
                <p className="text-xs text-slate-600 leading-relaxed">
                  Welcome to the **FinFit AI** Credit Decision Support System tour. In this platform, relationship managers and loan underwriters can:
                </p>

                <div className="space-y-2 text-xs">
                  <div className="flex items-start gap-2.5 bg-slate-50 p-2.5 rounded-xl border border-slate-200/40">
                    <span className="text-blue-600 font-bold font-mono mt-0.5">01.</span>
                    <div>
                      <strong>Configure Enterprise Profile:</strong> Put in the business name, years of operation, and requested limits.
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5 bg-slate-50 p-2.5 rounded-xl border border-slate-200/40">
                    <span className="text-blue-600 font-bold font-mono mt-0.5">02.</span>
                    <div>
                      <strong>Integrate Alternative Feeds:</strong> Instantly sync simulated tax registries, UPI velocity logs, and checking accounts.
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5 bg-slate-50 p-2.5 rounded-xl border border-slate-200/40">
                    <span className="text-blue-600 font-bold font-mono mt-0.5">03.</span>
                    <div>
                      <strong>Evaluate Scoring & Recommendations:</strong> Let the AI engine review risk levels and match structured products.
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => setIsDemoModalOpen(false)}
                  className="w-1/2 py-2.5 text-xs font-semibold text-slate-600 bg-slate-50 border border-slate-200 hover:bg-slate-100 rounded-xl transition cursor-pointer"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    setIsDemoModalOpen(false);
                    onStartWorkflow();
                  }}
                  className="w-1/2 py-2.5 text-xs font-bold text-white bg-blue-600 hover:bg-blue-500 rounded-xl transition shadow-md shadow-blue-100 cursor-pointer"
                >
                  Launch Live Tool
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
