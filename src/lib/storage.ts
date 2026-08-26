import {
  UserStats,
  TopicMasteryProgress,
  Subject,
  AISettings,
  LearningGapRecord,
  AnswerAttempt,
  DifficultyLevel,
  TopicBlueprint,
  TopicMiniLesson,
} from '@/types';
import { STORAGE_KEYS, PRESET_SUBJECTS } from './constants';

const DEFAULT_STATS: UserStats = {
  totalQuestionsAnswered: 0,
  totalCorrect: 0,
  totalGapsIdentified: 0,
  totalGapsResolved: 0,
  currentStreak: 0,
  bestStreak: 0,
  masteredTopicsCount: 0,
  xpPoints: 0,
};

const DEFAULT_SETTINGS: AISettings = {
  geminiApiKey: '',
  preferredModel: 'gemini-1.5-flash',
  useSound: true,
};

export function normalizeKey(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '');
}

export function getTopicCacheKey(prefix: string, subject: string, topic: string): string {
  const normSub = normalizeKey(subject);
  const normTop = normalizeKey(topic);
  return `${prefix}_${normSub}_${normTop}`;
}

export function loadUserStats(): UserStats {
  if (typeof window === 'undefined') return DEFAULT_STATS;
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.STATS);
    if (!raw) return DEFAULT_STATS;
    return { ...DEFAULT_STATS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_STATS;
  }
}

export function saveUserStats(stats: UserStats): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEYS.STATS, JSON.stringify(stats));
  } catch (e) {
    console.error('Failed to save stats to localStorage', e);
  }
}

export function loadAllTopicProgress(): Record<string, TopicMasteryProgress> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.TOPIC_PROGRESS);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function loadTopicProgress(topicId: string): TopicMasteryProgress | null {
  const all = loadAllTopicProgress();
  return all[topicId] || null;
}

export function saveTopicProgress(progress: TopicMasteryProgress): void {
  if (typeof window === 'undefined') return;
  try {
    const all = loadAllTopicProgress();
    all[progress.topicId] = progress;
    localStorage.setItem(STORAGE_KEYS.TOPIC_PROGRESS, JSON.stringify(all));
  } catch (e) {
    console.error('Failed to save topic progress', e);
  }
}

export function loadSavedSubjects(): Subject[] {
  if (typeof window === 'undefined') return PRESET_SUBJECTS;
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SAVED_SUBJECTS);
    if (!raw) return PRESET_SUBJECTS;
    const custom: Subject[] = JSON.parse(raw);
    const presetIds = new Set(PRESET_SUBJECTS.map((s) => s.id));
    const uniqueCustom = custom.filter((c) => !presetIds.has(c.id));
    return [...PRESET_SUBJECTS, ...uniqueCustom];
  } catch {
    return PRESET_SUBJECTS;
  }
}

export function saveCustomSubject(subject: Subject): void {
  if (typeof window === 'undefined') return;
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SAVED_SUBJECTS);
    const existing: Subject[] = raw ? JSON.parse(raw) : [];
    const updated = [...existing.filter((s) => s.id !== subject.id), subject];
    localStorage.setItem(STORAGE_KEYS.SAVED_SUBJECTS, JSON.stringify(updated));
  } catch (e) {
    console.error('Failed to save custom subject', e);
  }
}

export function loadGapsLedger(): LearningGapRecord[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.GAPS_LEDGER);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function addGapRecord(record: LearningGapRecord): void {
  if (typeof window === 'undefined') return;
  try {
    const list = loadGapsLedger();
    list.unshift(record);
    localStorage.setItem(STORAGE_KEYS.GAPS_LEDGER, JSON.stringify(list.slice(0, 50)));
  } catch (e) {
    console.error('Failed to save gap record', e);
  }
}

export function markGapResolved(gapId: string): void {
  if (typeof window === 'undefined') return;
  try {
    const list = loadGapsLedger();
    const item = list.find((g) => g.id === gapId);
    if (item) {
      item.isResolved = true;
      item.resolvedAt = Date.now();
      localStorage.setItem(STORAGE_KEYS.GAPS_LEDGER, JSON.stringify(list));
    }
  } catch (e) {
    console.error('Failed to mark gap resolved', e);
  }
}

export function loadAISettings(): AISettings {
  if (typeof window === 'undefined') return DEFAULT_SETTINGS;
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SETTINGS);
    return raw ? { ...DEFAULT_SETTINGS, ...JSON.parse(raw) } : DEFAULT_SETTINGS;
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveAISettings(settings: AISettings): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
  } catch (e) {
    console.error('Failed to save settings', e);
  }
}

