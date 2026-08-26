import { Question, DifficultyLevel, TopicBlueprint } from '@/types';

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

// -------------------------------------------------------------
// 1. ENGLISH: ACTIVE AND PASSIVE VOICE
// -------------------------------------------------------------
function generateActivePassiveQuestion(
  difficulty: DifficultyLevel,
  iteration: number,
  previousQuestions: string[]
): Question {
  const sentencePairs = [
    { active: 'The chef cooked a delicious meal.', passive: 'A delicious meal was cooked by the chef.', subj: 'the chef', obj: 'a delicious meal' },
    { active: 'The mechanic repaired the sports car.', passive: 'The sports car was repaired by the mechanic.', subj: 'the mechanic', obj: 'the sports car' },
    { active: 'The author wrote a bestselling novel.', passive: 'A bestselling novel was written by the author.', subj: 'the author', obj: 'a bestselling novel' },
    { active: 'The scientist discovered a new element.', passive: 'A new element was discovered by the scientist.', subj: 'the scientist', obj: 'a new element' },
  ];

  for (let offset = 0; offset < sentencePairs.length; offset++) {
    const pair = sentencePairs[(iteration + offset) % sentencePairs.length];
    let q: Question;

    if (difficulty === 'beginner') {
      q = {
        id: `eng-voice-beg-${iteration}-${offset}`,
        subject: 'English & Grammar',
        topic: 'Active vs. Passive Voice',
        subConcept: 'Identifying Voice',
        difficulty: 'beginner',
        difficultyIndex: 1,
        questionType: 'identify',
        questionText: `Which of the following sentences is written in the PASSIVE voice? (Sentence #${iteration + offset + 1})`,
        options: [
          pair.passive,
          pair.active,
          `${pair.subj} is very talented and hardworking.`,
          `Tomorrow, ${pair.subj} will work again.`,
        ],
        correctIndex: 0,
        explanation: `In "${pair.passive}", the subject receives the action ("was/is + past participle"), making it passive.`,
        rootConcept: 'Identifying Active vs Passive Voice Structure',
        prerequisiteGaps: {},
      };
    } else {
      q = {
        id: `eng-voice-easy-${iteration}-${offset}`,
        subject: 'English & Grammar',
        topic: 'Active vs. Passive Voice',
        subConcept: 'Simple Past Transformation',
        difficulty: 'easy',
        difficultyIndex: 2,
        questionType: 'transform',
        questionText: `Change this active sentence into passive voice: "${pair.active}"`,
        options: [
          pair.passive,
          pair.active,
          pair.passive.replace('was', 'is'),
          pair.passive.replace('by the', 'with the'),
        ],
        correctIndex: 0,
        explanation: `Move "${pair.obj}" to subject position, use past auxiliary "was/were" + past participle, and add the agent with "by".`,
        rootConcept: 'Active to Passive Sentence Conversion',
        prerequisiteGaps: {},
      };
    }

    if (!previousQuestions.includes(q.questionText)) {
      return q;
    }
  }

  return {
    id: `eng-voice-uniq-${Date.now()}`,
    subject: 'English & Grammar',
    topic: 'Active vs. Passive Voice',
    subConcept: 'Voice Transformation',
    difficulty,
    difficultyIndex: getDifficultyIndex(difficulty),
    questionType: 'transform',
    questionText: `Convert to passive voice: "The curator restored the antique painting in gallery ${iteration + 1}."`,
    options: [
      `The antique painting in gallery ${iteration + 1} was restored by the curator.`,
      `The curator was restoring the antique painting in gallery ${iteration + 1}.`,
      `The antique painting has restored in gallery ${iteration + 1}.`,
      `The curator was restored by the antique painting.`,
    ],
    correctIndex: 0,
    explanation: 'Simple past passive requires "was restored by the curator".',
    rootConcept: 'Active to Passive Voice Transformation',
    prerequisiteGaps: {},
  };
}

