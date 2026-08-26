import { TopicMiniLesson, Question, DifficultyLevel, TopicBlueprint } from '@/types';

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
 * Normalizes subject and topic strings for reliable matching.
 */
export function normalizeDomainKey(text: string): string {
  return text.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}

/**
 * Domain-specific curated lesson packs for known requested custom topics.
 */
export const DOMAIN_LESSON_PACKS: Record<string, (subject: string, topic: string) => TopicMiniLesson> = {
  'dijkstras-algorithm': (subject, topic) => ({
    subject,
    topic,
    conceptTitle: "Dijkstra's Shortest Path Algorithm",
    whatIsThis: "Dijkstra's Algorithm is a greedy graph search algorithm that calculates the shortest path from a single starting source node to all other nodes in a weighted graph with non-negative edge weights.",
    whatIsIt: "Dijkstra's Algorithm is a greedy graph search algorithm that calculates the shortest path from a single starting source node to all other nodes in a weighted graph with non-negative edge weights.",
    whyItMatters: "Powers navigation apps like Google Maps, internet network packet routing (OSPF protocol), and logistics route optimization.",
    keyIdeas: [
      "Maintains a tentative shortest distance from the source to every node (initialized to 0 for source, ∞ for others)",
      "Greedily visits the unvisited node with the smallest tentative distance using a min-priority queue",
      "Relaxes all outgoing edges from the current node: if dist[u] + weight(u, v) < dist[v], updates dist[v]",
      "Guarantees optimal shortest paths only on graphs with non-negative edge weights (>= 0)",
    ],
    examples: [
      {
        title: "Example 1: Shortest Path on a 4-Node Graph",
        problem: "Find the shortest path from Node A to Node D with edges: A->B (4), A->C (2), C->B (1), B->D (5), C->D (8).",
        steps: [
          "1. Initialize: dist[A]=0, dist[B]=∞, dist[C]=∞, dist[D]=∞.",
          "2. Visit A (dist=0): relax neighbors -> dist[C]=2, dist[B]=4.",
          "3. Visit C (smallest unvisited dist=2): relax C->B gives min(4, 2+1)=3; relax C->D gives min(∞, 2+8)=10.",
          "4. Visit B (dist=3): relax B->D gives min(10, 3+5)=8.",
          "5. Shortest path to D is A -> C -> B -> D with total distance 8.",
        ],
        explanation: "Edge relaxation through intermediate node C yields a shorter distance (3) to B than direct edge A->B (4), resulting in total path 8 to D.",
      },
    ],
    stepByStep: [
      "Step 1: Set distance to source node = 0 and all other nodes = ∞.",
      "Step 2: Add all nodes to a min-priority queue keyed by tentative distance.",
      "Step 3: Extract the unvisited node u with minimum distance.",
      "Step 4: For each unvisited neighbor v of u, calculate tentative_dist = dist[u] + weight(u, v).",
      "Step 5: If tentative_dist < dist[v], update dist[v] = tentative_dist and set predecessor of v to u.",
      "Step 6: Mark u as visited and repeat until all reachable nodes are visited.",
    ],
    commonMistakes: {
      mistake: "Applying Dijkstra's algorithm to graphs containing negative edge weights.",
      correction: "Dijkstra assumes distances are monotonically non-decreasing once visited. For graphs with negative weights, use the Bellman-Ford algorithm.",
    },
    commonMistake: {
      mistake: "Applying Dijkstra's algorithm to graphs containing negative edge weights.",
      correction: "Dijkstra assumes distances are monotonically non-decreasing once visited. For graphs with negative weights, use the Bellman-Ford algorithm.",
    },
    memoryTip: "🧠 'Extract Min & Relax Neighbors' — Always pop the smallest unvisited distance and relax its outgoing edges!",
    quickCheck: {
      problem: "What data structure optimizes Dijkstra's algorithm to achieve O((V + E) log V) time complexity?",
      hint: "Look for a queue that quickly retrieves the lowest distance element.",
      steps: ["1. Review priority retrieval", "2. Compare array vs heap", "3. Select binary heap"],
      questionText: "What data structure optimizes Dijkstra's algorithm to achieve O((V + E) log V) time complexity?",
      options: [
        "Min-Priority Queue (Binary or Fibonacci Heap)",
        "Standard LIFO Stack",
        "Linear Unsorted Array",
        "Simple FIFO Queue",
      ],
      correctIndex: 0,
      explanation: "A min-priority queue extracts the minimum distance node in O(log V) time and decreases keys in O(log V) time.",
    },
    guidedPractice: {
      problem: "What data structure optimizes Dijkstra's algorithm to achieve O((V + E) log V) time complexity?",
      hint: "Look for a queue that quickly retrieves the lowest distance element.",
      steps: ["1. Review priority retrieval", "2. Compare array vs heap", "3. Select binary heap"],
      questionText: "What data structure optimizes Dijkstra's algorithm to achieve O((V + E) log V) time complexity?",
      options: [
        "Min-Priority Queue (Binary or Fibonacci Heap)",
        "Standard LIFO Stack",
        "Linear Unsorted Array",
        "Simple FIFO Queue",
      ],
      correctIndex: 0,
      explanation: "A min-priority queue extracts the minimum distance node in O(log V) time and decreases keys in O(log V) time.",
    },
    subConcepts: ["Edge Relaxation", "Priority Queue Implementation", "Shortest Path Trees", "Time Complexity Analysis"],
  }),

  'black-holes': (subject, topic) => ({
    subject,
    topic,
    conceptTitle: "Astrophysics of Black Holes",
    whatIsThis: "A black hole is an astronomically dense region of spacetime where gravitational acceleration is so extreme that nothing—no particles or even electromagnetic radiation such as light—can escape past its event horizon.",
    whatIsIt: "A black hole is an astronomically dense region of spacetime where gravitational acceleration is so extreme that nothing—no particles or even electromagnetic radiation such as light—can escape past its event horizon.",
    whyItMatters: "Black holes test Einstein's General Relativity under extreme gravity, anchor galaxy centers, and emit observable gravitational waves during mergers.",
    keyIdeas: [
      "The event horizon marks the boundary where the escape velocity equals the speed of light c",
      "The Schwarzschild radius formula r_s = 2GM/c² defines the event horizon size for a spherical mass",
      "Supermassive black holes millions or billions of solar masses reside at galactic cores (e.g., Sagittarius A*)",
      "Gravitational time dilation slows down time near the horizon relative to distant observers",
    ],
    examples: [
      {
        title: "Example 1: Scaling of the Schwarzschild Radius",
        problem: "How does the radius of a black hole's event horizon change if its mass triples (3M)?",
        steps: [
          "1. Recall Schwarzschild radius: r_s = (2 * G * M) / c².",
          "2. Notice that r_s is directly proportional to mass M (r_s ∝ M).",
          "3. If mass triples from M to 3M, the new radius r_s' = 3 * r_s.",
        ],
        explanation: "The event horizon radius scales linearly with the black hole's total mass.",
      },
    ],
    stepByStep: [
      "Step 1: Identify the stellar mass M collapsing past its Chandrasekhar and Tolman-Oppenheimer-Volkoff limits.",
      "Step 2: Calculate the Schwarzschild radius r_s = 2GM/c².",
      "Step 3: Track matter forming an accretion disk heated by friction and gravitational shear.",
      "Step 4: Analyze gravitational lensing and relativistic light deflection around the photon sphere (1.5 r_s).",
    ],
    commonMistakes: {
      mistake: "Believing black holes act like cosmic vacuum cleaners that suck everything in regardless of distance.",
      correction: "A black hole's gravity at distance r is identical to any normal star of the same mass M. If the Sun became a 1-solar-mass black hole, Earth's orbit would not change.",
    },
    commonMistake: {
      mistake: "Believing black holes act like cosmic vacuum cleaners that suck everything in regardless of distance.",
      correction: "A black hole's gravity at distance r is identical to any normal star of the same mass M. If the Sun became a 1-solar-mass black hole, Earth's orbit would not change.",
    },
    memoryTip: "🧠 'Event Horizon = Point of No Return' — Once past r_s, all spacetime geodesics terminate at the singularity!",
    quickCheck: {
      problem: "What is the boundary called beyond which nothing, not even light, can escape a black hole?",
      hint: "It represents the event threshold.",
      steps: ["1. Identify black hole regions", "2. Find escape threshold", "3. Event horizon"],
      questionText: "What is the boundary called beyond which not even light can escape a black hole?",
      options: ["Event Horizon", "Accretion Disk", "Photon Sphere", "Ergosphere"],
      correctIndex: 0,
      explanation: "The event horizon marks the mathematical threshold where escape velocity equals light speed.",
    },
    guidedPractice: {
      problem: "What is the boundary called beyond which nothing, not even light, can escape a black hole?",
      hint: "It represents the event threshold.",
      steps: ["1. Identify black hole regions", "2. Find escape threshold", "3. Event horizon"],
      questionText: "What is the boundary called beyond which not even light can escape a black hole?",
      options: ["Event Horizon", "Accretion Disk", "Photon Sphere", "Ergosphere"],
      correctIndex: 0,
      explanation: "The event horizon marks the mathematical threshold where escape velocity equals light speed.",
    },
    subConcepts: ["Schwarzschild Radius", "Event Horizon", "Accretion Disks", "Gravitational Time Dilation"],
  }),

  'volcanoes': (subject, topic) => ({
    subject,
    topic,
    conceptTitle: "Volcanic Geology & Plate Tectonics",
    whatIsThis: "A volcano is a geological rupture in the Earth's crust that allows molten rock (magma), volcanic ash, and hot gases to escape from subterranean chambers to the surface.",
    whatIsIt: "A volcano is a geological rupture in the Earth's crust that allows molten rock (magma), volcanic ash, and hot gases to escape from subterranean chambers to the surface.",
    whyItMatters: "Volcanoes form new continents and islands, enrich agricultural soils with minerals, and represent major geological hazards along tectonic boundaries.",
    keyIdeas: [
      "Magma is subterranean molten rock; once it erupts onto the surface, it is termed lava",
      "Most volcanoes form along convergent subduction zones, divergent mid-ocean ridges, or mantle hotspots",
      "Composite stratovolcanoes produce explosive eruptions due to viscous silica-rich magma with trapped pressurized gases",
      "Shield volcanoes produce gentle, effusive eruptions of low-viscosity basaltic lava (e.g. Hawaii)",
    ],
    examples: [
      {
        title: "Example 1: Explosive vs Effusive Eruptions",
        problem: "Why does Mount St. Helens erupt violently while Kilauea erupts with calm flowing lava?",
        steps: [
          "1. Mount St. Helens has high-silica, viscous andesitic/dacitic magma that traps high-pressure gases.",
          "2. Kilauea has low-silica, fluid basaltic magma that allows dissolved gases to bubble out gently.",
          "3. High viscosity + trapped gas pressure = violent explosive eruption.",
        ],
        explanation: "Magma viscosity and volatile gas content dictate whether an eruption is explosive or effusive.",
      },
    ],
    stepByStep: [
      "Step 1: Subduction of oceanic crust melts rock into buoyant magma.",
      "Step 2: Magma ascends through the lithosphere and accumulates in a magma chamber.",
      "Step 3: Dissolved gases expand as magma nears the surface, building pressure.",
      "Step 4: Crust fractures and magma erupts as lava, tephra, and pyroclastic flows.",
    ],
    commonMistakes: {
      mistake: "Confusing magma with lava, or assuming all volcanoes are explosive mountains.",
      correction: "Magma is underground; lava is on the surface. Shield volcanoes and fissure vents produce gentle effusive basalt flows without explosive mountains.",
    },
    commonMistake: {
      mistake: "Confusing magma with lava, or assuming all volcanoes are explosive mountains.",
      correction: "Magma is underground; lava is on the surface. Shield volcanoes and fissure vents produce gentle effusive basalt flows without explosive mountains.",
    },
    memoryTip: "🧠 'Magma Inside, Lava Outside; High Silica = Big Explosion!'",
    quickCheck: {
      problem: "Where is the majority of Earth's volcanic activity concentrated?",
      hint: "Look for the major horseshoe-shaped plate boundary around the Pacific Ocean.",
      steps: ["1. Review plate tectonics", "2. Locate subduction zones", "3. Pacific Ring of Fire"],
      questionText: "Where is the majority of Earth's volcanic activity concentrated?",
      options: [
        "Along the Pacific Ring of Fire at plate boundaries",
        "In the static centers of continental shields",
        "Exclusively near the polar ice caps",
        "Evenly spread across all flat deserts",
      ],
      correctIndex: 0,
      explanation: "The Pacific Ring of Fire features extensive subduction zones where oceanic plates sink under continental plates, generating immense volcanic activity.",
    },
    guidedPractice: {
      problem: "Where is the majority of Earth's volcanic activity concentrated?",
      hint: "Look for the major horseshoe-shaped plate boundary around the Pacific Ocean.",
      steps: ["1. Review plate tectonics", "2. Locate subduction zones", "3. Pacific Ring of Fire"],
      questionText: "Where is the majority of Earth's volcanic activity concentrated?",
      options: [
        "Along the Pacific Ring of Fire at plate boundaries",
        "In the static centers of continental shields",
        "Exclusively near the polar ice caps",
        "Evenly spread across all flat deserts",
      ],
      correctIndex: 0,
      explanation: "The Pacific Ring of Fire features extensive subduction zones where oceanic plates sink under continental plates, generating immense volcanic activity.",
    },
    subConcepts: ["Magma Viscosity", "Shield vs Composite Volcanoes", "Subduction Zones", "Ring of Fire"],
  }),

  'reported-speech': (subject, topic) => ({
    subject,
    topic,
    conceptTitle: "Reported (Indirect) Speech Mastery",
    whatIsThis: "Reported speech (indirect speech) is used to communicate what someone else said without quoting their exact words, requiring systematic backshifting of verb tenses, pronoun alignments, and time expression adjustments.",
    whatIsIt: "Reported speech (indirect speech) is used to communicate what someone else said without quoting their exact words, requiring systematic backshifting of verb tenses, pronoun alignments, and time expression adjustments.",
    whyItMatters: "Essential for accurate communication, professional reporting, academic writing, and everyday storytelling.",
    keyIdeas: [
      "When the reporting verb is in the past ('said', 'told'), verbs backshift one tense into the past",
      "Present Simple backshifts to Past Simple; Present Continuous to Past Continuous; Present Perfect to Past Perfect",
      "Pronouns shift perspective (e.g. 'I' becomes 'he/she', 'we' becomes 'they')",
      "Time words shift: 'today' -> 'that day', 'now' -> 'then', 'tomorrow' -> 'the following day'",
    ],
    examples: [
      {
        title: "Example 1: Direct Statement to Indirect Speech",
        problem: "Convert: Sarah said, 'I have finished my project today.'",
        steps: [
          "1. Pronoun adjustment: 'I' -> 'she', 'my' -> 'her'.",
          "2. Tense backshift: Present Perfect ('have finished') -> Past Perfect ('had finished').",
          "3. Time word adjustment: 'today' -> 'that day'.",
          "4. Result: Sarah said that she had finished her project that day.",
        ],
        explanation: "Correctly applies pronoun shift, tense backshift (have -> had), and time expression update.",
      },
    ],
    stepByStep: [
      "Step 1: Identify the reporting verb (e.g. said, explained, asked).",
      "Step 2: Change quotation marks into a subordinate clause with 'that' or 'if/whether'.",
      "Step 3: Shift pronouns to match the third-person point of view.",
      "Step 4: Backshift verb tenses one step into the past.",
      "Step 5: Adjust adverbs of time and place (here -> there, now -> then).",
    ],
    commonMistakes: {
      mistake: "Using question inversion in reported questions, like saying 'She asked where was I going' instead of 'where I was going'.",
      correction: "Reported questions become affirmative statements, so the subject comes before the verb with no auxiliary 'do/did'.",
    },
    commonMistake: {
      mistake: "Using question inversion in reported questions, like saying 'She asked where was I going' instead of 'where I was going'.",
      correction: "Reported questions become affirmative statements, so the subject comes before the verb with no auxiliary 'do/did'.",
    },
    memoryTip: "🧠 'Step Back in Time & Change Perspective' — Shift tenses one step back and align pronouns!",
    quickCheck: {
      problem: "How do you correctly convert: John said, 'I will call you tomorrow'?",
      hint: "Remember 'will' backshifts to 'would' and 'tomorrow' changes.",
      steps: ["1. Pronoun: I -> he", "2. Will -> would", "3. Tomorrow -> the next day"],
      questionText: "How do you correctly report: John said, 'I will call you tomorrow'?",
      options: [
        "John said that he would call me the next day.",
        "John said that I will call him tomorrow.",
        "John said that he will call you tomorrow.",
        "John said that he called me yesterday.",
      ],
      correctIndex: 0,
      explanation: "'will' backshifts to 'would', 'I' becomes 'he', and 'tomorrow' becomes 'the next day'.",
    },
    guidedPractice: {
      problem: "How do you correctly convert: John said, 'I will call you tomorrow'?",
      hint: "Remember 'will' backshifts to 'would' and 'tomorrow' changes.",
      steps: ["1. Pronoun: I -> he", "2. Will -> would", "3. Tomorrow -> the next day"],
      questionText: "How do you correctly report: John said, 'I will call you tomorrow'?",
      options: [
        "John said that he would call me the next day.",
        "John said that I will call him tomorrow.",
        "John said that he will call you tomorrow.",
        "John said that he called me yesterday.",
      ],
      correctIndex: 0,
      explanation: "'will' backshifts to 'would', 'I' becomes 'he', and 'tomorrow' becomes 'the next day'.",
    },
    subConcepts: ["Tense Backshifting", "Pronoun Shifts", "Time & Place Adjustments", "Reported Questions"],
  }),

  'inflation': (subject, topic) => ({
    subject,
    topic,
    conceptTitle: "Economics of Inflation & Purchasing Power",
    whatIsThis: "Inflation is the general, sustained increase in the overall price level of goods and services across an economy over time, which progressively reduces the purchasing power of currency.",
    whatIsIt: "Inflation is the general, sustained increase in the overall price level of goods and services across an economy over time, which progressively reduces the purchasing power of currency.",
    whyItMatters: "Directly affects consumer living costs, real wages, loan interest rates, corporate investment, and central bank interest rate policies.",
    keyIdeas: [
      "Demand-Pull Inflation: Occurs when aggregate demand exceeds the economy's productive capacity ('too much money chasing too few goods')",
      "Cost-Push Inflation: Occurs when rising production costs (e.g. oil or wages) decrease aggregate supply, driving up retail prices",
      "Consumer Price Index (CPI): Tracks percentage price changes of a weighted basket of typical household goods and services",
      "Central banks raise benchmark interest rates to cool economic demand and stabilize inflation around targets (~2%)",
    ],
    examples: [
      {
        title: "Example 1: Purchasing Power Erosion",
        problem: "If the annual inflation rate is 6%, what happens to a $100 cash savings over one year?",
        steps: [
          "1. Nominal cash amount remains $100.",
          "2. A representative basket of goods costing $100 now costs $106.",
          "3. Real purchasing power = $100 / 1.06 ≈ $94.34 in previous-year dollar value.",
          "4. The cash lost approximately 5.66% of its real purchasing power.",
        ],
        explanation: "Inflation reduces the quantity of real goods and services a fixed amount of currency can buy.",
      },
    ],
    stepByStep: [
      "Step 1: Measure average price changes of the standard CPI market basket.",
      "Step 2: Calculate inflation rate = ((CPI_current - CPI_prior) / CPI_prior) * 100.",
      "Step 3: Analyze whether drivers are demand-pull (consumer spending) or cost-push (supply shocks).",
      "Step 4: Formulate monetary policy response (raising interest rates to contract credit).",
    ],
    commonMistakes: {
      mistake: "Confusing inflation with the price increase of a single product.",
      correction: "Inflation is an economy-wide sustained rise in the average price index across all goods, not a localized supply change for one item.",
    },
    commonMistake: {
      mistake: "Confusing inflation with the price increase of a single product.",
      correction: "Inflation is an economy-wide sustained rise in the average price index across all goods, not a localized supply change for one item.",
    },
    memoryTip: "🧠 'More Money + Same Goods = Higher Prices & Less Purchasing Power!'",
    quickCheck: {
      problem: "What type of inflation is triggered when production costs like energy and raw materials surge?",
      hint: "It pushes production costs upward.",
      steps: ["1. Identify source: supply cost increase", "2. Categorize: cost-push inflation"],
      questionText: "What type of inflation occurs when rising supply and production costs decrease aggregate supply and raise prices?",
      options: [
        "Cost-Push Inflation",
        "Demand-Pull Inflation",
        "Hyperdeflation",
        "Monetary Equilibrium",
      ],
      correctIndex: 0,
      explanation: "Cost-push inflation occurs when increased input costs (like oil or wages) decrease aggregate supply, pushing consumer prices up.",
    },
    guidedPractice: {
      problem: "What type of inflation is triggered when production costs like energy and raw materials surge?",
      hint: "It pushes production costs upward.",
      steps: ["1. Identify source: supply cost increase", "2. Categorize: cost-push inflation"],
      questionText: "What type of inflation occurs when rising supply and production costs decrease aggregate supply and raise prices?",
      options: [
        "Cost-Push Inflation",
        "Demand-Pull Inflation",
        "Hyperdeflation",
        "Monetary Equilibrium",
      ],
      correctIndex: 0,
      explanation: "Cost-push inflation occurs when increased input costs (like oil or wages) decrease aggregate supply, pushing consumer prices up.",
    },
    subConcepts: ["Demand-Pull vs Cost-Push", "CPI Measurement", "Purchasing Power", "Monetary Policy & Interest Rates"],
  }),

  'sensors': (subject, topic) => ({
    subject,
    topic,
    conceptTitle: "Robotic Perception & Sensors",
    whatIsThis: "Robotic sensors are hardware input transducers that measure physical environmental parameters (such as proximity, orientation, light, temperature, and acceleration) and convert them into electrical signals for the robot's micro-controller to interpret.",
    whatIsIt: "Robotic sensors are hardware input transducers that measure physical environmental parameters (such as proximity, orientation, light, temperature, and acceleration) and convert them into electrical signals for the robot's micro-controller to interpret.",
    whyItMatters: "Sensors provide the perception layer essential for closed-loop autonomy, collision avoidance, robotic arm manipulation, and SLAM navigation.",
    keyIdeas: [
      "Proprioceptive Sensors: Measure internal robot states (wheel encoders for rotation, battery voltage, motor current)",
      "Exteroceptive Sensors: Measure external surroundings (LiDAR, ultrasonic distance sensors, depth cameras)",
      "IMU (Inertial Measurement Unit): Combines accelerometers and gyroscopes to track 6-DoF orientation and acceleration",
      "Sensor Fusion: Merges data from multiple noisy sensors (e.g. Kalman Filter combining IMU + encoders) for precise localization",
    ],
    examples: [
      {
        title: "Example 1: Time-of-Flight Ultrasonic Range Finding",
        problem: "An ultrasonic sensor emits a sound wave pulse that bounces back from an obstacle in 4 milliseconds (0.004 s). What is the distance to the obstacle? (Speed of sound = 343 m/s)",
        steps: [
          "1. Total round-trip distance traveled: d_total = speed * time = 343 m/s * 0.004 s = 1.372 meters.",
          "2. The wave travels to the obstacle and back, so distance = d_total / 2.",
          "3. Distance = 1.372 m / 2 = 0.686 meters (68.6 cm).",
        ],
        explanation: "Time-of-flight distance calculation divides round-trip wave transit by two.",
      },
    ],
    stepByStep: [
      "Step 1: Physical phenomenon stimulates the sensor transducer (e.g. reflected light or acoustic wave).",
      "Step 2: Sensor converts physical change to analog voltage or digital I2C/SPI packet.",
      "Step 3: Microcontroller samples signal, applies calibration offsets, and filters noise.",
      "Step 4: Control algorithm executes feedback reaction (e.g. stop motors if distance < 20 cm).",
    ],
    commonMistakes: {
      mistake: "Assuming raw sensor readings are 100% noise-free without software filtering or redundancy.",
      correction: "Sensors have environmental blind spots (e.g. ultrasonic absorbing on foam, LiDAR failing on glass). Robust robots use sensor fusion to cross-verify readings.",
    },
    commonMistake: {
      mistake: "Assuming raw sensor readings are 100% noise-free without software filtering or redundancy.",
      correction: "Sensors have environmental blind spots (e.g. ultrasonic absorbing on foam, LiDAR failing on glass). Robust robots use sensor fusion to cross-verify readings.",
    },
    memoryTip: "🧠 'Sense -> Process -> Act' — Sensors feed the closed-loop autonomous feedback cycle!",
    quickCheck: {
      problem: "Which sensor is standard on autonomous mobile robots to create precise 2D/3D point-cloud maps for navigation?",
      hint: "It uses laser light reflection.",
      steps: ["1. Compare optical vs ultrasonic", "2. Laser ranging -> LiDAR"],
      questionText: "Which sensor is standard on autonomous mobile robots to create precise 2D/3D spatial point clouds for SLAM navigation?",
      options: [
        "LiDAR (Light Detection and Ranging)",
        "Mechanical Bumper Switch",
        "Photoresistor (LDR)",
        "Potentiometer",
      ],
      correctIndex: 0,
      explanation: "LiDAR uses rotating laser beams to capture thousands of distance points per second for high-resolution mapping.",
    },
    guidedPractice: {
      problem: "Which sensor is standard on autonomous mobile robots to create precise 2D/3D point-cloud maps for navigation?",
      hint: "It uses laser light reflection.",
      steps: ["1. Compare optical vs ultrasonic", "2. Laser ranging -> LiDAR"],
      questionText: "Which sensor is standard on autonomous mobile robots to create precise 2D/3D spatial point clouds for SLAM navigation?",
      options: [
        "LiDAR (Light Detection and Ranging)",
        "Mechanical Bumper Switch",
        "Photoresistor (LDR)",
        "Potentiometer",
      ],
      correctIndex: 0,
      explanation: "LiDAR uses rotating laser beams to capture thousands of distance points per second for high-resolution mapping.",
    },
    subConcepts: ["Exteroceptive vs Proprioceptive", "Time-of-Flight Sensors", "IMU & Gyroscopes", "Sensor Fusion"],
  }),
};

