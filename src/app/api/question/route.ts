import { NextRequest, NextResponse } from 'next/server';
import { generateQuestionWithGemini } from '@/lib/gemini';
import { DifficultyLevel } from '@/types';

export async function POST(request: NextRequest) {
  let subjectStr = '';
  let topicStr = '';
  let safeDifficulty: DifficultyLevel = 'beginner';

  try {
    const body = await request.json();
    const {
      subject,
      topic,
      subConcept,
      difficulty = 'beginner',
      previousQuestions = [],
      weakConcepts = [],
      blueprint,
      iterationIndex = 0,
      apiKey,
    } = body;

    subjectStr = String(subject || '');
    topicStr = String(topic || '');

    if (!subject || !topic) {
      return NextResponse.json(
        { success: false, error: 'Subject and Topic are required.' },
        { status: 400 }
      );
    }

    const validDifficulties: DifficultyLevel[] = [
      'beginner',
      'easy',
      'medium',
      'hard',
      'expert',
      'mastery',
    ];
    safeDifficulty = validDifficulties.includes(difficulty)
      ? difficulty
      : 'beginner';

    const result = await generateQuestionWithGemini({
      subject: String(subject).trim(),
      topic: String(topic).trim(),
      subConcept: subConcept ? String(subConcept).trim() : undefined,
      difficulty: safeDifficulty,
      previousQuestions: Array.isArray(previousQuestions) ? previousQuestions : [],
      weakConcepts: Array.isArray(weakConcepts) ? weakConcepts : [],
      blueprint,
      iterationIndex: Number(iterationIndex) || 0,
      apiKey,
    });

    return NextResponse.json({
      success: true,
      question: result.question,
      source: result.source,
    });
  } catch (error: unknown) {
    console.error('LEARNROOT GEMINI ERROR [API /api/question]', {
      subject: subjectStr,
      topic: topicStr,
      difficulty: safeDifficulty,
      errorMessage: (error as Error)?.message || String(error),
      stack: (error as Error)?.stack,
    });
    const msg = (error as Error)?.message || 'Failed to generate question';
    return NextResponse.json(
      {
        success: false,
        error: msg.includes('AI_UNAVAILABLE') ? 'AI_UNAVAILABLE' : 'SERVER_ERROR',
        message: "We couldn't generate the next question right now.",
        details: String(error),
      },
      { status: 503 }
    );
  }
}
