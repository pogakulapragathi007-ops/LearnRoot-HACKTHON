'use client';

import React, { useState, useEffect, useCallback } from 'react';
import {
  DifficultyLevel,
  Question,
  LearningGapRemediation,
  Subject,
  AISettings,
  TopicMiniLesson,
  TopicBlueprint,
  LearningSessionStage,
} from '@/types';
import { DIFFICULTY_ORDER, DIFFICULTY_CONFIG } from '@/lib/constants';
import { MiniLessonView } from './MiniLessonView';
import { QuestionCard } from './QuestionCard';
import { LearningGapIntervention } from './LearningGapIntervention';
import { ConceptMapDrawer } from './ConceptMapDrawer';
import { MasteryModal } from './MasteryModal';
import { soundEffects } from '@/lib/sound';
import {
  saveTopicProgress,
  loadTopicProgress,
  recordAttemptAndUpdateStats,
  addGapRecord,
  markGapResolved,
  loadStoredBlueprint,
  saveStoredBlueprint,
  loadStoredLesson,
  saveStoredLesson,
  loadStoredQuestionHistory,
  saveStoredQuestionHistory,
} from '@/lib/storage';
import { generateHeuristicQuestion } from '@/lib/fallback-engine';
import { isCuratedTopic, getCuratedMiniLesson, generateUniversalMiniLesson } from '@/lib/lesson-engine';
import { generateUniversalBlueprint } from '@/lib/blueprint-engine';
import { ArrowLeft, Loader2 } from 'lucide-react';

interface LearningSessionProps {
  subject: Subject;
  topicName: string;
  prerequisites?: string[];
  settings: AISettings;
  onExitSession: () => void;
  onTopicMasteredRefresh: () => void;
  onExploreOtherTopics: () => void;
}

