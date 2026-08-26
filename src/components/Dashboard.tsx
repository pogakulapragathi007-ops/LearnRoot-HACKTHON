'use client';

import React from 'react';
import {
  Sparkles,
  Trophy,
  Flame,
  CheckCircle2,
  ArrowRight,
  Lightbulb,
  Zap,
  BookOpen,
  Layers,
  Bot,
  BrainCircuit,
} from 'lucide-react';
import { UserStats, TopicMasteryProgress, LearningGapRecord } from '@/types';
import { DIFFICULTY_CONFIG } from '@/lib/constants';

interface DashboardProps {
  stats: UserStats;
  topicProgress: Record<string, TopicMasteryProgress>;
  gapsLedger: LearningGapRecord[];
  onStartNewSubject: () => void;
  onResumeTopic: (subjectId: string, topicName: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  stats,
  topicProgress,
  gapsLedger,
  onStartNewSubject,
  onResumeTopic,
}) => {
  const activeProgressList = Object.values(topicProgress);
  const accuracy =
    stats.totalQuestionsAnswered > 0
      ? Math.round((stats.totalCorrect / stats.totalQuestionsAnswered) * 100)
      : 0;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fade-in">
      {/* Neon AI Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-cyan-950/40 via-slate-900/90 to-violet-950/50 border border-cyan-500/25 p-6 sm:p-10 shadow-2xl">
        <div className="absolute top-0 right-0 -mt-12 -mr-12 w-72 h-72 bg-cyan-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 -mb-12 w-80 h-80 bg-violet-500/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl space-y-5">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-bold shadow-[0_0_12px_rgba(6,182,212,0.2)]">
            <Bot className="w-4 h-4 text-cyan-400" />
            <span>AI Personal Tutor Platform</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Learn Smarter. <span className="gradient-neon-cyan">Fix the Gap.</span><br />
            Master Any Topic.
          </h1>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            LearnRoot teaches you with bite-sized mini-lessons and guided examples before testing you. If you make a mistake, it uncovers the <span className="text-cyan-300 font-semibold">root-cause gap</span> and teaches the missing concept until you reach 100% mastery.
          </p>

          {/* Flow Indicator Badges */}
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold pt-1">
            <span className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 text-slate-300">
              📖 Learn
            </span>
            <span className="text-cyan-400">→</span>
            <span className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 text-slate-300">
              ✨ Examples
            </span>
            <span className="text-cyan-400">→</span>
            <span className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 text-slate-300">
              🧩 Guided
            </span>
            <span className="text-cyan-400">→</span>
            <span className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 text-slate-300">
              🎯 Adaptive Practice
            </span>
            <span className="text-cyan-400">→</span>
            <span className="px-2.5 py-1 rounded-lg bg-yellow-500/10 border border-yellow-500/30 text-yellow-300">
              🏆 Mastery
            </span>
          </div>

          <div className="pt-3 flex flex-wrap gap-3">
            <button
              onClick={onStartNewSubject}
              className="inline-flex items-center space-x-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 hover:from-cyan-400 hover:to-violet-500 text-white font-bold text-sm sm:text-base shadow-xl shadow-cyan-500/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Start Learning New Topic</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Core Metrics Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Metric 1: Mastered Topics */}
        <div className="glass-neon rounded-2xl p-5 border-yellow-500/20 hover:border-yellow-500/40 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">Mastered Topics</span>
            <div className="w-9 h-9 rounded-xl bg-yellow-500/10 flex items-center justify-center text-yellow-400">
              <Trophy className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl sm:text-3xl font-extrabold text-white">
              {stats.masteredTopicsCount}
            </div>
            <p className="text-xs text-yellow-400/80 mt-1">
              🏆 Verified concept mastery
            </p>
          </div>
        </div>

        {/* Metric 2: Gaps Diagnosed & Resolved */}
        <div className="glass-neon rounded-2xl p-5 border-cyan-500/20 hover:border-cyan-500/40 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">Gaps Fixed</span>
            <div className="w-9 h-9 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400">
              <Lightbulb className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl sm:text-3xl font-extrabold text-white">
              {stats.totalGapsIdentified}
            </div>
            <p className="text-xs text-cyan-300 mt-1">
              💡 Root causes resolved
            </p>
          </div>
        </div>

        {/* Metric 3: Accuracy */}
        <div className="glass-neon rounded-2xl p-5 border-emerald-500/20 hover:border-emerald-500/40 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">Practice Accuracy</span>
            <div className="w-9 h-9 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400">
              <CheckCircle2 className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl sm:text-3xl font-extrabold text-white">{accuracy}%</div>
            <p className="text-xs text-emerald-400/80 mt-1">
              {stats.totalCorrect} / {stats.totalQuestionsAnswered} answered
            </p>
          </div>
        </div>

        {/* Metric 4: Streak & XP */}
        <div className="glass-neon rounded-2xl p-5 border-amber-500/20 hover:border-amber-500/40 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">Active Streak</span>
            <div className="w-9 h-9 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-400">
              <Flame className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl sm:text-3xl font-extrabold text-white">
              {stats.currentStreak} 🔥
            </div>
            <p className="text-xs text-amber-400/80 mt-1">
              Best: {stats.bestStreak} streak · {stats.xpPoints} XP
            </p>
          </div>
        </div>
      </div>

      {/* In-Progress Topics & Quick Resume */}
      {activeProgressList.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-white flex items-center space-x-2">
              <Layers className="w-4 h-4 text-cyan-400" />
              <span>Continue Learning</span>
            </h2>
            <span className="text-xs text-slate-400">{activeProgressList.length} Active Topics</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {activeProgressList.slice(0, 6).map((prog) => {
              const diffConfig = DIFFICULTY_CONFIG[prog.highestDifficultyReached] || DIFFICULTY_CONFIG.beginner;
              return (
                <div
                  key={prog.topicId}
                  className="glass-neon-interactive rounded-2xl p-5 flex flex-col justify-between space-y-4 group cursor-pointer"
                  onClick={() => onResumeTopic(prog.subjectId, prog.topicName)}
                >
                  <div>
                    <div className="flex items-center justify-between text-xs mb-2">
                      <span className="text-cyan-300 font-medium px-2 py-0.5 rounded-md bg-cyan-500/10">
                        {prog.subjectName}
                      </span>
                      <span className={`px-2 py-0.5 rounded-full border text-[11px] font-semibold ${diffConfig.badgeClass}`}>
                        {diffConfig.emoji} {diffConfig.label}
                      </span>
                    </div>
                    <h3 className="font-bold text-white text-base group-hover:text-cyan-300 transition-colors">
                      {prog.topicName}
                    </h3>
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-xs text-slate-400 mb-1.5">
                      <span>Mastery Progress</span>
                      <span className="font-bold text-white">{prog.masteryPercentage}%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-cyan-500 via-blue-500 to-emerald-400 rounded-full transition-all duration-500"
                        style={{ width: `${Math.max(5, prog.masteryPercentage)}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-800 text-xs">
                    <span className="text-slate-400">
                      {prog.isMastered ? '🏆 Mastered' : `${prog.correctCount} correct`}
                    </span>
                    <span className="text-cyan-400 font-semibold group-hover:translate-x-1 transition-transform flex items-center space-x-1">
                      <span>Resume</span>
                      <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Root Gaps Fixed Cheat Sheet & Ledger */}
      {gapsLedger.length > 0 && (
        <div className="glass-neon rounded-3xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-white flex items-center space-x-2">
                <Lightbulb className="w-5 h-5 text-yellow-400" />
                <span>Your Diagnosed Root Concepts Ledger</span>
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Key prerequisite micro-lessons diagnosed and resolved during practice
              </p>
            </div>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
              {gapsLedger.length} Concepts
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
            {gapsLedger.slice(0, 4).map((gap) => (
              <div
                key={gap.id}
                className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-cyan-500/30 transition-colors space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white flex items-center space-x-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{gap.gapName}</span>
                  </span>
                  <span className="text-[10px] text-slate-400 bg-slate-800 px-2 py-0.5 rounded">
                    {gap.topic}
                  </span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed bg-slate-950/60 p-2.5 rounded-xl border border-slate-800/80 font-mono text-[11px]">
                  {gap.quickIdea}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Quick Subject Launch Tiles */}
      <div className="pt-2">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-white flex items-center space-x-2">
            <BookOpen className="w-4 h-4 text-violet-400" />
            <span>Select a Subject to Begin</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { id: 'math', name: 'Mathematics', emoji: '🧮', desc: 'Quadratics & Algebra' },
            { id: 'physics', name: 'Physics', emoji: '⚡', desc: "Newton's Laws & Energy" },
            { id: 'biology', name: 'Biology', emoji: '🧬', desc: 'Photosynthesis & Genetics' },
            { id: 'english', name: 'English', emoji: '📖', desc: 'Tenses & Grammar' },
          ].map((sub) => (
            <button
              key={sub.id}
              onClick={onStartNewSubject}
              className="glass-neon-interactive rounded-2xl p-4 text-left group"
            >
              <div className="text-2xl mb-2">{sub.emoji}</div>
              <div className="font-bold text-white text-sm group-hover:text-cyan-300 transition-colors">
                {sub.name}
              </div>
              <div className="text-[11px] text-slate-400 truncate mt-0.5">{sub.desc}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
