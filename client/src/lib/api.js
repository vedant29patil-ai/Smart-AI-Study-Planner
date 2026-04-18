const API_BASE = "/api";

// Mock study plan generator for when no backend is available
function generateMockPlan(subject, examDate, difficulty, hoursPerDay, topics) {
  const topicList = topics
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);

  const start = new Date();
  const end = new Date(examDate);
  const totalDays = Math.max(
    1,
    Math.ceil((end - start) / (1000 * 60 * 60 * 24))
  );
  const daysToSchedule = Math.min(totalDays, 30); // Cap at 30 days

  const schedule = [];
  for (let i = 0; i < daysToSchedule; i++) {
    const date = new Date(start);
    date.setDate(date.getDate() + i);

    const dayTopics = [];
    const topicsPerDay = Math.max(1, Math.ceil(topicList.length / daysToSchedule));
    const startIdx = (i * topicsPerDay) % topicList.length;

    for (let j = 0; j < topicsPerDay && j < 3; j++) {
      const idx = (startIdx + j) % topicList.length;
      const hours = (hoursPerDay / topicsPerDay).toFixed(1);
      dayTopics.push({
        name: topicList[idx],
        hours: parseFloat(hours),
        activity: getActivity(i, j, difficulty),
        resources: getResource(topicList[idx]),
      });
    }

    schedule.push({
      day: i + 1,
      date: date.toISOString().split("T")[0],
      dayName: date.toLocaleDateString("en-US", { weekday: "long" }),
      topics: dayTopics,
      totalHours: hoursPerDay,
      tip: getTip(i, daysToSchedule),
    });
  }

  return {
    subject,
    examDate,
    difficulty,
    totalDays: daysToSchedule,
    hoursPerDay,
    schedule,
    summary: `Your personalized ${daysToSchedule}-day study plan for ${subject} is ready! Focus on ${topicList.length} key topics with ${hoursPerDay} hours of daily study.`,
  };
}

function getActivity(dayIdx, topicIdx, difficulty) {
  const activities = [
    "Read textbook chapter and take notes",
    "Watch video lectures and summarize",
    "Practice problems and exercises",
    "Create flashcards and mind maps",
    "Review and self-test",
    "Solve past exam papers",
    "Group discussion or teach concepts",
    "Deep dive into complex proofs/theories",
    "Write summary sheets",
    "Timed practice under exam conditions",
  ];
  return activities[(dayIdx + topicIdx) % activities.length];
}

function getResource(topic) {
  return `Study guide, lecture notes, and practice problems for ${topic}`;
}

function getTip(dayIdx, totalDays) {
  const tips = [
    "Start with the most challenging material when your energy is highest.",
    "Take short breaks every 25 minutes to maintain focus.",
    "Review yesterday's material before starting today's topics.",
    "Use active recall — close your notes and try to explain concepts aloud.",
    "Stay hydrated and keep healthy snacks nearby.",
    "Mix up your study methods to keep things engaging.",
    "Don't forget to get 7-8 hours of sleep for memory consolidation.",
    "Teach concepts to someone else to deepen your understanding.",
    "Use the Pomodoro technique — 25 min study, 5 min break.",
    "Focus on understanding, not just memorizing.",
  ];

  if (dayIdx >= totalDays - 3) {
    return "Final stretch! Focus on review and practice exams.";
  }
  return tips[dayIdx % tips.length];
}

export async function generateStudyPlan({
  subject,
  examDate,
  difficulty,
  hoursPerDay,
  topics,
}) {
  try {
    const response = await fetch(`${API_BASE}/generate-plan`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ subject, examDate, difficulty, hoursPerDay, topics }),
    });

    if (response.ok) {
      const data = await response.json();
      return data;
    }
    // If the backend fails, fall through to mock
    throw new Error("Backend unavailable");
  } catch (error) {
    console.log("Using mock plan generator (backend not available)");
    // Simulate a short delay
    // await new Promise((resolve) => setTimeout(resolve, 1500));
    // return generateMockPlan(subject, examDate, difficulty, hoursPerDay, topics);
  }
}
