/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Sliders, ShieldCheck, TrendingUp, AlertTriangle, ArrowRight, RotateCcw, 
  HelpCircle, Calendar, CheckSquare, XSquare, Landmark, Award, ShieldAlert
} from 'lucide-react';
import { MSMEProfile, DataSource, SimulatorParams } from '../types';

interface DecisionSupportProps {
  profile: MSMEProfile;
  dataSources: DataSource[];
  onReset: () => void;
  baseHealthScore: number;
}

export default function DecisionSupport({
  profile,
  dataSources,
  onReset,
  baseHealthScore
}: DecisionSupportProps) {
  
  // 1. Simulator Parameters state
  const [params, setParams] = useState<SimulatorParams>({
    loanAmount: profile.loanRequirement || 40,
    interestRate: 10.5,
    repaymentPeriod: 36, // months
    revenueGrowth: 18, // %
    operatingExpenses: 52 // % of revenue
  });

  // Sync simulator loanAmount with profile requirements if profile changes
  useEffect(() => {
    if (profile.loanRequirement) {
      setParams(p => ({ ...p, loanAmount: profile.loanRequirement }));
    }
  }, [profile.loanRequirement]);

  const handleSliderChange = (name: keyof SimulatorParams, val: number) => {
    setParams(prev => ({ ...prev, [name]: val }));
  };

  const handleResetParams = () => {
    setParams({
      loanAmount: profile.loanRequirement || 40,
      interestRate: 10.5,
      repaymentPeriod: 36,
      revenueGrowth: 18,
      operatingExpenses: 52
    });
  };

  // 2. Core Interactive Underwriting Calculations
  // Let's compute dynamic outcomes based on MSME turnover, loan ratio, and growth multipliers.
  const turnover = profile.annualTurnover || 200; // in Lakhs
  const operatingMargin = 1 - (params.operatingExpenses / 100);
  const projectedEBITDA = turnover * operatingMargin * (1 + params.revenueGrowth / 100); // Projected profit in Lakhs
  
  // Simple EMI / Annual debt service calculation
  const totalRepaymentWithInterest = params.loanAmount * (1 + (params.interestRate / 100) * (params.repaymentPeriod / 12));
  const annualDebtService = (totalRepaymentWithInterest / params.repaymentPeriod) * 12; // in Lakhs

  // Debt-to-Income (DTI) Ratio = Annual Debt Service / Annual Turnover
  const dtiRatio = Math.min(Math.round((annualDebtService / turnover) * 100), 100);

  // Repayment Capacity Index = EBITDA / Annual Debt Service
  const repaymentCoverage = annualDebtService > 0 ? (projectedEBITDA / annualDebtService) : 5;
  const repaymentCapacityScore = Math.min(Math.round((repaymentCoverage / 2.5) * 100), 100); // 2.5x debt service coverage yields 100%

  // Financial Health Score impacted by Leverage
  // Higher debt and high DTI degrades score; high revenue growth and operating margins increase score.
  const leverageImpact = Math.max(0, (dtiRatio - 15) * 0.7); // Penalty for high debt service
  const efficiencyImpact = (params.revenueGrowth - 15) * 0.4 - (params.operatingExpenses - 55) * 0.3;
  const simulatedHealthScore = Math.min(
    Math.max(30, Math.round(baseHealthScore - leverageImpact + efficiencyImpact)),
    100
  );

  // Risk Rating derived from simulated health score
  let riskLabel = 'Low Risk';
  let riskColor = 'text-emerald-500 bg-emerald-50 border-emerald-100';
  if (simulatedHealthScore < 65) {
    riskLabel = 'High Risk';
    riskColor = 'text-red-500 bg-red-50 border-red-100';
  } else if (simulatedHealthScore < 80) {
    riskLabel = 'Medium Risk';
    riskColor = 'text-amber-500 bg-amber-50 border-amber-100';
  }

  // Approval Probability Formula
  // Heavily influenced by health score, DTI ratio, and repayment capacity.
  let rawProbability = 50 + (simulatedHealthScore - 70) * 1.5 - (dtiRatio - 18) * 1.2;
  if (repaymentCoverage < 1.1) rawProbability -= 30; // Severe cash flow crunch penalty
  const approvalProbability = Math.min(Math.max(5, Math.round(rawProbability)), 99);

  // Suggested Loan Amount - adapts dynamically!
  const safeLoanMultiplier = Math.max(0.1, 0.25 + (simulatedHealthScore - 70) * 0.005);
  const dynamicSuggestedLoan = Math.round(turnover * safeLoanMultiplier);

  // 3. AI Confidence Meter Metrics
  const connectedSources = dataSources.filter(s => s.isConnected);
  const missingSources = dataSources.filter(s => !s.isConnected);
  const confidenceScore = connectedSources.reduce((sum, s) => sum + s.weight, 0);

  // Next Best Actions based on metrics
  const nextActions = [];
  if (missingSources.some(s => s.id === 'epfo')) {
    nextActions.push('Authorize EPFO data feed to lock-in headcount stability index and earn a 0.25% ROI concession.');
  }
  if (dtiRatio > 25) {
    nextActions.push('Increase repayment period or reduce principal request to lower Debt-to-Income below 20%.');
  } else if (approvalProbability < 80) {
    nextActions.push('Establish a Dedicated Receivables Escrow with IDBI Bank to trigger automatic cash-sweep safety.');
  } else {
    nextActions.push('Generate pre-sanctioned digital draft of cash-credit terms for immediate board approval.');
  }
  nextActions.push('Schedule standard post-sanction GST reconciliation audit within 45 days.');

  return (
    <div id="decision-screen" className="max-w-7xl mx-auto px-6 md:px-12 py-10 space-y-10">
      
      {/* Visual Flow Header */}
      <div className="flex justify-between items-center pb-4 border-b border-slate-200/40">
        <div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">4. Credit Decision Support Engine</h2>
          <p className="text-xs text-slate-500">Fine-tune terms in real-time or simulate stress scenarios for commercial underwriting</p>
        </div>
        <button
          onClick={handleResetParams}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-600 bg-white hover:bg-slate-50 border border-slate-200/60 rounded-xl transition shadow-xs cursor-pointer"
        >
          <RotateCcw className="h-3 w-3" />
          Reset Simulator
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* INTERACTIVE WHAT-IF SIMULATOR (7 Cols) */}
        <div id="whatif-simulator-card" className="lg:col-span-7 bg-white/90 border border-slate-200/40 rounded-3xl p-6 md:p-8 shadow-[0_1px_3px_rgba(0,0,0,0.01),0_20px_40px_rgba(0,0,0,0.015)] backdrop-blur-md space-y-8">
          <div className="flex items-center gap-2.5 pb-4 border-b border-slate-100/60">
            <div className="p-2 rounded-xl bg-blue-50/40 text-blue-600 border border-blue-100/30">
              <Sliders className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">What-if Simulator Panel</h3>
              <p className="text-xs text-slate-500">Slide controls to test borrower durability against macroeconomic stress variables</p>
            </div>
          </div>

          <div className="space-y-6">
            {/* Slider 1: Loan Amount */}
            <div id="slider-loan-amount" className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="font-semibold text-slate-700">Requested Loan Principal</span>
                <span className="font-mono font-bold text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded border border-blue-100">
                  ₹ {params.loanAmount} Lakhs
                </span>
              </div>
              <input
                type="range"
                min="10"
                max="150"
                step="5"
                value={params.loanAmount}
                onChange={(e) => handleSliderChange('loanAmount', Number(e.target.value))}
                className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-400"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                <span>Min: ₹10 L</span>
                <span>Max: ₹150 L</span>
              </div>
            </div>

            {/* Slider 2: Interest Rate */}
            <div id="slider-interest-rate" className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="font-semibold text-slate-700">Applied Interest Rate (ROI)</span>
                <span className="font-mono font-bold text-slate-800 bg-slate-50 px-2.5 py-0.5 rounded border border-slate-100">
                  {params.interestRate}% p.a.
                </span>
              </div>
              <input
                type="range"
                min="6"
                max="18"
                step="0.25"
                value={params.interestRate}
                onChange={(e) => handleSliderChange('interestRate', Number(e.target.value))}
                className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-400"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                <span>Prime Rate: 6.0%</span>
                <span>Subprime: 18.0%</span>
              </div>
            </div>

            {/* Slider 3: Repayment Period */}
            <div id="slider-repayment-period" className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="font-semibold text-slate-700">Amortization Tenure</span>
                <span className="font-mono font-bold text-slate-800 bg-slate-50 px-2.5 py-0.5 rounded border border-slate-100">
                  {params.repaymentPeriod} Months
                </span>
              </div>
              <input
                type="range"
                min="12"
                max="84"
                step="6"
                value={params.repaymentPeriod}
                onChange={(e) => handleSliderChange('repaymentPeriod', Number(e.target.value))}
                className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-400"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                <span>1 Year (12m)</span>
                <span>7 Years (84m)</span>
              </div>
            </div>

            {/* Slider 4: Revenue Growth */}
            <div id="slider-revenue-growth" className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="font-semibold text-slate-700 flex items-center gap-1">
                  Projected Revenue Growth
                  <TrendingUp className="h-3.5 w-3.5 text-emerald-500" />
                </span>
                <span className="font-mono font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded border border-emerald-100/60">
                  +{params.revenueGrowth}% y-o-y
                </span>
              </div>
              <input
                type="range"
                min="-10"
                max="50"
                step="2"
                value={params.revenueGrowth}
                onChange={(e) => handleSliderChange('revenueGrowth', Number(e.target.value))}
                className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-400"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                <span>Contraction: -10%</span>
                <span>Expansion: +50%</span>
              </div>
            </div>

            {/* Slider 5: Operating Expenses */}
            <div id="slider-opex" className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="font-semibold text-slate-700">Operating Expenses (OPEX Ratio)</span>
                <span className={`font-mono font-bold px-2.5 py-0.5 rounded border ${
                  params.operatingExpenses > 65 ? 'text-red-700 bg-red-50 border-red-100' : 'text-slate-700 bg-slate-50 border-slate-100'
                }`}>
                  {params.operatingExpenses}% of turnover
                </span>
              </div>
              <input
                type="range"
                min="30"
                max="85"
                step="1"
                value={params.operatingExpenses}
                onChange={(e) => handleSliderChange('operatingExpenses', Number(e.target.value))}
                className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-400"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                <span>High Efficiency: 30%</span>
                <span>Low Margin: 85%</span>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-100/60 pt-6">
            <h4 className="text-xs font-bold text-slate-400 font-mono uppercase tracking-wider mb-4">
              Real-time Underwriting Indicators
            </h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              
              {/* Dynamic Health Scorecard indicator */}
              <div className="bg-[#fafafc] p-4 rounded-xl border border-slate-200/40 text-center shadow-xs">
                <span className="text-[9px] font-mono font-bold text-slate-400 uppercase">Health Rating</span>
                <p className="text-xl font-bold text-slate-900 mt-1">{simulatedHealthScore}</p>
                <span className={`inline-block px-1.5 py-0.5 rounded text-[8px] font-bold uppercase border mt-1.5 ${riskColor}`}>
                  {riskLabel}
                </span>
              </div>
 
              {/* Repayment Capacity index */}
              <div className="bg-[#fafafc] p-4 rounded-xl border border-slate-200/40 text-center shadow-xs">
                <span className="text-[9px] font-mono font-bold text-slate-400 uppercase">Repayment index</span>
                <p className="text-xl font-bold text-slate-900 mt-1">{repaymentCapacityScore}%</p>
                <span className="text-[8px] text-slate-400 block mt-2">
                  {repaymentCoverage.toFixed(2)}x coverage
                </span>
              </div>
 
              {/* Debt-to-income ratio */}
              <div className="bg-[#fafafc] p-4 rounded-xl border border-slate-200/40 text-center shadow-xs">
                <span className="text-[9px] font-mono font-bold text-slate-400 uppercase">Debt-to-Income</span>
                <p className={`text-xl font-bold mt-1 ${dtiRatio > 30 ? 'text-red-600' : 'text-slate-900'}`}>{dtiRatio}%</p>
                <span className="text-[8px] text-slate-400 block mt-2">
                  ₹ {annualDebtService.toFixed(1)} L/year
                </span>
              </div>
 
              {/* Approval Probability */}
              <div className="bg-[#fafafc] p-4 rounded-xl border border-slate-200/40 text-center shadow-xs">
                <span className="text-[9px] font-mono font-bold text-slate-400 uppercase">Approval Prob.</span>
                <p className="text-xl font-bold text-slate-900 mt-1">{approvalProbability}%</p>
                <span className={`inline-block h-1.5 w-1.5 rounded-full mt-2.5 ${
                  approvalProbability >= 75 ? 'bg-emerald-500' : approvalProbability >= 50 ? 'bg-amber-500' : 'bg-red-500'
                }`} />
              </div>

            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: EXECUTIVE DOSSIER & CONFIDENCE METER (5 Cols) */}
        <div id="executive-dossier-panel" className="lg:col-span-5 space-y-6">
          
          {/* Credit Decision Card */}
          <div id="decision-report-card" className="bg-white/90 border border-slate-200/80 rounded-3xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.01),0_20px_40px_rgba(0,0,0,0.015)] backdrop-blur-md relative overflow-hidden space-y-5 border-l-4 border-l-blue-600">
            <div className="absolute top-0 right-0 h-28 w-28 bg-blue-50/5 rounded-full blur-2xl pointer-events-none" />
            
            <div className="flex items-start justify-between pb-3 border-b border-slate-100/60">
              <div>
                <span className="text-[9px] font-mono tracking-wider text-slate-400 uppercase font-bold">
                  IDBI Executive Sanction
                </span>
                <h3 className="text-sm font-bold text-slate-900 mt-0.5">Underwriting Dossier</h3>
              </div>
              <span className="px-2 py-0.5 bg-slate-900 text-[8px] font-mono text-white rounded font-bold uppercase">
                RM PRE-SCREEN
              </span>
            </div>

            <div className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-[10px] text-slate-400">Sanction Recommendation</p>
                  <p className={`font-bold mt-0.5 ${
                    approvalProbability >= 70 ? 'text-emerald-700' : 'text-amber-700'
                  }`}>
                    {approvalProbability >= 70 ? '✓ Approve Facility' : '⚠ Refer to Committee'}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 font-medium">Proposed Limit</p>
                  <p className="font-bold text-slate-900 mt-0.5">₹ {params.loanAmount} Lakhs</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-[10px] text-slate-400">Interest Offer (ROI)</p>
                  <p className="font-bold text-slate-900 mt-0.5">{params.interestRate}%</p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-400">AI Scorecard Metric</p>
                  <p className="font-bold text-slate-900 mt-0.5">{simulatedHealthScore} / 100</p>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-3 space-y-2">
                <span className="text-[9px] text-slate-400 font-mono uppercase block font-bold">Next Best Actions (Underwriter Directives)</span>
                <ul className="space-y-1.5 text-[11px] text-slate-600 leading-normal">
                  {nextActions.map((action, idx) => (
                    <li key={idx} className="flex items-start gap-1.5">
                      <span className="text-blue-500 font-bold mt-0.5">•</span>
                      <span>{action}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* AI Confidence Meter */}
          <div id="confidence-meter-card" className="bg-gradient-to-br from-[#0a0d14] via-[#0f1423] to-[#04060a] text-white border border-slate-800/80 rounded-3xl p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800/60">
              <h3 className="text-xs font-bold font-mono uppercase tracking-wider text-blue-400">
                AI Confidence Meter
              </h3>
              <span className={`font-mono font-bold text-xs ${
                confidenceScore >= 80 ? 'text-emerald-400' : 'text-amber-400'
              }`}>
                {confidenceScore}% Confidence
              </span>
            </div>

            <div className="space-y-3">
              <div className="h-2 w-full bg-slate-800/50 rounded-full overflow-hidden">
                <div 
                  className={`h-full rounded-full transition-all duration-300 ${
                    confidenceScore >= 80 ? 'bg-emerald-500' : 'bg-amber-500'
                  }`}
                  style={{ width: `${confidenceScore}%` }}
                />
              </div>
              <p className="text-[10px] text-slate-400 leading-normal">
                Determined by the integrity and breadth of connected primary data streams. A higher score translates to reduced risk-premium loading and faster straight-through processing.
              </p>
            </div>

            {/* Checklist of Connected vs Missing */}
            <div className="space-y-3 pt-2">
              {/* Connected Feeds */}
              <div className="space-y-1.5">
                <span className="text-[9px] font-mono text-slate-400 uppercase font-bold tracking-wider">Calculated Using ({connectedSources.length}):</span>
                {connectedSources.length > 0 ? (
                  <div className="flex flex-wrap gap-1.5">
                    {connectedSources.map(s => (
                      <span key={s.id} className="inline-flex items-center gap-1 bg-[#161e2e] text-emerald-300 px-2 py-0.5 rounded border border-slate-800/60 text-[10px] font-mono">
                        ✓ {s.name}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="text-[10px] text-red-400 font-medium">No secure feeds connected.</p>
                )}
              </div>

              {/* Missing Feeds */}
              <div className="space-y-1.5">
                <span className="text-[9px] font-mono text-slate-400 uppercase font-bold tracking-wider">Missing Feeds ({missingSources.length}):</span>
                {missingSources.length > 0 ? (
                  <div className="flex flex-wrap gap-1.5">
                    {missingSources.map(s => (
                      <span key={s.id} className="inline-flex items-center gap-1 bg-slate-800/30 text-slate-400 px-2 py-0.5 rounded border border-slate-800/60 text-[10px] font-mono">
                        ✕ {s.name}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="text-[10px] text-emerald-400 font-semibold">Maximum reliability achieved.</p>
                )}
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* Footer Return navigation */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-gradient-to-r from-blue-50/20 via-indigo-50/10 to-transparent rounded-2xl p-6 border border-slate-200/40 backdrop-blur-md">
        <div className="space-y-1 text-center sm:text-left">
          <h4 className="text-sm font-bold text-slate-900">Redesign Demo Cycle Complete</h4>
          <p className="text-xs text-slate-600">
            You can return to the first step to test a different MSME scenario (such as high-risk tech startup or high-volume supermarket) to see how alternate data triggers entirely unique diagnostic cards.
          </p>
        </div>
        <button
          onClick={onReset}
          className="w-full sm:w-auto bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs py-3 px-5 rounded-xl transition flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
        >
          Restart Assessment Cycle
          <RotateCcw className="h-3.5 w-3.5" />
        </button>
      </div>

    </div>
  );
}
