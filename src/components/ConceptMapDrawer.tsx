'use client';

import React from 'react';
import { Network, CheckCircle2, AlertTriangle, ArrowDown, X, Sparkles } from 'lucide-react';
import { DifficultyLevel } from '@/types';

interface ConceptMapDrawerProps {
  topicName: string;
  prerequisites: string[];
  activeGap?: string | null;
  currentDifficulty: DifficultyLevel;
  isOpen: boolean;
  onClose: () => void;
}

export const ConceptMapDrawer: React.FC<ConceptMapDrawerProps> = ({
  topicName,
  prerequisites,
  activeGap,
  currentDifficulty,
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  const defaultNodes = prerequisites.length > 0 ? prerequisites : ['Foundations', 'Core Definitions', 'Standard Rules'];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div className="w-full max-w-xl rounded-3xl bg-slate-900 border border-slate-700/80 p-6 sm:p-8 shadow-2xl space-y-6 relative animate-scale-in">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Title */}
        <div className="space-y-1">
          <div className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full bg-brand-500/10 text-brand-300 text-xs font-semibold">
            <Network className="w-3.5 h-3.5" />
            <span>Root Cause Concept Map</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-white">
            Knowledge Tree for <span className="gradient-text">{topicName}</span>
          </h2>
          <p className="text-xs text-slate-400">
            LearnRoot monitors each underlying branch. If you stumble, we trace back to fix the root.
          </p>
        </div>

        {/* Vertical Tree Flow */}
        <div className="p-5 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-3">
          {defaultNodes.map((node, index) => {
            const isGap = activeGap && activeGap.toLowerCase().includes(node.toLowerCase());
            return (
              <React.Fragment key={index}>
                <div
                  className={`p-3.5 rounded-xl border flex items-center justify-between transition-all ${
                    isGap
                      ? 'bg-amber-500/15 border-amber-500 text-amber-200 shadow-md shadow-amber-500/20 animate-pulse'
                      : 'bg-slate-900/90 border-slate-800 text-slate-300'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                        isGap ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      {index + 1}
                    </div>
                    <div>
                      <div className="text-sm font-bold">{node}</div>
                      <div className="text-[10px] text-slate-400">Prerequisite Concept Branch</div>
                    </div>
                  </div>

                  {isGap ? (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-500 text-slate-950">
                      Active Gap 💡
                    </span>
                  ) : (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400/70" />
                  )}
                </div>

                {index < defaultNodes.length - 1 && (
                  <div className="flex justify-center my-1">
                    <ArrowDown className="w-4 h-4 text-slate-600" />
                  </div>
                )}
              </React.Fragment>
            );
          })}

          <div className="flex justify-center my-1">
            <ArrowDown className="w-4 h-4 text-brand-400 animate-bounce-slight" />
          </div>

          {/* Master Topic Goal Node */}
          <div className="p-4 rounded-xl bg-gradient-to-r from-brand-900/60 to-purple-900/60 border border-brand-500/40 text-white flex items-center justify-between shadow-lg">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-xl bg-brand-500 flex items-center justify-center text-white text-sm font-extrabold shadow-md">
                🎯
              </div>
              <div>
                <div className="text-sm font-extrabold text-brand-200">{topicName}</div>
                <div className="text-[11px] text-slate-300">
                  Target Tier: {currentDifficulty.toUpperCase()}
                </div>
              </div>
            </div>
            <Sparkles className="w-5 h-5 text-brand-300 animate-pulse-slow" />
          </div>
        </div>

        <button
          onClick={onClose}
          className="w-full py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs transition-colors"
        >
          Close Concept Map
        </button>
      </div>
    </div>
  );
};
