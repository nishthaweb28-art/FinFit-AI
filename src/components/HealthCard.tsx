/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { 
  ShieldCheck, ShieldAlert, CheckCircle, AlertTriangle, Info, FileText, 
  HelpCircle, ArrowRight, Award, ChevronRight, Activity, Calendar, 
  FileSpreadsheet, Shield, TrendingUp, Sparkles, Database
} from 'lucide-react';
import { MSMEProfile, DataSource, HealthDimension, ExplainableAI } from '../types';

interface HealthCardProps {
  profile: MSMEProfile;
  dataSources: DataSource[];
  onNext: () => void;
  dimensions: HealthDimension[];
  explainableAI: ExplainableAI;
  overallScore: number;
  riskStatus: { label: string; color: string; bg: string; border: string; text: string };
}

export default function HealthCard({
  profile,
  dataSources,
  onNext,
  dimensions,
  explainableAI,
  overallScore,
  riskStatus
}: HealthCardProps) {
  const connectedCount = dataSources.filter(s => s.isConnected).length;
  
  // Calculate AI Confidence Score based on connected sources' weight
  const confidenceScore = dataSources
    .filter(s => s.isConnected)
    .reduce((sum, s) => sum + s.weight, 0);

  // High-fidelity executive summary under 80 words
  const getExecutiveSummary = () => {
    const isHigh = overallScore >= 80;
    const isMedium = overallScore >= 65 && overallScore < 80;
    
    if (isHigh) {
      return `Executive Summary: ${profile.businessName || 'The applicant'} exhibits outstanding financial health with an AI score of ${overallScore}/100. Backed by verified alternate data streams, the business demonstrates robust cash reserves, high transactional velocity, and pristine regulatory compliance. Highly recommended for immediate, low-risk collateral-free credit onboarding.`;
    } else if (isMedium) {
      return `Executive Summary: ${profile.businessName || 'The applicant'} displays stable, moderate financial health at ${overallScore}/100. Alternative tax and bank ledger integrations indicate solid operational base lines, though minor cash flow variance exists. Recommended for standard cash flow-backed credit structures with regular monitoring.`;
    } else {
      return `Executive Summary: ${profile.businessName || 'The applicant'} shows conservative financial health at ${overallScore}/100. Disconnected data channels or younger operating history suggest potential cash flow strain. Structuring short-term bill-discounting limits is advised to manage repayment exposure safely.`;
    }
  };

  // Dynamic Credit Product Recommendation based on health score
  const getCreditRecommendation = () => {
    const requested = profile.loanRequirement || 30;
    if (overallScore >= 80) {
      return {
        productName: 'IDBI MSME Cash Flow Flexi-Loan',
        interestRate: '8.45% p.a. (Prime Lending Rate - 1.05%)',
        duration: '36 Months (Flexible Bullets + EMI)',
        collateral: 'Collateral-Free (Fully Covered by CGTMSE)',
        maxLimit: `${Math.min(150, Math.round(requested * 1.2))} Lakhs`,
        whyFits: 'Prism-level cash velocity and GSTR consistency qualify applicant for premium-tier rate discounts and automated disbursement.'
      };
    } else if (overallScore >= 65) {
      return {
        productName: 'IDBI MSME Working Capital Term Loan',
        interestRate: '9.25% p.a. (Standard Credit Pricing)',
        duration: '24 Months (Structured EMI Repayments)',
        collateral: 'Hypothecation of Book Debts & Stocks',
        maxLimit: `${Math.round(requested * 1.0)} Lakhs`,
        whyFits: 'Consistent core ledger reserves support formal credit lines with standard operational security charges.'
      };
    } else {
      return {
        productName: 'IDBI MSME Receivables & Invoice Discounting',
        interestRate: '10.50% p.a. (Invoice-Backed Structuring)',
        duration: '12 Months (Liquidating on Trade Realisation)',
        collateral: 'Charge on Verified Invoice Book Debts',
        maxLimit: `${Math.round(requested * 0.7)} Lakhs`,
        whyFits: 'Short-term liquidity ratios suggest invoice-level advance lines are ideal to bridge working capital without excessive risk exposure.'
      };
    }
  };

  const recommendedProduct = getCreditRecommendation();

  return (
    <div id="healthcard-screen" className="max-w-7xl mx-auto px-6 md:px-12 py-10 space-y-10">
      
      {/* 1. Header & Technical Registries Status */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white/90 border border-slate-200/40 rounded-2xl p-5 shadow-[0_1px_3px_rgba(0,0,0,0.01),0_10px_20px_rgba(0,0,0,0.005)] backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600">
            <Activity className="h-5 w-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[9px] font-bold text-slate-400 uppercase tracking-wider">Report Registry Number:</span>
              <span className="font-mono text-[9px] font-bold text-slate-700 font-mono">FF-AI-2026-9042</span>
            </div>
            <h3 className="text-sm font-bold text-slate-800">
              Diagnostic Health Docket: <span className="text-blue-600">{profile.businessName || 'MSME Applicant'}</span>
            </h3>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3 font-mono text-[9px] text-slate-500">
          <div className="flex items-center gap-1 bg-slate-50 px-2.5 py-1 rounded border border-slate-100">
            <Calendar className="h-3 w-3 text-slate-400" />
            <span>Assessed: 07-Jul-2026</span>
          </div>
          <div className="flex items-center gap-1 bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded border border-emerald-100/60">
            <FileSpreadsheet className="h-3 w-3 text-emerald-500" />
            <span>{connectedCount} Alternate Feeds Synced</span>
          </div>
        </div>
      </div>

      {/* 2. Executive Summary Card (Top Priority - under 80 words) */}
      <div id="executive-summary-section" className="bg-gradient-to-r from-blue-50/50 via-indigo-50/20 to-white border border-blue-100/60 rounded-2xl p-6 shadow-xs relative overflow-hidden">
        <div className="absolute top-0 right-0 h-24 w-24 bg-blue-500/5 rounded-full blur-2xl pointer-events-none" />
        <div className="flex gap-3">
          <div className="p-2 bg-blue-100/40 text-blue-700 rounded-xl h-fit border border-blue-200/20">
            <Sparkles className="h-5 w-5 text-blue-600" />
          </div>
          <div className="space-y-1.5">
            <h4 className="text-xs font-bold text-slate-400 uppercase font-mono tracking-wider">Underwriting Executive Summary</h4>
            <p className="text-sm text-slate-700 font-medium leading-relaxed">
              {getExecutiveSummary()}
            </p>
          </div>
        </div>
      </div>

      {/* 3. Main Page Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: THE HERO FINANCIAL HEALTH CARD & SIX DIMENSIONS (7 Cols) */}
        <div id="main-healthcard-panel" className="lg:col-span-7 space-y-8">
          
          {/* Hero Health Card */}
          <div className="bg-white/90 border border-slate-200/40 rounded-3xl shadow-[0_1px_3px_rgba(0,0,0,0.01),0_20px_40px_rgba(0,0,0,0.015)] backdrop-blur-md p-8 space-y-8 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-blue-500 via-indigo-500 to-emerald-500" />
            
            <div className="flex items-start justify-between pb-4 border-b border-slate-100/80">
              <div>
                <span className="text-[9px] font-mono tracking-wider text-slate-400 uppercase font-bold">
                  IDBI BANK UNDERWRITING SYSTEM
                </span>
                <h2 className="text-xl font-bold font-sans tracking-tight text-slate-900 mt-0.5">
                  Financial Health Scorecard
                </h2>
              </div>
              <span className="px-2.5 py-1 bg-slate-50 border border-slate-100 text-[9px] font-bold font-mono uppercase text-slate-500 rounded-lg">
                SYSTEM SCORECARD V3.1
              </span>
            </div>

            {/* Hero Over-sized Score Representation */}
            <div className="flex flex-col items-center justify-center text-center py-10 px-6 bg-[#fafafc] rounded-2xl border border-slate-200/40 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500/10 via-indigo-500/15 to-emerald-500/10" />
              <div className="space-y-1">
                <span className="text-xs font-bold tracking-wider text-slate-400 uppercase font-mono block">
                  Financial Health Score
                </span>
                <span className="text-[10px] text-slate-400 font-mono tracking-wide block">
                  INTEGRATED MSME UNDERWRITING INDEX
                </span>
              </div>
              <div className="flex items-baseline justify-center gap-2 mt-4 mb-4">
                <span className="text-8xl font-black font-sans tracking-tighter text-slate-900 leading-none">
                  {overallScore}
                </span>
                <span className="text-3xl text-slate-400 font-bold font-sans">
                  / 100
                </span>
              </div>
              <div className="flex items-center justify-center gap-2.5">
                <span className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wide border shadow-xs ${riskStatus.bg} ${riskStatus.text} ${riskStatus.border}`}>
                  {riskStatus.label}
                </span>
                <span className="px-3.5 py-1.5 bg-emerald-50 border border-emerald-100 text-emerald-700 rounded-full text-xs font-extrabold uppercase tracking-wide shadow-xs">
                  Credit Ready
                </span>
              </div>
            </div>

            {/* The Six Assessment Dimensions */}
            <div className="space-y-5">
              <h3 className="text-xs font-bold text-slate-400 font-mono uppercase tracking-wider pb-1.5 border-b border-slate-100/80">
                Diagnostic Core Dimensions
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5">
                {dimensions.map((dim) => {
                  const isHighRisk = dim.riskLevel === 'High';
                  const isLowRisk = dim.riskLevel === 'Low';
                  
                  const style = isLowRisk
                    ? { text: 'text-emerald-700 bg-emerald-50 border-emerald-100', bar: 'bg-emerald-500' }
                    : isHighRisk
                    ? { text: 'text-red-700 bg-red-50 border-red-100', bar: 'bg-red-500' }
                    : { text: 'text-amber-700 bg-amber-50 border-amber-100', bar: 'bg-amber-500' };

                  return (
                    <div key={dim.id} id={`dimension-block-${dim.id}`} className="space-y-1.5 p-2 rounded-xl transition hover:bg-[#fafafc]">
                      
                      {/* Name, Score & Badge */}
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-slate-800 font-sans tracking-tight">
                          {dim.name}
                        </span>
                        <div className="flex items-center gap-1.5 font-mono">
                          <span className="font-bold text-slate-900">{dim.score}<span className="text-slate-400 font-normal">/100</span></span>
                          <span className={`px-1.5 py-0.5 rounded text-[8px] font-bold uppercase border ${style.text}`}>
                            {dim.riskLevel === 'Low' ? 'LOW RISK' : dim.riskLevel === 'Medium' ? 'MEDIUM RISK' : 'HIGH RISK'}
                          </span>
                        </div>
                      </div>

                      {/* Progress Bar */}
                      <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                        <motion.div
                          className={`h-full rounded-full ${style.bar}`}
                          initial={{ width: 0 }}
                          animate={{ width: `${dim.score}%` }}
                          transition={{ duration: 0.5, delay: 0.1 }}
                        />
                      </div>

                      {/* One-Line Explanation */}
                      <p className="text-[10px] text-slate-500 leading-normal">
                        {dim.explanation}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

        </div>

        {/* RIGHT COLUMN: AI CONFIDENCE & EXPLAINABLE AI CARDS (5 Cols) */}
        <div id="explainability-panel" className="lg:col-span-5 space-y-6">
          
          {/* AI Confidence Score Card (Dedicated Card) */}
          <div id="ai-confidence-card" className="bg-white/90 border border-slate-200/40 rounded-3xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.01),0_20px_40px_rgba(0,0,0,0.015)] backdrop-blur-md space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100/60">
              <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-blue-600" />
                AI Underwriting Confidence
              </h3>
              <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-700 font-mono text-[10px] font-bold border border-blue-100">
                {confidenceScore}% CONFIDENCE
              </span>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-4">
                <div className="text-3xl font-extrabold text-blue-600 font-sans">{confidenceScore}%</div>
                <div className="space-y-0.5">
                  <span className="text-[10px] font-bold text-slate-700 uppercase font-mono">Data Pipeline Fidelity</span>
                  <p className="text-[11px] text-slate-500 leading-tight">
                    Confidence is mathematically driven by the presence and depth of verified alternate data sources.
                  </p>
                </div>
              </div>

              {/* Progress Integrity */}
              <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full bg-blue-600"
                  initial={{ width: 0 }}
                  animate={{ width: `${confidenceScore}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>

              {/* Contributing Feeds breakdown */}
              <div className="pt-2 space-y-1.5">
                <span className="text-[9px] font-mono text-slate-400 uppercase font-bold block">Integrations Weight Map:</span>
                <div className="grid grid-cols-2 gap-2 text-[10px] font-mono text-slate-600">
                  {dataSources.map(s => (
                    <div key={s.id} className="flex items-center gap-1.5">
                      <span className={`h-1.5 w-1.5 rounded-full ${s.isConnected ? 'bg-emerald-500' : 'bg-slate-300'}`} />
                      <span className={s.isConnected ? 'text-slate-800 font-bold' : 'text-slate-400'}>
                        {s.name}: +{s.weight}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Explainable AI: Strengths Card */}
          <div id="strengths-card" className="bg-white/90 border border-slate-200/40 rounded-3xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.01),0_20px_40px_rgba(0,0,0,0.015)] backdrop-blur-md space-y-4">
            <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
              AI Verified Strengths
            </h3>
            <ul className="space-y-3">
              {explainableAI.strengths.map((str, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-600 leading-normal">
                  <CheckCircle className="h-4 w-4 text-emerald-500 fill-emerald-50 mt-0.5 flex-shrink-0" />
                  <span>{str}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Explainable AI: Risks Card */}
          <div id="risks-card" className="bg-white/90 border border-slate-200/40 rounded-3xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.01),0_20px_40px_rgba(0,0,0,0.015)] backdrop-blur-md space-y-4">
            <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-amber-500 animate-pulse" />
              Identified Risk Vectors
            </h3>
            <ul className="space-y-3">
              {explainableAI.risks.map((risk, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-600 leading-normal">
                  <AlertTriangle className="h-4 w-4 text-amber-500 fill-amber-50 mt-0.5 flex-shrink-0" />
                  <span>{risk}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>

      </div>

      {/* 4. AI Credit Recommendation Card (Spans Full Width, Extremely prominent) */}
      <div id="ai-credit-recommendation" className="bg-gradient-to-br from-[#0a0d14] via-[#0f1423] to-[#04060a] text-white border border-slate-800/80 rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 h-48 w-48 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex flex-col lg:flex-row justify-between gap-8">
          
          {/* Recommendation Info */}
          <div className="space-y-5 lg:max-w-2xl flex-1">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono tracking-wider text-blue-400 bg-blue-950/80 px-2.5 py-1 rounded-md border border-blue-900/60 font-bold uppercase">
                Structured Underwriting Credit recommendation
              </span>
              <span className="text-xs font-semibold text-emerald-400 bg-emerald-950/80 px-2 py-1 rounded border border-emerald-900/60 font-mono">
                {explainableAI.recommendation.confidence}% Match Ratio
              </span>
            </div>

            <div className="space-y-2">
              <p className="text-xs text-slate-400 font-mono">RECOMMENDED LOAN FACILITY</p>
              <h3 className="text-2xl font-extrabold text-white tracking-tight leading-tight">
                {recommendedProduct.productName}
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed font-medium">
                {recommendedProduct.whyFits}
              </p>
            </div>

            <div className="pt-2 flex flex-wrap gap-4 font-mono text-[10px] text-slate-400">
              <span className="flex items-center gap-1 bg-slate-900/50 px-2.5 py-1 rounded border border-slate-800/50">
                <Shield className="h-3 w-3 text-blue-400" /> Subject to Credit Committee Approval
              </span>
              <span className="flex items-center gap-1 bg-slate-900/50 px-2.5 py-1 rounded border border-slate-800/50">
                <TrendingUp className="h-3 w-3 text-emerald-400" /> Risk-Premium Discount Applied
              </span>
            </div>
          </div>

          {/* Key Parameters Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-2 gap-4 lg:w-96 flex-shrink-0">
            <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800/60 space-y-0.5">
              <span className="text-[9px] font-mono text-slate-400 uppercase">MAX LIMIT ELIGIBILITY</span>
              <p className="text-lg font-extrabold text-blue-400 flex items-baseline gap-0.5 mt-1">
                <span className="text-xs font-bold text-slate-400">₹</span>
                {recommendedProduct.maxLimit}
              </p>
            </div>
            <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800/60 space-y-0.5">
              <span className="text-[9px] font-mono text-slate-400 uppercase">OFFERED INTEREST RATE</span>
              <p className="text-lg font-extrabold text-emerald-400 flex items-baseline gap-0.5 mt-1">
                {recommendedProduct.interestRate.split(' ')[0]}
              </p>
            </div>
            <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800/60 space-y-0.5">
              <span className="text-[9px] font-mono text-slate-400 uppercase">FACILITY DURATION</span>
              <p className="text-lg font-extrabold text-slate-200 flex items-baseline gap-0.5 mt-1">
                {recommendedProduct.duration.split(' ')[0]} {recommendedProduct.duration.split(' ')[1]}
              </p>
            </div>
            <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800/60 space-y-0.5">
              <span className="text-[9px] font-mono text-slate-400 uppercase">SECURITY / COLLATERAL</span>
              <p className="text-[10px] font-bold text-slate-200 mt-1.5 leading-snug">
                {recommendedProduct.collateral}
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* 5. Next Steps Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between bg-[#fafafc] border border-slate-200/50 rounded-2xl p-6 gap-4">
        <div className="space-y-1 pr-4">
          <h4 className="text-sm font-bold text-slate-900 font-sans">Next Steps: Stress-Test Loan Parameters</h4>
          <p className="text-xs text-slate-600 max-w-xl leading-relaxed">
            As a relationship manager, proceed to the <strong>Credit Decision Support System</strong>. Adjust terms, stress-test interest rates against revenue forecasts, and export a finalized digital credit approval memo.
          </p>
        </div>
        <button
          id="proceed-decision-btn"
          onClick={onNext}
          className="flex-shrink-0 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs py-3 px-5 rounded-xl flex items-center gap-1.5 transition shadow-[0_4px_12px_rgba(37,99,235,0.2)] cursor-pointer"
        >
          Proceed to Decision Support
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>

    </div>
  );
}
