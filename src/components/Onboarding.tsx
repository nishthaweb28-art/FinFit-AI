/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Building2, Calendar, IndianRupee, FileText, ArrowRight, CheckCircle2, 
  UploadCloud, Sparkles, AlertCircle, FileCheck, HelpCircle, Landmark, Check,
  Database, Info, Link2, ShieldCheck, RefreshCw
} from 'lucide-react';
import { MSMEProfile, DataSource, DataSourceId, ScenarioPreset, StepId } from '../types';
import { INDUSTRIES, LOAN_PURPOSES, SCENARIO_PRESETS } from '../data/defaultData';

interface OnboardingProps {
  currentStep: StepId;
  setCurrentStep: (s: StepId) => void;
  setFurthestStep: (n: number) => void;
  furthestStep: number;
  profile: MSMEProfile;
  setProfile: (p: MSMEProfile) => void;
  dataSources: DataSource[];
  setSources: (s: DataSource[]) => void;
  onNext: () => void;
  activePresetName: string;
  setActivePresetName: (n: string) => void;
}

export default function Onboarding({
  currentStep,
  setCurrentStep,
  setFurthestStep,
  furthestStep,
  profile,
  setProfile,
  dataSources,
  setSources,
  onNext,
  activePresetName,
  setActivePresetName
}: OnboardingProps) {
  const [modalSource, setModalSource] = useState<DataSource | null>(null);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    const numericFields = [
      'yearsOfOperation', 'annualTurnover', 'loanRequirement', 'netProfit',
      'currentAssets', 'currentLiabilities', 'monthlyCashInflow', 'monthlyCashOutflow',
      'existingMonthlyEMI', 'totalOutstandingDebt', 'numberOfEmployees', 'previousTurnover'
    ];
    setProfile({
      ...profile,
      [name]: numericFields.includes(name)
        ? Number(value) || 0
        : value
    });
    if (activePresetName) {
      setActivePresetName('');
    }
  };

  const handlePresetSelect = (preset: ScenarioPreset) => {
    setActivePresetName(preset.name);
    setProfile({ ...preset.profile });
    
    // Set matching data sources
    const updatedSources = dataSources.map(src => ({
      ...src,
      isConnected: preset.connectedSources.includes(src.id),
      isUploading: false
    }));
    setSources(updatedSources);
  };

  const toggleSourceConnection = (id: DataSourceId) => {
    const source = dataSources.find(s => s.id === id);
    if (!source) return;

    if (source.isConnected) {
      // Disconnect
      setSources(dataSources.map(s => s.id === id ? { ...s, isConnected: false } : s));
      setActivePresetName('');
    } else {
      // Trigger short simulated uploading/connecting state
      setModalSource(source);
    }
  };

  const handleSimulateUpload = (sourceId: DataSourceId) => {
    setSources(dataSources.map(s => s.id === sourceId ? { ...s, isUploading: true } : s));
    setModalSource(null);
    setUploadProgress(0);

    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev === null) return 0;
        if (prev >= 100) {
          clearInterval(interval);
          setSources(dataSources.map(s => s.id === sourceId ? { ...s, isUploading: false, isConnected: true } : s));
          setUploadProgress(null);
          setActivePresetName('');
          return null;
        }
        return prev + 25;
      });
    }, 200);
  };

  // Quick action to connect recommended sources
  const handleAutoConnectRecommended = () => {
    setSources(dataSources.map(s => 
      ['gst', 'bank', 'financials'].includes(s.id) ? { ...s, isConnected: true } : s
    ));
    setActivePresetName('');
  };

  // Quick action to disconnect all sources to demonstrate empty state
  const handleDisconnectAll = () => {
    setSources(dataSources.map(s => ({ ...s, isConnected: false })));
    setActivePresetName('');
  };

  const activeConfidence = dataSources
    .filter(s => s.isConnected)
    .reduce((sum, s) => sum + s.weight, 0);

  const connectedCount = dataSources.filter(s => s.isConnected).length;

  // Render Business Profile Form & Presets
  if (currentStep === 'profile') {
    return (
      <div id="onboarding-screen-profile" className="max-w-7xl mx-auto px-6 md:px-12 py-10 space-y-10">
        
        {/* Scenario Presets Selector */}
        <div id="presets-panel" className="bg-gradient-to-r from-blue-50/50 via-indigo-50/30 to-transparent border border-slate-200/40 rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.01),0_10px_20px_rgba(0,0,0,0.005)] backdrop-blur-xs">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-blue-600 animate-pulse" />
                Select MSME Underwriting Target (Presets)
              </h3>
              <p className="text-xs text-slate-600 max-w-xl">
                Choose a pre-configured MSME scenario to instantly load realistic financials and compliant regulatory documents.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {SCENARIO_PRESETS.map((preset) => {
                const isSelected = activePresetName === preset.name;
                return (
                  <button
                    key={preset.name}
                    id={`preset-btn-${preset.name.toLowerCase().replace(/\s+/g, '-')}`}
                    onClick={() => handlePresetSelect(preset)}
                    className={`px-4 py-2.5 text-xs font-bold rounded-xl transition-all duration-200 border text-left cursor-pointer ${
                      isSelected
                        ? 'bg-blue-600 text-white border-blue-600 shadow-[0_4px_12px_rgba(37,99,235,0.2)]'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50 shadow-xs'
                    }`}
                  >
                    {preset.name}
                  </button>
                );
              })}
            </div>
          </div>
          {activePresetName && (
            <div className="mt-4 pt-4 border-t border-blue-100/40 text-xs text-slate-600 flex items-center gap-2">
              <span className="font-bold text-blue-700">Enterprise Profile:</span>
              <span>{SCENARIO_PRESETS.find(p => p.name === activePresetName)?.description}</span>
            </div>
          )}
        </div>

        {/* Main Form and Snapshot Column */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Profile Inputs (Left Side - 7 cols) */}
          <div id="profile-inputs-card" className="lg:col-span-7 bg-white/90 border border-slate-200/40 rounded-3xl p-6 md:p-8 shadow-[0_1px_3px_rgba(0,0,0,0.01),0_20px_40px_rgba(0,0,0,0.015)] backdrop-blur-md space-y-6">
            <div className="flex items-center gap-3 pb-4 border-b border-slate-100/60">
              <div className="p-2.5 rounded-xl bg-blue-50/40 text-blue-600 border border-blue-100/30">
                <Building2 className="h-6 w-6" />
              </div>
              <div>
                <h2 className="text-xl font-extrabold tracking-tight text-slate-900">1. MSME Business Profile</h2>
                <p className="text-xs text-slate-500">Provide basic firmography and borrowing requirements</p>
              </div>
            </div>

            <div className="space-y-6">
              {/* Section 1: Basic Information */}
              <div>
                <h4 className="text-xs font-black uppercase text-blue-600 tracking-wider font-mono border-b border-slate-100 pb-1.5 mb-4">
                  Section 1: Basic Firmography
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {/* Business Name */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider font-mono">Business Registered Name</label>
                    <input
                      type="text"
                      name="businessName"
                      id="input-business-name"
                      value={profile.businessName}
                      onChange={handleInputChange}
                      placeholder="e.g. Swastik Garments Ltd."
                      className="w-full text-sm px-4 py-3 bg-slate-50/40 hover:bg-slate-50/80 border border-slate-200/50 rounded-xl focus:bg-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-600 focus:outline-none transition-all duration-200"
                    />
                  </div>

                  {/* Industry classification */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider font-mono">Industry / Sector</label>
                    <select
                      name="industry"
                      id="input-industry"
                      value={profile.industry}
                      onChange={handleInputChange}
                      className="w-full text-sm px-4 py-3 bg-slate-50/40 hover:bg-slate-50/80 border border-slate-200/50 rounded-xl focus:bg-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-600 focus:outline-none transition-all duration-200"
                    >
                      <option value="">Select industry classification</option>
                      {INDUSTRIES.map(ind => (
                        <option key={ind} value={ind}>{ind}</option>
                      ))}
                    </select>
                  </div>

                  {/* Years of operation */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider font-mono">Business Age (Years)</label>
                    <div className="relative flex items-center">
                      <input
                        type="number"
                        name="yearsOfOperation"
                        id="input-years-of-operation"
                        value={profile.yearsOfOperation || ''}
                        onChange={handleInputChange}
                        placeholder="e.g. 5"
                        min="0"
                        className="w-full text-sm px-4 py-3 bg-slate-50/40 hover:bg-slate-50/80 border border-slate-200/50 rounded-xl focus:bg-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-600 focus:outline-none transition-all duration-200"
                      />
                      <span className="absolute right-4 text-xs font-mono text-slate-400">Years</span>
                    </div>
                  </div>

                  {/* Number of Employees */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider font-mono">Number of Employees</label>
                    <div className="relative flex items-center">
                      <input
                        type="number"
                        name="numberOfEmployees"
                        id="input-number-of-employees"
                        value={profile.numberOfEmployees || ''}
                        onChange={handleInputChange}
                        placeholder="e.g. 15"
                        min="0"
                        className="w-full text-sm px-4 py-3 bg-slate-50/40 hover:bg-slate-50/80 border border-slate-200/50 rounded-xl focus:bg-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-600 focus:outline-none transition-all duration-200"
                      />
                      <span className="absolute right-4 text-xs font-mono text-slate-400">Headcount</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Section 2: Financial Position */}
              <div>
                <h4 className="text-xs font-black uppercase text-blue-600 tracking-wider font-mono border-b border-slate-100 pb-1.5 mb-4">
                  Section 2: Financial Position
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {/* Annual turnover */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider font-mono">Annual Turnover (INR)</label>
                    <div className="relative flex items-center">
                      <input
                        type="number"
                        name="annualTurnover"
                        id="input-annual-turnover"
                        value={profile.annualTurnover || ''}
                        onChange={handleInputChange}
                        placeholder="e.g. 250"
                        min="0"
                        className="w-full text-sm pl-4 pr-16 py-3 bg-slate-50/40 hover:bg-slate-50/80 border border-slate-200/50 rounded-xl focus:bg-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-600 focus:outline-none transition-all duration-200"
                      />
                      <span className="absolute right-4 text-xs font-mono text-slate-400">Lakhs</span>
                    </div>
                  </div>

                  {/* Previous turnover */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider font-mono">Prev. Turnover (YoY Growth - Opt)</label>
                    <div className="relative flex items-center">
                      <input
                        type="number"
                        name="previousTurnover"
                        id="input-previous-turnover"
                        value={profile.previousTurnover || ''}
                        onChange={handleInputChange}
                        placeholder="e.g. 210"
                        min="0"
                        className="w-full text-sm pl-4 pr-16 py-3 bg-slate-50/40 hover:bg-slate-50/80 border border-slate-200/50 rounded-xl focus:bg-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-600 focus:outline-none transition-all duration-200"
                      />
                      <span className="absolute right-4 text-xs font-mono text-slate-400">Lakhs</span>
                    </div>
                  </div>

                  {/* Net Profit */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider font-mono">Net Profit (INR)</label>
                    <div className="relative flex items-center">
                      <input
                        type="number"
                        name="netProfit"
                        id="input-net-profit"
                        value={profile.netProfit || ''}
                        onChange={handleInputChange}
                        placeholder="e.g. 35"
                        min="0"
                        className="w-full text-sm pl-4 pr-16 py-3 bg-slate-50/40 hover:bg-slate-50/80 border border-slate-200/50 rounded-xl focus:bg-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-600 focus:outline-none transition-all duration-200"
                      />
                      <span className="absolute right-4 text-xs font-mono text-slate-400">Lakhs</span>
                    </div>
                  </div>

                  {/* Current Assets */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider font-mono">Current Assets (INR)</label>
                    <div className="relative flex items-center">
                      <input
                        type="number"
                        name="currentAssets"
                        id="input-current-assets"
                        value={profile.currentAssets || ''}
                        onChange={handleInputChange}
                        placeholder="e.g. 50"
                        min="0"
                        className="w-full text-sm pl-4 pr-16 py-3 bg-slate-50/40 hover:bg-slate-50/80 border border-slate-200/50 rounded-xl focus:bg-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-600 focus:outline-none transition-all duration-200"
                      />
                      <span className="absolute right-4 text-xs font-mono text-slate-400">Lakhs</span>
                    </div>
                  </div>

                  {/* Current Liabilities */}
                  <div className="space-y-1.5 md:col-span-2">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider font-mono">Current Liabilities (INR)</label>
                    <div className="relative flex items-center">
                      <input
                        type="number"
                        name="currentLiabilities"
                        id="input-current-liabilities"
                        value={profile.currentLiabilities || ''}
                        onChange={handleInputChange}
                        placeholder="e.g. 25"
                        min="0"
                        className="w-full text-sm pl-4 pr-16 py-3 bg-slate-50/40 hover:bg-slate-50/80 border border-slate-200/50 rounded-xl focus:bg-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-600 focus:outline-none transition-all duration-200"
                      />
                      <span className="absolute right-4 text-xs font-mono text-slate-400">Lakhs</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Section 3: Cash Flow & Debt */}
              <div>
                <h4 className="text-xs font-black uppercase text-blue-600 tracking-wider font-mono border-b border-slate-100 pb-1.5 mb-4">
                  Section 3: Operating Cash Flow & Debt
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {/* Monthly Cash Inflow */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider font-mono">Monthly Cash Inflow (INR)</label>
                    <div className="relative flex items-center">
                      <input
                        type="number"
                        name="monthlyCashInflow"
                        id="input-monthly-cash-inflow"
                        value={profile.monthlyCashInflow || ''}
                        onChange={handleInputChange}
                        placeholder="e.g. 20"
                        min="0"
                        className="w-full text-sm pl-4 pr-16 py-3 bg-slate-50/40 hover:bg-slate-50/80 border border-slate-200/50 rounded-xl focus:bg-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-600 focus:outline-none transition-all duration-200"
                      />
                      <span className="absolute right-4 text-xs font-mono text-slate-400">Lakhs</span>
                    </div>
                  </div>

                  {/* Monthly Cash Outflow */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider font-mono">Monthly Cash Outflow (INR)</label>
                    <div className="relative flex items-center">
                      <input
                        type="number"
                        name="monthlyCashOutflow"
                        id="input-monthly-cash-outflow"
                        value={profile.monthlyCashOutflow || ''}
                        onChange={handleInputChange}
                        placeholder="e.g. 15"
                        min="0"
                        className="w-full text-sm pl-4 pr-16 py-3 bg-slate-50/40 hover:bg-slate-50/80 border border-slate-200/50 rounded-xl focus:bg-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-600 focus:outline-none transition-all duration-200"
                      />
                      <span className="absolute right-4 text-xs font-mono text-slate-400">Lakhs</span>
                    </div>
                  </div>

                  {/* Existing Monthly EMI */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider font-mono">Existing Monthly EMI (INR)</label>
                    <div className="relative flex items-center">
                      <input
                        type="number"
                        name="existingMonthlyEMI"
                        id="input-existing-monthly-emi"
                        value={profile.existingMonthlyEMI || ''}
                        onChange={handleInputChange}
                        placeholder="e.g. 1.5"
                        min="0"
                        className="w-full text-sm pl-4 pr-16 py-3 bg-slate-50/40 hover:bg-slate-50/80 border border-slate-200/50 rounded-xl focus:bg-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-600 focus:outline-none transition-all duration-200"
                      />
                      <span className="absolute right-4 text-xs font-mono text-slate-400">Lakhs</span>
                    </div>
                  </div>

                  {/* Total Outstanding Debt */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider font-mono">Total Outstanding Debt (INR)</label>
                    <div className="relative flex items-center">
                      <input
                        type="number"
                        name="totalOutstandingDebt"
                        id="input-total-outstanding-debt"
                        value={profile.totalOutstandingDebt || ''}
                        onChange={handleInputChange}
                        placeholder="e.g. 30"
                        min="0"
                        className="w-full text-sm pl-4 pr-16 py-3 bg-slate-50/40 hover:bg-slate-50/80 border border-slate-200/50 rounded-xl focus:bg-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-600 focus:outline-none transition-all duration-200"
                      />
                      <span className="absolute right-4 text-xs font-mono text-slate-400">Lakhs</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Section 4: Borrowing & Compliance */}
              <div>
                <h4 className="text-xs font-black uppercase text-blue-600 tracking-wider font-mono border-b border-slate-100 pb-1.5 mb-4">
                  Section 4: Borrowing & Statutory Compliance
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {/* Loan requirements */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider font-mono">Requested Loan Amount (INR)</label>
                    <div className="relative flex items-center">
                      <input
                        type="number"
                        name="loanRequirement"
                        id="input-loan-requirement"
                        value={profile.loanRequirement || ''}
                        onChange={handleInputChange}
                        placeholder="e.g. 45"
                        min="0"
                        className="w-full text-sm pl-4 pr-16 py-3 bg-slate-50/40 hover:bg-slate-50/80 border border-slate-200/50 rounded-xl focus:bg-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-600 focus:outline-none transition-all duration-200"
                      />
                      <span className="absolute right-4 text-xs font-mono text-slate-400">Lakhs</span>
                    </div>
                  </div>

                  {/* Loan Purpose */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider font-mono">Purpose of Loan</label>
                    <select
                      name="purposeOfLoan"
                      id="input-purpose-of-loan"
                      value={profile.purposeOfLoan}
                      onChange={handleInputChange}
                      className="w-full text-sm px-4 py-3 bg-slate-50/40 hover:bg-slate-50/80 border border-slate-200/50 rounded-xl focus:bg-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-600 focus:outline-none transition-all duration-200"
                    >
                      <option value="">Select primary loan purpose</option>
                      {LOAN_PURPOSES.map(p => (
                        <option key={p} value={p}>{p}</option>
                      ))}
                    </select>
                  </div>

                  {/* GST Filing Status */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider font-mono">GST Filing Status</label>
                    <select
                      name="gstFilingStatus"
                      id="input-gst-filing-status"
                      value={profile.gstFilingStatus || 'Filed on time'}
                      onChange={handleInputChange}
                      className="w-full text-sm px-4 py-3 bg-slate-50/40 hover:bg-slate-50/80 border border-slate-200/50 rounded-xl focus:bg-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-600 focus:outline-none transition-all duration-200"
                    >
                      <option value="Filed on time">Filed on time</option>
                      <option value="Delayed">Delayed</option>
                      <option value="Not filed">Not filed</option>
                    </select>
                  </div>

                  {/* Income Tax Filing Status */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider font-mono">Income Tax Filing Status</label>
                    <select
                      name="incomeTaxFilingStatus"
                      id="input-it-filing-status"
                      value={profile.incomeTaxFilingStatus || 'Filed on time'}
                      onChange={handleInputChange}
                      className="w-full text-sm px-4 py-3 bg-slate-50/40 hover:bg-slate-50/80 border border-slate-200/50 rounded-xl focus:bg-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-600 focus:outline-none transition-all duration-200"
                    >
                      <option value="Filed on time">Filed on time</option>
                      <option value="Delayed">Delayed</option>
                      <option value="Not filed">Not filed</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Dynamic Credit Summary Snapshot (Right Side - 5 cols) */}
          <div id="underwriting-preview-panel" className="lg:col-span-5 bg-gradient-to-br from-[#0a0d14] via-[#0e1322] to-[#06080c] text-white border border-slate-800/80 rounded-3xl p-6 md:p-8 flex flex-col justify-between shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 h-40 w-40 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono tracking-wider text-blue-400 uppercase font-bold">
                  Underwriting Assessment Summary
                </span>
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                </span>
              </div>

              <div className="space-y-2">
                <p className="text-xs text-slate-400">Target MSME Loan Applicant</p>
                <h2 className="text-2xl font-extrabold font-sans tracking-tight leading-tight text-white">
                  {profile.businessName || 'Unnamed Business'}
                </h2>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 pt-1.5">
                  <span className="px-2.5 py-0.5 rounded bg-[#161e2e] text-slate-300 font-mono text-[10px] border border-slate-800/80">
                    {profile.industry || 'No Industry selected'}
                  </span>
                  <span className="px-2.5 py-0.5 rounded bg-[#161e2e] text-slate-300 font-mono text-[10px] border border-slate-800/80">
                    {profile.yearsOfOperation ? `${profile.yearsOfOperation}y operation` : 'New enterprise'}
                  </span>
                </div>
              </div>

              <div className="border-t border-slate-800/50 my-4" />

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#111726]/80 p-3.5 rounded-xl border border-slate-800/40">
                  <p className="text-[10px] font-mono text-slate-400 uppercase">ANNUAL TURNOVER</p>
                  <p className="text-lg font-bold text-slate-100 flex items-center gap-0.5 mt-0.5">
                    <span className="text-xs text-slate-500">₹</span>
                    {profile.annualTurnover ? `${profile.annualTurnover} L` : '—'}
                  </p>
                </div>
                <div className="bg-[#111726]/80 p-3.5 rounded-xl border border-slate-800/40">
                  <p className="text-[10px] font-mono text-slate-400 uppercase">LOAN REQUEST</p>
                  <p className="text-lg font-bold text-blue-400 flex items-center gap-0.5 mt-0.5">
                    <span className="text-xs text-blue-500">₹</span>
                    {profile.loanRequirement ? `${profile.loanRequirement} L` : '—'}
                  </p>
                </div>
              </div>

              <div className="bg-slate-900/40 p-4 rounded-xl border border-slate-800/40 space-y-1">
                <p className="text-[10px] font-mono text-slate-400 uppercase">INTENDED REVENUE USAGE</p>
                <p className="text-xs text-slate-300 leading-relaxed font-medium">
                  {profile.purposeOfLoan || 'Not specified'}
                </p>
              </div>
            </div>

            <div className="pt-6">
              <button
                id="analyze-trigger-btn"
                onClick={onNext}
                disabled={!profile.businessName || !profile.industry}
                className={`w-full py-4 px-6 font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition-all duration-300 ${
                  profile.businessName && profile.industry
                    ? 'bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white shadow-[0_4px_12px_rgba(37,99,235,0.25)] cursor-pointer'
                    : 'bg-[#111726] text-slate-500 border border-slate-800/80 cursor-not-allowed'
                }`}
              >
                Proceed to Data Sources
                <ArrowRight className="h-4 w-4" />
              </button>
              {!profile.businessName && (
                <p className="text-[10px] text-center text-slate-500 mt-2">
                  * Please input a business name to enable data integration
                </p>
              )}
            </div>
          </div>

        </div>
      </div>
    );
  }

  // Render Data Sources Step ('sources')
  return (
    <div id="onboarding-screen-sources" className="max-w-7xl mx-auto px-6 md:px-12 py-10 space-y-8">
      
      {/* Active Profile Summary Card */}
      <div className="bg-[#fafafc] border border-slate-200/50 rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600">
            <Building2 className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[9px] font-bold text-slate-400 uppercase">Active Application Under Review</span>
            </div>
            <h3 className="text-base font-bold text-slate-800 leading-tight">
              {profile.businessName} <span className="text-xs text-slate-400 font-normal">({profile.industry})</span>
            </h3>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <div className="bg-white px-3 py-1.5 rounded-lg border border-slate-200/60 text-slate-600 font-medium">
            Turnover: <span className="font-bold text-slate-900">₹{profile.annualTurnover}L</span>
          </div>
          <div className="bg-white px-3 py-1.5 rounded-lg border border-slate-200/60 text-slate-600 font-medium">
            Requirement: <span className="font-bold text-blue-600">₹{profile.loanRequirement}L</span>
          </div>
          <button
            onClick={() => {
              setCurrentStep('profile');
            }}
            className="text-xs text-slate-500 hover:text-blue-600 font-semibold px-2 py-1.5 rounded hover:bg-slate-100 cursor-pointer transition"
          >
            Edit Profile
          </button>
        </div>
      </div>

      {/* Header for Data Sources */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
        <div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">2. Connected Alternative Data Feeds</h2>
          <p className="text-xs text-slate-500">Connect non-traditional transaction, tax, and labor registries to calibrate the AI credit model</p>
        </div>
        <div className="flex items-center gap-2">
          {connectedCount > 0 && (
            <button
              onClick={handleDisconnectAll}
              className="text-xs font-semibold text-slate-500 hover:text-red-600 bg-white hover:bg-red-50 border border-slate-200/60 rounded-lg px-3 py-1.5 flex items-center gap-1 cursor-pointer transition"
            >
              Disconnect All
            </button>
          )}
          <div className="text-xs font-mono text-slate-600 bg-[#fafafc] border border-slate-200/40 rounded-lg px-3 py-1.5 flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-500 inline-block" />
            Integrations connected: <span className="font-bold text-slate-900">{connectedCount} / {dataSources.length}</span>
          </div>
        </div>
      </div>

      {/* Upload progress bar when simulated */}
      <AnimatePresence>
        {uploadProgress !== null && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-blue-50/50 border border-blue-100/40 rounded-xl p-4 overflow-hidden"
          >
            <div className="flex justify-between items-center text-xs text-blue-700 font-bold mb-1 font-mono">
              <span className="flex items-center gap-1.5">
                <span className="animate-spin h-3.5 w-3.5 border-2 border-blue-600 border-t-transparent rounded-full" />
                ESTABLISHING SECURE OAUTH API HANDSHAKE...
              </span>
              <span>{uploadProgress}%</span>
            </div>
            <div className="w-full bg-blue-100/40 h-1.5 rounded-full overflow-hidden">
              <div className="bg-blue-600 h-full transition-all duration-150" style={{ width: `${uploadProgress}%` }} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Content Area - Check for Empty State */}
      {connectedCount === 0 ? (
        /* Empty State */
        <motion.div 
          id="empty-sources-state"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white border border-slate-200/50 rounded-3xl p-10 text-center space-y-5 shadow-xs"
        >
          <div className="mx-auto h-16 w-16 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600">
            <Database className="h-8 w-8 animate-pulse" />
          </div>
          <div className="space-y-2 max-w-md mx-auto">
            <h3 className="text-base font-bold text-slate-900">Alternative Data Pipeline Disconnected</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Connect business information to generate an AI Financial Health Card. Syncing tax registries, checking account cash flows, and company records maximizes underwriting accuracy and interest rate discounts.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={handleAutoConnectRecommended}
              className="w-full sm:w-auto px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition shadow-[0_4px_12px_rgba(37,99,235,0.2)] cursor-pointer"
            >
              <UploadCloud className="h-4 w-4" />
              Auto-Connect Recommended Feeds
            </button>
            <button
              onClick={() => {
                // Connect just Bank statements
                setSources(dataSources.map(s => s.id === 'bank' ? { ...s, isConnected: true } : s));
              }}
              className="w-full sm:w-auto px-5 py-2.5 bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold text-xs rounded-xl border border-slate-200/80 cursor-pointer transition"
            >
              Connect Bank Statements Only
            </button>
          </div>
        </motion.div>
      ) : (
        /* Interactive Data Sources Grid */
        <div id="sources-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {dataSources.map((source) => {
            const isConnected = source.isConnected;
            const isUploading = source.isUploading;

            // Map data qualities dynamically
            const qualityMap: Record<DataSourceId, string> = {
              gst: 'Excellent (GSTR-1, 3B Verifications)',
              bank: 'High (24-Month Transaction History)',
              financials: 'High (Verified CA Audited Sheets)',
              aa: 'Excellent (Live Current Account streams)',
              upi: 'Excellent (High-Velocity Micro-transacting)',
              epfo: 'Medium (Active employee registries)',
              mca: 'High (Director & registrar listings)'
            };
            const qualityIndicator = qualityMap[source.id] || 'High Integrity';

            return (
              <motion.div
                key={source.id}
                id={`source-card-${source.id}`}
                whileHover={{ scale: 1.02, y: -4 }}
                transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                className={`flex flex-col justify-between rounded-2xl p-5 border transition-all duration-300 ${
                  isConnected
                    ? 'border-emerald-500/20 shadow-[0_4px_25px_-5px_rgba(16,185,129,0.06)] bg-gradient-to-b from-emerald-50/10 to-emerald-50/20'
                    : 'bg-white border-slate-200/50 hover:border-slate-300 hover:shadow-[0_8px_30px_rgba(0,0,0,0.025)]'
                }`}
              >
                <div className="space-y-3.5">
                  {/* Card Header */}
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-slate-400">
                        {source.category} FEED
                      </span>
                      <h4 className="text-sm font-bold text-slate-800 mt-0.5">{source.name}</h4>
                    </div>
                    
                    {/* Visual Badge Indicator */}
                    {isConnected ? (
                      <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded-full">
                        Connected ✓
                      </span>
                    ) : isUploading ? (
                      <span className="flex items-center gap-1 text-[10px] font-bold text-blue-700 bg-blue-50 border border-blue-100 px-2 py-0.5 rounded-full animate-pulse">
                        Syncing...
                      </span>
                    ) : (
                      <span className="text-[10px] font-bold text-slate-400 bg-slate-50 border border-slate-100 px-2 py-0.5 rounded-full">
                        Missing
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-slate-500 leading-relaxed min-h-[44px]">
                    {source.description}
                  </p>

                  {/* Quality and Updated metadata */}
                  <div className="border-t border-slate-100/80 pt-3 space-y-1.5 font-mono text-[9px] text-slate-400">
                    <div className="flex justify-between">
                      <span>DATA QUALITY:</span>
                      <span className={isConnected ? 'text-slate-700 font-bold' : 'text-slate-400'}>
                        {isConnected ? qualityIndicator : 'Awaiting sync'}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>LAST UPDATED:</span>
                      <span className="text-slate-700 font-bold">
                        {isConnected ? 'Synced 2 mins ago' : '—'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Card Button */}
                <div className="mt-4 pt-3 border-t border-slate-100/50">
                  <button
                    id={`source-btn-${source.id}`}
                    onClick={() => toggleSourceConnection(source.id)}
                    className={`w-full py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all duration-150 cursor-pointer ${
                      isConnected
                        ? 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-100/50'
                        : 'bg-[#fafafc] hover:bg-blue-50/50 hover:text-blue-700 border border-slate-200/50 hover:border-blue-100 text-slate-600'
                    }`}
                  >
                    {isConnected ? (
                      <>
                        <Check className="h-3 w-3" />
                        Disconnect Feed
                      </>
                    ) : (
                      <>
                        <UploadCloud className="h-3 w-3" />
                        Integrate Feed
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Primary Navigation Trigger */}
      <div className="pt-6 flex flex-col sm:flex-row gap-4 items-center justify-between border-t border-slate-100/80">
        <div className="text-center sm:text-left">
          <h4 className="text-sm font-bold text-slate-800">Alternative Data Verification Completed?</h4>
          <p className="text-xs text-slate-500">Run the multi-dimensional AI scoring model once you have connected the desired financial feeds.</p>
        </div>
        <div className="flex w-full sm:w-auto gap-3">
          <button
            onClick={() => {
              setCurrentStep('profile');
            }}
            className="w-full sm:w-auto px-5 py-3 bg-white hover:bg-slate-50 text-slate-600 font-bold text-xs rounded-xl border border-slate-200 transition cursor-pointer"
          >
            ← Back to Profile
          </button>
          <button
            id="proceed-scoring-btn"
            onClick={onNext}
            disabled={connectedCount === 0}
            className={`w-full sm:w-auto px-6 py-3 font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition-all duration-200 ${
              connectedCount > 0
                ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-[0_4px_12px_rgba(37,99,235,0.2)] cursor-pointer'
                : 'bg-slate-100 text-slate-400 border border-slate-200/40 cursor-not-allowed'
            }`}
          >
            Generate Financial Health Card
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Simulated Connect Modal */}
      <AnimatePresence>
        {modalSource && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-3xl border border-slate-200/50 shadow-2xl max-w-md w-full p-6 space-y-5"
            >
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-blue-50 text-blue-600 border border-blue-100/50">
                    <UploadCloud className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">Syncing {modalSource.name} Feed</h3>
                    <p className="text-[10px] text-slate-400 font-mono">Consent-based credentialing</p>
                  </div>
                </div>
                <button
                  onClick={() => setModalSource(null)}
                  className="text-slate-400 hover:text-slate-600 p-1 rounded-full hover:bg-slate-50 cursor-pointer"
                >
                  ✕
                </button>
              </div>

              <div className="bg-[#fafafc] rounded-xl p-4 space-y-3 border border-slate-200/40">
                <p className="text-xs text-slate-600 font-bold">
                  Select connection protocol for testing:
                </p>
                <div className="grid grid-cols-1 gap-2.5">
                  <button
                    onClick={() => handleSimulateUpload(modalSource.id)}
                    className="flex items-center justify-between p-3 rounded-lg border border-slate-200 bg-white hover:border-blue-500 hover:bg-blue-50/20 text-left transition-all cursor-pointer"
                  >
                    <div>
                      <span className="block text-xs font-bold text-slate-800">Automatic API Handshake</span>
                      <span className="block text-[10px] text-slate-400">Secure OAuth 2.0 institutional consent</span>
                    </div>
                    <ArrowRight className="h-3.5 w-3.5 text-blue-500" />
                  </button>
                  <button
                    onClick={() => handleSimulateUpload(modalSource.id)}
                    className="flex items-center justify-between p-3 rounded-lg border border-slate-200 bg-white hover:border-blue-500 hover:bg-blue-50/20 text-left transition-all cursor-pointer"
                  >
                    <div>
                      <span className="block text-xs font-bold text-slate-800">Upload Extracted Documents</span>
                      <span className="block text-[10px] text-slate-400">Supports PDF, XLSX, XML and JSON statements</span>
                    </div>
                    <ArrowRight className="h-3.5 w-3.5 text-blue-500" />
                  </button>
                </div>
              </div>

              <p className="text-[10px] text-slate-400 leading-normal font-mono">
                Consent is managed cryptographically in compliance with RBI Account Aggregator guidelines. Alternate data is encrypted in transit and at rest, parsed instantly server-side, and immediately destroyed upon diagnostic session end.
              </p>

              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => setModalSource(null)}
                  className="w-1/2 py-2.5 text-xs font-semibold text-slate-600 bg-slate-50 border border-slate-200/60 hover:bg-slate-100 rounded-xl transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleSimulateUpload(modalSource.id)}
                  className="w-1/2 py-2.5 text-xs font-bold text-white bg-blue-600 hover:bg-blue-500 rounded-xl transition shadow-md shadow-blue-100 cursor-pointer"
                >
                  Fast Connect
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