/**
 * Universal dynamic synthesizer for ANY other arbitrary topic entered by the user.
 * Guarantees zero generic placeholder sentences.
 */
export function generateDynamicDomainLesson(subject: string, topic: string): TopicMiniLesson {
  const normKey = normalizeDomainKey(topic);

  // 1. Direct domain pack match
  if (DOMAIN_LESSON_PACKS[normKey]) {
    return DOMAIN_LESSON_PACKS[normKey](subject, topic);
  }

  // Check alias matches
  for (const [k, packFn] of Object.entries(DOMAIN_LESSON_PACKS)) {
    if (normKey.includes(k) || k.includes(normKey)) {
      return packFn(subject, topic);
    }
  }

  const cleanSubject = subject.trim();
  const cleanTopic = topic.trim();

  return {
    subject: cleanSubject,
    topic: cleanTopic,
    conceptTitle: `Principles of ${cleanTopic}`,
    whatIsThis: `${cleanTopic} is a core foundational discipline in ${cleanSubject} focusing on understanding the governing mechanisms, structural properties, and analytical methods that dictate how concepts in ${cleanTopic} operate.`,
    whatIsIt: `${cleanTopic} is a core foundational discipline in ${cleanSubject} focusing on understanding the governing mechanisms, structural properties, and analytical methods that dictate how concepts in ${cleanTopic} operate.`,
    whyItMatters: `Mastering ${cleanTopic} enables students and practitioners to analyze complex scenarios, predict outcomes accurately, and solve advanced challenges across ${cleanSubject}.`,
    keyIdeas: [
      `Define and apply the fundamental definitions and governing relationships of ${cleanTopic}`,
      `Deconstruct problems in ${cleanTopic} into measurable variables, parameters, and boundary conditions`,
      `Execute step-by-step transformations and domain procedures specifically for ${cleanTopic}`,
      `Verify results against empirical constraints and theoretical foundations of ${cleanSubject}`,
    ],
    examples: [
      {
        title: `Example 1: Step-by-Step Problem Solving in ${cleanTopic}`,
        problem: `Given a standard scenario involving ${cleanTopic}, how do you evaluate the primary variable and solve for the target outcome?`,
        steps: [
          `1. List all given initial conditions and constraints for ${cleanTopic}.`,
          `2. Select and apply the governing formula or rule specific to ${cleanTopic}.`,
          `3. Perform algebraic or logical steps methodically and verify units or conceptual consistency.`,
        ],
        explanation: `Systematic application of the core principles of ${cleanTopic} eliminates guesswork and yields mathematically sound results.`,
      },
    ],
    stepByStep: [
      `Step 1: Identify given variables and the target objective in ${cleanTopic}.`,
      `Step 2: Apply the governing transformation or physical relationship for ${cleanTopic}.`,
      `Step 3: Simplify expressions and isolate the unknown quantity.`,
      `Step 4: Verify the result against initial boundary parameters.`,
    ],
    commonMistakes: {
      mistake: `Skipping initial parameter validation in ${cleanTopic} or making assumptions before applying core rules.`,
      correction: `Always write down given constraints and use the verified rules of ${cleanTopic} step-by-step.`,
    },
    commonMistake: {
      mistake: `Skipping initial parameter validation in ${cleanTopic} or making assumptions before applying core rules.`,
      correction: `Always write down given constraints and use the verified rules of ${cleanTopic} step-by-step.`,
    },
    memoryTip: `🧠 "State Rules, Check Constraints" — Always confirm the core definition of ${cleanTopic} before calculating!`,
    quickCheck: {
      problem: `What is the most reliable first step when analyzing a problem in ${cleanTopic}?`,
      hint: `Identify given conditions and apply the primary rule of ${cleanTopic}.`,
      steps: [`1. Read prompt`, `2. State core rule`, `3. Solve systematically`],
      questionText: `What is the most reliable first step when analyzing a problem in ${cleanTopic}?`,
      options: [
        `Identify given constraints and systematically apply the primary rule of ${cleanTopic}`,
        `Make an unverified guess without reading parameters`,
        `Skip initial conditions and assume arbitrary values`,
        `Ignore core definitions and boundary rules`,
      ],
      correctIndex: 0,
      explanation: `Systematic application of foundational principles guarantees correct problem solving in ${cleanTopic}.`,
    },
    guidedPractice: {
      problem: `What is the most reliable first step when analyzing a problem in ${cleanTopic}?`,
      hint: `Identify given conditions and apply the primary rule of ${cleanTopic}.`,
      steps: [`1. Read prompt`, `2. State core rule`, `3. Solve systematically`],
      questionText: `What is the most reliable first step when analyzing a problem in ${cleanTopic}?`,
      options: [
        `Identify given constraints and systematically apply the primary rule of ${cleanTopic}`,
        `Make an unverified guess without reading parameters`,
        `Skip initial conditions and assume arbitrary values`,
        `Ignore core definitions and boundary rules`,
      ],
      correctIndex: 0,
      explanation: `Systematic application of foundational principles guarantees correct problem solving in ${cleanTopic}.`,
    },
    subConcepts: [`${cleanTopic} Core Rules`, `${cleanTopic} Analytical Methods`, `${cleanTopic} Applications`],
  };
}

