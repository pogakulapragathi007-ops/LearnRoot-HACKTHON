'use client';

import React, { useState } from 'react';
import {
  Settings,
  Key,
  Volume2,
  VolumeX,
  X,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  Sparkles,
  Zap,
} from 'lucide-react';
import { AISettings } from '@/types';
import { soundEffects } from '@/lib/sound';

interface SettingsModalProps {
  settings: AISettings;
  isOpen: boolean;
  onClose: () => void;
  onSaveSettings: (newSettings: AISettings) => void;
  onResetAllData: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  settings,
  isOpen,
  onClose,
  onSaveSettings,
  onResetAllData,
}) => {
  const [apiKey, setApiKey] = useState(settings.geminiApiKey || '');
  const [useSound, setUseSound] = useState(settings.useSound);
  const [preferredModel, setPreferredModel] = useState(settings.preferredModel || 'gemini-1.5-flash');
  const [showConfirmReset, setShowConfirmReset] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    soundEffects.playClick();
    onSaveSettings({
      geminiApiKey: apiKey.trim(),
      useSound,
      preferredModel,
    });
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
      onClose();
    }, 800);
  };

  const handleReset = () => {
    onResetAllData();
    setShowConfirmReset(false);
    onClose();
  };

  const hasKey = apiKey.trim().length > 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div className="w-full max-w-lg rounded-3xl bg-slate-900 border border-slate-700/80 p-6 sm:p-8 shadow-2xl space-y-6 relative animate-scale-in">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="space-y-1">
          <div className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full bg-brand-500/10 text-brand-300 text-xs font-semibold">
            <Settings className="w-3.5 h-3.5" />
            <span>Preferences & AI</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-white">Application Settings</h2>
          <p className="text-xs text-slate-400">
            Configure Google Gemini AI, sound cues, and local learning profile.
          </p>
        </div>

        <form onSubmit={handleSave} className="space-y-5">
          {/* AI Engine Status Banner */}
          <div
            className={`p-4 rounded-2xl border flex items-center space-x-3 text-xs ${
              hasKey
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                : 'bg-brand-500/10 border-brand-500/30 text-brand-300'
            }`}
          >
            <div className="p-2 rounded-xl bg-slate-950">
              {hasKey ? (
                <Sparkles className="w-4 h-4 text-emerald-400" />
              ) : (
                <Zap className="w-4 h-4 text-brand-400" />
              )}
            </div>
            <div>
              <div className="font-bold text-white text-sm">
                {hasKey ? 'Gemini AI Live Mode' : 'Instant Smart Fallback Engine'}
              </div>
              <p className="text-[11px] opacity-80 mt-0.5">
                {hasKey
                  ? 'Dynamic AI generation active for all custom and preset subjects.'
                  : 'Zero-latency curated & procedural questions active. Works 100% offline!'}
              </p>
            </div>
          </div>

          {/* Gemini API Key Input */}
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-slate-300 flex items-center justify-between">
              <span className="flex items-center space-x-1.5">
                <Key className="w-3.5 h-3.5 text-brand-400" />
                <span>Google Gemini API Key (Optional)</span>
              </span>
              <span className="text-[10px] text-slate-500">Stored locally in browser</span>
            </label>
            <input
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="AIzaSy..."
              className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white placeholder-slate-600 text-xs font-mono focus:outline-none focus:border-brand-500"
            />
            <p className="text-[10px] text-slate-400">
              You can get a free key from Google AI Studio. If left empty, LearnRoot runs on its high-fidelity built-in engine.
            </p>
          </div>

          {/* Sound Toggle */}
          <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-950/70 border border-slate-800">
            <div className="flex items-center space-x-3">
              {useSound ? (
                <Volume2 className="w-4 h-4 text-brand-400" />
              ) : (
                <VolumeX className="w-4 h-4 text-slate-500" />
              )}
              <div>
                <div className="text-xs font-bold text-white">Audio Chimes & Sound Effects</div>
                <div className="text-[10px] text-slate-400">
                  Synthesized Web Audio chimes for correct answers & mastery
                </div>
              </div>
            </div>
            <input
              type="checkbox"
              checked={useSound}
              onChange={(e) => setUseSound(e.target.checked)}
              className="w-4 h-4 rounded text-brand-600 focus:ring-brand-500 bg-slate-850 border-slate-700 cursor-pointer"
            />
          </div>

          {/* Save & Cancel */}
          <div className="pt-2 flex items-center justify-between">
            <button
              type="button"
              onClick={() => setShowConfirmReset(true)}
              className="text-xs text-rose-400 hover:text-rose-300 flex items-center space-x-1"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Progress</span>
            </button>

            <div className="flex space-x-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl text-slate-400 hover:text-white text-xs"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs shadow-md shadow-brand-600/30 flex items-center space-x-1.5"
              >
                {savedSuccess ? (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5 text-white" />
                    <span>Saved!</span>
                  </>
                ) : (
                  <span>Save Settings</span>
                )}
              </button>
            </div>
          </div>
        </form>

        {/* Reset Confirmation Overlay */}
        {showConfirmReset && (
          <div className="p-4 rounded-2xl bg-rose-950/80 border border-rose-500/40 text-left space-y-3 animate-fade-in">
            <div className="flex items-center space-x-2 text-xs font-bold text-rose-300">
              <AlertTriangle className="w-4 h-4 text-rose-400" />
              <span>Reset all learning progress & stats?</span>
            </div>
            <p className="text-[11px] text-slate-300">
              This will clear your mastered topics, streaks, and question history from browser storage.
            </p>
            <div className="flex space-x-2 pt-1">
              <button
                type="button"
                onClick={handleReset}
                className="px-3 py-1.5 rounded-lg bg-rose-600 text-white font-bold text-xs hover:bg-rose-500"
              >
                Yes, Reset All
              </button>
              <button
                type="button"
                onClick={() => setShowConfirmReset(false)}
                className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 text-xs hover:bg-slate-700"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