// -------------------------------------------------------------
// 2. ENGLISH: REPORTED SPEECH
// -------------------------------------------------------------
function generateReportedSpeechQuestion(
  difficulty: DifficultyLevel,
  iteration: number,
  previousQuestions: string[]
): Question {
  const speechPairs = [
    { direct: 'She said, "I am tired."', reported: 'She said that she was tired.', wrong: ['She said that she is tired.', 'She told that she was tired.', 'She said that I was tired.'] },
    { direct: 'Ravi said, "I like ice cream."', reported: 'Ravi said that he liked ice cream.', wrong: ['Ravi said that he likes ice cream.', 'Ravi told that he liked ice cream.', 'Ravi said that I liked ice cream.'] },
    { direct: 'Emily said, "I have finished my homework."', reported: 'Emily said that she had finished her homework.', wrong: ['Emily said that she has finished her homework.', 'Emily said that she finished her homework.', 'Emily told she had finished.'] },
  ];

  for (let offset = 0; offset < speechPairs.length; offset++) {
    const pair = speechPairs[(iteration + offset) % speechPairs.length];
    const q: Question = {
      id: `eng-speech-${difficulty}-${iteration}-${offset}`,
      subject: 'English & Grammar',
      topic: 'Reported Speech (Direct to Indirect)',
      subConcept: 'Tense Backshifting & Pronoun Shifts',
      difficulty,
      difficultyIndex: getDifficultyIndex(difficulty),
      questionType: 'transform',
      questionText: `Convert this direct statement into reported speech: ${pair.direct}`,
      options: [pair.reported, ...pair.wrong],
      correctIndex: 0,
      explanation: `In reported speech with a past reporting verb, pronouns shift to third person and verbs backshift one tense into the past.`,
      rootConcept: 'Reported Speech Backshifting',
      prerequisiteGaps: {},
    };

    if (!previousQuestions.includes(q.questionText)) {
      return q;
    }
  }

  return {
    id: `eng-speech-uniq-${Date.now()}`,
    subject: 'English & Grammar',
    topic: 'Reported Speech (Direct to Indirect)',
    subConcept: 'Reported Speech Rules',
    difficulty,
    difficultyIndex: getDifficultyIndex(difficulty),
    questionType: 'transform',
    questionText: `Which is the correct reported speech form of: He said, "I will call you tomorrow"?`,
    options: [
      `He said that he would call me the next day.`,
      `He said that he will call me tomorrow.`,
      `He told that he would call me tomorrow.`,
      `He said that I would call him the next day.`,
    ],
    correctIndex: 0,
    explanation: '"will" backshifts to "would", and "tomorrow" becomes "the next day".',
    rootConcept: 'Modal & Time Shift in Reported Speech',
    prerequisiteGaps: {},
  };
}

// -------------------------------------------------------------
// 3. MATHEMATICS: COMPLETING THE SQUARE
// -------------------------------------------------------------
function generateCompletingSquareQuestion(
  difficulty: DifficultyLevel,
  iteration: number,
  previousQuestions: string[]
): Question {
  const bVal = ((iteration % 5) + 2) * 2; // 4, 6, 8, 10, 12
  const magicConst = Math.pow(bVal / 2, 2);
  const hVal = bVal / 2;

  const sqItems = [
    { q: `What constant number must be added to x² + ${bVal}x to complete the square into (x + d)²?`, c: `${magicConst}`, w: [`${magicConst * 2}`, `${bVal}`, `${magicConst / 2}`], expl: `The magic number is (b / 2)² = (${bVal} / 2)² = ${hVal}² = ${magicConst}.` },
    { q: `Rewrite the quadratic expression x² + ${bVal}x + ${magicConst} in factored perfect square form:`, c: `(x + ${hVal})²`, w: [`(x + ${bVal})²`, `(x - ${hVal})²`, `(x + ${magicConst})²`], expl: `x² + 2dx + d² = (x + d)², so with d = ${hVal}, it factors as (x + ${hVal})².` },
    { q: `Solve by completing the square: (x + ${hVal})² = 25`, c: `x = ${-hVal + 5} and x = ${-hVal - 5}`, w: [`x = 5 and x = -5`, `x = ${hVal + 5} and x = ${hVal - 5}`, `x = ${-hVal + 25}`], expl: `x + ${hVal} = ±5 → x = -${hVal} + 5 or x = -${hVal} - 5.` },
  ];

  for (let offset = 0; offset < sqItems.length; offset++) {
    const item = sqItems[(iteration + offset) % sqItems.length];
    const q: Question = {
      id: `math-sq-${difficulty}-${iteration}-${offset}`,
      subject: 'Mathematics',
      topic: 'Completing the Square',
      subConcept: 'Perfect Square Trinomials & Vertex Form',
      difficulty,
      difficultyIndex: getDifficultyIndex(difficulty),
      questionType: 'solve',
      questionText: item.q,
      options: [item.c, ...item.w],
      correctIndex: 0,
      explanation: item.expl,
      rootConcept: 'Completing the Square Method',
      prerequisiteGaps: {},
    };

    if (!previousQuestions.includes(q.questionText)) {
      return q;
    }
  }

  return {
    id: `math-sq-uniq-${Date.now()}`,
    subject: 'Mathematics',
    topic: 'Completing the Square',
    subConcept: 'Vertex Form',
    difficulty,
    difficultyIndex: getDifficultyIndex(difficulty),
    questionType: 'solve',
    questionText: `What is the vertex (h, k) of the parabola y = (x - 4)² + 7?`,
    options: ['(4, 7)', '(-4, 7)', '(4, -7)', '(-4, -7)'],
    correctIndex: 0,
    explanation: 'Vertex form is y = a(x - h)² + k with vertex (h, k) = (4, 7).',
    rootConcept: 'Parabola Vertex Identification',
    prerequisiteGaps: {},
  };
}

