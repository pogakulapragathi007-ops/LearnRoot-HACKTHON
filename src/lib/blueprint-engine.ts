import { TopicBlueprint } from '@/types';

export const CURATED_BLUEPRINTS: Record<string, TopicBlueprint> = {
  'active-passive': {
    subject: 'English & Grammar',
    topic: 'Active vs. Passive Voice',
    topicDefinition:
      'Active voice is where the subject performs the action (e.g., "The chef cooked the meal"). Passive voice is where the subject receives the action, placing focus on the action or receiver (e.g., "The meal was cooked by the chef").',
    learningObjectives: [
      'Distinguish between active and passive sentences',
      'Convert active voice sentences into passive voice across tenses',
      'Convert passive voice sentences back into natural active voice',
      'Correctly use auxiliary "to be" forms with past participles',
    ],
    coreConcepts: ['Subject-Verb-Object Structure', 'Auxiliary "to be" + Past Participle', 'Agent with "by"', 'Tense Consistency'],
    subConcepts: ['Identifying Voice', 'Simple Present & Past Transformation', 'Continuous & Perfect Passive', 'Agentless Passive'],
    prerequisiteConcepts: ['Subject and Object Identification', 'Past Participles (3rd verb form)', 'Verb Tenses'],
    commonMisconceptions: ['Confusing past tense with passive voice', 'Changing the sentence tense during passive transformation'],
    realWorldConnections: ['Scientific lab reports use passive voice ("The solution was heated to 100°C") to maintain objective focus on the experiment.'],
    beginnerSkills: ['Identifying whether subject does or receives action'],
    mediumSkills: ['Transforming simple present and past sentences'],
    hardSkills: ['Transforming continuous and perfect tenses (is being / has been)'],
    expertSkills: ['Converting passive sentences with two objects'],
  },
  'reported-speech': {
    subject: 'English & Grammar',
    topic: 'Reported Speech (Direct to Indirect)',
    topicDefinition:
      'Reported speech communicates what someone said without quoting their exact words directly, requiring shifts in pronouns, verb tenses (backshifting), and time/place words.',
    learningObjectives: [
      'Convert direct statements into indirect reported speech',
      'Apply tense backshifting rules (Present Simple → Past Simple, Present Continuous → Past Continuous, etc.)',
      'Adjust personal pronouns and time markers (now → then, today → that day)',
    ],
    coreConcepts: ['Tense Backshifting', 'Pronoun Shifts', 'Time & Place Deixis', 'Reporting Verbs (said vs told vs asked)'],
    subConcepts: ['Direct vs Indirect Definition', 'Tense Backshifting Rules', 'Time & Place Word Shifts', 'Reported Questions'],
    prerequisiteConcepts: ['Verb Tenses', 'Direct Quotation Marks', 'Pronoun Cases'],
    commonMisconceptions: ['Forgetting to backshift verbs when reporting verb is in past tense', 'Using "told" without an indirect object'],
    realWorldConnections: ['Journalists and lawyers use reported speech to document witness testimonies.'],
    beginnerSkills: ['Recognizing quotation marks vs indirect speech'],
    mediumSkills: ['Converting simple present statements to past reported speech'],
    hardSkills: ['Converting questions with if/whether and inverted question word order'],
    expertSkills: ['Handling modal backshifting (can → could, must → had to)'],
  },
  'prepositions': {
    subject: 'English & Grammar',
    topic: 'Prepositions & Prepositional Phrases',
    topicDefinition:
      'Prepositions show spatial, temporal, or logical relationships between a noun or pronoun and other words in a sentence (e.g. in, on, at, by, for, between, among).',
    learningObjectives: [
      'Distinguish prepositions of place and time: "at" (specific point/time), "on" (surface/day), "in" (enclosed area/month/year)',
      'Use "between" for two items and "among" for groups of three or more',
      'Identify correct dependent prepositions paired with specific verbs/adjectives (good at, depend on)',
    ],
    coreConcepts: ['Prepositions of Time (at, on, in)', 'Prepositions of Place & Direction', 'Between vs Among', 'Dependent Preposition Collocations'],
    subConcepts: ['Time Prepositions (at/on/in)', 'Place Prepositions', 'Between vs Among Distinction', 'Collocations'],
    prerequisiteConcepts: ['Nouns and Pronouns', 'Sentence Modifiers', 'Adverbial Phrases'],
    commonMisconceptions: ['Using "in" for specific days ("in Monday")', 'Using "between" for larger groups'],
    realWorldConnections: ['Clear spatial and temporal prepositions prevent navigation and scheduling errors.'],
    beginnerSkills: ['Choosing at/on/in for times (at 5 PM, on Friday, in July)'],
    mediumSkills: ['Choosing at/on/in for locations (at the door, on the table, in the room)'],
    hardSkills: ['Selecting correct dependent prepositions with verbs (rely on, insist on)'],
    expertSkills: ['Navigating complex prepositional idioms'],
  },
  'completing-the-square': {
    subject: 'Mathematics',
    topic: 'Completing the Square',
    topicDefinition:
      'Completing the square is an algebraic technique used to rewrite a quadratic expression ax² + bx + c into vertex form a(x - h)² + k by adding and subtracting (b / 2a)², enabling direct extraction of the parabola vertex and exact square root solutions.',
    learningObjectives: [
      'Identify the constant term (b/2)² needed to create a perfect square trinomial x² + bx + (b/2)²',
      'Convert standard quadratic equations ax² + bx + c = 0 into vertex form a(x - h)² + k = 0',
      'Solve quadratic equations with non-factorable irrational or complex roots using square roots',
      'Derive the general Quadratic Formula x = [-b ± √(b² - 4ac)] / (2a) via completing the square',
    ],
    coreConcepts: ['Perfect Square Trinomials (x + d)²', 'The (b/2)² Magic Term', 'Vertex Form a(x - h)² + k', 'Square Root Property'],
    subConcepts: ['Finding (b/2)² Constant', 'Factoring Monic Quadratics (a = 1)', 'Factoring Non-Monic Quadratics (a ≠ 1)', 'Vertex Extraction & Graphing'],
    prerequisiteConcepts: ['Basic Algebra & Binomial Expansion (x + y)²', 'Factoring Quadratic Expressions', 'Square Roots and Radicals'],
    commonMisconceptions: [
      'Forgetting to divide the middle coefficient b by 2 before squaring it',
      'Forgetting to multiply (b/2a)² by the leading coefficient a when adding/subtracting outside parentheses',
      'Missing the ± sign when taking the square root of both sides to solve for x',
    ],
    realWorldConnections: [
      'Aerospace trajectory calculations and architectural parabola arch designs use completing the square to immediately locate the exact peak vertex height.',
    ],
    beginnerSkills: ['Finding the number to add to x² + 8x to make a perfect square: (8/2)² = 16'],
    mediumSkills: ['Solving x² + 6x + 5 = 0 by completing the square: (x + 3)² = 4 → x = -1, -5'],
    hardSkills: ['Handling non-monic equations like 2x² + 12x + 10 = 0 by factoring out 2 first'],
    expertSkills: ['Deriving the full quadratic formula and converting 3D quadratic forms into standard ellipsoids'],
  },
  'electromagnetic-induction': {
    subject: 'Physics',
    topic: 'ElectroMagnetic Induction & Faraday\'s Law',
    topicDefinition:
      'Electromagnetic induction is the generation of an Electromotive Force (EMF / voltage) across an electrical conductor when it experiences a changing magnetic flux over time, governed by Faraday\'s Law (ℰ = -N dΦ_B/dt) and Lenz\'s Law.',
    learningObjectives: [
      'Calculate magnetic flux Φ_B = B · A · cos(θ) through a conducting loop',
      'Apply Faraday\'s Law of Induction ℰ = -N (ΔΦ_B / Δt) to determine induced voltage',
      'Use Lenz\'s Law and the Right-Hand Rule to determine the direction of induced current that opposes the flux change',
      'Explain the working principles of electric generators, AC transformers (V_p/V_s = N_p/N_s), and induction cooktops',
    ],
    coreConcepts: ['Magnetic Flux (Φ_B = B A cos θ)', 'Faraday\'s Law of Induction', 'Lenz\'s Law (Opposing Induced Current)', 'Eddy Currents & Transformers'],
    subConcepts: ['Magnetic Flux Definition', 'Faraday\'s Law Formula', 'Lenz\'s Law Right-Hand Rule', 'Motional EMF (ℰ = B L v)'],
    prerequisiteConcepts: ['Magnetic Fields & Tesla (T)', 'Electric Current & Voltage', 'Conservation of Energy'],
    commonMisconceptions: [
      'Thinking a strong static magnetic field induces a current (current is ONLY induced when the magnetic field or loop area is CHANGING over time)',
      'Forgetting the negative sign in Lenz\'s Law representing opposition and conservation of energy',
    ],
    realWorldConnections: [
      'Hydroelectric dams, wind turbines, wireless smartphone charging pads, and hospital MRI safety systems rely on electromagnetic induction.',
    ],
    beginnerSkills: ['Stating that a moving magnet near a wire coil induces electric current'],
    mediumSkills: ['Calculating induced EMF when magnetic field changes at a constant rate in a multi-turn coil'],
    hardSkills: ['Determining clockwise vs counterclockwise induced current direction using Lenz\'s law'],
    expertSkills: ['Analyzing mutual inductance, back-EMF in electric motors, and magnetic braking damping'],
  },
  'cell-division': {
    subject: 'Biology',
    topic: 'Cell Division (Mitosis & Meiosis)',
    topicDefinition:
      'The biological process by which a parent cell divides into two identical somatic daughter cells (Mitosis: 2n → 2n for growth/repair) or four genetically diverse haploid gametes (Meiosis: 2n → 1n for sexual reproduction).',
    learningObjectives: [
      'Identify the stages of Mitosis: Prophase, Metaphase, Anaphase, Telophase (PMAT) and Cytokinesis',
      'Compare Mitosis (2 diploid cells) with Meiosis (4 haploid cells)',
      'Explain how crossing over in Prophase I creates genetic variation',
    ],
    coreConcepts: ['Mitosis vs Meiosis', 'PMAT Stages', 'Diploid (2n) vs Haploid (n)', 'Crossing Over & Recombination'],
    subConcepts: ['Cell Cycle Interphase', 'Mitosis Stages (PMAT)', 'Meiosis Reduction Division', 'Cytokinesis'],
    prerequisiteConcepts: ['Chromosomes and DNA', 'Nucleus and Spindle Fibers'],
    commonMisconceptions: ['Thinking DNA replicates between Meiosis I and II'],
    realWorldConnections: ['Wound healing relies on mitosis; genetic inheritance is governed by meiosis.'],
    beginnerSkills: ['Stating the order of mitosis stages: PMAT'],
    mediumSkills: ['Distinguishing diploid (2n) products of mitosis from haploid (n) gametes of meiosis'],
    hardSkills: ['Explaining metaphase I alignment vs metaphase II sister chromatid separation'],
    expertSkills: ['Analyzing nondisjunction karyotypes and spindle checkpoints'],
  },
  'digestive-system': {
    subject: 'Biology',
    topic: 'Human Digestive System',
    topicDefinition:
      'The organ system responsible for ingesting food, mechanically and chemically breaking down macromolecules into absorbable nutrients, and expelling waste.',
    learningObjectives: [
      'Trace food passage through the GI tract: Mouth → Esophagus → Stomach → Small Intestine → Large Intestine',
      'Identify key digestive enzymes: Amylase, Pepsin, and Lipase',
      'Explain stomach HCl (pH ~2) and nutrient absorption via small intestine villi',
    ],
    coreConcepts: ['Mechanical vs Chemical Digestion', 'Enzymes (Amylase, Pepsin, Lipase)', 'Peristalsis', 'Villi Nutrient Absorption', 'Liver Bile'],
    subConcepts: ['Upper GI', 'Enzymes & Bile Action', 'Small Intestine Absorption (Villi)', 'Large Intestine Reabsorption'],
    prerequisiteConcepts: ['Macromolecules (Carbs, Proteins, Lipids)', 'pH Scale & Enzymes'],
    commonMisconceptions: ['Thinking the stomach is where most absorption happens (it happens in the small intestine)'],
    realWorldConnections: ['Celiac disease and peptic ulcers directly alter digestive absorption.'],
    beginnerSkills: ['Listing GI tract organs in sequential order'],
    mediumSkills: ['Matching enzymes to substrates (amylase-starch, pepsin-protein, lipase-fat)'],
    hardSkills: ['Explaining how microvilli maximize surface area for absorption'],
    expertSkills: ['Analyzing hormonal regulation of digestion (gastrin, secretin, CCK)'],
  },
  'logarithms': {
    subject: 'Mathematics',
    topic: 'Logarithms & Exponential Relations',
    topicDefinition:
      'The logarithm is the inverse operation to exponentiation: log_b(x) = y means b^y = x (where base b > 0, b ≠ 1, and x > 0).',
    learningObjectives: [
      'Convert between exponential form (b^y = x) and logarithmic form (log_b(x) = y)',
      'Apply Product Rule, Quotient Rule, and Power Rule',
      'Solve exponential equations using logarithms',
    ],
    coreConcepts: ['log_b(x) = y ⟺ b^y = x', 'Product Rule', 'Quotient Rule', 'Power Rule', 'Natural Log (ln)'],
    subConcepts: ['Logarithm Definition', 'Expansion & Condensation', 'Solving Equations', 'Natural Logs'],
    prerequisiteConcepts: ['Exponent Laws', 'Inverse Functions'],
    commonMisconceptions: ['Distributing log across addition: log(x + y) ≠ log(x) + log(y)'],
    realWorldConnections: ['Richter earthquake scales, sound decibels, and pH acidity are logarithmic.'],
    beginnerSkills: ['Evaluating simple logs like log₂(8) = 3'],
    mediumSkills: ['Expanding expressions using product, quotient, and power rules'],
    hardSkills: ['Solving exponential equations using logarithms'],
    expertSkills: ['Solving mixed base systems with change of base'],
  },
  'black-holes': {
    subject: 'Astronomy',
    topic: 'Black Holes & General Relativity',
    topicDefinition:
      'A black hole is a region of spacetime where gravity is so strong that nothing—not even particles or light—can escape past the event horizon.',
    learningObjectives: [
      'Define the Event Horizon and Schwarzschild Radius (r_s = 2GM / c²)',
      'Explain gravitational singularity at the center',
      'Describe stellar collapse, time dilation, and Hawking radiation',
    ],
    coreConcepts: ['Event Horizon', 'Schwarzschild Radius', 'Gravitational Singularity', 'Spacetime Curvature', 'Hawking Radiation'],
    subConcepts: ['Event Horizon & Escape Velocity', 'Stellar vs Supermassive Black Holes', 'Gravitational Time Dilation', 'Hawking Radiation'],
    prerequisiteConcepts: ['Universal Gravitation', 'Speed of Light c'],
    commonMisconceptions: ['Thinking black holes act like giant cosmic vacuum cleaners that suck everything in from infinite distances'],
    realWorldConnections: ['The Event Horizon Telescope (EHT) imaged supermassive black holes M87* and Sagittarius A*.'],
    beginnerSkills: ['Explaining why light cannot escape past the event horizon'],
    mediumSkills: ['Calculating Schwarzschild radius scaling with mass'],
    hardSkills: ['Explaining gravitational time dilation near the horizon'],
    expertSkills: ['Analyzing frame dragging in rotating Kerr black holes'],
  },
};

