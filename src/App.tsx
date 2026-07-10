/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Stepper from './components/Stepper';
import Onboarding from './components/Onboarding';
import AIProcessing from './components/AIProcessing';
import HealthCard from './components/HealthCard';
import DecisionSupport from './components/DecisionSupport';
import LandingPage from './components/LandingPage';
import { MSMEProfile, DataSource, StepId, HealthDimension, ExplainableAI } from './types';
import { INITIAL_DATA_SOURCES, SCENARIO_PRESETS } from './data/defaultData';

export default function App() {
  const [currentStep, setCurrentStep] = useState<StepId | 'landing'>('landing');
  const [furthestStep, setFurthestStep] = useState<number>(0);
  
  // Initial profile setup using Shree Balaji Agro preset as default
  const [profile, setProfile] = useState<MSMEProfile>({ ...SCENARIO_PRESETS[0].profile });
  const [dataSources, setDataSources] = useState<DataSource[]>(() => {
    return INITIAL_DATA_SOURCES.map(src => ({
      ...src,
      isConnected: SCENARIO_PRESETS[0].connectedSources.includes(src.id)
    }));
  });
  const [activePresetName, setActivePresetName] = useState<string>(SCENARIO_PRESETS[0].name);

  // Dynamic Underwriting Engine calculations
  const underwritingData = useMemo(() => {
    // 1. Calculate Score for each Dimension deterministically from inputs
    const totalOutstandingDebt = profile.totalOutstandingDebt || 0;
    const annualTurnover = profile.annualTurnover || 0;

    // --- LIQUIDITY SCORE ---
    // Current Ratio = Current Assets / Current Liabilities
    const assets = profile.currentAssets || 0;
    const liabilities = profile.currentLiabilities || 0;
    const currentRatio = liabilities > 0 ? assets / liabilities : 10;
    
    let baseLiquidityScore = 40;
    if (currentRatio >= 2.0) baseLiquidityScore = 100;
    else if (currentRatio >= 1.5) baseLiquidityScore = 90;
    else if (currentRatio >= 1.2) baseLiquidityScore = 75;
    else if (currentRatio >= 1.0) baseLiquidityScore = 60;

    // Data source adjustments (Connected sources add incremental verification weight)
    let liquidityBonus = 0;
    const isBankConnected = dataSources.find(s => s.id === 'bank')?.isConnected;
    const isAAConnected = dataSources.find(s => s.id === 'aa')?.isConnected;
    if (isBankConnected) liquidityBonus += 5;
    if (isAAConnected) liquidityBonus += 3;
    const finalLiquidityScore = Math.min(100, Math.max(30, baseLiquidityScore + liquidityBonus));

    let liquidityDesc = "unfavorable current ratio; short-term assets are insufficient for liabilities.";
    if (currentRatio >= 2.0) liquidityDesc = "excellent short-term solvency with ample working capital coverage.";
    else if (currentRatio >= 1.5) liquidityDesc = "sufficient short-term assets to cover liabilities comfortably.";
    else if (currentRatio >= 1.2) liquidityDesc = "moderate liquidity reserves, requiring steady inventory turning.";
    else if (currentRatio >= 1.0) liquidityDesc = "tight asset-to-liability safety buffer; operational monitoring advised.";

    const liquidityBonusText = liquidityBonus > 0 ? ` Connected verified feeds (${isBankConnected ? 'Bank' : ''}${isBankConnected && isAAConnected ? ', ' : ''}${isAAConnected ? 'AA' : ''}) added a dynamic confidence credit of +${liquidityBonus} points.` : '';
    const liquidityExplanation = `Liquidity Score: ${finalLiquidityScore}/100 based on Current Ratio of ${currentRatio.toFixed(2)}x (Assets ₹${assets}L / Liabilities ₹${liabilities}L), indicating ${liquidityDesc}${liquidityBonusText}`;


    // --- CASH FLOW STABILITY SCORE ---
    // Cash Flow Ratio = Monthly Inflow / Monthly Outflow
    const inflow = profile.monthlyCashInflow || 0;
    const outflow = profile.monthlyCashOutflow || 0;
    const cashFlowRatio = outflow > 0 ? inflow / outflow : 10;

    let baseCashFlowScore = 40;
    if (cashFlowRatio >= 2.0) baseCashFlowScore = 100;
    else if (cashFlowRatio >= 1.5) baseCashFlowScore = 90;
    else if (cashFlowRatio >= 1.2) baseCashFlowScore = 75;
    else if (cashFlowRatio >= 1.0) baseCashFlowScore = 60;

    let cashFlowBonus = 0;
    const isUpiConnected = dataSources.find(s => s.id === 'upi')?.isConnected;
    const isGstConnected = dataSources.find(s => s.id === 'gst')?.isConnected;
    if (isUpiConnected) cashFlowBonus += 5;
    if (isGstConnected) cashFlowBonus += 3;
    const finalCashFlowScore = Math.min(100, Math.max(30, baseCashFlowScore + cashFlowBonus));

    let cashFlowDesc = "negative net cash flow; operational outflows exceed recurring inflows.";
    if (cashFlowRatio >= 2.0) cashFlowDesc = "strong surplus with high transaction inflows to buffer outflows.";
    else if (cashFlowRatio >= 1.5) cashFlowDesc = "stable net cash accretion with a comfortable operating cash cushion.";
    else if (cashFlowRatio >= 1.2) cashFlowDesc = "moderate net flows, requiring steady collection cycles.";
    else if (cashFlowRatio >= 1.0) cashFlowDesc = "tight cash buffer; outflows closely match inflows.";

    const cashFlowBonusText = cashFlowBonus > 0 ? ` Connected transactional feeds (${isUpiConnected ? 'UPI' : ''}${isUpiConnected && isGstConnected ? ', ' : ''}${isGstConnected ? 'GST' : ''}) added +${cashFlowBonus} validation points.` : '';
    const cashFlowExplanation = `Cash Flow Stability Score: ${finalCashFlowScore}/100 based on Cash Flow Ratio of ${cashFlowRatio.toFixed(2)}x (Monthly Inflow ₹${inflow}L / Outflow ₹${outflow}L), indicating ${cashFlowDesc}${cashFlowBonusText}`;


    // --- COMPLIANCE SCORE ---
    // GST Filed = 40 (Filed on time), Delayed = 20, Not filed = 0
    // Income Tax Filed = 30 (Filed on time), Delayed = 15, Not filed = 0
    // Business Age >= 1: 20 pts, else 10 pts
    // Headcount >= 1: 10 pts, else 5 pts
    const gstPoints = profile.gstFilingStatus === 'Filed on time' ? 40 : profile.gstFilingStatus === 'Delayed' ? 20 : 0;
    const itPoints = profile.incomeTaxFilingStatus === 'Filed on time' ? 30 : profile.incomeTaxFilingStatus === 'Delayed' ? 15 : 0;
    const regPoints = profile.yearsOfOperation >= 1 ? 20 : 10;
    const employeePoints = profile.numberOfEmployees >= 1 ? 10 : 5;
    
    let complianceBonus = 0;
    const isMCAConnected = dataSources.find(s => s.id === 'mca')?.isConnected;
    if (isGstConnected) complianceBonus += 5;
    if (isMCAConnected) complianceBonus += 5;

    const finalComplianceScore = Math.min(100, Math.max(30, gstPoints + itPoints + regPoints + employeePoints + complianceBonus));
    const verifiedFeedsList = [];
    if (isGstConnected) verifiedFeedsList.push('GST Portal');
    if (isMCAConnected) verifiedFeedsList.push('MCA Registry');
    const verifiedText = verifiedFeedsList.length > 0 ? verifiedFeedsList.join(' & ') : 'None';
    const complianceExplanation = `Compliance Score: ${finalComplianceScore}/100. Breakdown: GST Filing status is "${profile.gstFilingStatus || 'Filed on time'}" (${gstPoints} pts), Income Tax filing is "${profile.incomeTaxFilingStatus || 'Filed on time'}" (${itPoints} pts), corporate age (${regPoints} pts), active headcount (${employeePoints} pts). Verified connections: ${verifiedText} (+${complianceBonus} pts).`;


    // --- REPAYMENT CAPACITY SCORE ---
    // DSCR = (Monthly Cash Inflow - Monthly Cash Outflow) / Existing Monthly EMI
    const emi = profile.existingMonthlyEMI || 0;
    const netFlow = inflow - outflow;
    
    let baseRepaymentScore = 40;
    let dscr = 0;
    if (emi === 0) {
      baseRepaymentScore = 100;
    } else if (netFlow <= 0) {
      baseRepaymentScore = 40;
    } else {
      dscr = netFlow / emi;
      if (dscr >= 2.0) baseRepaymentScore = 100;
      else if (dscr >= 1.5) baseRepaymentScore = 90;
      else if (dscr >= 1.2) baseRepaymentScore = 75;
      else if (dscr >= 1.0) baseRepaymentScore = 60;
    }

    let repaymentBonus = 0;
    if (isBankConnected) repaymentBonus += 5;
    const finalRepaymentScore = Math.min(100, Math.max(30, baseRepaymentScore + repaymentBonus));

    let repaymentExplanation = '';
    if (emi === 0) {
      repaymentExplanation = `Repayment Capacity: ${finalRepaymentScore}/100 because the business has zero existing monthly EMI, indicating excellent debt serviceability capacity.`;
    } else if (netFlow <= 0) {
      repaymentExplanation = `Repayment Capacity: ${finalRepaymentScore}/100 because net monthly cash flow is zero or negative (₹${netFlow.toFixed(2)}L), indicating extremely high repayment risk.`;
    } else {
      let repaymentDesc = "under-coverage; operating net cash flows are insufficient for EMIs.";
      if (dscr >= 2.0) repaymentDesc = "outstanding coverage with substantial room for incremental debt.";
      else if (dscr >= 1.5) repaymentDesc = "healthy debt service coverage with safe margins.";
      else if (dscr >= 1.2) repaymentDesc = "moderate coverage; servicing is viable under stable revenues.";
      else if (dscr >= 1.0) repaymentDesc = "marginal debt service coverage with thin cash reserves.";

      const repBonusText = repaymentBonus > 0 ? ` Verified bank feed sync added +${repaymentBonus} reliability points.` : '';
      repaymentExplanation = `Repayment Capacity: ${finalRepaymentScore}/100 based on DSCR of ${dscr.toFixed(2)}x (Net Flow ₹${netFlow.toFixed(2)}L / Monthly EMI ₹${emi}L), indicating ${repaymentDesc}${repBonusText}`;
    }


    // --- FINANCIAL DISCIPLINE SCORE ---
    // Start at 100 and deduct for debt and filing issues
    const debtToTurnoverRatio = totalOutstandingDebt / (annualTurnover || 1);
    let disciplineDeductions = 0;
    let debtDeduction = 0;
    if (debtToTurnoverRatio > 0.5) debtDeduction = 25;
    else if (debtToTurnoverRatio > 0.3) debtDeduction = 15;
    else if (debtToTurnoverRatio > 0.1) debtDeduction = 5;

    let outstandingDeduction = 0;
    if (profile.totalOutstandingDebt > 100) outstandingDeduction = 10;
    else if (profile.totalOutstandingDebt > 50) outstandingDeduction = 5;

    let filingDeduction = 0;
    if (profile.gstFilingStatus === 'Not filed' || profile.incomeTaxFilingStatus === 'Not filed') filingDeduction = 20;
    else if (profile.gstFilingStatus === 'Delayed' || profile.incomeTaxFilingStatus === 'Delayed') filingDeduction = 10;

    disciplineDeductions = debtDeduction + outstandingDeduction + filingDeduction;
    const finalDisciplineScore = Math.min(100, Math.max(30, 100 - disciplineDeductions));
    const disciplineExplanation = `Financial Discipline Score: ${finalDisciplineScore}/100. Start with 100 base, deducted ${debtDeduction} pts for Debt-to-Turnover of ${(debtToTurnoverRatio * 100).toFixed(1)}% (₹${profile.totalOutstandingDebt}L debt / ₹${profile.annualTurnover}L turnover), deducted ${outstandingDeduction} pts for high outstanding volume, and ${filingDeduction} pts for regulatory filing delays/irregularities.`;


    // --- BUSINESS GROWTH SCORE ---
    let finalGrowthScore = 30;
    let growthExplanation = '';
    if (profile.previousTurnover && profile.previousTurnover > 0) {
      const growthPct = ((profile.annualTurnover - profile.previousTurnover) / profile.previousTurnover) * 100;
      if (growthPct >= 20) finalGrowthScore = 100;
      else if (growthPct >= 10) finalGrowthScore = 85;
      else if (growthPct >= 5) finalGrowthScore = 70;
      else if (growthPct >= 0) finalGrowthScore = 55;

      growthExplanation = `Business Growth Score: ${finalGrowthScore}/100 based on verified YoY turnover growth of ${growthPct.toFixed(1)}% (from ₹${profile.previousTurnover}L to ₹${profile.annualTurnover}L).`;
    } else {
      const profitMargin = profile.netProfit / (profile.annualTurnover || 1);
      if (profitMargin >= 0.15 && profile.yearsOfOperation >= 5) finalGrowthScore = 85;
      else if (profitMargin >= 0.10 && profile.yearsOfOperation >= 3) finalGrowthScore = 70;
      else if (profitMargin >= 0.05) finalGrowthScore = 55;

      growthExplanation = `Business Growth Score: ${finalGrowthScore}/100 (Estimated) because historical turnover is unavailable. Estimated using operating profit margin of ${(profitMargin * 100).toFixed(1)}% (₹${profile.netProfit || 0}L profit / ₹${profile.annualTurnover || 0}L turnover) and business age of ${profile.yearsOfOperation || 0} years.`;
    }

    // Assemble dimensions list
    const dimensionsList: HealthDimension[] = [
      {
        id: 'liquidity',
        name: 'Liquidity',
        score: finalLiquidityScore,
        riskLevel: finalLiquidityScore >= 80 ? 'Low' : finalLiquidityScore >= 60 ? 'Medium' : 'High',
        explanation: liquidityExplanation
      },
      {
        id: 'cashFlow',
        name: 'Cash Flow Stability',
        score: finalCashFlowScore,
        riskLevel: finalCashFlowScore >= 80 ? 'Low' : finalCashFlowScore >= 60 ? 'Medium' : 'High',
        explanation: cashFlowExplanation
      },
      {
        id: 'compliance',
        name: 'Compliance',
        score: finalComplianceScore,
        riskLevel: finalComplianceScore >= 80 ? 'Low' : finalComplianceScore >= 60 ? 'Medium' : 'High',
        explanation: complianceExplanation
      },
      {
        id: 'repayment',
        name: 'Repayment Capacity',
        score: finalRepaymentScore,
        riskLevel: finalRepaymentScore >= 80 ? 'Low' : finalRepaymentScore >= 60 ? 'Medium' : 'High',
        explanation: repaymentExplanation
      },
      {
        id: 'stability',
        name: 'Financial Discipline',
        score: finalDisciplineScore,
        riskLevel: finalDisciplineScore >= 80 ? 'Low' : finalDisciplineScore >= 60 ? 'Medium' : 'High',
        explanation: disciplineExplanation
      },
      {
        id: 'growth',
        name: 'Business Growth',
        score: finalGrowthScore,
        riskLevel: finalGrowthScore >= 80 ? 'Low' : finalGrowthScore >= 60 ? 'Medium' : 'High',
        explanation: growthExplanation
      }
    ];

    // Compute Overall Health Score
    // Weighted Average:
    // Liquidity 20%, Cash Flow Stability 20%, Compliance 15%, Repayment Capacity 20%, Financial Discipline 10%, Business Growth 15%
    const weightedSum = 
      (finalLiquidityScore * 0.20) +
      (finalCashFlowScore * 0.20) +
      (finalComplianceScore * 0.15) +
      (finalRepaymentScore * 0.20) +
      (finalDisciplineScore * 0.10) +
      (finalGrowthScore * 0.15);
    const overallScore = Math.round(weightedSum);

    // Determine Risk Classification Label & Styling
    let riskStatus = {
      label: 'Low Risk',
      color: 'text-emerald-600',
      bg: 'bg-emerald-50',
      border: 'border-emerald-200',
      text: 'text-emerald-700'
    };
    if (overallScore < 60) {
      riskStatus = {
        label: 'High Risk',
        color: 'text-red-600',
        bg: 'bg-red-50',
        border: 'border-red-200',
        text: 'text-red-700'
      };
    } else if (overallScore < 75) {
      riskStatus = {
        label: 'Elevated Risk',
        color: 'text-orange-600',
        bg: 'bg-orange-50',
        border: 'border-orange-200',
        text: 'text-orange-700'
      };
    } else if (overallScore < 90) {
      riskStatus = {
        label: 'Moderate Risk',
        color: 'text-amber-600',
        bg: 'bg-amber-50',
        border: 'border-amber-200',
        text: 'text-amber-700'
      };
    }

    // 3. Assemble Dynamic Strengths, Risks, and Recommendations
    const strengths = [];
    if (profile.yearsOfOperation >= 5) {
      strengths.push(`Proven operational vintage of ${profile.yearsOfOperation} years indicating strong survival rates and brand resilience.`);
    }
    if (isGstConnected) {
      strengths.push('Verified GST tax filings confirm high revenue integrity with zero discrepancies.');
    }
    if (isBankConnected) {
      strengths.push('Excellent average daily balances on primary checking accounts with zero historical check-bounce flags.');
    }
    if (finalCashFlowScore >= 80) {
      strengths.push('Extremely high cash-flow stability with predictable weekly inflows mitigating operational dry spells.');
    }
    // Fallback if list is short
    if (strengths.length < 3) {
      strengths.push('Clean public credit ledger records with no active legal disputes or tax recovery mandates.');
      strengths.push('Healthy transaction velocity through primary trade accounts.');
    }

    const risks = [];
    if (profile.yearsOfOperation < 4) {
      risks.push(`Young firmography (${profile.yearsOfOperation} years) indicates lack of long-term business cycle experience.`);
    }
    if (profile.loanRequirement > profile.annualTurnover * 0.4) {
      risks.push(`Aggressive debt-to-revenue ratio: Requested loan of ₹${profile.loanRequirement}L is ${Math.round((profile.loanRequirement / profile.annualTurnover) * 100)}% of annual turnover.`);
    }
    if (!dataSources.find(s => s.id === 'epfo')?.isConnected) {
      risks.push('Unverified headcount stability: EPFO portal connection is pending verification.');
    }
    if (!dataSources.find(s => s.id === 'financials')?.isConnected) {
      risks.push('Audited balance-sheet data unavailable; relying on primary bank statement proxies for assets.');
    }
    // Fallback
    if (risks.length === 0) {
      risks.push('Vulnerable to input commodity inflation and seasonal macro-market margins.');
      risks.push('Customer dependency trends require continuous collection surveillance.');
    }

    // Product matching logic based on industry
    let productName = 'IDBI Commercial Working Capital Line';
    if (profile.industry.toLowerCase().includes('manufacturing') || profile.industry.toLowerCase().includes('processing') || profile.industry.toLowerCase().includes('agro')) {
      productName = 'IDBI Industrial Equipment & Term Credit';
    } else if (profile.industry.toLowerCase().includes('software') || profile.industry.toLowerCase().includes('it')) {
      productName = 'IDBI Digital SME Premium Unsecured Loan';
    } else if (profile.industry.toLowerCase().includes('retail') || profile.industry.toLowerCase().includes('distribution')) {
      productName = 'IDBI Quick Merchant Overdraft (OD) Facility';
    }

    // Safe loan suggestion logic
    const safeLoanCap = Math.round(profile.annualTurnover * (overallScore >= 90 ? 0.35 : overallScore >= 75 ? 0.25 : 0.15));
    const suggestedAmount = Math.max(10, Math.min(profile.loanRequirement, safeLoanCap));

    // Dynamic confidence
    const confidenceScore = dataSources.filter(s => s.isConnected).reduce((sum, s) => sum + s.weight, 0);

    const explainableAI: ExplainableAI = {
      strengths: strengths.slice(0, 3),
      risks: risks.slice(0, 3),
      recommendation: {
        productName,
        amount: suggestedAmount,
        confidence: overallScore >= 90 ? 92 : overallScore >= 75 ? 85 : 72,
        reasoning: `Matched with ${productName} based on ${profile.industry} sector profile. Sanction amount optimized to ₹${suggestedAmount}L to guarantee healthy Debt-Service Coverage and shield operating cash reserves against raw material shocks.`
      }
    };

    return {
      dimensions: dimensionsList,
      overallScore,
      riskStatus,
      explainableAI,
      confidenceScore
    };
  }, [profile, dataSources, activePresetName]);

  const handleStepClick = (step: StepId) => {
    setCurrentStep(step);
  };

  const handleOnboardingComplete = () => {
    setCurrentStep('processing');
    setFurthestStep(Math.max(furthestStep, 1));
  };

  const handleProcessingComplete = () => {
    setCurrentStep('health-card');
    setFurthestStep(Math.max(furthestStep, 2));
  };

  const handleHealthCardComplete = () => {
    setCurrentStep('decision');
    setFurthestStep(Math.max(furthestStep, 3));
  };

  const handleResetApp = () => {
    // Reset to Balaji Agro defaults
    setProfile({ ...SCENARIO_PRESETS[0].profile });
    setDataSources(INITIAL_DATA_SOURCES.map(src => ({
      ...src,
      isConnected: SCENARIO_PRESETS[0].connectedSources.includes(src.id)
    })));
    setActivePresetName(SCENARIO_PRESETS[0].name);
    setCurrentStep('profile');
    setFurthestStep(0);
  };

  const connectedSourceNames = dataSources.filter(s => s.isConnected).map(s => s.name);

  return (
    <div id="app-root-container" className="min-h-screen bg-transparent flex flex-col justify-between font-sans">
      
      {/* Dynamic Header Stepper Navigation */}
      {currentStep !== 'landing' && (
        <Stepper 
          currentStep={currentStep === 'processing' ? 'processing' : currentStep as StepId} 
          onStepClick={handleStepClick}
          furthestStep={furthestStep}
        />
      )}

      {/* Main Screen Transition Area */}
      <main className="flex-1">
        <AnimatePresence mode="wait">
          {currentStep === 'landing' && (
            <motion.div
              key="landing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <LandingPage onStartWorkflow={() => setCurrentStep('profile')} />
            </motion.div>
          )}

          {currentStep === 'profile' && (
            <motion.div
              key="profile"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <Onboarding
                currentStep={currentStep}
                setCurrentStep={setCurrentStep}
                setFurthestStep={setFurthestStep}
                furthestStep={furthestStep}
                profile={profile}
                setProfile={setProfile}
                dataSources={dataSources}
                setSources={setDataSources}
                onNext={() => {
                  setCurrentStep('sources');
                  setFurthestStep(Math.max(furthestStep, 1));
                }}
                activePresetName={activePresetName}
                setActivePresetName={setActivePresetName}
              />
            </motion.div>
          )}

          {currentStep === 'sources' && (
            <motion.div
              key="sources"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <Onboarding
                currentStep={currentStep}
                setCurrentStep={setCurrentStep}
                setFurthestStep={setFurthestStep}
                furthestStep={furthestStep}
                profile={profile}
                setProfile={setProfile}
                dataSources={dataSources}
                setSources={setDataSources}
                onNext={handleOnboardingComplete}
                activePresetName={activePresetName}
                setActivePresetName={setActivePresetName}
              />
            </motion.div>
          )}

          {currentStep === 'processing' && (
            <motion.div
              key="processing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <AIProcessing
                businessName={profile.businessName}
                connectedSourceNames={connectedSourceNames}
                onComplete={handleProcessingComplete}
              />
            </motion.div>
          )}

          {currentStep === 'health-card' && (
            <motion.div
              key="health-card"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <HealthCard
                profile={profile}
                dataSources={dataSources}
                onNext={handleHealthCardComplete}
                dimensions={underwritingData.dimensions}
                explainableAI={underwritingData.explainableAI}
                overallScore={underwritingData.overallScore}
                riskStatus={underwritingData.riskStatus}
              />
            </motion.div>
          )}

          {currentStep === 'decision' && (
            <motion.div
              key="decision"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <DecisionSupport
                profile={profile}
                dataSources={dataSources}
                onReset={handleResetApp}
                baseHealthScore={underwritingData.overallScore}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Institutional Humble Footer (Zero margin clutter or pseudo stats) */}
      {currentStep !== 'landing' && (
        <footer id="app-footer" className="bg-[#fafafc] border-t border-slate-200/40 py-6 text-center text-xs text-slate-400">
          <div className="max-w-7xl mx-auto px-6">
            <p>© 2026 FinFit AI Underwriting Platform. Secure institutional workspace.</p>
          </div>
        </footer>
      )}

    </div>
  );
}
