'use client';

import React, { useState } from 'react';
import {
  Lightbulb,
  BookOpen,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Pencil,
  XCircle,
} from 'lucide-react';
import { LearningGapRemediation } from '@/types';
import { soundEffects } from '@/lib/sound';

interface LearningGapInterventionProps {
  remediation: LearningGapRemediation;
  topicName: string;
  onResolved: () => void;
}

export const LearningGapIntervention: React.FC<LearningGapInterventionProps> = ({
  remediation,
  topicName,
  onResolved,
}) => {
  const [selectedPracticeIndex, setSelectedPracticeIndex] = useState<number | null>(null);
  const [hasCheckedPractice, setHasCheckedPractice] = useState(false);
  const [isPracticeCorrect, setIsPracticeCorrect] = useState(false);

  const practice = remediation.targetedPracticeQuestion;
  const optionLetters = ['A', 'B', 'C', 'D'];

  const handleCheckPractice = () => {
    if (selectedPracticeIndex === null) return;
    const correct = selectedPracticeIndex === practice.correctIndex;
    setIsPracticeCorrect(correct);
    setHasCheckedPractice(true);

    if (correct) {
      soundEffects.playCorrect();
    } else {
      soundEffects.playWrong();
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
      {/* Root Cause Callout Banner */}
      <div className="glass-neon rounded-3xl p-6 sm:p-8 border-amber-500/35 bg-gradient-to-br from-amber-950/40 via-slate-900/90 to-slate-950 space-y-6 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Header */}
        <div className="space-y-2">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/40 text-amber-300 text-xs font-bold shadow-[0_0_12px_rgba(245,158,11,0.2)]">
            <Lightbulb className="w-4 h-4 text-amber-400 animate-pulse" />
            <span>ROOT CAUSE IDENTIFIED</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            💡 We found a gap · Let&apos;s understand this!
          </h2>

          <p className="text-slate-300 text-sm sm:text-base">
            You may need a little more practice with{' '}
            <span className="text-amber-300 font-bold underline decoration-amber-400/50">
              {remediation.gapName}
            </span>{' '}
            before continuing with {topicName}.
          </p>
        </div>

        {/* 📖 Quick Lesson Micro-Lesson Card */}
        <div className="p-5 sm:p-6 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-3 shadow-inner">
          <div className="flex items-center space-x-2 text-xs font-bold text-cyan-400">
            <BookOpen className="w-4 h-4 text-cyan-400" />
            <span>📖 QUICK LESSON</span>
          </div>
          <p className="text-white text-base sm:text-lg font-medium leading-relaxed">
            {remediation.quickIdea}
          </p>
        </div>

        {/* ✨ Step-by-Step Example Card */}
        {remediation.miniExample && (
          <div className="p-5 sm:p-6 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-3">
            <div className="flex items-center space-x-2 text-xs font-bold text-emerald-400">
              <Pencil className="w-4 h-4" />
              <span>✨ STEP-BY-STEP EXAMPLE</span>
            </div>
            <div className="space-y-2 text-sm">
              <div className="font-semibold text-slate-200">
                Problem: <span className="text-white font-mono">{remediation.miniExample.problem}</span>
              </div>
              <div className="space-y-1 pl-3 border-l-2 border-slate-700 text-slate-300 text-xs sm:text-sm">
                {remediation.miniExample.steps.map((step, idx) => (
                  <div key={idx}>• {step}</div>
                ))}
              </div>
              <div className="text-xs sm:text-sm font-bold text-emerald-300 pt-1">
                Solution: {remediation.miniExample.solution}
              </div>
            </div>
          </div>
        )}

        {/* 🎯 Targeted Micro-Practice */}
        {practice && (
          <div className="p-5 sm:p-6 rounded-2xl bg-slate-950/90 border border-cyan-500/20 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2 text-xs font-bold text-cyan-300">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span>🎯 TRY IT (QUICK CHECK)</span>
              </div>
              <span className="text-[11px] text-slate-400">1 targeted question</span>
            </div>

            <div className="font-bold text-white text-sm sm:text-base">
              {practice.questionText}
            </div>

            {/* Practice Options */}
            <div className="grid grid-cols-1 gap-2.5 pt-1">
              {practice.options.map((opt, idx) => {
                const isSelected = selectedPracticeIndex === idx;
                let btnStyle = 'bg-slate-900/80 border-slate-800 text-slate-300 hover:border-slate-700';

                if (hasCheckedPractice) {
                  if (idx === practice.correctIndex) {
                    btnStyle = 'bg-emerald-500/20 border-emerald-500 text-emerald-200 ring-2 ring-emerald-500/30';
                  } else if (isSelected && !isPracticeCorrect) {
                    btnStyle = 'bg-rose-500/20 border-rose-500 text-rose-200';
                  }
                } else if (isSelected) {
                  btnStyle = 'bg-cyan-500/20 border-cyan-500 text-white ring-2 ring-cyan-500/30';
                }

                return (
                  <button
                    key={idx}
                    disabled={hasCheckedPractice && isPracticeCorrect}
                    onClick={() => {
                      if (hasCheckedPractice && !isPracticeCorrect) {
                        setHasCheckedPractice(false);
                      }
                      soundEffects.playClick();
                      setSelectedPracticeIndex(idx);
                    }}
                    className={`w-full p-3.5 rounded-xl border text-left text-xs sm:text-sm font-medium transition-all flex items-start space-x-3 ${btnStyle}`}
                  >
                    <span className="w-6 h-6 rounded-lg bg-slate-800 text-slate-300 flex items-center justify-center font-bold text-xs shrink-0">
                      {optionLetters[idx]}
                    </span>
                    <span className="pt-0.5">{opt}</span>
                  </button>
                );
              })}
            </div>

            {/* Check or Success Result */}
            {!hasCheckedPractice ? (
              <button
                onClick={handleCheckPractice}
                disabled={selectedPracticeIndex === null}
                className="w-full py-3 rounded-xl bg-cyan-600 hover:bg-cyan-500 disabled:opacity-40 text-white font-bold text-xs sm:text-sm shadow-md transition-all"
              >
                Verify Quick Practice
              </button>
            ) : isPracticeCorrect ? (
              <div className="p-4 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-200 text-xs sm:text-sm space-y-3 animate-fade-in">
                <div className="flex items-center space-x-2 font-bold text-white">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>🎉 Root Gap Fixed! You nailed the concept.</span>
                </div>
                <p className="text-slate-300 text-xs">{practice.explanation}</p>
                <button
                  onClick={() => {
                    soundEffects.playClick();
                    onResolved();
                  }}
                  className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm shadow-lg shadow-emerald-600/30 transition-all flex items-center justify-center space-x-2"
                >
                  <span>Continue Adaptive Practice</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="p-3.5 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-200 text-xs space-y-2">
                <div className="flex items-center space-x-2 font-bold">
                  <XCircle className="w-4 h-4 text-rose-400" />
                  <span>Almost! Review the quick lesson above and try again.</span>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Fallback button */}
        {(!practice || (hasCheckedPractice && isPracticeCorrect)) && (
          <div className="pt-2 flex justify-end">
            <button
              onClick={() => {
                soundEffects.playClick();
                onResolved();
              }}
              className="px-6 py-3 rounded-2xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-sm shadow-lg shadow-cyan-600/30 flex items-center space-x-2"
            >
              <span>Resume Topic</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
