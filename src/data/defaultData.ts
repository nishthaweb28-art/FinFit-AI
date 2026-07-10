/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { DataSource, ScenarioPreset } from '../types';

export const INITIAL_DATA_SOURCES: DataSource[] = [
  {
    id: 'gst',
    name: 'GST',
    label: 'GST Portal',
    category: 'tax',
    isConnected: true,
    isUploading: false,
    weight: 25,
    description: 'B2B invoices, monthly GSTR-1 & 3B filings, and sales consistency verification.'
  },
  {
    id: 'bank',
    name: 'Bank Statements',
    label: 'Primary Bank API',
    category: 'bank',
    isConnected: true,
    isUploading: false,
    weight: 20,
    description: 'Direct checking account transactions, average daily balances, and bounce analysis.'
  },
  {
    id: 'financials',
    name: 'Financial Statements',
    label: 'Audited Financials',
    category: 'audit',
    isConnected: true,
    isUploading: false,
    weight: 15,
    description: 'Balance sheets, Profit & Loss accounts, and key financial ratios from corporate audits.'
  },
  {
    id: 'aa',
    name: 'Account Aggregator',
    label: 'Sahamati AA Network',
    category: 'consent',
    isConnected: false,
    isUploading: false,
    weight: 15,
    description: 'Secure financial data sharing protocol aggregating multi-bank savings & current accounts.'
  },
  {
    id: 'upi',
    name: 'UPI Merchant Logs',
    label: 'UPI Aggregator',
    category: 'transaction',
    isConnected: true,
    isUploading: false,
    weight: 10,
    description: 'Real-time retail UPI transactions, QR-code payment volumes, and micro-cash flow data.'
  },
  {
    id: 'epfo',
    name: 'EPFO',
    label: 'PF Portal',
    category: 'labor',
    isConnected: false,
    isUploading: false,
    weight: 10,
    description: 'Employee provident fund filings to verify active headcounts, payroll size, and stability.'
  },
  {
    id: 'mca',
    name: 'MCA',
    label: 'Ministry of Corporate Affairs',
    category: 'registry',
    isConnected: false,
    isUploading: false,
    weight: 5,
    description: 'Director details, shareholding patterns, active registrations, and charge filings.'
  }
];