// -------------------------------------------------------------
// 4. PHYSICS: ELECTROMAGNETIC INDUCTION
// -------------------------------------------------------------
function generateElectromagneticInductionQuestion(
  difficulty: DifficultyLevel,
  iteration: number,
  previousQuestions: string[]
): Question {
  const nTurns = ((iteration % 4) + 1) * 20; // 20, 40, 60, 80
  const dPhi = 0.5;
  const dt = 0.1;
  const emf = (nTurns * dPhi) / dt;

  const emiItems = [
    { q: `A coil of ${nTurns} turns experiences a change in magnetic flux of ${dPhi} Wb in ${dt} seconds. What magnitude of EMF (voltage) is induced according to Faraday's Law?`, c: `${emf} Volts`, w: [`${emf / 2} Volts`, `${emf * 2} Volts`, `${dPhi / dt} Volts`], expl: `|ℰ| = N · (ΔΦ / Δt) = ${nTurns} × (${dPhi} / ${dt}) = ${emf} V.` },
    { q: `What does Lenz's Law state regarding the direction of induced electric current in a closed loop?`, c: `The induced current flows in a direction whose magnetic field opposes the change in magnetic flux that produced it`, w: [`The induced current always amplifies the external magnetic field`, `The current always flows clockwise regardless of magnetic field direction`, `Induced current is independent of magnetic flux`], expl: `Lenz's Law ensures conservation of energy by opposing the change in magnetic flux.` },
    { q: `Under which condition will an Electromotive Force (EMF) be induced in a stationary conducting loop?`, c: `When the magnetic flux passing through the loop changes over time (dΦ/dt ≠ 0)`, w: [`When placed in a constant, unchanging 100 Tesla magnetic field`, `When the loop temperature is lowered to absolute zero`, `Only when an external battery is directly connected`], expl: `Induction requires a changing magnetic flux (dΦ/dt ≠ 0). A static constant field produces 0 V.` },
  ];

  for (let offset = 0; offset < emiItems.length; offset++) {
    const item = emiItems[(iteration + offset) % emiItems.length];
    const q: Question = {
      id: `phys-emi-${difficulty}-${iteration}-${offset}`,
      subject: 'Physics',
      topic: 'ElectroMagnetic Induction',
      subConcept: 'Faraday\'s Law & Lenz\'s Law',
      difficulty,
      difficultyIndex: getDifficultyIndex(difficulty),
      questionType: 'calculate',
      questionText: item.q,
      options: [item.c, ...item.w],
      correctIndex: 0,
      explanation: item.expl,
      rootConcept: 'Electromagnetic Induction Dynamics',
      prerequisiteGaps: {},
    };

    if (!previousQuestions.includes(q.questionText)) {
      return q;
    }
  }

  return {
    id: `phys-emi-uniq-${Date.now()}`,
    subject: 'Physics',
    topic: 'ElectroMagnetic Induction',
    subConcept: 'Magnetic Flux',
    difficulty,
    difficultyIndex: getDifficultyIndex(difficulty),
    questionType: 'identify',
    questionText: `What is the formula for magnetic flux Φ_B through a surface of area A in a uniform magnetic field B?`,
    options: ['Φ_B = B · A · cos(θ)', 'Φ_B = B / A', 'Φ_B = B · A · tan(θ)', 'Φ_B = B² · A'],
    correctIndex: 0,
    explanation: 'Magnetic flux is Φ_B = B · A · cos(θ).',
    rootConcept: 'Magnetic Flux Calculation',
    prerequisiteGaps: {},
  };
}

