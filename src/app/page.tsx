'use client';

import React, { useState, useEffect } from 'react';
import { Subject, TopicMasteryProgress, UserStats, AISettings, LearningGapRecord } from '@/types';
import { PRESET_SUBJECTS } from '@/lib/constants';
import {
  loadUserStats,
  loadAllTopicProgress,
  loadSavedSubjects,
  saveCustomSubject,
  loadGapsLedger,
  loadAISettings,
  saveAISettings,
  saveUserStats,
} from '@/lib/storage';
import { soundEffects } from '@/lib/sound';
import { Navbar } from '@/components/Navbar';
import { Dashboard } from '@/components/Dashboard';
import { SubjectPicker } from '@/components/SubjectPicker';
import { TopicPicker } from '@/components/TopicPicker';
import { LearningSession } from '@/components/LearningSession';
import { SettingsModal } from '@/components/SettingsModal';

type ViewMode = 'dashboard' | 'subject_select' | 'topic_select' | 'learning_session';

export default function Home() {
  const [viewMode, setViewMode] = useState<ViewMode>('dashboard');
  const [subjects, setSubjects] = useState<Subject[]>(PRESET_SUBJECTS);
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [selectedPrerequisites, setSelectedPrerequisites] = useState<string[]>([]);
  
  // Storage & Profile States
  const [stats, setStats] = useState<UserStats>({
    totalQuestionsAnswered: 0,
    totalCorrect: 0,
    totalGapsIdentified: 0,
    totalGapsResolved: 0,
    currentStreak: 0,
    bestStreak: 0,
    masteredTopicsCount: 0,
    xpPoints: 0,
  });
  const [topicProgress, setTopicProgress] = useState<Record<string, TopicMasteryProgress>>({});
  const [gapsLedger, setGapsLedger] = useState<LearningGapRecord[]>([]);
  const [settings, setSettings] = useState<AISettings>({
    geminiApiKey: '',
    preferredModel: 'gemini-1.5-flash',
    useSound: true,
  });
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // Load from LocalStorage on mount
  useEffect(() => {
    setStats(loadUserStats());
    setTopicProgress(loadAllTopicProgress());
    setSubjects(loadSavedSubjects());
    setGapsLedger(loadGapsLedger());
    setSettings(loadAISettings());
  }, []);

  const refreshUserData = () => {
    setStats(loadUserStats());
    setTopicProgress(loadAllTopicProgress());
    setGapsLedger(loadGapsLedger());
  };

  // Subject Selection Handler
  const handleSelectSubject = (subject: Subject) => {
    setSelectedSubject(subject);
    setViewMode('topic_select');
  };

  // Add Custom Subject Handler
  const handleAddCustomSubject = (newSubject: Subject) => {
    saveCustomSubject(newSubject);
    setSubjects((prev) => [...prev.filter((s) => s.id !== newSubject.id), newSubject]);
  };

  // Topic Selection Handler
  const handleSelectTopic = (topicName: string, customPrerequisites?: string[]) => {
    setSelectedTopic(topicName);
    setSelectedPrerequisites(customPrerequisites || []);
    setViewMode('learning_session');
  };

  // Resume Topic from Dashboard
  const handleResumeTopic = (subjectId: string, topicName: string) => {
    soundEffects.playClick();
    const foundSubject = subjects.find((s) => s.id === subjectId) || PRESET_SUBJECTS[0];
    const foundTopic = foundSubject.presetTopics.find((t) => t.name.toLowerCase() === topicName.toLowerCase());
    
    setSelectedSubject(foundSubject);
    setSelectedTopic(topicName);
    setSelectedPrerequisites(foundTopic ? foundTopic.prerequisites : []);
    setViewMode('learning_session');
  };

  // Update Settings
  const handleUpdateSettings = (newSettings: AISettings) => {
    setSettings(newSettings);
    saveAISettings(newSettings);
  };

  // Reset All Local Data
  const handleResetAllData = () => {
    if (typeof window !== 'undefined') {
      localStorage.clear();
    }
    setStats({
      totalQuestionsAnswered: 0,
      totalCorrect: 0,
      totalGapsIdentified: 0,
      totalGapsResolved: 0,
      currentStreak: 0,
      bestStreak: 0,
      masteredTopicsCount: 0,
      xpPoints: 0,
    });
    setTopicProgress({});
    setGapsLedger([]);
    setSubjects(PRESET_SUBJECTS);
    setViewMode('dashboard');
  };

  return (
    <div className="min-h-screen flex flex-col justify-between text-slate-100 bg-[#090d16] font-sans selection:bg-brand-500 selection:text-white">
      {/* Top Navigation */}
      <Navbar
        stats={stats}
        settings={settings}
        onUpdateSettings={handleUpdateSettings}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onNavigateHome={() => {
          soundEffects.playClick();
          setViewMode('dashboard');
        }}
        activeView={viewMode}
      />

      {/* Main Dynamic View Canvas */}
      <main className="flex-1 w-full pb-16">
        {viewMode === 'dashboard' && (
          <Dashboard
            stats={stats}
            topicProgress={topicProgress}
            gapsLedger={gapsLedger}
            onStartNewSubject={() => {
              soundEffects.playClick();
              setViewMode('subject_select');
            }}
            onResumeTopic={handleResumeTopic}
          />
        )}

        {viewMode === 'subject_select' && (
          <SubjectPicker
            subjects={subjects}
            onSelectSubject={handleSelectSubject}
            onAddCustomSubject={handleAddCustomSubject}
            onBackToDashboard={() => setViewMode('dashboard')}
          />
        )}

        {viewMode === 'topic_select' && selectedSubject && (
          <TopicPicker
            subject={selectedSubject}
            onSelectTopic={handleSelectTopic}
            onBack={() => setViewMode('subject_select')}
          />
        )}

        {viewMode === 'learning_session' && selectedSubject && selectedTopic && (
          <LearningSession
            subject={selectedSubject}
            topicName={selectedTopic}
            prerequisites={selectedPrerequisites}
            settings={settings}
            onExitSession={() => {
              refreshUserData();
              setViewMode('dashboard');
            }}
            onTopicMasteredRefresh={() => {
              refreshUserData();
            }}
            onExploreOtherTopics={() => {
              refreshUserData();
              setViewMode('topic_select');
            }}
          />
        )}
      </main>

      {/* Settings Modal */}
      <SettingsModal
        settings={settings}
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        onSaveSettings={handleUpdateSettings}
        onResetAllData={handleResetAllData}
      />

      {/* Footer */}
      <footer className="w-full border-t border-slate-800/80 bg-slate-950/80 py-6 text-center text-xs text-slate-400">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center space-x-2">
            <span className="font-bold text-white">LearnRoot</span>
            <span>·</span>
            <span>Adaptive Root-Cause Learning Intelligence</span>
          </div>
          <div className="text-slate-400">
            Hackathon MVP · Zero-Latency Local Fallback &amp; Google Gemini AI
          </div>
        </div>
      </footer>
    </div>
  );
}