export const SCENARIO_PRESETS: ScenarioPreset[] = [
  {
    name: 'Shree Balaji Agro Industries',
    description: 'Established agricultural processing mill with robust GST filings, solid audited financials, and high bank transaction history.',
    profile: {
      businessName: 'Shree Balaji Agro Industries',
      industry: 'Agri-Processing & Manufacturing',
      yearsOfOperation: 8,
      annualTurnover: 420, // 4.2 Crores
      loanRequirement: 75, // 75 Lakhs
      purposeOfLoan: 'Raw material procurement & cold storage expansion',
      netProfit: 45,
      currentAssets: 60,
      currentLiabilities: 28,
      monthlyCashInflow: 35,
      monthlyCashOutflow: 16,
      existingMonthlyEMI: 3.5,
      totalOutstandingDebt: 80,
      gstFilingStatus: 'Filed on time',
      incomeTaxFilingStatus: 'Filed on time',
      numberOfEmployees: 28,
      previousTurnover: 350
    },
    connectedSources: ['gst', 'bank', 'financials', 'mca'],
    dimensionsBase: {
      liquidity: 86,
      cashFlow: 89,
      compliance: 95,
      repayment: 88,
      stability: 92,
      growth: 72
    },
    strengths: [
      'Strong cash flow with robust average daily balances across accounts',
      'Flawless GST compliance history over the last 36 months',
      'High debt serviceability ratio (DSCR of 2.1x on current debt)'
    ],
    risks: [
      'Seasonal revenue fluctuations linked to harvest periods',
      'Concentrated buyer base with top 3 distributors holding 45% receivables',
      'Moderate raw material price vulnerability'
    ]
  },
  {
    name: 'NexGen Tech Solutions',
    description: 'High-growth IT services & custom software studio. Strong UPI and account aggregator records, but limited audited histories and lower physical assets.',
    profile: {
      businessName: 'NexGen Tech Solutions',
      industry: 'IT & Software Services',
      yearsOfOperation: 3,
      annualTurnover: 180, // 1.8 Crores
      loanRequirement: 35, // 35 Lakhs
      purposeOfLoan: 'Talent hiring & high-end server infrastructure setup',
      netProfit: 38,
      currentAssets: 25,
      currentLiabilities: 14,
      monthlyCashInflow: 15,
      monthlyCashOutflow: 9,
      existingMonthlyEMI: 1.2,
      totalOutstandingDebt: 15,
      gstFilingStatus: 'Filed on time',
      incomeTaxFilingStatus: 'Filed on time',
      numberOfEmployees: 12,
      previousTurnover: 110
    },
    connectedSources: ['gst', 'bank', 'aa', 'upi', 'epfo'],
    dimensionsBase: {
      liquidity: 78,
      cashFlow: 82,
      compliance: 88,
      repayment: 74,
      stability: 68,
      growth: 94
    },
    strengths: [
      'Exponential year-on-year revenue growth (+65%)',
      'Predictable monthly recurring revenue (MRR) with diversified global clients',
      'Excellent digital transaction compliance and UPI merchant receipts'
    ],
    risks: [
      'Short operating history (under 4 years of incorporation)',
      'Highly dependent on key engineering resources and remote talent payroll',
      'Zero physical asset collateral available for security'
    ]
  },
  {
    name: 'Karan Retail & Logistics',
    description: 'High-volume urban supermarket and logistics fleet. Extremely stable daily UPI volumes, strong active headcounts, but operates on lean profit margins.',
    profile: {
      businessName: 'Karan Retail & Logistics',
      industry: 'Retail & Distribution',
      yearsOfOperation: 6,
      annualTurnover: 290, // 2.9 Crores
      loanRequirement: 50, // 50 Lakhs
      purposeOfLoan: 'Inventory restocking & electric delivery vehicle fleet acquisition',
      netProfit: 11,
      currentAssets: 35,
      currentLiabilities: 27,
      monthlyCashInflow: 24,
      monthlyCashOutflow: 18,
      existingMonthlyEMI: 2.5,
      totalOutstandingDebt: 45,
      gstFilingStatus: 'Filed on time',
      incomeTaxFilingStatus: 'Filed on time',
      numberOfEmployees: 22,
      previousTurnover: 270
    },
    connectedSources: ['gst', 'bank', 'upi', 'epfo', 'financials'],
    dimensionsBase: {
      liquidity: 68,
      cashFlow: 94,
      compliance: 90,
      repayment: 82,
      stability: 85,
      growth: 78
    },
    strengths: [
      'Extremely stable daily cash receipts with average 450+ UPI transactions daily',
      'Consistent headcount growth with on-time EPFO filings for 25+ employees',
      'Strategically located central outlet with highly reliable local footfall'
    ],
    risks: [
      'Lean net profit margins (3.8%) susceptible to competitive pricing shifts',
      'Short-term working capital cycles require continuous cash flow attention',
      'Rising fuel and logistics overheads'
    ]
  }
];

export const INDUSTRIES = [
  'Manufacturing',
  'Retail & Distribution',
  'Agri-Processing & Food',
  'IT & Software Services',
  'Healthcare & Pharmaceuticals',
  'Logistics & Transportation',
  'Hospitality & Restaurants',
  'Construction & Infrastructure',
  'Other Services'
];

export const LOAN_PURPOSES = [
  'Working Capital Requirements',
  'Machinery & Equipment purchase',
  'Raw material procurement',
  'Business expansion / New outlet setup',
  'Technology upgradation / Software licensing',
  'Debt consolidation / refinancing',
  'Vehicle fleet acquisition'
];
