/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Briefcase, Link2, HeartPulse, ShieldCheck, ChevronRight, Cpu } from 'lucide-react';
import { StepId } from '../types';

interface StepperProps {
  currentStep: StepId;
  onStepClick: (step: StepId) => void;
  furthestStep: number;
}

interface StepItem {
  id: StepId;
  label: string;
  subLabel: string;
  icon: React.ComponentType<{ className?: string }>;
}

const STEPS: StepItem[] = [
  {
    id: 'profile',
    label: 'Business Profile',
    subLabel: 'Onboarding details',
    icon: Briefcase
  },
  {
    id: 'sources',
    label: 'Data Sources',
    subLabel: 'Alternate data feeds',
    icon: Link2
  },
  {
    id: 'processing',
    label: 'AI Assessment',
    subLabel: 'Underwriting scan',
    icon: Cpu
  },
  {
    id: 'health-card',
    label: 'Health Card',
    subLabel: 'AI diagnostic score',
    icon: HeartPulse
  },
  {
    id: 'decision',
    label: 'Credit Decision',
    subLabel: 'Simulator & approval',
    icon: ShieldCheck
  }
];

export default function Stepper({ currentStep, onStepClick, furthestStep }: StepperProps) {
  const getStepIndex = (id: StepId) => STEPS.findIndex(s => s.id === id);
  const currentIndex = getStepIndex(currentStep);

  return (
    <div id="navigation-stepper" className="w-full bg-white/80 border-b border-slate-200/40 py-4 px-6 md:px-12 sticky top-0 z-40 shadow-[0_1px_3px_rgba(0,0,0,0.01),0_10px_30px_rgba(0,0,0,0.01)] backdrop-blur-md">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Logo and App Title */}
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold text-lg shadow-md shadow-blue-500/10">
            F
          </div>
          <div>
            <span className="font-sans font-bold text-lg tracking-tight text-slate-900">
              FinFit <span className="text-blue-600">AI</span>
            </span>
            <span className="ml-2 px-2 py-0.5 text-[10px] font-mono font-medium tracking-wider uppercase text-blue-700 bg-blue-50 border border-blue-100/60 rounded">
              Track 3 • IDBI Hackathon
            </span>
          </div>
        </div>

        {/* The Stepper Steps */}
        <nav className="flex flex-wrap items-center justify-start md:justify-end gap-1 md:gap-3">
          {STEPS.map((step, idx) => {
            const Icon = step.icon;
            const isCompleted = idx < currentIndex || furthestStep > idx;
            const isActive = step.id === currentStep;
            const isSelectable = idx <= furthestStep && step.id !== 'processing'; // User can navigate to anything they've unlocked

            return (
              <div key={step.id} className="flex items-center">
                <button
                  id={`stepper-node-${step.id}`}
                  disabled={!isSelectable}
                  onClick={() => onStepClick(step.id)}
                  className={`flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-left transition-all duration-200 focus:outline-none ${
                    isActive
                      ? 'bg-blue-50/40 border border-blue-100/40 shadow-[0_1px_2px_rgba(0,0,0,0.02)]'
                      : isSelectable
                      ? 'hover:bg-slate-50 cursor-pointer'
                      : 'opacity-50 cursor-not-allowed'
                  }`}
                >
                  {/* Circle Step indicator */}
                  <div className="relative flex items-center justify-center">
                    <motion.div
                      className={`h-7 w-7 rounded-lg flex items-center justify-center border text-xs font-semibold ${
                        isActive
                          ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/15'
                          : isCompleted
                          ? 'bg-emerald-50 text-emerald-600 border-emerald-100'
                          : 'bg-slate-50 text-slate-400 border-slate-200/80'
                      }`}
                      animate={isActive ? { scale: [1, 1.05, 1] } : {}}
                      transition={{ duration: 0.5, repeat: isActive ? Infinity : 0, repeatDelay: 3 }}
                    >
                      {isCompleted && !isActive ? (
                        <span className="text-emerald-600 font-bold text-xs">✓</span>
                      ) : (
                        idx + 1
                      )}
                    </motion.div>
                  </div>

                  {/* Labels */}
                  <div className="hidden sm:block">
                    <p className={`text-xs font-medium tracking-tight ${
                      isActive ? 'text-blue-700' : 'text-slate-700'
                    }`}>
                      {step.label}
                    </p>
                    <p className="text-[10px] font-mono text-slate-400">
                      {step.subLabel}
                    </p>
                  </div>
                </button>

                {idx < STEPS.length - 1 && (
                  <ChevronRight className="h-4 w-4 text-slate-300 mx-1 flex-shrink-0" />
                )}
              </div>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