export function normalizeTopicKey(topic: string): string {
  const t = topic.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  if (t === 'active-vs-passive-voice' || t === 'active-passive' || t === 'passive-voice') return 'active-passive';
  if (t === 'reported-speech' || t === 'indirect-speech' || t === 'direct-and-indirect-speech') return 'reported-speech';
  if (t === 'prepositions' || t === 'prepositional-phrases') return 'prepositions';
  if (t === 'completing-the-square' || t === 'completing-square') return 'completing-the-square';
  if (t === 'electromagnetic-induction' || t === 'induction-faraday') return 'electromagnetic-induction';
  if (t === 'verb-tenses' || t === 'tenses-aspects' || t === 'tenses') return 'tenses-aspects';
  if (t === 'subject-verb-agreement') return 'subject-verb-agreement';
  if (t === 'articles-determiners' || t === 'articles') return 'articles-determiners';
  if (t === 'cell-division' || t === 'mitosis-meiosis') return 'cell-division';
  if (t === 'human-digestive-system' || t === 'digestive-system') return 'digestive-system';
  if (t === 'logarithms' || t === 'logarithmic-functions') return 'logarithms';
  if (t === 'quadratic-equations' || t === 'quadratics') return 'quadratic-equations';
  if (t === 'linear-algebra' || t === 'linear-equations-systems') return 'linear-algebra';
  if (t === 'trigonometry' || t === 'trig-unit-circle') return 'trigonometry';
  if (t === 'calculus-derivatives' || t === 'derivatives') return 'calculus-derivatives';
  if (t === 'newtons-laws' || t === 'newtons-laws-of-motion') return 'newtons-laws';
  if (t === 'kinematics' || t === '1d-kinematics-motion') return 'kinematics';
  if (t === 'work-energy' || t === 'work-energy-power') return 'work-energy';
  if (t === 'photosynthesis' || t === 'photosynthesis-plant-biology') return 'photosynthesis';
  if (t === 'cellular-respiration') return 'cellular-respiration';
  if (t === 'genetics-dna' || t === 'genetics-dna-replication') return 'genetics-dna';
  if (t === 'chemical-bonding') return 'chemical-bonding';
  if (t === 'stoichiometry' || t === 'stoichiometry-mole-concept') return 'stoichiometry';
  if (t === 'acids-bases' || t === 'acids-bases-ph-scale') return 'acids-bases';
  if (t === 'recursion' || t === 'recursion-base-cases') return 'recursion';
  if (t === 'binary-search' || t === 'binary-search-complexity') return 'binary-search';
  if (t === 'big-o-notation' || t === 'time-space-complexity') return 'big-o-notation';
  if (t === 'world-war-ii' || t === 'wwii') return 'world-war-ii';
  if (t === 'industrial-revolution' || t === 'the-industrial-revolution') return 'industrial-revolution';
  return t;
}

