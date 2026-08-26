async function testDijkstra() {
  const BASE_URL = 'http://localhost:3000';
  console.log('Testing Subject: "Computer Science" | Topic: "Dijkstra\'s Algorithm"');

  const res = await fetch(`${BASE_URL}/api/lesson`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      subject: 'Computer Science',
      topic: "Dijkstra's Algorithm",
      studentLevel: 'beginner'
    })
  });

  const json = await res.json();
  console.log('API Status:', res.status);
  console.log('Response JSON:', JSON.stringify(json, null, 2));
}

testDijkstra().catch(console.error);
