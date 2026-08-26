# 🌱 LearnRoot

### 🧠 AI-Powered Adaptive Learning That Finds the Root Cause

LearnRoot is an AI-powered adaptive learning platform designed to help students understand **why they are struggling**, not just whether an answer is right or wrong.

Instead of repeatedly giving students questions on the same topic, LearnRoot identifies possible learning gaps, explains the missing concept, provides examples, and adapts practice based on the learner's performance.

---

## 🚨 The Problem

Most learning applications follow a simple pattern:

> Question → Answer → Correct/Wrong → Next Question

But a wrong answer does not always mean the student does not understand the current topic.

For example:

A student struggles with **Quadratic Equations**.

The actual problem could be:

- ➕ Basic algebra
- ➖ Negative numbers
- 📐 Factorisation
- 🔢 Solving equations
- 🧩 Understanding mathematical expressions

Without identifying the root learning gap, students may continue practicing the same topic without improving their foundation.

---

## 💡 Our Solution

LearnRoot creates a more personalized learning journey.

### 🔍 LearnRoot can:

1. 📚 Understand the student's subject and topic
2. 🧪 Give diagnostic questions
3. 🧠 Analyze mistakes
4. 🌱 Identify possible prerequisite gaps
5. 💡 Explain difficult concepts simply
6. 📝 Show practical examples
7. 🎯 Generate topic-specific questions
8. 📈 Adapt question difficulty
9. 🔄 Provide additional practice after mistakes
10. 🏆 Continue learning toward mastery

---

## ✨ Key Features

### 📚 Any Subject

LearnRoot is designed to support:

- ➗ Mathematics
- ⚛️ Physics
- 🧬 Biology
- 🧪 Chemistry
- 💻 Computer Science
- 📜 History
- 📖 English
- 🌎 Custom subjects

---

### 🎯 Any Topic

Students can select an existing topic or enter a custom topic.

For example:

text
Mathematics → Quadratic Equations
Biology → Photosynthesis
Physics → Newton's Laws
Computer Science → Dijkstra's Algorithm
English → Active and Passive Voice
History → French Revolution

The learning content should be generated around the actual subject + topic, rather than using the same generic content for every topic.


---

🧠 Adaptive Learning

LearnRoot is designed around progressive difficulty.

🌱 Beginner
      ↓
🟢 Easy
      ↓
🟡 Medium
      ↓
🔴 Hard
      ↓
🏆 Application / Mastery

If the learner answers correctly:

> The system can increase the difficulty.



If the learner struggles:

> The system can identify the weak concept and provide additional explanation and practice.



The goal is not simply to finish four questions.

🎓 The goal is mastery.


---

📖 Learn Before You Practice

Every learning topic should provide understandable learning material before difficult practice.

💡 What is this?

A simple explanation of the selected concept.

🌍 Why does it matter?

A real-world or academic reason for learning it.

🪜 Step-by-step examples

The concept is broken down into simple steps.

⚠️ Common mistakes

Students can understand mistakes before repeating them.

🧠 Memory tip

A short technique to remember the important idea.

🎯 Practice

The learner then applies what they learned.


---

🎨 User Experience

LearnRoot uses a modern educational interface designed to be:

✨ Clean

🌌 Modern

💜 Neon-inspired

📱 Easy to understand

🎯 Focused

🧠 Student-friendly

🚫 Not childish


The interface uses meaningful icons, clear progress indicators, short explanations, and strong visual hierarchy.


---

🔄 Learning Flow

🏠 Dashboard
      ↓
📚 Choose Subject
      ↓
🎯 Choose / Enter Topic
      ↓
🧪 Diagnostic
      ↓
🧠 Learning Gap Analysis
      ↓
💡 Micro Lesson
      ↓
🪜 Example
      ↓
✍️ Try It
      ↓
🎯 Adaptive Practice
      ↓
📈 Progress Tracking
      ↓
🏆 Mastery


---

🛠️ Technology Stack

Technology	Purpose

⚡ Next.js	Web application framework
📘 TypeScript	Type-safe development
🎨 Tailwind CSS	UI styling
🤖 Google Gemini	AI-powered learning generation
🎯 Lucide React	Interface icons
💾 Local Storage	Local learner progress



---

🏗️ Architecture

LearnRoot uses a modern Next.js architecture.

Student
   │
   ▼
LearnRoot UI
   │
   ├── Subject Selection
   ├── Topic Selection
   ├── Diagnostic
   ├── Lesson
   ├── Examples
   └── Adaptive Practice
           │
           ▼
      Next.js API
           │
           ▼
      Google Gemini
           │
           ▼
   AI Learning Content
           │
           ▼
   Personalized Practice


---

🔐 Environment Variables

Create a .env.local file locally.

GEMINI_API_KEY=your_gemini_api_key_here

⚠️ Never commit .env.local or your API key to GitHub.

The API key should remain server-side.


---

🚀 Getting Started

1. Clone the repository

git clone https://github.com/YOUR_USERNAME/LearnRoot-HACKTHON.git

2. Enter the project

cd LearnRoot-HACKTHON

3. Install dependencies

npm install

4. Configure environment variables

Create:

.env.local

and add:

GEMINI_API_KEY=your_gemini_api_key_here

5. Start the development server

npm run dev

Open:

http://localhost:3000


---

🧪 Example Learning Journey

Student chooses:

Subject: Biology 🧬

Topic: Photosynthesis 🌱

LearnRoot should generate content specifically about photosynthesis.

The learner may see:

💡 What is Photosynthesis?

Photosynthesis is the process plants use to convert
light energy into chemical energy stored as glucose.

Then:

🌍 Why does it matter?

It provides energy for plants and supports almost
every food chain on Earth.

Then:

🪜 Example

Sunlight
   ↓
Chlorophyll absorbs light
   ↓
Water + Carbon Dioxide
   ↓
Glucose + Oxygen

Then adaptive questions begin.


---

🎯 Hackathon Vision

LearnRoot aims to move education from:

> ❌ "You got it wrong."



to:

> 🧠 "Let's understand why you got it wrong and fix the missing concept."



The long-term vision is an intelligent learning companion that continuously understands how a student learns and creates a personalized path toward mastery.


---

🌱 Why LearnRoot?

Traditional Learning

Question
   ↓
Wrong Answer
   ↓
Next Question

LearnRoot

Question
   ↓
Wrong Answer
   ↓
Analyze Mistake
   ↓
Find Possible Learning Gap
   ↓
Explain Concept
   ↓
Show Example
   ↓
Practice Again
   ↓
Adapt Difficulty
   ↓
Mastery 🏆


---

🏆 Hackathon Focus

LearnRoot demonstrates how generative AI can be used to create a more personalized learning experience.

Instead of treating every learner the same, LearnRoot aims to make learning:

Personalized → Adaptive → Understandable → Mastery-focused


---

🌱 LearnRoot

Learn the concept. Find the gap. Master the topic. 🚀

### One small thing

Since you're pushing to **`LearnRoot-HACKTHON`**, this README is perfect for the repository's front page. It will make your hackathon project look much more polished when judges open the GitHub repo. ❤️🏆
