'use client';

import React, { useState } from 'react';
import {
  Sparkles,
  Network,
  Lightbulb,
  ArrowRight,
} from 'lucide-react';
import { Question, DifficultyLevel } from '@/types';
import { DIFFICULTY_CONFIG } from '@/lib/constants';
import { soundEffects } from '@/lib/sound';

interface QuestionCardProps {
  question: Question;
  topicName: string;
  subjectName: string;
  difficulty: DifficultyLevel;
  masteryPercentage: number;
  recentPerformance: boolean[];
  onAnswerSubmit: (selectedIndex: number) => void;
  onOpenConceptMap: () => void;
  isSubmitting?: boolean;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  topicName,
  subjectName,
  difficulty,
  masteryPercentage,
  recentPerformance,
  onAnswerSubmit,
  onOpenConceptMap,
  isSubmitting = false,
}) => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const diffConfig = DIFFICULTY_CONFIG[difficulty] || DIFFICULTY_CONFIG.beginner;

  const handleSubmit = () => {
    if (selectedIndex === null || isSubmitting) return;
    soundEffects.playClick();
    onAnswerSubmit(selectedIndex);
  };

  const optionLetters = ['A', 'B', 'C', 'D'];

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
      {/* Top Session Progress Bar */}
      <div className="glass-neon rounded-3xl p-5 space-y-3 border-cyan-500/20">
        <div className="flex flex-wrap items-center justify-between gap-2">
          {/* Topic & Subject Pill */}
          <div className="flex items-center space-x-2">
            <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
              {subjectName}
            </span>
            <span className="text-sm font-bold text-white truncate max-w-[200px] sm:max-w-xs">
              {topicName}
            </span>
          </div>

          {/* Difficulty Tier Badge */}
          <div className="flex items-center space-x-2">
            <span
              className={`px-3 py-1 rounded-full border text-xs font-bold flex items-center space-x-1.5 ${diffConfig.badgeClass}`}
            >
              <span>{diffConfig.emoji}</span>
              <span>{diffConfig.label}</span>
            </span>

            {/* Concept Tree Button */}
            <button
              onClick={onOpenConceptMap}
              className="p-1.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 text-xs flex items-center space-x-1 border border-slate-700"
              title="View Prerequisite Knowledge Map"
            >
              <Network className="w-3.5 h-3.5 text-cyan-400" />
              <span className="hidden sm:inline text-[11px]">Map</span>
            </button>
          </div>
        </div>

        {/* Live Mastery Meter & Recent Performance */}
        <div className="space-y-1.5 pt-1">
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center space-x-1.5">
              <span className="text-slate-400 font-medium">Topic Mastery:</span>
              <span className="font-extrabold text-white">{masteryPercentage}%</span>
            </div>

            {/* Recent performance badges */}
            <div className="flex items-center space-x-1">
              <span className="text-[11px] text-slate-400 mr-1 hidden sm:inline">Recent:</span>
              {recentPerformance.length === 0 && (
                <span className="text-[11px] text-slate-400 italic">Adaptive session active</span>
              )}
              {recentPerformance.slice(-6).map((wasCorrect, idx) => (
                <span
                  key={idx}
                  className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                    wasCorrect
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                      : 'bg-rose-500/20 text-rose-400 border border-rose-500/40'
                  }`}
                >
                  {wasCorrect ? '✓' : '✗'}
                </span>
              ))}
            </div>
          </div>

          <div className="w-full h-2.5 bg-slate-900 rounded-full overflow-hidden p-[1px] border border-slate-700/60">
            <div
              className="h-full bg-gradient-to-r from-cyan-500 via-blue-500 to-emerald-400 rounded-full transition-all duration-700 ease-out shadow-sm"
              style={{ width: `${Math.max(5, masteryPercentage)}%` }}
            />
          </div>
        </div>
      </div>

      {/* Main Question Card */}
      <div className="glass-neon rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl border-cyan-500/25 relative">
        {/* Concept Tested Tag */}
        <div className="flex items-center justify-between">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-slate-900 border border-slate-700 text-[11px] font-medium text-slate-300">
            <Lightbulb className="w-3.5 h-3.5 text-cyan-400" />
            <span>Target Concept: </span>
            <span className="text-white font-bold">{question.rootConcept}</span>
          </div>

          <span className="text-xs text-slate-400 font-mono">
            Tier {question.difficultyIndex} / 6
          </span>
        </div>

        {/* Question Prompt */}
        <div className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-extrabold text-white leading-snug">
            {question.questionText}
          </h2>

          {/* Optional Code / Math snippet */}
          {question.codeOrMathSnippet && (
            <div className="p-4 rounded-2xl bg-slate-950 border border-cyan-500/20 font-mono text-sm sm:text-base text-cyan-300 overflow-x-auto shadow-inner">
              <pre className="whitespace-pre-wrap">{question.codeOrMathSnippet}</pre>
            </div>
          )}
        </div>

        {/* 4 Interactive Option Cards */}
        <div className="grid grid-cols-1 gap-3 pt-2">
          {question.options.map((option, index) => {
            const isSelected = selectedIndex === index;
            return (
              <button
                key={index}
                onClick={() => {
                  soundEffects.playClick();
                  setSelectedIndex(index);
                }}
                className={`w-full p-4 rounded-2xl border text-left transition-all flex items-start space-x-3.5 group ${
                  isSelected
                    ? 'bg-cyan-500/20 border-cyan-500 ring-2 ring-cyan-500/30 text-white shadow-lg'
                    : 'bg-slate-900/70 border-slate-800 hover:border-slate-700 text-slate-200 hover:bg-slate-900'
                }`}
              >
                <div
                  className={`w-7 h-7 rounded-xl flex items-center justify-center text-xs font-extrabold shrink-0 transition-all ${
                    isSelected
                      ? 'bg-cyan-500 text-slate-950 shadow-md font-black'
                      : 'bg-slate-800 text-slate-400 group-hover:text-white'
                  }`}
                >
                  {optionLetters[index]}
                </div>
                <div className="text-sm sm:text-base font-medium pt-0.5 leading-relaxed">
                  {option}
                </div>
              </button>
            );
          })}
        </div>

        {/* Submit Action */}
        <div className="pt-4 flex items-center justify-end">
          <button
            onClick={handleSubmit}
            disabled={selectedIndex === null || isSubmitting}
            className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 hover:from-cyan-400 hover:to-violet-500 disabled:opacity-40 text-white font-bold text-sm sm:text-base shadow-xl shadow-cyan-500/20 transition-all flex items-center space-x-2"
          >
            <span>{isSubmitting ? 'Analyzing...' : 'Check Answer'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