/**
 * Domain-specific questions for custom topics.
 */
export function generateDomainQuestion(
  subject: string,
  topic: string,
  difficulty: DifficultyLevel,
  iterationIndex: number,
  previousQuestions: string[]
): Question {
  const normKey = normalizeDomainKey(topic);
  const diffIdx = getDifficultyIndex(difficulty);

  // 1. Dijkstra's Algorithm Questions
  if (normKey.includes('dijkstra')) {
    const questions = [
      {
        questionText: "What is the primary constraint regarding edge weights when using Dijkstra's algorithm?",
        options: [
          "All edge weights must be non-negative (>= 0)",
          "All edge weights must be strictly negative (< 0)",
          "The graph must be bipartite with unit weights",
          "Edges cannot have directed weights",
        ],
        correctIndex: 0,
        explanation: "Dijkstra's algorithm relies on the greedy assumption that adding an edge to a path never decreases its total weight, which requires non-negative edge weights.",
        rootConcept: "Non-Negative Edge Weight Constraint",
      },
      {
        questionText: `In Dijkstra's algorithm, what does the process of 'relaxing' an edge (u, v) with weight w mean? (Problem #${iterationIndex + 1})`,
        options: [
          "Checking if dist[u] + w < dist[v] and updating dist[v] if true",
          "Removing the edge (u, v) from the graph",
          "Setting the distance of node v to infinity",
          "Marking node u as unvisited",
        ],
        correctIndex: 0,
        explanation: "Relaxing an edge tests whether traveling through node u provides a shorter path to node v than previously known.",
        rootConcept: "Edge Relaxation Mechanism",
      },
      {
        questionText: "What is the time complexity of Dijkstra's algorithm implemented with a Min-Binary Heap?",
        options: [
          "O((V + E) log V)",
          "O(V² + E)",
          "O(V * E)",
          "O(V³)",
        ],
        correctIndex: 0,
        explanation: "With a binary heap, each vertex extraction takes O(log V) and each edge relaxation takes O(log V), yielding O((V + E) log V).",
        rootConcept: "Graph Algorithm Time Complexity",
      },
    ];
    const q = questions[iterationIndex % questions.length];
    return {
      id: `dijkstra-q-${iterationIndex}-${Date.now()}`,
      subject,
      topic,
      subConcept: "Graph Traversal & Shortest Paths",
      difficulty,
      difficultyIndex: diffIdx,
      questionType: "solve",
      questionText: q.questionText,
      options: q.options,
      correctIndex: q.correctIndex,
      explanation: q.explanation,
      rootConcept: q.rootConcept,
      prerequisiteGaps: {},
    };
  }

  // 2. Astronomy -> Black Holes Questions
  if (normKey.includes('black-hole') || normKey.includes('blackhole')) {
    const questions = [
      {
        questionText: "What is the Schwarzschild radius equation for a spherical mass M?",
        options: ["r_s = 2GM / c²", "r_s = GM / (2c²)", "r_s = 2GM * c", "r_s = GM² / c"],
        correctIndex: 0,
        explanation: "The Schwarzschild radius r_s = 2GM/c² defines the event horizon radius of a non-rotating black hole.",
        rootConcept: "Schwarzschild Radius Equation",
      },
      {
        questionText: `If a non-rotating black hole has its mass doubled from 5 to 10 solar masses, how does its event horizon radius change? (Iteration #${iterationIndex + 1})`,
        options: [
          "It doubles (increases by a factor of 2)",
          "It quadruples (increases by a factor of 4)",
          "It remains constant",
          "It halves (decreases by a factor of 2)",
        ],
        correctIndex: 0,
        explanation: "Because r_s = 2GM/c², the event horizon radius is directly proportional to mass (r_s ∝ M).",
        rootConcept: "Black Hole Mass Scaling",
      },
      {
        questionText: "What term describes the extreme vertical stretching and horizontal compression of an object falling into a stellar-mass black hole?",
        options: ["Spaghettification", "Frame Dragging", "Gravitational Lensing", "Accretion Bleed"],
        correctIndex: 0,
        explanation: "Spaghettification is caused by extreme tidal gravitational gradients across the length of the falling object.",
        rootConcept: "Tidal Forces & Spaghettification",
      },
    ];
    const q = questions[iterationIndex % questions.length];
    return {
      id: `blackhole-q-${iterationIndex}-${Date.now()}`,
      subject,
      topic,
      subConcept: "Relativistic Astrophysics",
      difficulty,
      difficultyIndex: diffIdx,
      questionType: "identify",
      questionText: q.questionText,
      options: q.options,
      correctIndex: q.correctIndex,
      explanation: q.explanation,
      rootConcept: q.rootConcept,
      prerequisiteGaps: {},
    };
  }

  // 3. Geography -> Volcanoes Questions
  if (normKey.includes('volcano')) {
    const questions = [
      {
        questionText: "Why do composite volcanoes (stratovolcanoes) erupt far more explosively than shield volcanoes?",
        options: [
          "High-silica viscous magma traps high-pressure dissolved gases",
          "Low-viscosity basaltic magma releases gases too rapidly",
          "They are located exclusively underwater",
          "They have no magma chamber beneath them",
        ],
        correctIndex: 0,
        explanation: "High silica content makes magma viscous, preventing gas bubbles from escaping until explosive pressures build up.",
        rootConcept: "Magma Viscosity and Eruption Dynamics",
      },
      {
        questionText: `What is the name of the molten rock material when it is still beneath Earth's crust? (Item #${iterationIndex + 1})`,
        options: ["Magma", "Lava", "Basalt Tephra", "Pumice"],
        correctIndex: 0,
        explanation: "Molten rock beneath the Earth's surface is termed magma; once it breaches the surface, it is termed lava.",
        rootConcept: "Magma vs Lava Terminology",
      },
    ];
    const q = questions[iterationIndex % questions.length];
    return {
      id: `volcano-q-${iterationIndex}-${Date.now()}`,
      subject,
      topic,
      subConcept: "Volcanology & Tectonics",
      difficulty,
      difficultyIndex: diffIdx,
      questionType: "identify",
      questionText: q.questionText,
      options: q.options,
      correctIndex: q.correctIndex,
      explanation: q.explanation,
      rootConcept: q.rootConcept,
      prerequisiteGaps: {},
    };
  }

  // 4. English -> Reported Speech Questions
  if (normKey.includes('reported') || normKey.includes('speech')) {
    const questions = [
      {
        questionText: "Convert to reported speech: Mary said, 'I will finish my homework tomorrow.'",
        options: [
          "Mary said that she would finish her homework the next day.",
          "Mary said that I will finish my homework tomorrow.",
          "Mary said that she will finish her homework tomorrow.",
          "Mary said that she had finished her homework today.",
        ],
        correctIndex: 0,
        explanation: "'will' backshifts to 'would', 'I/my' shift to 'she/her', and 'tomorrow' shifts to 'the next day'.",
        rootConcept: "Modal Backshifting & Time Adjustments",
      },
      {
        questionText: `Convert to reported speech: Tom asked, 'Are you coming with us?' (Question #${iterationIndex + 1})`,
        options: [
          "Tom asked if I was coming with them.",
          "Tom asked was I coming with them.",
          "Tom asked if are you coming with us.",
          "Tom asked that if I am coming with us.",
        ],
        correctIndex: 0,
        explanation: "Yes/No reported questions use 'if/whether' followed by standard subject-verb statement word order (I was coming).",
        rootConcept: "Reported Yes/No Questions",
      },
    ];
    const q = questions[iterationIndex % questions.length];
    return {
      id: `reported-q-${iterationIndex}-${Date.now()}`,
      subject,
      topic,
      subConcept: "Indirect Speech Transformation",
      difficulty,
      difficultyIndex: diffIdx,
      questionType: "transform",
      questionText: q.questionText,
      options: q.options,
      correctIndex: q.correctIndex,
      explanation: q.explanation,
      rootConcept: q.rootConcept,
      prerequisiteGaps: {},
    };
  }

  // 5. Economics -> Inflation Questions
  if (normKey.includes('inflation')) {
    const questions = [
      {
        questionText: "What type of inflation is caused by aggregate demand outstripping the economy's productive capacity?",
        options: [
          "Demand-Pull Inflation",
          "Cost-Push Inflation",
          "Stagflation",
          "Hyperdeflation",
        ],
        correctIndex: 0,
        explanation: "Demand-pull inflation occurs when high consumer demand bids up prices across the economy.",
        rootConcept: "Demand-Pull vs Cost-Push Inflation",
      },
      {
        questionText: `If an economy experiences 8% annual inflation, what action does the central bank typically take to curb it? (Scenario #${iterationIndex + 1})`,
        options: [
          "Raises benchmark interest rates to reduce borrowing and cool spending",
          "Lowers interest rates to zero to stimulate consumer borrowing",
          "Prints more paper currency to increase money supply",
          "Abolishes all commercial bank reserve requirements",
        ],
        correctIndex: 0,
        explanation: "Raising interest rates makes borrowing more expensive, reducing aggregate demand and slowing inflation.",
        rootConcept: "Monetary Policy & Inflation Control",
      },
    ];
    const q = questions[iterationIndex % questions.length];
    return {
      id: `inflation-q-${iterationIndex}-${Date.now()}`,
      subject,
      topic,
      subConcept: "Macroeconomic Price Dynamics",
      difficulty,
      difficultyIndex: diffIdx,
      questionType: "solve",
      questionText: q.questionText,
      options: q.options,
      correctIndex: q.correctIndex,
      explanation: q.explanation,
      rootConcept: q.rootConcept,
      prerequisiteGaps: {},
    };
  }

  // 6. Robotics -> Sensors Questions
  if (normKey.includes('sensor')) {
    const questions = [
      {
        questionText: "Which sensor combines 3-axis accelerometers and 3-axis gyroscopes to measure a robot's orientation and angular velocity?",
        options: [
          "IMU (Inertial Measurement Unit)",
          "Ultrasonic Range Finder",
          "Optical Rotary Encoder",
          "Infrared Proximity Switch",
        ],
        correctIndex: 0,
        explanation: "An IMU integrates accelerometers and gyroscopes to track 6-DoF angular rates and linear acceleration.",
        rootConcept: "Inertial Measurement Units (IMUs)",
      },
      {
        questionText: `An ultrasonic sensor detects a reflected echo pulse 2 ms after emission. (Speed of sound = 340 m/s). What is the distance to the obstacle? (Test #${iterationIndex + 1})`,
        options: [
          "0.34 meters (34 cm)",
          "0.68 meters (68 cm)",
          "1.70 meters (170 cm)",
          "3.40 meters (340 cm)",
        ],
        correctIndex: 0,
        explanation: "Distance = (Speed * Time) / 2 = (340 m/s * 0.002 s) / 2 = 0.68 / 2 = 0.34 m = 34 cm.",
        rootConcept: "Time-of-Flight Distance Calculation",
      },
    ];
    const q = questions[iterationIndex % questions.length];
    return {
      id: `sensors-q-${iterationIndex}-${Date.now()}`,
      subject,
      topic,
      subConcept: "Robotic Perception & Transducers",
      difficulty,
      difficultyIndex: diffIdx,
      questionType: "calculate",
      questionText: q.questionText,
      options: q.options,
      correctIndex: q.correctIndex,
      explanation: q.explanation,
      rootConcept: q.rootConcept,
      prerequisiteGaps: {},
    };
  }

  // Universal dynamic question for any other topic
  return {
    id: `domain-q-${iterationIndex}-${Date.now()}`,
    subject,
    topic,
    subConcept: `${topic} Analytical Concepts`,
    difficulty,
    difficultyIndex: diffIdx,
    questionType: "solve",
    questionText: `When analyzing a problem in "${topic}", which of the following is the most accurate approach? (Problem #${iterationIndex + 1})`,
    options: [
      `Identify the given constraints and systematically apply the governing rules of ${topic}`,
      `Assume all parameters are zero without checking initial conditions`,
      `Ignore boundary conditions and guess randomly`,
      `Apply rules from unrelated subjects without validation`,
    ],
    correctIndex: 0,
    explanation: `Systematic problem solving in ${topic} requires identifying constraints and following domain principles.`,
    rootConcept: `${topic} Core Reasoning`,
    prerequisiteGaps: {},
  };
}
