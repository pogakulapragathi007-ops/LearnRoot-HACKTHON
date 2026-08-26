import { NextRequest, NextResponse } from 'next/server';
import { generateTopicLearningContent } from '@/lib/gemini';

export async function POST(request: NextRequest) {
  let subjectStr = '';
  let topicStr = '';
  try {
    const body = await request.json();
    const { subject, topic, studentLevel, blueprint, apiKey } = body;
    subjectStr = String(subject || '');
    topicStr = String(topic || '');

    if (!subject || !topic) {
      return NextResponse.json(
        { success: false, error: 'Subject and Topic are required.' },
        { status: 400 }
      );
    }

    const lesson = await generateTopicLearningContent({
      subject: String(subject).trim(),
      topic: String(topic).trim(),
      studentLevel: studentLevel || 'beginner',
      blueprint,
      apiKey,
    });

    return NextResponse.json({
      success: true,
      lesson,
    });
  } catch (error: unknown) {
    console.error('LEARNROOT GEMINI ERROR [API /api/lesson]', {
      subject: subjectStr,
      topic: topicStr,
      errorMessage: (error as Error)?.message || String(error),
      stack: (error as Error)?.stack,
    });
    const msg = (error as Error)?.message || 'Failed to generate mini-lesson';
    return NextResponse.json(
      {
        success: false,
        error: msg.includes('AI_UNAVAILABLE') ? 'AI_UNAVAILABLE' : 'SERVER_ERROR',
        message: "We couldn't create this lesson right now.",
        details: String(error),
      },
      { status: 503 }
    );
  }
}
