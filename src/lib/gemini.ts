import { GoogleGenerativeAI } from '@google/generative-ai';
import { Question, DifficultyLevel, LearningGapRemediation, TopicMiniLesson, TopicBlueprint } from '@/types';
import { isCuratedTopic, getCuratedMiniLesson } from './lesson-engine';
import { generateDynamicDomainLesson, generateDomainQuestion } from './domain-knowledge';
import { normalizeQuestionText } from './storage';

function getDifficultyIndex(diff: DifficultyLevel): number {
  switch (diff) {
    case 'beginner': return 1;
    case 'easy': return 2;
    case 'medium': return 3;
    case 'hard': return 4;
    case 'expert': return 5;
    case 'mastery': return 6;
  }
}

/**
 * Robust JSON parser that handles markdown fences (```json ... ```),
 * leading/trailing explanations, or raw JSON text.
 */
function extractAndParseJSON(rawText: string): any {
  if (!rawText || typeof rawText !== 'string') {
    throw new Error('Empty or non-string response received from AI');
  }

  let text = rawText.trim();

  // Strip markdown code block wrappers
  text = text.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();

  // Try direct parse first
  try {
    return JSON.parse(text);
  } catch {
    // If direct parse fails, isolate the outermost JSON object/array
    const firstBrace = text.indexOf('{');
    const firstBracket = text.indexOf('[');
    let startIdx = -1;

    if (firstBrace !== -1 && (firstBracket === -1 || firstBrace < firstBracket)) {
      startIdx = firstBrace;
    } else if (firstBracket !== -1) {
      startIdx = firstBracket;
    }

    const lastBrace = text.lastIndexOf('}');
    const lastBracket = text.lastIndexOf(']');
    const endIdx = Math.max(lastBrace, lastBracket);

    if (startIdx !== -1 && endIdx !== -1 && endIdx > startIdx) {
      const extracted = text.substring(startIdx, endIdx + 1);
      return JSON.parse(extracted);
    }

    throw new Error(`Failed to extract valid JSON from model response: ${text.slice(0, 120)}...`);
  }
}

/**
 * Resolves the effective Gemini API key from explicit param or multiple env variables.
 */
export function getEffectiveApiKey(apiKey?: string): string {
  if (apiKey && typeof apiKey === 'string' && apiKey.trim().length > 0) {
    return apiKey.trim();
  }
  const envKeys = [
    process.env.GEMINI_API_KEY,
    process.env.GOOGLE_API_KEY,
    process.env.NEXT_PUBLIC_GEMINI_API_KEY,
    process.env.GOOGLE_GENERATIVE_AI_API_KEY,
    process.env.GEMINI_KEY,
    process.env.API_KEY,
  ];
  for (const k of envKeys) {
    if (k && typeof k === 'string' && k.trim().length > 0) {
      return k.trim();
    }
  }
  return '';
}

const CANDIDATE_MODELS = ['gemini-1.5-flash', 'gemini-1.5-pro', 'gemini-2.0-flash', 'gemini-pro'];

export interface GenerateTopicLearningContentParams {
  subject: string;
  topic: string;
  studentLevel?: string;
  blueprint?: TopicBlueprint;
  apiKey?: string;
}

export interface GenerateQuestionParams {
  subject: string;
  topic: string;
  subConcept?: string;
  difficulty: DifficultyLevel;
  previousQuestions?: string[];
  weakConcepts?: string[];
  blueprint?: TopicBlueprint;
  apiKey?: string;
  iterationIndex?: number;
}

/**
 * Universal dynamic lesson generator for ANY subject and ANY topic.
 * Follows the strict prompt structure required by LearnRoot.
 */
