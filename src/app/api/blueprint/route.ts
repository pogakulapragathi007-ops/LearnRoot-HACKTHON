import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { generateUniversalBlueprint } from '@/lib/blueprint-engine';
import { TopicBlueprint } from '@/types';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { subject, topic, apiKey } = body;

    if (!subject || !topic) {
      return NextResponse.json(
        { error: 'Subject and Topic are required.' },
        { status: 400 }
      );
    }

    const effectiveKey = apiKey || process.env.GEMINI_API_KEY || process.env.NEXT_PUBLIC_GEMINI_API_KEY;

    if (effectiveKey && effectiveKey.trim() !== '') {
      try {
        const genAI = new GoogleGenerativeAI(effectiveKey.trim());
        const model = genAI.getGenerativeModel({
          model: 'gemini-1.5-flash',
          generationConfig: {
            responseMimeType: 'application/json',
            temperature: 0.5,
          },
        });

        const prompt = `You are LearnRoot's AI Curriculum Architect.
Generate a comprehensive, structured TOPIC BLUEPRINT for a student studying:
Subject: ${subject}
Topic: ${topic}

Strict instruction:
The blueprint MUST be deeply, rigorously specific to "${topic}" in "${subject}". Never produce generic placeholder text like "systems, formulas and principles".

Return JSON in this EXACT schema:
{
  "subject": "${subject}",
  "topic": "${topic}",
  "topicDefinition": "Clear, precise 2-sentence definition of this exact topic",
  "learningObjectives": ["Objective 1", "Objective 2", "Objective 3", "Objective 4"],
  "coreConcepts": ["Concept 1", "Concept 2", "Concept 3", "Concept 4"],
  "subConcepts": ["Sub-concept 1", "Sub-concept 2", "Sub-concept 3", "Sub-concept 4"],
  "prerequisiteConcepts": ["Prereq 1", "Prereq 2", "Prereq 3"],
  "commonMisconceptions": ["Misconception 1", "Misconception 2"],
  "realWorldConnections": ["Real world application of this topic"],
  "beginnerSkills": ["Skill 1", "Skill 2"],
  "mediumSkills": ["Skill 1", "Skill 2"],
  "hardSkills": ["Skill 1", "Skill 2"],
  "expertSkills": ["Skill 1", "Skill 2"]
}`;

        const result = await model.generateContent(prompt);
        const parsed = JSON.parse(result.response.text());
        if (parsed.topicDefinition && Array.isArray(parsed.learningObjectives)) {
          return NextResponse.json({
            success: true,
            blueprint: parsed as TopicBlueprint,
            source: 'gemini',
          });
        }
      } catch (geminiError) {
        console.warn('Gemini blueprint generation failed, using local blueprint:', geminiError);
      }
    }

    // Fallback blueprint
    const fallback = generateUniversalBlueprint(subject, topic);
    return NextResponse.json({
      success: true,
      blueprint: fallback,
      source: 'fallback',
    });
  } catch (error: unknown) {
    console.error('API /api/blueprint error:', error);
    return NextResponse.json(
      { error: 'Failed to generate blueprint', details: String(error) },
      { status: 500 }
    );
  }
}
