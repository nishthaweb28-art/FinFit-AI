/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface MSMEProfile {
  businessName: string;
  industry: string;
  yearsOfOperation: number;
  annualTurnover: number; // in lakhs (INR)
  loanRequirement: number; // in lakhs (INR)
  purposeOfLoan: string;
  netProfit: number; // in lakhs (INR)
  currentAssets: number; // in lakhs (INR)
  currentLiabilities: number; // in lakhs (INR)
  monthlyCashInflow: number; // in lakhs (INR)
  monthlyCashOutflow: number; // in lakhs (INR)
  existingMonthlyEMI: number; // in lakhs (INR)
  totalOutstandingDebt: number; // in lakhs (INR)
  gstFilingStatus: 'Filed on time' | 'Delayed' | 'Not filed';
  incomeTaxFilingStatus: 'Filed on time' | 'Delayed' | 'Not filed';
  numberOfEmployees: number;
  previousTurnover?: number; // in lakhs (INR), optional
}

export type DataSourceId = 'gst' | 'upi' | 'aa' | 'epfo' | 'bank' | 'mca' | 'financials';

export interface DataSource {
  id: DataSourceId;
  name: string;
  label: string;
  category: 'tax' | 'transaction' | 'consent' | 'labor' | 'bank' | 'registry' | 'audit';
  isConnected: boolean;
  isUploading: boolean;
  weight: number; // Contribution to confidence percentage
  description: string;
}

export interface HealthDimension {
  id: string;
  name: string;
  score: number;
  riskLevel: 'Low' | 'Medium' | 'High';
  explanation: string;
}

export interface ExplainableAI {
  strengths: string[];
  risks: string[];
  recommendation: {
    productName: string;
    amount: number; // in lakhs
    confidence: number; // percentage
    reasoning: string;
  };
}

export interface SimulatorParams {
  loanAmount: number;
  interestRate: number;
  repaymentPeriod: number; // in months
  revenueGrowth: number; // annual growth %
  operatingExpenses: number; // % of revenue
}

export type StepId = 'profile' | 'sources' | 'processing' | 'health-card' | 'decision';

export interface ScenarioPreset {
  name: string;
  description: string;
  profile: MSMEProfile;
  connectedSources: DataSourceId[];
  dimensionsBase: Record<string, number>;
  strengths: string[];
  risks: string[];
}
