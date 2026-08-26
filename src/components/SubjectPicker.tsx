'use client';

import React, { useState } from 'react';
import {
  Search,
  Plus,
  ArrowRight,
  Sparkles,
  X,
  Compass,
} from 'lucide-react';
import { Subject } from '@/types';
import { soundEffects } from '@/lib/sound';

interface SubjectPickerProps {
  subjects: Subject[];
  onSelectSubject: (subject: Subject) => void;
  onAddCustomSubject: (subject: Subject) => void;
  onBackToDashboard: () => void;
}

const EMOJI_OPTIONS = ['🚀', '🧠', '🤖', '🌍', '🎨', '💼', '🎼', '⚖️', '📐', '🔬', '💡', '🏆'];
const COLOR_GRADIENTS = [
  { name: 'Cyan-Blue', gradient: 'from-cyan-500 to-blue-600', color: 'cyan' },
  { name: 'Indigo-Violet', gradient: 'from-indigo-600 to-violet-600', color: 'indigo' },
  { name: 'Amber-Orange', gradient: 'from-amber-500 to-orange-600', color: 'amber' },
  { name: 'Emerald-Teal', gradient: 'from-emerald-500 to-teal-600', color: 'emerald' },
  { name: 'Rose-Red', gradient: 'from-rose-500 to-red-600', color: 'rose' },
  { name: 'Purple-Pink', gradient: 'from-purple-600 to-pink-600', color: 'purple' },
];