export function generateUniversalBlueprint(subject: string, topic: string): TopicBlueprint {
  const key = normalizeTopicKey(topic);
  if (CURATED_BLUEPRINTS[key]) {
    return CURATED_BLUEPRINTS[key];
  }

  const cleanSubject = subject.trim();
  const cleanTopic = topic.trim();

  return {
    subject: cleanSubject,
    topic: cleanTopic,
    topicDefinition: `${cleanTopic} is a key topic in ${cleanSubject} focusing on understanding core principles, structural rules, and applying methods to solve practical problems.`,
    learningObjectives: [
      `Define the core principles and key terms of ${cleanTopic}`,
      `Identify the essential parameters, components, and variables in ${cleanTopic}`,
      `Apply step-by-step methods to solve standard ${cleanTopic} scenarios`,
      `Analyze multi-variable relationships and common misconceptions in ${cleanTopic}`,
    ],
    coreConcepts: [
      `Foundations of ${cleanTopic}`,
      `Governing Rules & Relationships in ${cleanTopic}`,
      `Problem Solving Methodology in ${cleanTopic}`,
      `Advanced Edge Cases & Applications in ${cleanTopic}`,
    ],
    subConcepts: [
      `Core Definition & Concepts of ${cleanTopic}`,
      `Standard Operations in ${cleanTopic}`,
      `Multi-Variable Analysis in ${cleanTopic}`,
      `Synthesis & Mastery in ${cleanTopic}`,
    ],
    prerequisiteConcepts: [
      `Foundational Terminology in ${cleanSubject}`,
      `Step-by-Step Analytical Thinking`,
      `Basic Constraint Verification`,
    ],
    commonMisconceptions: [
      `Applying rules in ${cleanTopic} without verifying initial boundary conditions`,
    ],
    realWorldConnections: [
      `${cleanTopic} is actively applied across modern research and engineering in ${cleanSubject}.`,
    ],
    beginnerSkills: [`Recognizing the primary definition and core terms of ${cleanTopic}`],
    mediumSkills: [`Solving standard single-step scenarios in ${cleanTopic}`],
    hardSkills: [`Handling multi-step problems and compound constraints in ${cleanTopic}`],
    expertSkills: [`Synthesizing complete solutions and evaluating edge cases in ${cleanTopic}`],
  };
}