// -------------------------------------------------------------
// TOPIC-SPECIFIC VERSIONED STORAGE (BLUEPRINT, LESSON, QUESTIONS)
// -------------------------------------------------------------
export function loadStoredBlueprint(subject: string, topic: string): TopicBlueprint | null {
  if (typeof window === 'undefined') return null;
  try {
    const key = getTopicCacheKey(STORAGE_KEYS.BLUEPRINT_PREFIX, subject, topic);
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const bp = JSON.parse(raw) as TopicBlueprint;
    // Validate blueprint belongs to this exact topic
    if (bp && bp.topic && normalizeKey(bp.topic) === normalizeKey(topic)) {
      return bp;
    }
    return null;
  } catch {
    return null;
  }
}

export function saveStoredBlueprint(subject: string, topic: string, blueprint: TopicBlueprint): void {
  if (typeof window === 'undefined') return;
  try {
    const key = getTopicCacheKey(STORAGE_KEYS.BLUEPRINT_PREFIX, subject, topic);
    localStorage.setItem(key, JSON.stringify(blueprint));
  } catch (e) {
    console.error('Failed to save blueprint', e);
  }
}

export function loadStoredLesson(subject: string, topic: string): TopicMiniLesson | null {
  if (typeof window === 'undefined') return null;
  try {
    const key = getTopicCacheKey(STORAGE_KEYS.LESSON_PREFIX, subject, topic);
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const lesson = JSON.parse(raw) as TopicMiniLesson;
    // Validate lesson belongs to this exact topic and subject
    if (
      lesson &&
      lesson.topic &&
      normalizeKey(lesson.topic) === normalizeKey(topic) &&
      (!lesson.subject || normalizeKey(lesson.subject) === normalizeKey(subject))
    ) {
      // Invalidate if old generic fallback was cached
      const text = (lesson.whatIsThis || lesson.whatIsIt || '').toLowerCase();
      if (
        text.includes('systems, formulas and principles') ||
        text.includes('exploring foundational mechanisms, rules, and problem-solving')
      ) {
        localStorage.removeItem(key);
        return null;
      }
      return lesson;
    }
    return null;
  } catch {
    return null;
  }
}

export function saveStoredLesson(subject: string, topic: string, lesson: TopicMiniLesson): void {
  if (typeof window === 'undefined') return;
  try {
    const key = getTopicCacheKey(STORAGE_KEYS.LESSON_PREFIX, subject, topic);
    localStorage.setItem(key, JSON.stringify(lesson));
  } catch (e) {
    console.error('Failed to save lesson', e);
  }
}

export function loadStoredQuestionHistory(subject: string, topic: string): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const key = getTopicCacheKey(STORAGE_KEYS.QUESTION_PREFIX, subject, topic);
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveStoredQuestionHistory(subject: string, topic: string, history: string[]): void {
  if (typeof window === 'undefined') return;
  try {
    const key = getTopicCacheKey(STORAGE_KEYS.QUESTION_PREFIX, subject, topic);
    localStorage.setItem(key, JSON.stringify(history.slice(-30)));
  } catch (e) {
    console.error('Failed to save question history', e);
  }
}

export function normalizeQuestionText(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s]/gi, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function recordAttemptAndUpdateStats(attempt: AnswerAttempt): {
  updatedStats: UserStats;
  streakIncreased: boolean;
} {
  const stats = loadUserStats();
  stats.totalQuestionsAnswered += 1;

  let streakIncreased = false;
  if (attempt.isCorrect) {
    stats.totalCorrect += 1;
    stats.currentStreak += 1;
    if (stats.currentStreak > stats.bestStreak) {
      stats.bestStreak = stats.currentStreak;
    }
    streakIncreased = true;
    stats.xpPoints += getXpForDifficulty(attempt.difficulty);
  } else {
    stats.currentStreak = 0;
    stats.totalGapsIdentified += 1;
  }

  saveUserStats(stats);
  return { updatedStats: stats, streakIncreased };
}

function getXpForDifficulty(difficulty: DifficultyLevel): number {
  switch (difficulty) {
    case 'beginner': return 5;
    case 'easy': return 10;
    case 'medium': return 25;
    case 'hard': return 50;
    case 'expert': return 80;
    case 'mastery': return 120;
    default: return 10;
  }
}
