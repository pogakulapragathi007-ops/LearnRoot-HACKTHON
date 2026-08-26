import { TopicMiniLesson, TopicBlueprint } from '@/types';
import { normalizeTopicKey } from './blueprint-engine';

export const CURATED_MINI_LESSONS: Record<string, TopicMiniLesson> = {
  'active-passive': {
    topic: 'Active vs. Passive Voice',
    subject: 'English & Grammar',
    conceptTitle: 'Who Performs the Action vs Who Receives It',
    whatIsIt:
      'In active voice, the subject performs the action (e.g. "The teacher checked the homework"). In passive voice, the subject receives the action, shifting focus to the receiver or result (e.g. "The homework was checked by the teacher").',
    whyItMatters:
      'News headlines and scientific research papers frequently use passive voice to focus on discoveries and events rather than the individual researcher ("The vaccine was developed in 2020").',
    keyIdeas: [
      'Active voice structure: Subject + Verb + Object',
      'Passive voice structure: Object becomes new Subject + Form of "to be" + Past Participle (V3) + optional "by [agent]"',
      'Always preserve the original tense when converting active to passive',
      'Intransitive verbs (verbs without a direct object, like "sleep", "arrive") cannot be made passive',
    ],
    examples: [
      {
        title: 'Example 1: Simple Past Conversion',
        problem: 'Convert: "Leonardo da Vinci painted the Mona Lisa."',
        steps: [
          '1. Find the object: "the Mona Lisa". Move it to the front.',
          '2. Check the tense: "painted" is Simple Past.',
          '3. Add past form of "to be" + Past Participle: "was painted".',
          '4. Add the original doer with "by": "by Leonardo da Vinci".',
        ],
        explanation: 'Result: "The Mona Lisa was painted by Leonardo da Vinci."',
      },
    ],
    memoryTip:
      '🧠 "Passive Formula: Form of BE + PAST PARTICIPLE (V3)" — If a sentence has no "be" verb (is, was, were, been, being) before a past participle, it is NOT passive!',
    commonMistake: {
      mistake: 'Assuming "He died yesterday" or "She arrived early" is passive because it sounds formal.',
      correction:
        '"Arrive" and "die" are active past verbs with no object. Only transitive verbs that act on an object can be passive.',
    },
    guidedPractice: {
      problem: 'Convert this active sentence to passive: "The chef prepares the dessert."',
      hint: 'The sentence is in Simple Present. Move "The dessert" to the front and use "is prepared by...".',
      steps: [
        'Object: "The dessert"',
        'Simple Present passive: "is prepared"',
        'Agent: "by the chef"',
      ],
      questionText: 'Which sentence is the correct passive form of "The chef prepares the dessert"?',
      options: [
        'The dessert is prepared by the chef.',
        'The dessert was prepared by the chef.',
        'The dessert has been prepared by the chef.',
        'The chef is preparing the dessert.',
      ],
      correctIndex: 0,
      explanation: '"The dessert is prepared by the chef" correctly matches Simple Present passive.',
    },
  },
  'reported-speech': {
    topic: 'Reported Speech (Direct to Indirect)',
    subject: 'English & Grammar',
    conceptTitle: 'Converting Direct Quotations into Indirect Speech',
    whatIsIt:
      'Reported speech tells someone what another person said without repeating their exact words in quotation marks. Verbs generally shift back one tense in the past (backshifting), and pronouns change to match the new perspective.',
    whyItMatters:
      'Journalists and lawyers use reported speech daily to report interviews, statements, and witness testimonies accurately.',
    keyIdeas: [
      'Direct: "I am tired," she said. → Reported: She said that she was tired.',
      'Tense Backshift: Present Simple becomes Past Simple; Present Continuous becomes Past Continuous; Present Perfect becomes Past Perfect.',
      'Pronoun Shifts: First person ("I", "my") changes to third person ("he/she", "his/her").',
      'Time Words Shift: "now" → "then", "today" → "that day", "tomorrow" → "the next day", "yesterday" → "the day before".',
    ],
    examples: [
      {
        title: 'Example 1: Present Simple to Past Simple',
        problem: 'Convert to reported speech: Ravi said, "I like ice cream."',
        steps: [
          '1. Reporting clause: Ravi said that...',
          '2. Shift pronoun: "I" becomes "he".',
          '3. Backshift verb: "like" (present) becomes "liked" (past).',
        ],
        explanation: 'Result: Ravi said that he liked ice cream.',
      },
    ],
    memoryTip:
      '🧠 "Step Back in Time" — When reporting what someone said in the past, take one step backward on the tense timeline (Present → Past → Past Perfect)!',
    commonMistake: {
      mistake: 'Writing "She told that she was ready" or forgetting to backshift "He said he is tired."',
      correction: '"Told" requires a person ("She told me that..."). Always backshift: "He said that he WAS tired."',
    },
    guidedPractice: {
      problem: 'Convert to reported speech: Emily said, "I am studying for my exam."',
      hint: '"am studying" (Present Continuous) backshifts to "was studying" (Past Continuous).',
      steps: [
        'Pronoun: "I" → "she", "my" → "her".',
        'Verb: "am studying" → "was studying".',
      ],
      questionText: 'What is the correct reported speech form of: Emily said, "I am studying for my exam"?',
      options: [
        'Emily said that she was studying for her exam.',
        'Emily said that I am studying for my exam.',
        'Emily said that she is studying for her exam.',
        'Emily told that she will study for her exam.',
      ],
      correctIndex: 0,
      explanation: '"was studying for her exam" correctly applies pronoun shift and past continuous backshifting.',
    },
  },
  'prepositions': {
    topic: 'Prepositions & Prepositional Phrases',
    subject: 'English & Grammar',
    conceptTitle: 'Navigating Time, Place & Spatial Relationships',
    whatIsIt:
      'Prepositions show relationships between nouns/pronouns and other words in a sentence, establishing time (at 5 PM, on Friday, in July), place (at the door, on the table, in the box), or direction (into, through, toward).',
    whyItMatters:
      'Using the wrong preposition completely changes meaning (e.g. "on time" means punctual, while "in time" means before it\'s too late).',
    keyIdeas: [
      'Time Pyramid: AT (exact time/points), ON (days and dates), IN (months, years, long periods)',
      'Place Pyramid: AT (specific address/point), ON (surfaces and streets), IN (enclosed spaces, cities, countries)',
      'Between vs Among: Use "between" for two distinct items; use "among" for groups of three or more',
      'Dependent Prepositions: Certain verbs and adjectives require specific prepositions (e.g. good at, depend on, interested in)',
    ],
    examples: [
      {
        title: 'Example 1: Time Preposition Rule',
        problem: 'Choose: "The conference starts (at / on / in) 9:00 AM (at / on / in) Monday."',
        steps: [
          'Exact clock time (9:00 AM) requires "at".',
          'Specific day of the week (Monday) requires "on".',
        ],
        explanation: 'Result: "The conference starts at 9:00 AM on Monday."',
      },
    ],
    memoryTip:
      '🧠 "AT for Clock, ON for Day, IN for Month or Year Away!"',
    commonMistake: {
      mistake: 'Saying "I am interested for science" or "She divided the cake between four children."',
      correction: 'Correct collocations: "interested IN science" and "divided AMONG four children".',
    },
    guidedPractice: {
      problem: 'Choose the correct prepositions: "We arrived _______ London _______ the morning _______ October 12th."',
      hint: 'Cities take "in", parts of day take "in", but specific calendar dates take "on".',
      steps: [
        'in London (city)',
        'in the morning (time of day)',
        'on October 12th (specific date)',
      ],
      questionText: 'Which preposition completes: "The celebration will take place _______ Friday evening"?',
      options: ['on', 'in', 'at', 'by'],
      correctIndex: 0,
      explanation: 'Days of the week always take "on" ("on Friday evening").',
    },
  },
  'completing-the-square': {
    topic: 'Completing the Square',
    subject: 'Mathematics',
    conceptTitle: 'Converting Quadratics into Perfect Squares: (x + d)² + e',
    whatIsIt:
      'Completing the square is an algebraic technique used to rewrite any quadratic expression ax² + bx + c into vertex form a(x - h)² + k by adding and subtracting the magic constant (b / 2)², revealing the parabola’s exact vertex and solving non-factorable equations.',
    whyItMatters:
      'Trajectory engineering and computer graphics rendering use completing the square to immediately find maximum trajectory heights and convert circular conic sections.',
    keyIdeas: [
      'The Magic Constant: To turn x² + bx into a perfect square trinomial (x + d)², add (b / 2)²',
      'Factoring the Square: x² + bx + (b / 2)² = (x + b / 2)²',
      'Balancing the Equation: Always add (b/2)² to both sides of the equation or subtract it on the same side: x² + bx + c = (x + b/2)² - (b/2)² + c',
      'Non-Monic Quadratics (a ≠ 1): Always factor the leading coefficient a out of the x² and x terms before calculating (b / 2)²',
    ],
    examples: [
      {
        title: 'Example 1: Solving x² + 6x - 7 = 0',
        problem: 'Solve x² + 6x - 7 = 0 by completing the square.',
        steps: [
          '1. Move constant to right side: x² + 6x = 7',
          '2. Find the magic term: b = 6 → (6 / 2)² = (3)² = 9',
          '3. Add 9 to both sides: x² + 6x + 9 = 7 + 9 → (x + 3)² = 16',
          '4. Take square root: x + 3 = ±4 → x = -3 + 4 = 1 or x = -3 - 4 = -7',
        ],
        explanation: 'The solutions are x = 1 and x = -7.',
      },
      {
        title: 'Example 2: Finding the Parabola Vertex',
        problem: 'Convert y = x² - 8x + 19 into vertex form y = (x - h)² + k.',
        steps: [
          '1. Group x terms: y = (x² - 8x) + 19',
          '2. Magic term: (-8 / 2)² = (-4)² = 16',
          '3. Add and subtract 16: y = (x² - 8x + 16) - 16 + 19',
          '4. Simplify: y = (x - 4)² + 3',
        ],
        explanation: 'Vertex form is y = (x - 4)² + 3 with vertex at (4, 3) and minimum value 3.',
      },
    ],
    memoryTip:
      '🧠 "Halve the middle number, Square it, Add to both sides!" — Half of b, squared, always completes the square!',
    commonMistake: {
      mistake: 'Forgetting to take BOTH positive and negative square roots (±√) when solving (x + d)² = k.',
      correction: 'Always write x + d = ±√k to ensure you find both roots of the quadratic.',
    },
    guidedPractice: {
      problem: 'What constant number must be added to x² + 10x to make it a perfect square trinomial?',
      hint: 'Take half of 10 (which is 5), and square it.',
      steps: [
        'Middle coefficient b = 10',
        'b / 2 = 5',
        '(5)² = 25',
      ],
      questionText: 'What number completes the square for x² + 10x?',
      options: ['25', '10', '100', '20'],
      correctIndex: 0,
      explanation: '(10 / 2)² = 5² = 25 creates the perfect square (x + 5)²',
    },
  },
  'electromagnetic-induction': {
    topic: 'ElectroMagnetic Induction & Faraday\'s Law',
    subject: 'Physics',
    conceptTitle: 'Inducing Voltage with Changing Magnetic Fields',
    whatIsIt:
      'Electromagnetic induction occurs when a changing magnetic flux through a closed conducting circuit induces an Electromotive Force (EMF / voltage), governed by Faraday’s Law (ℰ = -N ΔΦ / Δt) and Lenz’s Law.',
    whyItMatters:
      'Over 95% of the world’s electricity is generated using electromagnetic induction in power plant turbines, wind farms, and hydroelectric dams.',
    keyIdeas: [
      'Magnetic Flux (Φ_B = B · A · cos θ): The amount of magnetic field B passing through surface area A',
      'Faraday’s Law: Induced EMF is directly proportional to the rate of change of magnetic flux: ℰ = -N (ΔΦ_B / Δt)',
      'Lenz’s Law: The negative sign indicates that the induced current flows in a direction whose magnetic field opposes the change in flux (Conservation of Energy)',
      'Ways to Induce EMF: Change magnetic field strength B, change loop surface area A, or rotate the loop (change angle θ)',
      'Motional EMF: A straight conductor of length L moving at velocity v through field B induces ℰ = B · L · v',
    ],
    examples: [
      {
        title: 'Example 1: Faraday’s Law Calculation',
        problem: 'A 50-turn coil with area 0.1 m² is in a magnetic field that increases from 0.2 T to 0.8 T in 0.3 seconds. What is the induced EMF?',
        steps: [
          '1. Change in magnetic field: ΔB = 0.8 T - 0.2 T = 0.6 T',
          '2. Change in flux: ΔΦ_B = ΔB · A = 0.6 T × 0.1 m² = 0.06 Wb',
          '3. Apply Faraday’s Law: |ℰ| = N · (ΔΦ_B / Δt) = 50 × (0.06 Wb / 0.3 s) = 50 × 0.2 = 10.0 Volts',
        ],
        explanation: 'The induced voltage across the coil is 10.0 V.',
      },
    ],
    memoryTip:
      '🧠 "No Change = No Voltage!" — A stationary magnet inside a stationary coil produces ZERO voltage. Flux MUST change over time (ΔΦ / Δt ≠ 0) to induce electricity!',
    commonMistake: {
      mistake: 'Thinking a stronger static magnetic field produces more induced current.',
      correction: 'A constant 100 Tesla field produces 0 V if it does not change. Voltage is proportional to the SPEED OF CHANGE (ΔΦ/Δt), not static field strength.',
    },
    guidedPractice: {
      problem: 'According to Lenz’s Law, if an external magnetic field pointing INTO the page is increasing, what will the induced magnetic field do?',
      hint: 'Lenz’s Law opposes the increase. It will push magnetic field in the opposite direction.',
      steps: [
        'External field is INCREASING into the page.',
        'Induced current creates a field OUT OF THE PAGE to oppose the increase.',
      ],
      questionText: 'What is the primary role of Lenz\'s Law in electromagnetic induction?',
      options: [
        'It dictates that induced magnetic fields always oppose the change in magnetic flux that caused them',
        'It calculates the electrical resistance of the wire loop',
        'It converts AC current into DC current',
        'It increases the magnetic field indefinitely without energy loss',
      ],
      correctIndex: 0,
      explanation: 'Lenz\'s Law states the induced current always opposes the flux change, maintaining energy conservation.',
    },
  },
  'cell-division': {
    topic: 'Cell Division (Mitosis & Meiosis)',
    subject: 'Biology',
    conceptTitle: 'Mitosis vs Meiosis: Growth, Repair & Gamete Production',
    whatIsIt:
      'Cell division is the process by which cells replicate. Mitosis produces two identical diploid (2n) somatic daughter cells for growth and tissue repair. Meiosis produces four genetically diverse haploid (1n) gametes (sperm/egg) for sexual reproduction.',
    whyItMatters:
      'Mitosis heals skin scrapes and bone fractures, while errors in meiosis cause genetic conditions like Down syndrome (Trisomy 21).',
    keyIdeas: [
      'Mitosis Stages (PMAT): Prophase (condense), Metaphase (middle), Anaphase (apart), Telophase (two nuclei)',
      'Cytokinesis: Physical division of cytoplasm creating two daughter cells',
      'Meiosis Crossing Over: Homologous chromosomes exchange genetic segments in Prophase I',
      'Chromosome Count: Human somatic cells have 46 chromosomes (2n); gametes have 23 chromosomes (n)',
    ],
    examples: [
      {
        title: 'Example 1: Comparing Mitosis and Meiosis Outcomes',
        problem: 'A human cell with 46 chromosomes undergoes cell division. What are the results for Mitosis vs Meiosis?',
        steps: [
          'Mitosis: 1 division → 2 daughter cells, each with 46 chromosomes (diploid 2n, identical).',
          'Meiosis: 2 divisions → 4 gametes, each with 23 chromosomes (haploid n, genetically unique).',
        ],
        explanation: 'Mitosis clones body cells; Meiosis halves chromosomes for reproduction.',
      },
    ],
    memoryTip:
      '🧠 "PMAT" — Prophase (Pairs condense), Metaphase (Middle alignment), Anaphase (Apart), Telophase (Two nuclei)!',
    commonMistake: {
      mistake: 'Thinking chromosomes duplicate twice in Meiosis because there are two cell divisions.',
      correction: 'DNA replication happens ONLY ONCE during Interphase before division starts.',
    },
    guidedPractice: {
      problem: 'During which phase of mitosis do sister chromatids pull apart to opposite poles of the cell?',
      hint: 'Think "A" for "Apart".',
      steps: [
        'P = Prophase, M = Metaphase, A = Anaphase, T = Telophase',
      ],
      questionText: 'In which stage of mitosis do chromatids separate and move apart?',
      options: ['Anaphase', 'Metaphase', 'Prophase', 'Telophase'],
      correctIndex: 0,
      explanation: 'During Anaphase, spindle fibers pull sister chromatids apart to opposite cell poles.',
    },
  },
  'digestive-system': {
    topic: 'Human Digestive System',
    subject: 'Biology',
    conceptTitle: 'From Ingestion to Nutrient Absorption',
    whatIsIt:
      'The digestive system breaks food down mechanically and chemically into microscopic nutrient molecules (glucose, amino acids, fatty acids) that are absorbed into the bloodstream across the small intestine.',
    whyItMatters:
      'Proper digestion fuels all metabolic energy, cell repair, and bodily functions through specialized digestive enzymes.',
    keyIdeas: [
      'Alimentary Canal: Mouth → Esophagus (Peristalsis) → Stomach → Small Intestine → Large Intestine → Rectum',
      'Enzyme Trio: Amylase (starches), Pepsin/Protease (proteins), Lipase (fats)',
      'Stomach Environment: Highly acidic (HCl, pH ~1.5 - 2.0) to activate pepsin and kill pathogens',
      'Small Intestine Absorption: Villi and microvilli drastically expand surface area for nutrient uptake',
      'Bile: Produced by liver and stored in gallbladder, emulsifying large fat globules for lipase',
    ],
    examples: [
      {
        title: 'Example 1: Tracing Protein Digestion',
        problem: 'Where does chemical digestion of a protein begin and finish?',
        steps: [
          '1. Starts in Stomach: Gastric juice HCl activates pepsin, breaking protein into peptides.',
          '2. Completes in Small Intestine: Pancreatic proteases break peptides into amino acids.',
        ],
        explanation: 'Proteins are digested in the stomach and small intestine, then absorbed into blood capillaries.',
      },
    ],
    memoryTip:
      '🧠 "Amylase for Starch, Pepsin for Protein, Lipase for Lipids (Fats)" — And Villi absorb them in the Small Intestine!',
    commonMistake: {
      mistake: 'Thinking the stomach is where most nutrient absorption happens.',
      correction: 'Over 90% of nutrient absorption occurs in the SMALL INTESTINE through villi.',
    },
    guidedPractice: {
      problem: 'Which organ produces bile to emulsify fats?',
      hint: 'The liver makes bile; the gallbladder stores it.',
      steps: [
        'Producer: Liver, Storage: Gallbladder',
      ],
      questionText: 'Which organ produces bile?',
      options: ['Liver', 'Stomach', 'Pancreas', 'Small Intestine'],
      correctIndex: 0,
      explanation: 'The liver produces bile, which is stored in the gallbladder to emulsify dietary lipids.',
    },
  },
  'logarithms': {
    topic: 'Logarithms & Exponential Relations',
    subject: 'Mathematics',
    conceptTitle: 'The Inverse of Exponents: log_b(x) = y',
    whatIsIt:
      'A logarithm answers the question: "To what power must I raise the base b to get x?" Written as log_b(x) = y, it is mathematically equivalent to b^y = x (e.g. log₂(8) = 3 because 2³ = 8).',
    whyItMatters:
      'Earthquake magnitudes (Richter scale), audio sound volume (decibels), and chemical acidity (pH scale) are calculated using logarithms.',
    keyIdeas: [
      'Fundamental Definition: log_b(x) = y ⟺ b^y = x (where base b > 0, b ≠ 1, and x > 0)',
      'Product Rule: log_b(M · N) = log_b(M) + log_b(N)',
      'Quotient Rule: log_b(M / N) = log_b(M) - log_b(N)',
      'Power Rule: log_b(M^k) = k · log_b(M)',
      'Special Values: log_b(1) = 0; log_b(b) = 1',
    ],
    examples: [
      {
        title: 'Example 1: Evaluating Simple Logarithms',
        problem: 'Evaluate log₃(81) and log₁₀(0.01).',
        steps: [
          'log₃(81): Ask 3^? = 81. Since 3⁴ = 81, log₃(81) = 4.',
          'log₁₀(0.01): Ask 10^? = 1/100 = 10⁻². Therefore, log₁₀(0.01) = -2.',
        ],
        explanation: 'Logarithms directly output the required exponent power.',
      },
    ],
    memoryTip:
      '🧠 "The Logarithm is the Exponent!" — Whenever you see log_b(x) = y, think "Base b raised to power y equals x"!',
    commonMistake: {
      mistake: 'Assuming log(A + B) = log(A) + log(B).',
      correction: 'Addition happens OUTSIDE the log when multiplying inside: log(A · B) = log(A) + log(B).',
    },
    guidedPractice: {
      problem: 'Evaluate log₂(32).',
      hint: '2 to what power equals 32? (2⁵ = 32)',
      steps: [
        '2⁵ = 32 → log₂(32) = 5',
      ],
      questionText: 'What is the value of log₂(32)?',
      options: ['5', '6', '4', '16'],
      correctIndex: 0,
      explanation: 'Since 2⁵ = 32, log₂(32) = 5.',
    },
  },
  'black-holes': {
    topic: 'Black Holes & General Relativity',
    subject: 'Astronomy',
    conceptTitle: 'Spacetime Singularity & the Event Horizon',
    whatIsIt:
      'A black hole is a region of spacetime where mass is packed so densely that gravitational curvature prevents anything—even light travelling at 300,000 km/s—from escaping beyond the boundary called the Event Horizon.',
    whyItMatters:
      'Supermassive black holes sit at the center of nearly every galaxy (like Sagittarius A* in the Milky Way), shaping galaxy evolution.',
    keyIdeas: [
      'Event Horizon: Point of no return where escape velocity equals light speed c',
      'Schwarzschild Radius: Size a mass M must be compressed to become a black hole (r_s = 2GM / c²)',
      'Singularity: Central point of infinite density in classical general relativity',
      'Hawking Radiation: Quantum vacuum fluctuations cause black holes to slowly evaporate',
    ],
    examples: [
      {
        title: 'Example 1: The Event Horizon Concept',
        problem: 'Why cannot light escape from inside a black hole\'s event horizon?',
        steps: [
          'Escape velocity: v_escape = √(2GM / r).',
          'At the event horizon (r = r_s), escape velocity equals the speed of light c.',
          'Inside the horizon, escape velocity exceeds c. Nothing can exceed c.',
        ],
        explanation: 'All spacetime paths inside the horizon curve inward toward the singularity.',
      },
    ],
    memoryTip:
      '🧠 "Event Horizon is the Point of No Return; Schwarzschild Radius is the Boundary Line!"',
    commonMistake: {
      mistake: 'Thinking black holes act like giant cosmic vacuum cleaners that suck everything in from infinite distances.',
      correction: 'Black holes obey standard gravity! If our Sun turned into an equal-mass black hole, Earth\'s orbit would not change.',
    },
    guidedPractice: {
      problem: 'What is the boundary around a black hole beyond which nothing can escape?',
      hint: 'It is the surface where escape velocity equals light speed.',
      steps: [
        'The boundary of no return is the Event Horizon.',
      ],
      questionText: 'What is the name of the boundary beyond which not even light can escape a black hole?',
      options: ['Event Horizon', 'Photon Sphere', 'Accretion Disk', 'Oort Cloud'],
      correctIndex: 0,
      explanation: 'The Event Horizon marks the threshold where escape velocity exceeds light speed.',
    },
  },
  'quadratic-equations': {
    topic: 'Quadratic Equations',
    subject: 'Mathematics',
    conceptTitle: 'The Power of the Square (x²)',
    whatIsIt:
      'A quadratic equation is any polynomial equation where the highest power of the variable is 2, written in standard form as ax² + bx + c = 0 (where a ≠ 0). Its graph forms a smooth U-shaped curve called a parabola.',
    whyItMatters:
      'Projectile paths, satellite dish acoustics, and profit maximization parabolas follow quadratic equations.',
    keyIdeas: [
      'Standard Form: ax² + bx + c = 0',
      'Factoring: Find two numbers that multiply to c and add to b',
      'Quadratic Formula: x = [-b ± √(b² - 4ac)] / (2a)',
      'Discriminant Δ = b² - 4ac tells the number of real roots',
    ],
    examples: [
      {
        title: 'Example 1: Factoring & Zero Product Property',
        problem: 'Solve: x² - 5x + 6 = 0',
        steps: [
          'Factors of 6 that add to -5: (-2) and (-3).',
          '(x - 2)(x - 3) = 0 → x = 2, x = 3',
        ],
        explanation: 'The solutions are x = 2 and x = 3.',
      },
    ],
    memoryTip:
      '🧠 "Multiply to c, Add to b" — Look for factors that multiply to constant c and add to middle coefficient b!',
    commonMistake: {
      mistake: 'Assuming (x - 4)(x + 2) = 0 gives solutions x = -4 and x = +2.',
      correction: 'Signs flip when solving for x: x - 4 = 0 gives x = +4; x + 2 = 0 gives x = -2.',
    },
    guidedPractice: {
      problem: 'Solve by factoring: x² - 7x + 10 = 0',
      hint: 'Find two negative numbers that multiply to +10 and add to -7.',
      steps: [
        '(-2) × (-5) = 10, (-2) + (-5) = -7',
        '(x - 2)(x - 5) = 0 → x = 2, x = 5',
      ],
      questionText: 'What are the two solutions to x² - 7x + 10 = 0?',
      options: ['x = 2 and x = 5', 'x = -2 and x = -5', 'x = 1 and x = 10', 'x = -1 and x = -10'],
      correctIndex: 0,
      explanation: 'Factors are (x-2)(x-5)=0, so x = 2 and x = 5.',
    },
  },
  'newtons-laws': {
    topic: "Newton's Laws of Motion",
    subject: 'Physics',
    conceptTitle: 'Forces, Inertia & Acceleration',
    whatIsIt:
      'Isaac Newton formulated three universal laws of motion: 1st Law (Inertia: objects maintain constant velocity unless a net force acts), 2nd Law (F_net = m · a: acceleration is proportional to net force and inversely proportional to mass), 3rd Law (Action-Reaction: forces always occur in equal and opposite pairs on different bodies).',
    whyItMatters:
      'Rocket propulsion, automotive airbags, and sports equipment are engineered using Newton’s three laws of motion.',
    keyIdeas: [
      '1st Law (Inertia): Constant velocity if net force is zero',
      '2nd Law: F_net = m · a (Force in N, mass in kg, acceleration in m/s²)',
      '3rd Law: Action and reaction forces act on TWO DIFFERENT bodies in equal magnitude and opposite directions',
    ],
    examples: [
      {
        title: 'Example 1: Newton’s 2nd Law Calculation',
        problem: 'A 5 kg crate is pushed with 35 N against 10 N friction. What is acceleration?',
        steps: [
          'F_net = 35 N - 10 N = 25 N forward.',
          'a = F_net / m = 25 / 5 = 5.0 m/s²',
        ],
        explanation: 'The crate accelerates at 5.0 m/s².',
      },
    ],
    memoryTip:
      '🧠 "Always Find Net Force (Push - Friction) Before Dividing by Mass!"',
    commonMistake: {
      mistake: 'Thinking action and reaction forces cancel out on the same object.',
      correction: 'Action and reaction act on TWO DIFFERENT objects!',
    },
    guidedPractice: {
      problem: 'Calculate the acceleration of an 8 kg sled pulled with 50 N forward with 18 N friction.',
      hint: 'F_net = 50 - 18 = 32 N, then a = 32 / 8.',
      steps: [
        'F_net = 32 N → a = 32 / 8 = 4.0 m/s²',
      ],
      questionText: 'What is the acceleration of the sled?',
      options: ['4.0 m/s²', '6.25 m/s²', '2.25 m/s²', '8.5 m/s²'],
      correctIndex: 0,
      explanation: 'Net force is 32 N. a = 32 / 8 = 4.0 m/s².',
    },
  },
  'photosynthesis': {
    topic: 'Photosynthesis & Plant Biology',
    subject: 'Biology',
    conceptTitle: 'Turning Sunlight into Chemical Energy',
    whatIsIt:
      'Photosynthesis is the biochemical process by which autotrophs (plants, algae, cyanobacteria) use sunlight energy to convert carbon dioxide (CO₂) and water (H₂O) into glucose sugar (C₆H₁₂O₆) and oxygen gas (O₂).',
    whyItMatters:
      'Photosynthesis provides virtually all breathable oxygen on Earth and forms the primary energy base of the food chain.',
    keyIdeas: [
      'Equation: 6 CO₂ + 6 H₂O + Light → C₆H₁₂O₆ + 6 O₂',
      'Light Reactions (Thylakoids): Water is split (photolysis), releasing O₂ and generating ATP/NADPH',
      'Calvin Cycle (Stroma): Uses RuBisCO to fix CO₂ into glucose sugar',
    ],
    examples: [
      {
        title: 'Example 1: The Balanced Chemical Equation',
        problem: 'Identify what enters and leaves a plant leaf during photosynthesis.',
        steps: [
          'Inputs: CO₂ (air) + H₂O (roots) + Light photons',
          'Outputs: Glucose (sugar) + Oxygen (O₂ gas)',
        ],
        explanation: 'Water splitting provides electrons; CO₂ supplies carbon.',
      },
    ],
    memoryTip:
      '🧠 "Water Splits in Light, Sugar Builds in Stroma!"',
    commonMistake: {
      mistake: 'Believing plants produce oxygen from carbon dioxide.',
      correction: 'Oxygen gas (O₂) comes directly from splitting WATER (H₂O) during photolysis.',
    },
    guidedPractice: {
      problem: 'Identify the absorbed gas and released gas during photosynthesis.',
      hint: 'Absorbs carbon dioxide, releases oxygen.',
      steps: [
        'Absorbs: CO₂, Releases: O₂',
      ],
      questionText: 'Which pair correctly identifies the absorbed reactant and released product gas?',
      options: [
        'Absorbs CO₂, Releases O₂',
        'Absorbs O₂, Releases CO₂',
        'Absorbs Nitrogen, Releases Hydrogen',
        'Absorbs Methane, Releases Oxygen',
      ],
      correctIndex: 0,
      explanation: 'Plants absorb CO₂ from air and release O₂.',
    },
  },
  'acids-bases': {
    topic: 'Acids, Bases & pH Scale',
    subject: 'Chemistry',
    conceptTitle: 'Proton Donors, Acceptors & the Logarithmic pH Scale',
    whatIsIt:
      'Acids produce hydrogen ions (H+) in solution with pH < 7, while bases produce hydroxide ions (OH-) with pH > 7. When combined, they neutralize to form salt and water.',
    whyItMatters:
      'Agriculture soil management, ocean acidification, and human blood buffering (pH 7.4) require precise acid-base balance.',
    keyIdeas: [
      'Acid: pH 0 to 6.9 (sour, turns litmus red, donates H+)',
      'Base: pH 7.1 to 14 (bitter, slippery, turns litmus blue, accepts H+)',
      'Neutralization: Acid + Base → Salt + Water (e.g. HCl + NaOH → NaCl + H₂O)',
    ],
    examples: [
      {
        title: 'Example 1: The Neutralization Reaction',
        problem: 'What happens when HCl is mixed with NaOH?',
        steps: [
          'H+ and OH- combine to make neutral water (H₂O).',
          'Na+ and Cl- form dissolved salt (NaCl).',
        ],
        explanation: 'Result: HCl + NaOH → NaCl + H₂O.',
      },
    ],
    memoryTip:
      '🧠 "Bases turn Blue, Acids turn Red; Salt and Water neutralize instead!"',
    commonMistake: {
      mistake: 'Thinking pH 3 is only 2 times more acidic than pH 5.',
      correction: 'pH is logarithmic (base 10): pH 3 is 10 × 10 = 100 times more acidic than pH 5!',
    },
    guidedPractice: {
      problem: 'What are the products of an acid-base neutralization between HNO₃ and KOH?',
      hint: 'Acid + Base → Salt + Water.',
      steps: [
        'Salt: KNO₃, Water: H₂O',
      ],
      questionText: 'What products are formed when HNO₃ reacts with KOH?',
      options: ['KNO₃ (Salt) and H₂O (Water)', 'Hydrogen gas and Oxygen gas', 'Carbon Dioxide and Water', 'Pure Acid'],
      correctIndex: 0,
      explanation: 'Neutralization yields salt and water.',
    },
  },
};

