import { NextRequest, NextResponse } from 'next/server';
import { diagnoseLearningGapWithGemini } from '@/lib/gemini';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { subject, topic, questionText, studentAnswer, correctAnswer, apiKey } = body;

    if (!subject || !topic || !questionText) {
      return NextResponse.json(
        { error: 'Subject, topic, and questionText are required.' },
        { status: 400 }
      );
    }

    const remediation = await diagnoseLearningGapWithGemini({
      subject,
      topic,
      questionText,
      studentAnswer: studentAnswer || 'Incorrect choice',
      correctAnswer: correctAnswer || 'Correct answer',
      apiKey,
    });

    return NextResponse.json({
      success: true,
      remediation,
    });
  } catch (error: unknown) {
    console.error('API /api/remediation error:', error);
    return NextResponse.json(
      { error: 'Failed to diagnose learning gap', details: String(error) },
      { status: 500 }
    );
  }
}
