/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, CheckCircle2, Cpu, Landmark } from 'lucide-react';

interface AIProcessingProps {
  businessName: string;
  connectedSourceNames: string[];
  onComplete: () => void;
}

interface ProcessingStep {
  id: number;
  label: string;
  detail: string;
}

const STEPS: ProcessingStep[] = [
  { id: 1, label: 'Reading Business Information', detail: 'Ingesting firmographic variables, sector profile, and underwriting metadata.' },
  { id: 2, label: 'Validating Uploaded Documents', detail: 'Verifying digital signatures, GSTR reports, and secure account aggregator streams.' },
  { id: 3, label: 'Processing Financial Data', detail: 'Analyzing checking account balances, deposit frequencies, and operational turnover.' },
  { id: 4, label: 'Computing Financial Health', detail: 'Synthesizing liquidity position, stability index, and compliance scores.' },
  { id: 5, label: 'Detecting Risk Factors', detail: 'Evaluating debt-to-income limits, historical repayment patterns, and seasonal cash gaps.' },
  { id: 6, label: 'Generating AI Recommendation', detail: 'Structuring optimal loan products, interest rate premiums, and model confidence ratings.' }
];

export default function AIProcessing({ businessName, onComplete }: AIProcessingProps) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  useEffect(() => {
    if (currentStepIndex < STEPS.length) {
      const step = STEPS[currentStepIndex];
      const timer = setTimeout(() => {
        setCompletedSteps(prev => [...prev, step.id]);
        setCurrentStepIndex(prev => prev + 1);
      }, 350); // 6 steps * 350ms = 2.1 seconds total duration

      return () => clearTimeout(timer);
    } else {
      // Once complete, automatically transition after a tiny delays to feel satisfying
      const completeTimer = setTimeout(() => {
        onComplete();
      }, 400);
      return () => clearTimeout(completeTimer);
    }
  }, [currentStepIndex, onComplete]);

  // Overall progress percentage
  const progressPercent = Math.round((completedSteps.length / STEPS.length) * 100);

  return (
    <div id="processing-screen" className="max-w-2xl mx-auto px-6 py-16 space-y-10">
      
      {/* Header Info */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50/50 border border-blue-100/40 text-[10px] font-mono font-bold text-blue-600 uppercase tracking-wider">
          <Cpu className="h-3 w-3 animate-spin text-blue-600" />
          IDBI UNDERWRITING ENGINE v2.4
        </div>
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 md:text-3xl">
          Analyzing {businessName || 'MSME Enterprise'}
        </h2>
        <p className="text-sm text-slate-500 max-w-md mx-auto leading-relaxed">
          The AI credit underwriting pipeline is processing non-traditional data streams to generate a comprehensive risk audit report.
        </p>
      </div>

      {/* Main Processing Card */}
      <div id="pipeline-checklist-card" className="bg-white border border-slate-200/50 rounded-3xl p-6 md:p-8 shadow-[0_1px_3px_rgba(0,0,0,0.01),0_20px_40px_rgba(0,0,0,0.015)] backdrop-blur-md space-y-6">
        
        {/* Progress Bar & Status */}
        <div className="space-y-2">
          <div className="flex justify-between items-center text-xs font-mono font-bold text-slate-400">
            <span className="tracking-wider uppercase">SECURE UNDERWRITING SEQUENCE</span>
            <span className="text-blue-600 font-bold">{progressPercent}% COMPLETE</span>
          </div>
          <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-emerald-500"
              initial={{ width: '0%' }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>

        {/* The 6 Steps Checklist */}
        <div className="space-y-3.5">
          {STEPS.map((step, idx) => {
            const isCompleted = completedSteps.includes(step.id);
            const isCurrent = currentStepIndex === idx;
            const isPending = idx > currentStepIndex;

            return (
              <div
                key={step.id}
                id={`pipeline-step-${step.id}`}
                className={`flex items-start gap-4 p-4 rounded-xl border transition-all duration-300 ${
                  isCurrent
                    ? 'bg-blue-50/30 border-blue-100/40 shadow-[0_1px_2px_rgba(0,0,0,0.01)]'
                    : isCompleted
                    ? 'bg-slate-50/50 border-slate-100/40 opacity-90'
                    : 'bg-white/40 border-transparent opacity-35'
                }`}
              >
                {/* Status Indicator */}
                <div className="pt-0.5 flex-shrink-0">
                  {isCompleted ? (
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ type: 'spring', stiffness: 500, damping: 25 }}
                    >
                      <CheckCircle2 className="h-5 w-5 text-emerald-500 fill-emerald-50" />
                    </motion.div>
                  ) : isCurrent ? (
                    <div className="relative flex items-center justify-center">
                      <span className="animate-ping absolute inline-flex h-4 w-4 rounded-full bg-blue-400 opacity-75"></span>
                      <div className="relative h-4 w-4 rounded-full bg-blue-600 border-2 border-white" />
                    </div>
                  ) : (
                    <div className="h-4 w-4 rounded-full border-2 border-slate-200 bg-white" />
                  )}
                </div>

                {/* Text Info */}
                <div className="space-y-0.5">
                  <p className={`text-sm font-bold tracking-tight ${
                    isCurrent ? 'text-blue-700' : isCompleted ? 'text-slate-800' : 'text-slate-400'
                  }`}>
                    {step.label}
                  </p>
                  {isCurrent && (
                    <motion.p
                      initial={{ opacity: 0, y: -2 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-xs text-slate-500 leading-relaxed"
                    >
                      {step.detail}
                    </motion.p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Trust Seal */}
      <div className="flex items-center justify-center gap-2 text-[11px] font-mono text-slate-400">
        <Landmark className="h-3.5 w-3.5" />
        <span>IDBI Corporate Underwriting Standards Compliance</span>
      </div>
    </div>
  );
}
