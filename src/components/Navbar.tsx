'use client';

import React from 'react';
import { Trophy, Flame, Zap, Volume2, VolumeX, Settings, Compass, Bot } from 'lucide-react';
import { UserStats, AISettings } from '@/types';
import { soundEffects } from '@/lib/sound';

interface NavbarProps {
  stats: UserStats;
  settings: AISettings;
  onUpdateSettings: (newSettings: AISettings) => void;
  onOpenSettings: () => void;
  onNavigateHome: () => void;
  activeView: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  stats,
  settings,
  onUpdateSettings,
  onOpenSettings,
  onNavigateHome,
  activeView,
}) => {
  const toggleSound = () => {
    const updated = { ...settings, useSound: !settings.useSound };
    onUpdateSettings(updated);
    if (updated.useSound) {
      soundEffects.playClick();
    }
  };

  const hasApiKey = Boolean(settings.geminiApiKey && settings.geminiApiKey.trim().length > 0);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-cyan-500/15 bg-slate-950/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <button
          onClick={onNavigateHome}
          className="flex items-center space-x-3 group text-left focus:outline-none"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 via-blue-500 to-violet-500 p-[2px] shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
              <Bot className="w-5 h-5 text-cyan-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-extrabold text-lg sm:text-xl tracking-tight text-white group-hover:text-cyan-300 transition-colors">
                Learn<span className="gradient-neon-cyan">Root</span>
              </span>
              <span className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 rounded-full shadow-[0_0_10px_rgba(6,182,212,0.2)]">
                AI Personal Tutor
              </span>
            </div>
            <p className="text-[11px] text-slate-400 hidden sm:block">Learn · Understand · Adapt · Master</p>
          </div>
        </button>

        {/* Center Live Stats Badges */}
        <div className="hidden md:flex items-center space-x-2.5">
          <div className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-slate-900/90 border border-slate-800 text-xs text-slate-300 shadow-inner">
            <Flame className="w-4 h-4 text-amber-400 animate-pulse" />
            <span className="font-bold text-amber-300">{stats.currentStreak}</span>
            <span className="text-slate-400">Streak</span>
          </div>

          <div className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-slate-900/90 border border-slate-800 text-xs text-slate-300 shadow-inner">
            <Trophy className="w-4 h-4 text-yellow-400" />
            <span className="font-bold text-yellow-300">{stats.masteredTopicsCount}</span>
            <span className="text-slate-400">Mastered</span>
          </div>

          <div className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-slate-900/90 border border-slate-800 text-xs text-slate-300 shadow-inner">
            <Zap className="w-4 h-4 text-cyan-400" />
            <span className="font-bold text-cyan-300">{stats.xpPoints}</span>
            <span className="text-slate-400">XP</span>
          </div>
        </div>

        {/* Right Tools */}
        <div className="flex items-center space-x-2">
          {/* AI Engine Status Button */}
          <button
            onClick={onOpenSettings}
            className="flex items-center space-x-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border transition-all bg-slate-900/80 hover:bg-slate-850 border-cyan-500/30 text-cyan-300 shadow-[0_0_10px_rgba(6,182,212,0.15)]"
            title="Configure Gemini AI Key & Settings"
          >
            <div
              className={`w-2 h-2 rounded-full ${
                hasApiKey ? 'bg-emerald-400 animate-pulse' : 'bg-cyan-400'
              }`}
            />
            <span className="hidden sm:inline">
              {hasApiKey ? 'Gemini AI Active' : 'Smart AI Engine'}
            </span>
          </button>

          {/* Sound Toggle */}
          <button
            onClick={toggleSound}
            className="p-2 rounded-xl text-slate-400 hover:text-white bg-slate-900/70 hover:bg-slate-800 border border-slate-800 transition-colors"
            title={settings.useSound ? 'Mute Sound Effects' : 'Enable Sound Effects'}
          >
            {settings.useSound ? (
              <Volume2 className="w-4 h-4 text-cyan-400" />
            ) : (
              <VolumeX className="w-4 h-4 text-slate-500" />
            )}
          </button>

          {/* Settings Button */}
          <button
            onClick={onOpenSettings}
            className="p-2 rounded-xl text-slate-400 hover:text-white bg-slate-900/70 hover:bg-slate-800 border border-slate-800 transition-colors"
            title="Settings"
          >
            <Settings className="w-4 h-4" />
          </button>

          {/* Home / Explorer Button */}
          {activeView !== 'dashboard' && (
            <button
              onClick={onNavigateHome}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs transition-all shadow-md shadow-cyan-600/30"
            >
              <Compass className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Subjects</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