import { PRESET_SUBJECTS } from './constants';

export function isCuratedTopic(subject: string, topic: string): boolean {
  if (!subject || !topic) return false;
  const normSub = subject.trim().toLowerCase();
  const normTop = topic.trim().toLowerCase();

  const foundSubject = PRESET_SUBJECTS.find(
    (s) =>
      s.name.toLowerCase() === normSub ||
      s.id.toLowerCase() === normSub
  );
  if (!foundSubject) return false;

  return foundSubject.presetTopics.some(
    (t) =>
      t.name.toLowerCase() === normTop ||
      t.id.toLowerCase() === normTop
  );
}

export function getCuratedMiniLesson(subject: string, topic: string): TopicMiniLesson | null {
  if (!isCuratedTopic(subject, topic)) {
    return null;
  }
  const key = normalizeTopicKey(topic);
  const found = CURATED_MINI_LESSONS[key];
  if (!found) return null;

  return {
    ...found,
    whatIsThis: found.whatIsThis || found.whatIsIt,
    whatIsIt: found.whatIsIt || found.whatIsThis || '',
    commonMistakes: found.commonMistakes || found.commonMistake,
    commonMistake: found.commonMistake || found.commonMistakes,
    guidedPractice: found.guidedPractice || found.quickCheck,
    quickCheck: found.quickCheck || found.guidedPractice,
  };
}

export function generateUniversalMiniLesson(
  subject: string,
  topic: string,
  blueprint?: TopicBlueprint
): TopicMiniLesson | null {
  return getCuratedMiniLesson(subject, topic);
}
