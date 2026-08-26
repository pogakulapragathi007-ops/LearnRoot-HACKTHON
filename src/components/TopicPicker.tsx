'use client';

import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Sparkles,
  Layers,
  BookOpen,
  Play,
} from 'lucide-react';
import { Subject } from '@/types';
import { soundEffects } from '@/lib/sound';

interface TopicPickerProps {
  subject: Subject;
  onSelectTopic: (topicName: string, customPrerequisites?: string[]) => void;
  onBack: () => void;
}

const TOPIC_SUGGESTIONS: Record<string, string[]> = {
  math: ['Completing the Square', 'Matrices & Determinants', 'Logarithmic Functions', 'Pythagorean Theorem', 'Probability Trees'],
  physics: ['Doppler Effect', 'Electric Potential', 'Optics & Snell’s Law', 'Rotational Torque', 'Thermodynamics'],
  biology: ['Enzyme Kinetics', 'CRISPR & Gene Editing', 'Immune System & Antibodies', 'Evolution & Natural Selection', 'Cell Membrane Transport'],
  chemistry: ['Le Chatelier’s Principle', 'Gibbs Free Energy', 'Hybridization (sp, sp², sp³)', 'Redox Reactions', 'Solutions & Molarity'],
  cs: ['Dynamic Programming', 'Dijkstra’s Algorithm', 'Binary Search Trees', 'Object-Oriented Polymorphism', 'Hash Tables'],
  history: ['French Revolution', 'American Civil Rights Movement', 'Silk Road Trade', 'Cold War Space Race', 'Fall of Constantinople'],
  english: ['Subjunctive Mood', 'Comma Splices & Run-ons', 'Rhetorical Devices (Ethos/Pathos/Logos)', 'Poetic Meter & Iambic Pentameter', 'Irony & Satire'],
};

export const TopicPicker: React.FC<TopicPickerProps> = ({
  subject,
  onSelectTopic,
  onBack,
}) => {
  const [customTopicInput, setCustomTopicInput] = useState('');
  const suggestions = TOPIC_SUGGESTIONS[subject.id] || [
    'Core Fundamentals',
    'Advanced Principles',
    'Real-world Case Studies',
    'Problem Solving Methods',
  ];

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customTopicInput.trim()) return;
    soundEffects.playClick();
    onSelectTopic(customTopicInput.trim());
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fade-in">
      {/* Back Button & Subject Header */}
      <div className="flex items-center space-x-4">
        <button
          onClick={() => {
            soundEffects.playClick();
            onBack();
          }}
          className="p-2.5 rounded-2xl bg-slate-900/80 border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800 transition-all flex items-center space-x-1"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="text-xs font-semibold pr-1">Subjects</span>
        </button>

        <div className="flex items-center space-x-3">
          <div className="text-3xl p-2 rounded-2xl bg-slate-900/80 border border-slate-800">
            {subject.emoji}
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-white">{subject.name}</h1>
            <p className="text-xs text-slate-400">{subject.description}</p>
          </div>
        </div>
      </div>

      {/* Enter ANY Custom Topic Box */}
      <div className="glass-neon rounded-3xl p-6 border-cyan-500/30 bg-gradient-to-r from-slate-900/90 via-slate-900/90 to-cyan-950/40 space-y-4 shadow-xl">
        <div className="flex items-center space-x-2 text-xs font-bold text-cyan-300">
          <Sparkles className="w-4 h-4 text-cyan-400" />
          <span>ENTER ANY TOPIC</span>
        </div>

        <form onSubmit={handleCustomSubmit} className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <input
              type="text"
              value={customTopicInput}
              onChange={(e) => setCustomTopicInput(e.target.value)}
              placeholder={`Enter ANY topic in ${subject.name} (e.g. ${suggestions[0]}...)`}
              className="w-full px-4 py-3.5 rounded-2xl bg-slate-950 border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
            />
          </div>
          <button
            type="submit"
            disabled={!customTopicInput.trim()}
            className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 hover:from-cyan-400 hover:to-violet-500 disabled:opacity-50 text-white font-bold text-sm shadow-lg shadow-cyan-500/20 transition-all flex items-center justify-center space-x-2 shrink-0"
          >
            <span>Start Learning</span>
            <Play className="w-4 h-4 fill-current" />
          </button>
        </form>

        {/* Quick Suggestion Chips */}
        <div className="space-y-2 pt-1">
          <span className="text-[11px] font-medium text-slate-400">
            Suggested topics in {subject.name}:
          </span>
          <div className="flex flex-wrap gap-2">
            {suggestions.map((sug) => (
              <button
                key={sug}
                type="button"
                onClick={() => {
                  soundEffects.playClick();
                  onSelectTopic(sug);
                }}
                className="text-xs px-3 py-1.5 rounded-xl bg-slate-800/80 hover:bg-cyan-500/20 hover:border-cyan-500/40 border border-slate-700 text-slate-300 hover:text-white transition-all text-left"
              >
                + {sug}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Preset Topics List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-white flex items-center space-x-2">
            <Layers className="w-4 h-4 text-cyan-400" />
            <span>Curated Topics for {subject.name}</span>
          </h2>
          <span className="text-xs text-slate-400">{subject.presetTopics.length} Topics</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {subject.presetTopics.map((topic) => (
            <div
              key={topic.id}
              onClick={() => {
                soundEffects.playClick();
                onSelectTopic(topic.name, topic.prerequisites);
              }}
              className="glass-neon-interactive rounded-3xl p-6 cursor-pointer flex flex-col justify-between space-y-4 group"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-bold text-white text-lg group-hover:text-cyan-300 transition-colors">
                    {topic.name}
                  </h3>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">{topic.description}</p>
              </div>

              {/* Sub-concepts / Prerequisites */}
              <div className="space-y-2 pt-2 border-t border-slate-800">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Concept Progression:
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {(topic.subConcepts || topic.prerequisites).slice(0, 4).map((concept, i) => (
                    <span
                      key={i}
                      className="text-[11px] px-2.5 py-0.5 rounded-full bg-slate-900 text-slate-300 border border-slate-800 flex items-center space-x-1"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                      <span>{concept}</span>
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between pt-1 text-xs font-semibold text-cyan-400 group-hover:translate-x-1 transition-transform">
                <span className="flex items-center space-x-1">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Start Mini-Lesson &amp; Practice</span>
                </span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