export async function generateTopicLearningContent(
  params: GenerateTopicLearningContentParams
): Promise<TopicMiniLesson> {
  const { subject, topic, studentLevel = 'beginner', apiKey } = params;

  console.log('LEARNROOT CONTENT REQUEST [MINI_LESSON]', {
    subject,
    topic,
    studentLevel,
  });

  // 1. If this exact subject & topic is a known curated topic, use the curated version
  if (isCuratedTopic(subject, topic)) {
    const curated = getCuratedMiniLesson(subject, topic);
    if (curated) {
      return curated;
    }
  }

  // 2. Custom Topic / Dynamic AI Generation
  const effectiveKey = getEffectiveApiKey(apiKey);

  if (effectiveKey) {
    const prompt = `You are LearnRoot, an expert adaptive AI tutor.

The student selected:

SUBJECT:
${subject}

TOPIC:
${topic}

STUDENT LEVEL:
${studentLevel}

Your job is to teach ONLY this exact topic.

The generated content MUST be specifically about:
SUBJECT = ${subject}
TOPIC = ${topic}

Do not generate generic educational content.
Do not substitute another topic.
Do not use a default topic.
Do not mention unrelated subjects.

Create a complete beginner-friendly learning experience for this exact topic.

Return JSON in this EXACT schema:
{
  "conceptTitle": "Catchy, authentic title for ${topic}",
  "whatIsThis": "Clear, student-friendly 2-3 sentence explanation of what ${topic} actually is",
  "whatIsIt": "Clear, student-friendly 2-3 sentence explanation of what ${topic} actually is",
  "whyItMatters": "Authentic real-world application of ${topic} (1 sentence)",
  "keyIdeas": [
    "Core idea 1 specifically about ${topic}",
    "Core idea 2 specifically about ${topic}",
    "Core idea 3 specifically about ${topic}",
    "Core idea 4 specifically about ${topic}"
  ],
  "examples": [
    {
      "title": "Example 1: Core Scenario in ${topic}",
      "problem": "Specific, concrete problem statement in ${topic}",
      "steps": [
        "Step 1 with specific values/concepts for ${topic}",
        "Step 2 with specific values/concepts for ${topic}",
        "Step 3 conclusion"
      ],
      "explanation": "Why this solution is correct for ${topic}"
    },
    {
      "title": "Example 2: Practical Application in ${topic}",
      "problem": "Another concrete problem statement in ${topic}",
      "steps": [
        "Step 1 with specific values/concepts for ${topic}",
        "Step 2 with specific values/concepts for ${topic}",
        "Step 3 conclusion"
      ],
      "explanation": "Why this solution is correct for ${topic}"
    }
  ],
  "stepByStep": [
    "Step 1: Identify given parameters in ${topic}",
    "Step 2: Apply the governing rule of ${topic}",
    "Step 3: Verify the outcome"
  ],
  "commonMistakes": {
    "mistake": "Common misconception or trap students encounter in ${topic}",
    "correction": "How to avoid or fix this misconception in ${topic}"
  },
  "commonMistake": {
    "mistake": "Common misconception or trap students encounter in ${topic}",
    "correction": "How to avoid or fix this misconception in ${topic}"
  },
  "memoryTip": "🧠 Short memorable quick rule or mnemonic for ${topic}",
  "quickCheck": {
    "problem": "Guided practice question testing the core concept of ${topic}",
    "hint": "Helpful hint specifically about ${topic}",
    "steps": ["Step 1", "Step 2"],
    "questionText": "Question testing this core concept of ${topic}",
    "options": ["Correct answer", "Distractor 1", "Distractor 2", "Distractor 3"],
    "correctIndex": 0,
    "explanation": "Why the correct answer is right for ${topic}"
  },
  "guidedPractice": {
    "problem": "Guided practice question testing the core concept of ${topic}",
    "hint": "Helpful hint specifically about ${topic}",
    "steps": ["Step 1", "Step 2"],
    "questionText": "Question testing this core concept of ${topic}",
    "options": ["Correct answer", "Distractor 1", "Distractor 2", "Distractor 3"],
    "correctIndex": 0,
    "explanation": "Why the correct answer is right for ${topic}"
  },
  "subConcepts": [
    "Sub-concept 1 of ${topic}",
    "Sub-concept 2 of ${topic}",
    "Sub-concept 3 of ${topic}"
  ]
}`;

    const genAI = new GoogleGenerativeAI(effectiveKey);

    for (const modelName of CANDIDATE_MODELS) {
      try {
        const model = genAI.getGenerativeModel({
          model: modelName,
          generationConfig: {
            responseMimeType: 'application/json',
            temperature: 0.6,
          },
        });

        const result = await model.generateContent(prompt);
        const responseText = result.response.text();
        const parsed = extractAndParseJSON(responseText);

        const whatIsThisText = parsed.whatIsThis || parsed.whatIsIt || '';
        if (whatIsThisText.trim()) {
          const mistakeObj = parsed.commonMistakes || parsed.commonMistake || {
            mistake: `Common trap in ${topic}`,
            correction: `Carefully apply ${topic} principles step-by-step`,
          };

          const practiceObj = parsed.quickCheck || parsed.guidedPractice || {
            problem: `Practice problem for ${topic}`,
            hint: `Apply core rules of ${topic}`,
            steps: ['Step 1', 'Step 2'],
            questionText: `What is the key principle of ${topic}?`,
            options: [`Core principle of ${topic}`, 'Random guess', 'Unrelated rule', 'None'],
            correctIndex: 0,
            explanation: `Core principle of ${topic} applies.`,
          };

          return {
            subject,
            topic,
            conceptTitle: parsed.conceptTitle || `Mastering ${topic}`,
            whatIsThis: whatIsThisText,
            whatIsIt: whatIsThisText,
            whyItMatters: parsed.whyItMatters || `Understanding ${topic} is fundamental to mastering ${subject}.`,
            keyIdeas: Array.isArray(parsed.keyIdeas) ? parsed.keyIdeas : [`Key principles of ${topic}`],
            examples: Array.isArray(parsed.examples) && parsed.examples.length > 0 ? parsed.examples : [],
            stepByStep: Array.isArray(parsed.stepByStep) ? parsed.stepByStep : [],
            commonMistakes: mistakeObj,
            commonMistake: mistakeObj,
            memoryTip: parsed.memoryTip || `🧠 Master ${topic} by reviewing core definitions!`,
            quickCheck: practiceObj,
            guidedPractice: practiceObj,
            subConcepts: Array.isArray(parsed.subConcepts) ? parsed.subConcepts : [],
          };
        }
      } catch (err: unknown) {
        console.warn(`Gemini attempt with model ${modelName} failed for ${subject} -> ${topic}:`, (err as Error).message);
      }
    }
  }

  // 3. Authentic domain generator fallback for any subject + topic
  console.log('Generating dynamic authentic domain pack for:', { subject, topic });
  return generateDynamicDomainLesson(subject, topic);
}

