'use client';

import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import {
  Trophy,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  RotateCcw,
  Compass,
  Zap,
  Flame,
} from 'lucide-react';
import { TopicMasteryProgress, DifficultyLevel } from '@/types';
import { DIFFICULTY_CONFIG } from '@/lib/constants';
import { soundEffects } from '@/lib/sound';

interface MasteryModalProps {
  progress: TopicMasteryProgress;
  conceptsLearned: string[];
  onContinueMasteryPractice: () => void;
  onExploreOtherTopics: () => void;
  onBackToDashboard: () => void;
}

export const MasteryModal: React.FC<MasteryModalProps> = ({
  progress,
  conceptsLearned,
  onContinueMasteryPractice,
  onExploreOtherTopics,
  onBackToDashboard,
}) => {
  useEffect(() => {
    soundEffects.playMastery();

    // Trigger confetti explosion
    const count = 200;
    const defaults = {
      origin: { y: 0.7 },
      zIndex: 1000,
    };

    function fire(particleRatio: number, opts: confetti.Options) {
      confetti({
        ...defaults,
        ...opts,
        particleCount: Math.floor(count * particleRatio),
      });
    }

    fire(0.25, {
      spread: 26,
      startVelocity: 55,
    });
    fire(0.2, {
      spread: 60,
    });
    fire(0.35, {
      spread: 100,
      decay: 0.91,
      scalar: 0.8,
    });
    fire(0.1, {
      spread: 120,
      startVelocity: 25,
      decay: 0.92,
      scalar: 1.2,
    });
    fire(0.1, {
      spread: 120,
      startVelocity: 45,
    });
  }, []);

  const diffConfig =
    DIFFICULTY_CONFIG[progress.highestDifficultyReached] || DIFFICULTY_CONFIG.mastery;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-lg animate-fade-in">
      <div className="w-full max-w-xl rounded-3xl bg-slate-900 border border-amber-500/40 p-6 sm:p-8 shadow-2xl space-y-6 relative animate-scale-in text-center">
        {/* Glow effect */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -mt-16 w-48 h-48 bg-amber-500/20 rounded-full blur-3xl pointer-events-none" />

        {/* Big Trophy Badge */}
        <div className="w-20 h-20 mx-auto rounded-3xl bg-gradient-to-tr from-amber-500 to-yellow-300 p-[2px] shadow-xl shadow-amber-500/30">
          <div className="w-full h-full bg-slate-950 rounded-[22px] flex items-center justify-center text-4xl">
            🏆
          </div>
        </div>

        {/* Title */}
        <div className="space-y-1">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30 text-xs font-extrabold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>TOPIC MASTERED!</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            Unshakeable Mastery Achieved!
          </h2>
          <p className="text-sm text-slate-300">
            You conquered <span className="text-brand-300 font-bold">{progress.topicName}</span> by fixing every prerequisite gap.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-slate-950/80 border border-slate-800 text-left">
          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400">Mastery</span>
            <div className="text-xl sm:text-2xl font-extrabold text-amber-400">
              {progress.masteryPercentage}%
            </div>
          </div>
          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400">Difficulty</span>
            <div className="text-xs sm:text-sm font-bold text-brand-300 mt-1 flex items-center space-x-1">
              <span>{diffConfig.emoji}</span>
              <span className="truncate">{diffConfig.label}</span>
            </div>
          </div>
          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400">Gaps Fixed</span>
            <div className="text-xl sm:text-2xl font-extrabold text-emerald-400">
              {progress.gapsResolved}
            </div>
          </div>
        </div>

        {/* Concepts Mastered list */}
        {conceptsLearned.length > 0 && (
          <div className="space-y-2 text-left p-4 rounded-2xl bg-slate-900/60 border border-slate-800">
            <div className="text-xs font-bold text-slate-300 flex items-center space-x-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Key Concepts & Gaps Mastered:</span>
            </div>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {conceptsLearned.slice(0, 5).map((c, i) => (
                <span
                  key={i}
                  className="text-xs px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-300 border border-emerald-500/20"
                >
                  ✓ {c}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="space-y-2.5 pt-2">
          <button
            onClick={() => {
              soundEffects.playClick();
              onContinueMasteryPractice();
            }}
            className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-brand-600 hover:from-amber-400 hover:to-brand-500 text-white font-bold text-sm shadow-xl shadow-amber-500/20 transition-all flex items-center justify-center space-x-2"
          >
            <Zap className="w-4 h-4" />
            <span>Continue Mastery Practice (Deep Dive)</span>
          </button>

          <div className="flex gap-2">
            <button
              onClick={() => {
                soundEffects.playClick();
                onExploreOtherTopics();
              }}
              className="flex-1 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs transition-colors flex items-center justify-center space-x-1.5"
            >
              <Compass className="w-3.5 h-3.5" />
              <span>Next Topic</span>
            </button>

            <button
              onClick={() => {
                soundEffects.playClick();
                onBackToDashboard();
              }}
              className="flex-1 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white font-semibold text-xs transition-colors flex items-center justify-center space-x-1.5"
            >
              <span>Dashboard</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