export const LearningSession: React.FC<LearningSessionProps> = ({
  subject,
  topicName,
  prerequisites = [],
  settings,
  onExitSession,
  onTopicMasteredRefresh,
  onExploreOtherTopics,
}) => {
  // Session Stage
  const [sessionStage, setSessionStage] = useState<LearningSessionStage>('mini_lesson');
  const [blueprint, setBlueprint] = useState<TopicBlueprint | null>(null);
  const [miniLesson, setMiniLesson] = useState<TopicMiniLesson | null>(null);
  const [isLoadingLesson, setIsLoadingLesson] = useState(true);
  const [lessonError, setLessonError] = useState<string | null>(null);

  // Question & Adaptive State
  const [difficulty, setDifficulty] = useState<DifficultyLevel>('beginner');
  const [iterationIndex, setIterationIndex] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
  const [isLoadingQuestion, setIsLoadingQuestion] = useState(false);
  const [questionError, setQuestionError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Non-Repeating Question History
  const [askedQuestionTexts, setAskedQuestionTexts] = useState<string[]>([]);
  const [consecutiveCorrect, setConsecutiveCorrect] = useState(0);
  const [recentPerformance, setRecentPerformance] = useState<boolean[]>([]);
  const [conceptsLearned, setConceptsLearned] = useState<Set<string>>(new Set());
  const [gapsResolvedCount, setGapsResolvedCount] = useState(0);

  // Remediation State
  const [activeIntervention, setActiveIntervention] = useState<LearningGapRemediation | null>(null);
  const [activeGapRecordId, setActiveGapRecordId] = useState<string | null>(null);

  // Mastery State
  const [isMastered, setIsMastered] = useState(false);
  const [masteryScore, setMasteryScore] = useState(15);
  const [showMasteryModal, setShowMasteryModal] = useState(false);

  // Map Drawer
  const [isConceptMapOpen, setIsConceptMapOpen] = useState(false);

  // Load or Generate Topic Blueprint & Mini-Lesson Pack
  const initTopicArchitecture = useCallback(async () => {
    setIsLoadingLesson(true);
    setLessonError(null);

    console.log('LEARNROOT CONTENT REQUEST', {
      subject: subject.name,
      topic: topicName,
      difficulty,
      stage: 'init',
    });

    const isCurated = isCuratedTopic(subject.name, topicName);

    // 1. Check or fetch Blueprint
    let activeBlueprint = loadStoredBlueprint(subject.name, topicName);
    if (!activeBlueprint) {
      if (isCurated) {
        activeBlueprint = generateUniversalBlueprint(subject.name, topicName);
        saveStoredBlueprint(subject.name, topicName, activeBlueprint);
      } else {
        try {
          const bpRes = await fetch('/api/blueprint', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              subject: subject.name,
              topic: topicName,
              apiKey: settings.geminiApiKey,
            }),
          });
          if (bpRes.ok) {
            const bpData = await bpRes.json();
            if (bpData.blueprint && bpData.blueprint.topic) {
              activeBlueprint = bpData.blueprint;
              saveStoredBlueprint(subject.name, topicName, bpData.blueprint);
            }
          }
        } catch (e) {
          console.warn('Blueprint fetch error:', e);
        }

        if (!activeBlueprint) {
          activeBlueprint = generateUniversalBlueprint(subject.name, topicName);
          saveStoredBlueprint(subject.name, topicName, activeBlueprint);
        }
      }
    }
    setBlueprint(activeBlueprint);

    // 2. Check or fetch Mini-Lesson Pack
    let activeLesson = loadStoredLesson(subject.name, topicName);
    if (!activeLesson) {
      if (isCurated) {
        activeLesson = getCuratedMiniLesson(subject.name, topicName) || generateUniversalMiniLesson(subject.name, topicName, activeBlueprint);
        if (activeLesson) {
          saveStoredLesson(subject.name, topicName, activeLesson);
        }
      } else {
        try {
          const lessonRes = await fetch('/api/lesson', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              subject: subject.name,
              topic: topicName,
              studentLevel: 'beginner',
              blueprint: activeBlueprint,
              apiKey: settings.geminiApiKey,
            }),
          });

          if (lessonRes.ok) {
            const lessonData = await lessonRes.json();
            if (lessonData.success && lessonData.lesson && lessonData.lesson.topic) {
              activeLesson = lessonData.lesson;
              saveStoredLesson(subject.name, topicName, lessonData.lesson);
            } else {
              setLessonError(lessonData.message || "We couldn't create this lesson right now.");
            }
          } else {
            const errData = await lessonRes.json().catch(() => ({}));
            setLessonError(errData.message || "We couldn't create this lesson right now.");
          }
        } catch (e) {
          console.warn('Lesson fetch failed:', e);
          setLessonError("We couldn't create this lesson right now.");
        }
      }
    }

    if (activeLesson) {
      setMiniLesson(activeLesson);
      setLessonError(null);
    }

    // 3. Load question history for this specific topic
    const topicHistory = loadStoredQuestionHistory(subject.name, topicName);
    setAskedQuestionTexts(topicHistory);

    setIsLoadingLesson(false);
  }, [subject.name, topicName, difficulty, settings.geminiApiKey]);

  useEffect(() => {
    initTopicArchitecture();
  }, [initTopicArchitecture]);

  // Fetch Next Non-Repeating Question
  const fetchNextQuestion = useCallback(
    async (
      targetDifficulty: DifficultyLevel,
      iter: number,
      currentAskedHistory: string[],
      currentBlueprint?: TopicBlueprint | null
    ) => {
      setIsLoadingQuestion(true);
      setQuestionError(null);
      const bp = currentBlueprint || blueprint;
      const subConcept = bp?.subConcepts?.[iter % (bp.subConcepts.length || 1)];
      const isCurated = isCuratedTopic(subject.name, topicName);

      console.log('LEARNROOT CONTENT REQUEST [QUESTION]', {
        subject: subject.name,
        topic: topicName,
        difficulty: targetDifficulty,
        subConcept,
        iteration: iter,
      });

      try {
        const response = await fetch('/api/question', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            subject: subject.name,
            topic: topicName,
            subConcept,
            difficulty: targetDifficulty,
            previousQuestions: currentAskedHistory,
            blueprint: bp,
            iterationIndex: iter,
            apiKey: settings.geminiApiKey,
          }),
        });

        if (!response.ok) {
          const errData = await response.json().catch(() => ({}));
          throw new Error(errData.message || 'Failed to generate question');
        }

        const data = await response.json();
        if (data.success && data.question) {
          setCurrentQuestion(data.question);
          const updatedHistory = [...currentAskedHistory, data.question.questionText];
          setAskedQuestionTexts(updatedHistory);
          saveStoredQuestionHistory(subject.name, topicName, updatedHistory);
          setQuestionError(null);
        } else {
          if (isCurated) {
            const fallbackQ = generateHeuristicQuestion(
              subject.name,
              topicName,
              targetDifficulty,
              iter,
              currentAskedHistory,
              bp || undefined
            );
            setCurrentQuestion(fallbackQ);
            const updatedHistory = [...currentAskedHistory, fallbackQ.questionText];
            setAskedQuestionTexts(updatedHistory);
            saveStoredQuestionHistory(subject.name, topicName, updatedHistory);
          } else {
            setQuestionError(data.message || "We couldn't generate the next question right now.");
          }
        }
      } catch (err) {
        console.warn('Question fetch error:', err);
        if (isCurated) {
          const fallbackQ = generateHeuristicQuestion(
            subject.name,
            topicName,
            targetDifficulty,
            iter,
            currentAskedHistory,
            bp || undefined
          );
          setCurrentQuestion(fallbackQ);
          const updatedHistory = [...currentAskedHistory, fallbackQ.questionText];
          setAskedQuestionTexts(updatedHistory);
          saveStoredQuestionHistory(subject.name, topicName, updatedHistory);
        } else {
          setQuestionError("We couldn't generate the next question right now.");
        }
      } finally {
        setIsLoadingQuestion(false);
      }
    },
    [subject.name, topicName, settings.geminiApiKey, blueprint]
  );

  // Transition from Mini-Lesson to Adaptive Practice
  const handleStartAdaptivePractice = () => {
    setSessionStage('adaptive_practice');
    const topicId = `${subject.id}-${topicName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
    const past = loadTopicProgress(topicId);
    const startDiff = past ? past.highestDifficultyReached || 'beginner' : 'beginner';
    setDifficulty(startDiff);
    fetchNextQuestion(startDiff, 0, askedQuestionTexts, blueprint);
  };

  // Handle Answer Submit
  const handleAnswerSubmit = async (selectedIndex: number) => {
    if (!currentQuestion || isSubmitting) return;
    setIsSubmitting(true);

    const isCorrect = selectedIndex === currentQuestion.correctIndex;
    const newPerformance = [...recentPerformance, isCorrect];
    setRecentPerformance(newPerformance);

    // Record stats
    recordAttemptAndUpdateStats({
      questionId: currentQuestion.id,
      questionText: currentQuestion.questionText,
      topic: topicName,
      subject: subject.name,
      difficulty,
      selectedIndex,
      correctIndex: currentQuestion.correctIndex,
      isCorrect,
      timestamp: Date.now(),
    });

    if (isCorrect) {
      soundEffects.playCorrect();
      const newConsecutive = consecutiveCorrect + 1;
      setConsecutiveCorrect(newConsecutive);

      // Track learned concept
      setConceptsLearned((prev) => new Set([...prev, currentQuestion.rootConcept]));

      // Calculate new mastery progress
      const targetDiffConfig = DIFFICULTY_CONFIG[difficulty];
      const basePoints = targetDiffConfig.targetScore;
      const bonusStreak = Math.min(25, newConsecutive * 5);
      const newMastery = Math.min(100, Math.max(masteryScore + 12, basePoints + bonusStreak));
      setMasteryScore(newMastery);

      // Adaptive Tier Elevation
      let nextDifficulty = difficulty;
      const currentIndex = DIFFICULTY_ORDER.indexOf(difficulty);

      if (
        (difficulty === 'beginner' && newConsecutive >= 1) ||
        (difficulty === 'easy' && newConsecutive >= 1) ||
        (difficulty === 'medium' && newConsecutive >= 2) ||
        (difficulty === 'hard' && newConsecutive >= 2) ||
        (difficulty === 'expert' && newConsecutive >= 2)
      ) {
        if (currentIndex < DIFFICULTY_ORDER.length - 1) {
          nextDifficulty = DIFFICULTY_ORDER[currentIndex + 1];
          soundEffects.playLevelUp();
        }
      }

      setDifficulty(nextDifficulty);

      // Check Mastery Condition:
      const hasReachedMastery =
        (difficulty === 'mastery' && isCorrect) ||
        (newMastery >= 90 && newPerformance.filter(Boolean).length >= 5);

      // Save Topic Progress
      const topicId = `${subject.id}-${topicName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
      saveTopicProgress({
        topicId,
        topicName,
        subjectId: subject.id,
        subjectName: subject.name,
        masteryPercentage: hasReachedMastery ? 100 : newMastery,
        highestDifficultyReached: nextDifficulty,
        totalQuestionsAnswered: newPerformance.length,
        correctCount: newPerformance.filter(Boolean).length,
        gapsDiagnosed: gapsResolvedCount + (activeIntervention ? 1 : 0),
        gapsResolved: gapsResolvedCount,
        isMastered: hasReachedMastery,
        masteredAt: hasReachedMastery ? Date.now() : undefined,
        recentPerformance: newPerformance.slice(-10),
      });

      if (hasReachedMastery) {
        setIsMastered(true);
        setShowMasteryModal(true);
        onTopicMasteredRefresh();
      } else {
        const nextIter = iterationIndex + 1;
        setIterationIndex(nextIter);
        await fetchNextQuestion(nextDifficulty, nextIter, askedQuestionTexts, blueprint);
      }
    } else {
      // INCORRECT: Identify Root Cause Learning Gap
      soundEffects.playWrong();
      setConsecutiveCorrect(0);

      // Gently scale down difficulty if at high tier
      if (difficulty === 'expert' || difficulty === 'hard') {
        const currIdx = DIFFICULTY_ORDER.indexOf(difficulty);
        setDifficulty(DIFFICULTY_ORDER[Math.max(0, currIdx - 1)]);
      }

      // Diagnose learning gap
      let gapInfo: LearningGapRemediation | undefined = currentQuestion.prerequisiteGaps[selectedIndex];
      if (!gapInfo) {
        gapInfo = currentQuestion.generalRemediation;
      }

      if (!gapInfo) {
        gapInfo = {
          gapName: `Core Foundations of ${topicName}`,
          gapShortDescription: `Understanding the essential prerequisite concept`,
          quickIdea: `Break down the problem into smaller parts and double-check initial conditions.`,
          miniExample: {
            problem: `Review rule for ${topicName}`,
            steps: ['Step 1: Check given parameters', 'Step 2: Apply core rule'],
            solution: 'Standard foundational rule applied',
          },
          targetedPracticeQuestion: {
            questionText: `What is the core step when solving ${topicName}?`,
            options: [
              `Identify given inputs and follow standard prerequisite rules`,
              `Guess without reading options`,
              `Skip all steps`,
              `None of the above`,
            ],
            correctIndex: 0,
            explanation: `Following standard prerequisite steps ensures correct solutions.`,
          },
        };
      }

      // Record in ledger
      const recordId = `gap-${Date.now()}`;
      setActiveGapRecordId(recordId);
      addGapRecord({
        id: recordId,
        gapName: gapInfo.gapName,
        topic: topicName,
        subject: subject.name,
        encounteredAt: Date.now(),
        isResolved: false,
        quickIdea: gapInfo.quickIdea,
      });

      setActiveIntervention(gapInfo);
    }

    setIsSubmitting(false);
  };

  // Student resolved the gap intervention
  const handleGapResolved = async () => {
    if (activeGapRecordId) {
      markGapResolved(activeGapRecordId);
    }
    const newGapsResolved = gapsResolvedCount + 1;
    setGapsResolvedCount(newGapsResolved);
    setActiveIntervention(null);

    // Save progress
    const topicId = `${subject.id}-${topicName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
    saveTopicProgress({
      topicId,
      topicName,
      subjectId: subject.id,
      subjectName: subject.name,
      masteryPercentage: masteryScore,
      highestDifficultyReached: difficulty,
      totalQuestionsAnswered: recentPerformance.length,
      correctCount: recentPerformance.filter(Boolean).length,
      gapsDiagnosed: newGapsResolved,
      gapsResolved: newGapsResolved,
      isMastered: isMastered,
      recentPerformance: recentPerformance.slice(-10),
    });

    // Advance to next practice question with updated history
    const nextIter = iterationIndex + 1;
    setIterationIndex(nextIter);
    await fetchNextQuestion(difficulty, nextIter, askedQuestionTexts, blueprint);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Session Top Bar Navigation */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => {
            soundEffects.playClick();
            onExitSession();
          }}
          className="p-2.5 rounded-2xl bg-slate-900/80 border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800 transition-all flex items-center space-x-1.5"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="text-xs font-semibold">Exit Session</span>
        </button>

        {/* Stage Indicator */}
        <div className="flex items-center space-x-2 text-xs">
          <span className="text-slate-400 hidden sm:inline">Stage:</span>
          <span className="px-2.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 font-bold">
            {sessionStage === 'mini_lesson'
              ? '📖 1. Mini-Lesson'
              : activeIntervention
              ? '💡 Root Gap Support'
              : '🎯 2. Adaptive Practice'}
          </span>
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        </div>
      </div>

      {/* Main Learning Canvas */}
      {sessionStage === 'mini_lesson' ? (
        isLoadingLesson ? (
          <div className="glass-neon rounded-3xl p-12 flex flex-col items-center justify-center space-y-4 min-h-[360px] text-center animate-fade-in border-cyan-500/20">
            <Loader2 className="w-8 h-8 text-cyan-400 animate-spin" />
            <div className="space-y-1">
              <h3 className="font-bold text-white text-lg">
                AI Teacher Preparing Topic Learning Pack...
              </h3>
              <p className="text-xs text-slate-400 max-w-sm">
                Generating structured lesson, real-world examples &amp; guided practice for &quot;{topicName}&quot;
              </p>
            </div>
          </div>
        ) : lessonError ? (
          /* Error State - Requirement 16 */
          <div className="glass-neon rounded-3xl p-10 sm:p-12 flex flex-col items-center justify-center space-y-4 min-h-[360px] text-center animate-fade-in border-rose-500/30">
            <div className="text-5xl">🤖</div>
            <div className="space-y-1">
              <h3 className="font-bold text-white text-lg sm:text-xl">
                We couldn&apos;t create this lesson right now.
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 max-w-md">
                Unable to generate lesson for &quot;{topicName}&quot; in {subject.name}. Please check your API settings or click Try Again.
              </p>
            </div>
            <div className="flex items-center space-x-3 pt-2">
              <button
                onClick={() => initTopicArchitecture()}
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 hover:from-cyan-400 hover:to-violet-500 text-white font-bold text-xs sm:text-sm shadow-lg shadow-cyan-500/20 transition-all hover:scale-105"
              >
                Try Again
              </button>
              <button
                onClick={onExitSession}
                className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs sm:text-sm font-semibold"
              >
                Exit Session
              </button>
            </div>
          </div>
        ) : miniLesson ? (
          <MiniLessonView
            lesson={miniLesson}
            onStartAdaptivePractice={handleStartAdaptivePractice}
            onExit={onExitSession}
          />
        ) : null
      ) : isLoadingQuestion ? (
        <div className="glass-neon rounded-3xl p-12 flex flex-col items-center justify-center space-y-4 min-h-[360px] text-center animate-fade-in border-cyan-500/20">
          <Loader2 className="w-8 h-8 text-cyan-400 animate-spin" />
          <div className="space-y-1">
            <h3 className="font-bold text-white text-lg">
              Generating Unique Adaptive Question...
            </h3>
            <p className="text-xs text-slate-400 max-w-sm">
              Analyzing topic &quot;{topicName}&quot; at {difficulty.toUpperCase()} tier (Deduplicating past questions)
            </p>
          </div>
        </div>
      ) : questionError ? (
        /* Question Error State */
        <div className="glass-neon rounded-3xl p-10 sm:p-12 flex flex-col items-center justify-center space-y-4 min-h-[360px] text-center animate-fade-in border-rose-500/30">
          <div className="text-5xl">🤖</div>
          <div className="space-y-1">
            <h3 className="font-bold text-white text-lg sm:text-xl">
              We couldn&apos;t create this question right now.
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 max-w-md">
              Unable to generate question for &quot;{topicName}&quot; at {difficulty.toUpperCase()} tier.
            </p>
          </div>
          <div className="flex items-center space-x-3 pt-2">
            <button
              onClick={() => fetchNextQuestion(difficulty, iterationIndex, askedQuestionTexts, blueprint)}
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 hover:from-cyan-400 hover:to-violet-500 text-white font-bold text-xs sm:text-sm shadow-lg shadow-cyan-500/20 transition-all hover:scale-105"
            >
              Try Again
            </button>
            <button
              onClick={onExitSession}
              className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs sm:text-sm font-semibold"
            >
              Exit Session
            </button>
          </div>
        </div>
      ) : activeIntervention ? (
        /* Root Cause Learning Gap Intervention Card */
        <LearningGapIntervention
          remediation={activeIntervention}
          topicName={topicName}
          onResolved={handleGapResolved}
        />
      ) : currentQuestion ? (
        /* Active Non-Repeating Adaptive Question Card */
        <QuestionCard
          question={currentQuestion}
          topicName={topicName}
          subjectName={subject.name}
          difficulty={difficulty}
          masteryPercentage={masteryScore}
          recentPerformance={recentPerformance}
          onAnswerSubmit={handleAnswerSubmit}
          onOpenConceptMap={() => setIsConceptMapOpen(true)}
          isSubmitting={isSubmitting}
        />
      ) : (
        <div className="glass-neon rounded-3xl p-8 text-center space-y-4">
          <p className="text-slate-300">Unable to load question. Let&apos;s retry!</p>
          <button
            onClick={() => fetchNextQuestion(difficulty, iterationIndex, askedQuestionTexts, blueprint)}
            className="px-6 py-2.5 rounded-xl bg-cyan-600 text-white text-xs font-bold"
          >
            Retry Question
          </button>
        </div>
      )}

      {/* Concept Prerequisite Map Drawer */}
      <ConceptMapDrawer
        topicName={topicName}
        prerequisites={blueprint?.prerequisiteConcepts || prerequisites}
        activeGap={activeIntervention?.gapName}
        currentDifficulty={difficulty}
        isOpen={isConceptMapOpen}
        onClose={() => setIsConceptMapOpen(false)}
      />

      {/* Celebratory Mastery Modal */}
      {showMasteryModal && (
        <MasteryModal
          progress={{
            topicId: `${subject.id}-${topicName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
            topicName,
            subjectId: subject.id,
            subjectName: subject.name,
            masteryPercentage: 100,
            highestDifficultyReached: difficulty,
            totalQuestionsAnswered: recentPerformance.length,
            correctCount: recentPerformance.filter(Boolean).length,
            gapsDiagnosed: gapsResolvedCount,
            gapsResolved: gapsResolvedCount,
            isMastered: true,
            recentPerformance: recentPerformance.slice(-10),
          }}
          conceptsLearned={Array.from(conceptsLearned)}
          onContinueMasteryPractice={() => {
            setShowMasteryModal(false);
            setDifficulty('mastery');
            const nextIter = iterationIndex + 1;
            setIterationIndex(nextIter);
            fetchNextQuestion('mastery', nextIter, askedQuestionTexts, blueprint);
          }}
          onExploreOtherTopics={() => {
            setShowMasteryModal(false);
            onExploreOtherTopics();
          }}
          onBackToDashboard={() => {
            setShowMasteryModal(false);
            onExitSession();
          }}
        />
      )}
    </div>
  );
};