/**
 * Alias for backward compatibility
 */
export async function generateMiniLessonWithGemini(params: {
  subject: string;
  topic: string;
  studentLevel?: string;
  blueprint?: TopicBlueprint;
  apiKey?: string;
}): Promise<TopicMiniLesson> {
  return generateTopicLearningContent(params);
}

/**
 * Universal dynamic question generator for ANY subject and ANY topic.
 */
export async function generateQuestionWithGemini(
  params: GenerateQuestionParams
): Promise<{ question: Question; source: 'gemini' | 'fallback' }> {
  const {
    subject,
    topic,
    subConcept,
    difficulty,
    previousQuestions = [],
    weakConcepts = [],
    blueprint,
    apiKey,
    iterationIndex = 0,
  } = params;

  console.log('LEARNROOT CONTENT REQUEST [QUESTION]', {
    subject,
    topic,
    difficulty,
    subConcept,
    iterationIndex,
  });

  const effectiveKey = getEffectiveApiKey(apiKey);

  if (effectiveKey) {
    const previousListText =
      previousQuestions.length > 0
        ? `CRITICAL DUPLICATE PREVENTION RULE:
DO NOT generate any question that is the same or similar to these previously asked questions:
${previousQuestions.slice(-12).map((q, i) => `${i + 1}. ${q}`).join('\n')}
Generate a completely NEW problem testing a DIFFERENT angle, new numbers, different sentence, or different sub-concept.`
        : '';

    const blueprintContext = blueprint
      ? `TOPIC BLUEPRINT:
- Definition: ${blueprint.topicDefinition}
- Sub-Concepts: ${blueprint.subConcepts?.join(', ')}
- Misconceptions: ${blueprint.commonMisconceptions?.join(', ')}`
      : '';

    const prompt = `You are LearnRoot, an expert adaptive AI tutor.

The student selected:

SUBJECT:
${subject}

TOPIC:
${topic}

${subConcept ? `TARGET SUB-CONCEPT:\n${subConcept}` : ''}
DIFFICULTY TIER:
${difficulty} (beginner 🌱, easy 📗, medium ⚡, hard 🔥, expert 🧠, mastery 🏆)
${weakConcepts && weakConcepts.length > 0 ? `STUDENT WEAK CONCEPTS TO TARGET:\n${weakConcepts.join(', ')}` : ''}

${blueprintContext}

${previousListText}

TOPIC RELEVANCE RULES (STRICT):
1. The question MUST test actual, authentic mechanics and domain-specific knowledge of "${topic}" in "${subject}".
   - For Astronomy -> Black Holes: test event horizons, escape velocity, singularity, spacetime curvature, gravitational lensing, accretion disks, Hawking radiation.
   - For Geography -> Volcanoes: test magma vs lava, tectonic boundaries, subduction zones, shield vs composite volcanoes, pyroclastic flows, Ring of Fire.
   - For English -> Reported Speech: test tense backshifting (present to past, past to past perfect), pronoun shifting, time word adjustments, reporting verbs.
   - For Economics -> Inflation: test purchasing power, CPI, demand-pull vs cost-push, interest rates, hyperinflation, central bank monetary policies.
   - For Robotics -> Sensors: test ultrasonic, LiDAR, IMU, encoders, analog vs digital sensors, noise filtering, PID loop feedback.
   - For Computer Science -> Dijkstra's Algorithm: test shortest path calculation, priority queues / min-heaps, edge weights, relaxation steps, non-negative edge constraints.
   - For any other custom topic: test REAL domain principles, specific calculations, transformations, or conceptual distinctions of that exact topic.
2. NEVER produce generic placeholder statements like "This concept defines how systems, formulas and principles interact".
3. Provide exactly 4 multiple-choice options in the "options" array.
4. Provide the 0-indexed "correctIndex" (0, 1, 2, or 3).
5. For wrong options, provide diagnostic learning gaps in "prerequisiteGaps" to explain the root misconception.

Return JSON in this EXACT schema:
{
  "questionText": "Authentic question text testing ${topic}",
  "codeOrMathSnippet": "Optional snippet/formula, or empty string",
  "options": ["Option A", "Option B", "Option C", "Option D"],
  "correctIndex": 0,
  "explanation": "Clear explanation of why Option A is correct for ${topic}",
  "questionType": "identify / calculate / solve / application / transform",
  "rootConcept": "Specific core concept tested in ${topic}",
  "subConcept": "Specific sub-concept",
  "prerequisiteGaps": {},
  "generalRemediation": {
    "gapName": "Foundational prerequisite concept in ${topic}",
    "gapShortDescription": "Short description of the foundational gap",
    "quickIdea": "Core insight to fix this misconception in ${topic}",
    "miniExample": {
      "problem": "Small 1-line example in ${topic}",
      "steps": ["Step 1", "Step 2"],
      "solution": "Solution"
    },
    "targetedPracticeQuestion": {
      "questionText": "Follow-up check question on ${topic}",
      "options": ["Correct answer", "Distractor 1", "Distractor 2", "Distractor 3"],
      "correctIndex": 0,
      "explanation": "Why correct"
    }
  }
}`;

    const genAI = new GoogleGenerativeAI(effectiveKey);

    for (const modelName of CANDIDATE_MODELS) {
      try {
        const model = genAI.getGenerativeModel({
          model: modelName,
          generationConfig: {
            responseMimeType: 'application/json',
            temperature: 0.75,
          },
        });

        const result = await model.generateContent(prompt);
        const responseText = result.response.text();
        const parsed = extractAndParseJSON(responseText);

        if (
          parsed.questionText &&
          Array.isArray(parsed.options) &&
          parsed.options.length >= 4 &&
          typeof parsed.correctIndex === 'number'
        ) {
          // Semantic & Duplicate Validation
          const normalizedNew = normalizeQuestionText(parsed.questionText);
          const isDuplicate = previousQuestions.some((prev) => {
            const normPrev = normalizeQuestionText(prev);
            return normPrev === normalizedNew || normPrev.includes(normalizedNew) || normalizedNew.includes(normPrev);
          });

          const isGenericPlaceholder =
            parsed.questionText.toLowerCase().includes('systems, formulas and principles') ||
            parsed.questionText.toLowerCase().includes('primary governing principle that defines');

          if (!isGenericPlaceholder && !isDuplicate) {
            const question: Question = {
              id: `ai-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
              subject,
              topic,
              subConcept: parsed.subConcept || subConcept || `${topic} Concept`,
              difficulty,
              difficultyIndex: getDifficultyIndex(difficulty),
              questionType: parsed.questionType || 'identify',
              questionText: parsed.questionText,
              codeOrMathSnippet: parsed.codeOrMathSnippet || undefined,
              options: parsed.options,
              correctIndex: parsed.correctIndex,
              explanation: parsed.explanation || 'Correct understanding demonstrated.',
              rootConcept: parsed.rootConcept || `${topic} Core Concept`,
              prerequisiteGaps: parsed.prerequisiteGaps || {},
              generalRemediation: parsed.generalRemediation || {
                gapName: `Foundations of ${topic}`,
                gapShortDescription: 'Core conceptual prerequisite',
                quickIdea: `Review the core relationship in ${topic} step-by-step.`,
                miniExample: {
                  problem: `Review rule for ${topic}`,
                  steps: ['Check definition', 'Apply basic rule'],
                  solution: 'Foundational concept reaffirmed',
                },
                targetedPracticeQuestion: {
                  questionText: `What is the primary rule for ${topic}?`,
                  options: ['Follow standard principles', 'Guess randomly', 'Ignore definitions', 'None'],
                  correctIndex: 0,
                  explanation: 'Standard principles apply.',
                },
              },
            };

            return { question, source: 'gemini' };
          }
        }
      } catch (err: unknown) {
        console.warn(`Gemini question attempt with model ${modelName} failed for ${subject} -> ${topic}:`, (err as Error).message);
      }
    }
  }

  // 3. Authentic domain question generator fallback for any subject + topic
  console.log('Generating dynamic authentic domain question for:', { subject, topic });
  return {
    question: generateDomainQuestion(subject, topic, difficulty, iterationIndex, previousQuestions),
    source: 'fallback',
  };
}

export async function diagnoseLearningGapWithGemini(params: {
  subject: string;
  topic: string;
  questionText: string;
  studentAnswer: string;
  correctAnswer: string;
  apiKey?: string;
}): Promise<LearningGapRemediation> {
  const { subject, topic, questionText, studentAnswer, correctAnswer, apiKey } = params;
  const effectiveKey = getEffectiveApiKey(apiKey);

  if (effectiveKey) {
    try {
      const genAI = new GoogleGenerativeAI(effectiveKey);
      const model = genAI.getGenerativeModel({
        model: 'gemini-1.5-flash',
        generationConfig: {
          responseMimeType: 'application/json',
          temperature: 0.6,
        },
      });

      const prompt = `You are LearnRoot's Learning Gap Diagnostic Engine.
A student made an error on this question. Diagnose the ROOT CAUSE conceptual weakness and provide a student-friendly micro-lesson.

Subject: ${subject}
Topic: ${topic}
Question: ${questionText}
Student Chose (Incorrect): ${studentAnswer}
Correct Answer: ${correctAnswer}

Style rules:
- Encouraging, supportive: "💡 Let's fix this first!"
- "quickIdea": Short 1-2 sentence core insight in plain language.
- "miniExample": Tiny 1-2 step example.
- "targetedPracticeQuestion": Simple 4-choice question verifying they fixed this root prerequisite.

Return JSON in this EXACT schema:
{
  "gapName": "Name of root prerequisite concept",
  "gapShortDescription": "1-line summary",
  "quickIdea": "📖 Quick idea: ...",
  "miniExample": {
    "problem": "Simple problem",
    "steps": ["Step 1", "Step 2"],
    "solution": "Answer"
  },
  "targetedPracticeQuestion": {
    "questionText": "Question testing this root concept",
    "options": ["Correct answer", "Distractor 1", "Distractor 2", "Distractor 3"],
    "correctIndex": 0,
    "explanation": "Brief explanation"
  }
}`;

      const result = await model.generateContent(prompt);
      const parsed = extractAndParseJSON(result.response.text());
      return parsed as LearningGapRemediation;
    } catch (e) {
      console.warn('Diagnose gap Gemini error, using fallback gap:', e);
    }
  }

  return {
    gapName: `Prerequisite Fundamentals of ${topic}`,
    gapShortDescription: `Understanding the essential prerequisite rule`,
    quickIdea: `When working with ${topic}, break down the problem into smaller prerequisite steps first.`,
    miniExample: {
      problem: `How to approach ${topic}?`,
      steps: [`Identify the given terms`, `Apply the foundational rule`, `Double check signs and arithmetic`],
      solution: `Step-by-step foundation verified`,
    },
    targetedPracticeQuestion: {
      questionText: `What is the most reliable way to approach a problem in ${topic}?`,
      options: [
        `Identify the core prerequisite rule and apply it step-by-step`,
        `Guess without checking given conditions`,
        `Skip reading the question prompt`,
        `Assume the answer is always positive`,
      ],
      correctIndex: 0,
      explanation: `Step-by-step application of core rules guarantees accuracy.`,
    },
  };
}
