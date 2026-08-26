export type DifficultyLevel = 'beginner' | 'easy' | 'medium' | 'hard' | 'expert' | 'mastery';

export interface PrerequisiteConcept {
  id: string;
  name: string;
  description: string;
  isRootCause?: boolean;
}

export interface TopicBlueprint {
  subject: string;
  topic: string;
  topicDefinition: string;
  learningObjectives: string[];
  coreConcepts: string[];
  subConcepts: string[];
  prerequisiteConcepts: string[];
  commonMisconceptions: string[];
  realWorldConnections: string[];
  beginnerSkills: string[];
  mediumSkills: string[];
  hardSkills: string[];
  expertSkills: string[];
}

export interface Topic {
  id: string;
  name: string;
  subjectId: string;
  description: string;
  icon?: string;
  prerequisites: string[];
  subConcepts?: string[];
  sampleDifficulty?: DifficultyLevel;
}

export interface Subject {
  id: string;
  name: string;
  emoji: string;
  iconName: string;
  color: string;
  gradient: string;
  description: string;
  presetTopics: Topic[];
  isCustom?: boolean;
}

export interface MiniLessonExample {
  title: string;
  problem: string;
  steps: string[];
  explanation: string;
}

export interface GuidedPracticeItem {
  problem: string;
  hint: string;
  steps: string[];
  questionText: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface TopicMiniLesson {
  topic: string;
  subject: string;
  conceptTitle: string;
  whatIsIt: string; // 2-3 short, clear student-friendly sentences
  whatIsThis?: string; // exact alias for whatIsIt
  whyItMatters: string; // One simple real-world connection
  keyIdeas?: string[]; // 3-6 important bullet points
  examples: MiniLessonExample[];
  stepByStep?: string[];
  memoryTip: string; // "🧠 Quick Memory Rule"
  commonMistake: {
    mistake: string;
    correction: string;
  };
  commonMistakes?: {
    mistake: string;
    correction: string;
  };
  guidedPractice: GuidedPracticeItem;
  quickCheck?: GuidedPracticeItem;
  subConcepts?: string[];
  prerequisiteConcepts?: string[];
}

export interface LearningGapRemediation {
  gapName: string;
  gapShortDescription: string;
  quickIdea: string; // "📖 Quick idea: ..."
  miniExample: {
    problem: string;
    steps: string[];
    solution: string;
  };
  targetedPracticeQuestion: {
    questionText: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
}

export interface Question {
  id: string;
  subject: string;
  topic: string;
  subConcept: string;
  difficulty: DifficultyLevel;
  difficultyIndex: number; // 1 to 6
  questionType?: string; // 'identify' | 'transform' | 'calculate' | 'debug' | 'error_correction' | 'application' | 'predict'
  questionText: string;
  codeOrMathSnippet?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  whyThisTestsTheConcept?: string;
  hint?: string;
  learningObjective?: string;
  commonMistake?: string;
  rootConcept: string; // The primary concept tested
  prerequisiteGaps: Record<number, LearningGapRemediation>; // Mapping option index to specific gap if chosen incorrectly
  generalRemediation?: LearningGapRemediation; // Fallback gap remediation
}

export interface AnswerAttempt {
  questionId: string;
  questionText: string;
  topic: string;
  subject: string;
  difficulty: DifficultyLevel;
  selectedIndex: number;
  correctIndex: number;
  isCorrect: boolean;
  timestamp: number;
  diagnosedGap?: string;
  remediationCompleted?: boolean;
}

export interface LearningGapRecord {
  id: string;
  gapName: string;
  topic: string;
  subject: string;
  encounteredAt: number;
  resolvedAt?: number;
  isResolved: boolean;
  quickIdea: string;
}

export interface TopicMasteryProgress {
  topicId: string;
  topicName: string;
  subjectId: string;
  subjectName: string;
  masteryPercentage: number; // 0 - 100
  highestDifficultyReached: DifficultyLevel;
  totalQuestionsAnswered: number;
  correctCount: number;
  gapsDiagnosed: number;
  gapsResolved: number;
  isMastered: boolean;
  masteredAt?: number;
  recentPerformance: boolean[];
  completedLesson?: boolean;
}

export interface UserStats {
  totalQuestionsAnswered: number;
  totalCorrect: number;
  totalGapsIdentified: number;
  totalGapsResolved: number;
  currentStreak: number;
  bestStreak: number;
  masteredTopicsCount: number;
  xpPoints: number;
}

export interface AISettings {
  geminiApiKey: string;
  preferredModel: string;
  useSound: boolean;
}

export type LearningSessionStage =
  | 'mini_lesson'
  | 'guided_practice'
  | 'adaptive_practice'
  | 'gap_intervention'
  | 'mastery';

export interface StoredQuestionRecord {
  id: string;
  normalizedText: string;
  questionText: string;
  correctAnswer: string;
  topic: string;
  subConcept: string;
  difficulty: DifficultyLevel;
}

export interface SessionHistory {
  askedQuestions: StoredQuestionRecord[];
  missedConcepts: string[];
  masteredConcepts: string[];
}