// -------------------------------------------------------------
// ROUTER FOR ALL SUBJECTS & CUSTOM TOPICS
// -------------------------------------------------------------
export function generateHeuristicQuestion(
  subject: string,
  topic: string,
  difficulty: DifficultyLevel,
  iterationIndex: number = 0,
  previousQuestions: string[] = [],
  blueprint?: TopicBlueprint
): Question {
  const norm = topic.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

  if (norm === 'active-vs-passive-voice' || norm === 'active-passive' || norm === 'passive-voice') {
    return generateActivePassiveQuestion(difficulty, iterationIndex, previousQuestions);
  }
  if (norm === 'reported-speech' || norm === 'indirect-speech' || norm === 'direct-and-indirect-speech') {
    return generateReportedSpeechQuestion(difficulty, iterationIndex, previousQuestions);
  }
  if (norm === 'completing-the-square' || norm === 'completing-square') {
    return generateCompletingSquareQuestion(difficulty, iterationIndex, previousQuestions);
  }
  if (norm === 'electromagnetic-induction' || norm === 'induction-faraday') {
    return generateElectromagneticInductionQuestion(difficulty, iterationIndex, previousQuestions);
  }

  if (norm.includes('photo') || norm.includes('chloroplast')) {
    return {
      id: `bio-photo-${iterationIndex}-${Date.now()}`,
      subject: 'Biology',
      topic: 'Photosynthesis & Plant Biology',
      subConcept: 'Light Reactions',
      difficulty,
      difficultyIndex: getDifficultyIndex(difficulty),
      questionType: 'identify',
      questionText: 'Where do the light-dependent reactions of photosynthesis take place in plant cells?',
      options: [
        'Thylakoid membrane inside chloroplasts',
        'Stroma of chloroplasts',
        'Outer mitochondrial membrane',
        'Cytoplasm',
      ],
      correctIndex: 0,
      explanation: 'Light-dependent reactions occur in the thylakoid membranes where chlorophyll absorbs light.',
      rootConcept: 'Chloroplast Structure and Reaction Sites',
      prerequisiteGaps: {},
    };
  }

  // Default fallback for curated physics Newton's laws
  if (norm.includes('newton')) {
    return {
      id: `phys-newton-${iterationIndex}-${Date.now()}`,
      subject: 'Physics',
      topic: "Newton's Laws of Motion",
      subConcept: 'Second Law F=ma',
      difficulty,
      difficultyIndex: getDifficultyIndex(difficulty),
      questionType: 'calculate',
      questionText: 'A 5 kg mass accelerates at 4 m/s². What is the net horizontal force acting on it?',
      options: ['20 N', '1.25 N', '9 N', '40 N'],
      correctIndex: 0,
      explanation: 'F = m · a = 5 kg · 4 m/s² = 20 N.',
      rootConcept: 'Newton Second Law F=ma',
      prerequisiteGaps: {},
    };
  }

  // Fallback for curated quadratic equations
  return {
    id: `math-quad-${iterationIndex}-${Date.now()}`,
    subject: 'Mathematics',
    topic: 'Quadratic Equations',
    subConcept: 'Standard Form',
    difficulty,
    difficultyIndex: getDifficultyIndex(difficulty),
    questionType: 'solve',
    questionText: `What are the roots of x² - 5x + 6 = 0? (Problem #${iterationIndex + 1})`,
    options: ['x = 2 and x = 3', 'x = -2 and x = -3', 'x = 1 and x = 6', 'x = -1 and x = -6'],
    correctIndex: 0,
    explanation: 'Factoring: (x - 2)(x - 3) = 0 gives x = 2 and x = 3.',
    rootConcept: 'Factoring Quadratic Trinomials',
    prerequisiteGaps: {},
  };
}