export const SubjectPicker: React.FC<SubjectPickerProps> = ({
  subjects,
  onSelectSubject,
  onAddCustomSubject,
  onBackToDashboard,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isCreatingCustom, setIsCreatingCustom] = useState(false);
  const [customName, setCustomName] = useState('');
  const [customDescription, setCustomDescription] = useState('');
  const [customEmoji, setCustomEmoji] = useState('🚀');
  const [customGradient, setCustomGradient] = useState(COLOR_GRADIENTS[0]);
  const [customInitialTopic, setCustomInitialTopic] = useState('');

  const filteredSubjects = subjects.filter(
    (s) =>
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.presetTopics.some((t) => t.name.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const handleCreateCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customName.trim()) return;

    soundEffects.playClick();

    const newSubjectId = `custom-${customName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now()}`;
    const newSubject: Subject = {
      id: newSubjectId,
      name: customName.trim(),
      emoji: customEmoji,
      iconName: 'Sparkles',
      color: customGradient.color,
      gradient: customGradient.gradient,
      description: customDescription.trim() || `Custom AI learning path for ${customName.trim()}`,
      isCustom: true,
      presetTopics: customInitialTopic.trim()
        ? [
            {
              id: `${newSubjectId}-t1`,
              name: customInitialTopic.trim(),
              subjectId: newSubjectId,
              description: `Core principles and adaptive mastery for ${customInitialTopic.trim()}`,
              prerequisites: ['Foundations', 'Core Definitions'],
            },
          ]
        : [],
    };

    onAddCustomSubject(newSubject);
    setIsCreatingCustom(false);
    setCustomName('');
    setCustomDescription('');
    setCustomInitialTopic('');
    onSelectSubject(newSubject);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-bold mb-2">
            <Compass className="w-3.5 h-3.5" />
            <span>Step 1: Choose Your Discipline</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            What subject would you like to master?
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Choose from standard disciplines or create ANY custom subject with dynamic AI tutoring.
          </p>
        </div>

        {/* Action button */}
        <button
          onClick={() => {
            soundEffects.playClick();
            setIsCreatingCustom(true);
          }}
          className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 hover:from-cyan-400 hover:to-violet-500 text-white text-sm font-bold shadow-lg shadow-cyan-500/20 transition-all hover:scale-105 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>➕ Custom Subject</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search subjects, topics, or concepts (e.g. Quadratic, Newton, Tenses, Recursion...)"
          className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Subjects Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredSubjects.map((subject) => (
          <div
            key={subject.id}
            onClick={() => {
              soundEffects.playClick();
              onSelectSubject(subject);
            }}
            className="glass-neon-interactive rounded-3xl p-6 cursor-pointer flex flex-col justify-between space-y-4 group relative overflow-hidden"
          >
            {/* Top gradient accent */}
            <div
              className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${subject.gradient}`}
            />

            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-3xl p-2 rounded-2xl bg-slate-900/90 border border-slate-800">
                  {subject.emoji}
                </span>
                {subject.isCustom && (
                  <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
                    Custom
                  </span>
                )}
              </div>

              <h2 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                {subject.name}
              </h2>
              <p className="text-slate-400 text-xs mt-1.5 leading-relaxed line-clamp-2">
                {subject.description}
              </p>
            </div>

            {/* Topics badge list preview */}
            <div className="space-y-3 pt-2">
              <div className="flex flex-wrap gap-1.5">
                {subject.presetTopics.slice(0, 3).map((topic) => (
                  <span
                    key={topic.id}
                    className="text-[11px] px-2.5 py-1 rounded-lg bg-slate-900 text-slate-300 border border-slate-800"
                  >
                    {topic.name}
                  </span>
                ))}
                {subject.presetTopics.length > 3 && (
                  <span className="text-[11px] px-2 py-1 rounded-lg bg-slate-900/50 text-slate-500">
                    +{subject.presetTopics.length - 3} more
                  </span>
                )}
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-slate-800/80 text-xs font-semibold text-cyan-400">
                <span>Select Subject</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
              </div>
            </div>
          </div>
        ))}

        {/* Create Custom Subject Card */}
        <div
          onClick={() => {
            soundEffects.playClick();
            setIsCreatingCustom(true);
          }}
          className="rounded-3xl border-2 border-dashed border-slate-800 hover:border-cyan-500/50 p-6 flex flex-col items-center justify-center text-center space-y-3 cursor-pointer group bg-slate-900/30 hover:bg-slate-900/60 transition-all min-h-[220px]"
        >
          <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform">
            <Plus className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-bold text-white text-base group-hover:text-cyan-300 transition-colors">
              Add Any Custom Subject
            </h2>
            <p className="text-xs text-slate-400 mt-1 max-w-[220px]">
              Robotics, Astrophysics, Economics, Psychology, Music Theory...
            </p>
          </div>
        </div>
      </div>

      {/* Modal: Create Custom Subject */}
      {isCreatingCustom && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fade-in">
          <div className="w-full max-w-lg rounded-3xl bg-slate-900 border border-cyan-500/30 p-6 sm:p-8 shadow-2xl space-y-6 relative animate-scale-in">
            <button
              onClick={() => setIsCreatingCustom(false)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-1">
              <div className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Infinite Subjects</span>
              </div>
              <h2 className="text-2xl font-bold text-white">Create Custom Subject</h2>
              <p className="text-xs text-slate-400">
                LearnRoot will dynamically create structured mini-lessons and non-repeating adaptive questions for any subject.
              </p>
            </div>

            <form onSubmit={handleCreateCustom} className="space-y-4">
              {/* Emoji Picker */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Choose Icon / Emoji
                </label>
                <div className="flex flex-wrap gap-2">
                  {EMOJI_OPTIONS.map((emoji) => (
                    <button
                      key={emoji}
                      type="button"
                      onClick={() => setCustomEmoji(emoji)}
                      className={`w-9 h-9 rounded-xl flex items-center justify-center text-lg border transition-all ${
                        customEmoji === emoji
                          ? 'bg-cyan-500/20 border-cyan-500 scale-110'
                          : 'bg-slate-800/80 border-slate-700 hover:bg-slate-700'
                      }`}
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              </div>

              {/* Subject Name */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Subject Name *
                </label>
                <input
                  type="text"
                  required
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  placeholder="e.g. Robotics, Economics, Philosophy, Astronomy..."
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-500"
                />
              </div>

              {/* Subject Description */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Description (Optional)
                </label>
                <input
                  type="text"
                  value={customDescription}
                  onChange={(e) => setCustomDescription(e.target.value)}
                  placeholder="Brief description of this field"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-500"
                />
              </div>

              {/* Optional Initial Topic */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  First Topic to Practice (Optional)
                </label>
                <input
                  type="text"
                  value={customInitialTopic}
                  onChange={(e) => setCustomInitialTopic(e.target.value)}
                  placeholder="e.g. PID Controllers, Supply & Demand, Stoicism..."
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-500"
                />
              </div>

              {/* Submit Buttons */}
              <div className="pt-3 flex items-center justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setIsCreatingCustom(false)}
                  className="px-4 py-2 rounded-xl text-slate-400 hover:text-white text-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!customName.trim()}
                  className="px-5 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 text-white font-bold text-sm shadow-lg shadow-cyan-600/30 flex items-center space-x-2"
                >
                  <span>Start Learning</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
