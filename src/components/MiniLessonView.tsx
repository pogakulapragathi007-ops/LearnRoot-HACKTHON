'use client';

import React, { useState } from 'react';
import {
  BookOpen,
  Sparkles,
  Lightbulb,
  Globe,
  Pencil,
  AlertTriangle,
  ArrowRight,
  HelpCircle,
  CheckCircle2,
  XCircle,
  Eye,
  Zap,
} from 'lucide-react';
import { TopicMiniLesson } from '@/types';
import { soundEffects } from '@/lib/sound';

interface MiniLessonViewProps {
  lesson: TopicMiniLesson;
  onStartAdaptivePractice: () => void;
  onExit: () => void;
}

export const MiniLessonView: React.FC<MiniLessonViewProps> = ({
  lesson,
  onStartAdaptivePractice,
  onExit,
}) => {
  const [activeExampleTab, setActiveExampleTab] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [selectedPracticeOption, setSelectedPracticeOption] = useState<number | null>(null);
  const [hasCheckedPractice, setHasCheckedPractice] = useState(false);
  const [isPracticeCorrect, setIsPracticeCorrect] = useState(false);

  const practice = lesson.guidedPractice || lesson.quickCheck;
  const whatIsItText = lesson.whatIsThis || lesson.whatIsIt;
  const mistakeInfo = lesson.commonMistakes || lesson.commonMistake;
  const optionLetters = ['A', 'B', 'C', 'D'];

  const handleCheckPractice = () => {
    if (selectedPracticeOption === null) return;
    const isCorrect = selectedPracticeOption === practice.correctIndex;
    setIsPracticeCorrect(isCorrect);
    setHasCheckedPractice(true);

    if (isCorrect) {
      soundEffects.playCorrect();
    } else {
      soundEffects.playWrong();
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
      {/* Teacher Intro Header */}
      <div className="glass-neon rounded-3xl p-6 sm:p-8 space-y-4 border-cyan-500/25 relative overflow-hidden">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex items-center justify-between">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>AI Teacher · Stage 1: Learn & Understand</span>
          </div>

          <span className="text-xs text-slate-400 font-mono">
            {lesson.subject}
          </span>
        </div>

        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            📖 Learn <span className="gradient-neon-cyan">{lesson.topic}</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 font-medium">
            {lesson.conceptTitle}
          </p>
        </div>

        {/* 💡 What is it? */}
        <div className="p-5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2">
          <div className="flex items-center space-x-2 text-xs font-bold text-cyan-400">
            <Lightbulb className="w-4 h-4 text-cyan-400" />
            <span>💡 WHAT IS THIS?</span>
          </div>
          <p className="text-white text-sm sm:text-base leading-relaxed">
            {whatIsItText}
          </p>
        </div>

        {/* 🌍 Why it matters */}
        {lesson.whyItMatters && (
          <div className="p-4 rounded-2xl bg-blue-950/30 border border-blue-500/20 flex items-start space-x-3 text-xs sm:text-sm text-blue-200">
            <Globe className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-white">Why it matters: </span>
              {lesson.whyItMatters}
            </div>
          </div>
        )}
      </div>

      {/* ✨ Interactive Step-by-Step Examples */}
      {lesson.examples && lesson.examples.length > 0 && (
        <div className="glass-neon rounded-3xl p-6 sm:p-8 space-y-5 border-violet-500/20">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 text-xs font-bold text-violet-400">
              <Pencil className="w-4 h-4 text-violet-400" />
              <span>✨ STEP-BY-STEP EXAMPLES</span>
            </div>

            {/* Tab switchers if multiple examples */}
            {lesson.examples.length > 1 && (
              <div className="flex space-x-1.5 p-1 rounded-xl bg-slate-950 border border-slate-800">
                {lesson.examples.map((ex, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      soundEffects.playClick();
                      setActiveExampleTab(idx);
                    }}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                      activeExampleTab === idx
                        ? 'bg-violet-600 text-white shadow-md'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    Example {idx + 1}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Active Example Card */}
          {lesson.examples[activeExampleTab] && (
            <div className="p-5 sm:p-6 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-3.5">
              <div className="font-bold text-white text-base">
                {lesson.examples[activeExampleTab].title}
              </div>

              <div className="text-xs sm:text-sm font-semibold text-slate-300">
                Problem: <span className="text-cyan-300 font-mono">{lesson.examples[activeExampleTab].problem}</span>
              </div>

              <div className="space-y-1.5 pl-3 border-l-2 border-violet-500/40 text-xs sm:text-sm text-slate-300">
                {lesson.examples[activeExampleTab].steps.map((step, idx) => (
                  <div key={idx} className="flex items-start space-x-2">
                    <span className="text-violet-400 font-bold">{idx + 1}.</span>
                    <span>{step}</span>
                  </div>
                ))}
              </div>

              <div className="text-xs sm:text-sm text-emerald-300 font-medium pt-1">
                ✓ {lesson.examples[activeExampleTab].explanation}
              </div>
            </div>
          )}
        </div>
      )}

      {/* 🧠 Memory Tip & ⚠️ Common Mistake Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Memory Tip */}
        <div className="glass-neon rounded-2xl p-5 border-cyan-500/25 space-y-2">
          <div className="text-xs font-bold text-cyan-400 flex items-center space-x-1.5">
            <Zap className="w-4 h-4 text-cyan-400" />
            <span>🧠 MEMORY RULE</span>
          </div>
          <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-medium">
            {lesson.memoryTip}
          </p>
        </div>

        {/* Common Mistake */}
        {mistakeInfo && (
          <div className="glass-neon rounded-2xl p-5 border-amber-500/25 space-y-2">
            <div className="text-xs font-bold text-amber-400 flex items-center space-x-1.5">
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              <span>⚠️ COMMON PITFALL TO AVOID</span>
            </div>
            <div className="text-xs sm:text-sm space-y-1 text-slate-200">
              <div>
                <span className="text-rose-400 font-semibold">Trap: </span>
                <span className="line-through text-slate-400">{mistakeInfo.mistake}</span>
              </div>
              <div>
                <span className="text-emerald-400 font-semibold">Fix: </span>
                <span>{mistakeInfo.correction}</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 🧩 Guided Practice Card */}
      {practice && (
        <div className="glass-neon rounded-3xl p-6 sm:p-8 space-y-5 border-cyan-500/30">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 text-xs font-bold text-cyan-300">
              <Pencil className="w-4 h-4 text-cyan-400" />
              <span>🧩 GUIDED PRACTICE (SEE HOW IT WORKS)</span>
            </div>

            <button
              onClick={() => {
                soundEffects.playClick();
                setShowHint(!showHint);
              }}
              className="text-xs px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 text-cyan-300 hover:text-cyan-200 flex items-center space-x-1"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>{showHint ? 'Hide Hint' : '💡 Need a Hint?'}</span>
            </button>
          </div>

          <div className="space-y-2">
            <div className="font-bold text-white text-base">
              {practice.questionText || practice.problem}
            </div>

            {showHint && (
              <div className="p-3.5 rounded-xl bg-cyan-950/40 border border-cyan-500/30 text-xs text-cyan-200 animate-fade-in">
                💡 <span className="font-bold">Hint: </span>
                {practice.hint}
              </div>
            )}
          </div>

          {/* Options */}
          <div className="grid grid-cols-1 gap-2.5 pt-1">
            {practice.options.map((option, idx) => {
              const isSelected = selectedPracticeOption === idx;
              let style = 'bg-slate-900/80 border-slate-800 text-slate-200 hover:border-slate-700';

              if (hasCheckedPractice) {
                if (idx === practice.correctIndex) {
                  style = 'bg-emerald-500/20 border-emerald-500 text-emerald-200 ring-2 ring-emerald-500/30';
                } else if (isSelected && !isPracticeCorrect) {
                  style = 'bg-rose-500/20 border-rose-500 text-rose-200';
                }
              } else if (isSelected) {
                style = 'bg-cyan-500/20 border-cyan-500 text-white ring-2 ring-cyan-500/30';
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
                    setSelectedPracticeOption(idx);
                  }}
                  className={`w-full p-3.5 rounded-xl border text-left text-xs sm:text-sm font-medium transition-all flex items-start space-x-3 ${style}`}
                >
                  <span className="w-6 h-6 rounded-lg bg-slate-800 text-slate-300 flex items-center justify-center font-bold text-xs shrink-0">
                    {optionLetters[idx]}
                  </span>
                  <span className="pt-0.5">{option}</span>
                </button>
              );
            })}
          </div>

          {/* Check / Resolution */}
          {!hasCheckedPractice ? (
            <button
              onClick={handleCheckPractice}
              disabled={selectedPracticeOption === null}
              className="w-full py-3 rounded-xl bg-cyan-600 hover:bg-cyan-500 disabled:opacity-40 text-white font-bold text-xs sm:text-sm shadow-md transition-all"
            >
              Verify Guided Answer
            </button>
          ) : isPracticeCorrect ? (
            <div className="p-4 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-200 text-xs sm:text-sm space-y-2 animate-fade-in">
              <div className="flex items-center space-x-2 font-bold text-white">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>🎉 Excellent! You have understood the concept.</span>
              </div>
              <p className="text-slate-300 text-xs">{practice.explanation}</p>
            </div>
          ) : (
            <div className="p-3.5 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-200 text-xs space-y-1">
              <div className="flex items-center space-x-2 font-bold">
                <XCircle className="w-4 h-4 text-rose-400" />
                <span>Almost! Review the hint and select another option.</span>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Main CTA to Start Adaptive Practice */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-cyan-950/60 via-slate-900/90 to-violet-950/60 border border-cyan-500/30 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
        <div>
          <h3 className="font-extrabold text-white text-base sm:text-lg">
            Ready to test your skills?
          </h3>
          <p className="text-xs text-slate-400">
            LearnRoot will now adaptively test you from Beginner 🌱 to Mastery 🏆 without repeating questions!
          </p>
        </div>

        <button
          onClick={() => {
            soundEffects.playClick();
            onStartAdaptivePractice();
          }}
          className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 hover:from-cyan-400 hover:to-violet-500 text-white font-bold text-sm sm:text-base shadow-xl shadow-cyan-500/20 transition-all flex items-center justify-center space-x-2 shrink-0 hover:scale-[1.02] active:scale-[0.98]"
        >
          <span>Start Adaptive Practice</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
