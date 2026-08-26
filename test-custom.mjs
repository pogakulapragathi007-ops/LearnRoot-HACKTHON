async function testNewCustomTopics() {
  console.log('================================================================');
  console.log('🔬 VERIFYING RECENT USER CUSTOM TOPICS');
  console.log('================================================================');

  const BASE_URL = process.env.TEST_URL || 'http://localhost:3000';

  async function getLesson(subject, topic) {
    const res = await fetch(`${BASE_URL}/api/lesson`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ subject, topic })
    });
    return await res.json();
  }

  async function getQuestion(subject, topic, difficulty) {
    const res = await fetch(`${BASE_URL}/api/question`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ subject, topic, difficulty })
    });
    return await res.json();
  }

  // 1. Physics -> ElectroMagnetic Induction
  console.log('\n--- [1] Physics -> ElectroMagnetic Induction ---');
  const ls1 = await getLesson('Physics', 'ElectroMagnetic Induction');
  const q1 = await getQuestion('Physics', 'ElectroMagnetic Induction', 'beginner');
  console.log('💡 What is this?:', ls1.lesson?.whatIsIt);
  console.log('✨ Example 1:', ls1.lesson?.examples?.[0]?.title);
  console.log('❓ Q1:', q1.question?.questionText);

  // 2. Mathematics -> Completing the Square
  console.log('\n--- [2] Mathematics -> Completing the Square ---');
  const ls2 = await getLesson('Mathematics', 'Completing the Square');
  const q2 = await getQuestion('Mathematics', 'Completing the Square', 'beginner');
  console.log('💡 What is this?:', ls2.lesson?.whatIsIt);
  console.log('✨ Example 1:', ls2.lesson?.examples?.[0]?.title);
  console.log('❓ Q1:', q2.question?.questionText);

  console.log('\n================================================================');
  console.log('📊 COMPARISON & UNIQUENESS:');
  console.log('Different WhatIsIt?:', ls1.lesson?.whatIsIt !== ls2.lesson?.whatIsIt ? 'YES ✅' : 'NO ❌');
  console.log('Different Example?:', ls1.lesson?.examples?.[0]?.title !== ls2.lesson?.examples?.[0]?.title ? 'YES ✅' : 'NO ❌');
  console.log('Different Question?:', q1.question?.questionText !== q2.question?.questionText ? 'YES ✅' : 'NO ❌');
  console.log('================================================================\n');
}

testNewCustomTopics().catch(console.error);
