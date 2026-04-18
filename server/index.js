import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Generate study plan with AI
app.post("/api/generate-plan", async (req, res) => {
  try {
    const { subject, examDate, difficulty, hoursPerDay, topics } = req.body;

    if (!subject || !examDate || !topics) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const apiKey = process.env.GEMINI_API_KEY;

    // If no API key, use mock generator
    if (!apiKey || apiKey === "your_api_key_here") {
      console.log("No Gemini API key found, using mock generator");
      const mockPlan = generateMockPlan(subject, examDate, difficulty, hoursPerDay, topics);
      return res.json(mockPlan);
    }

    // Use Gemini AI
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });

    const start = new Date();
    const end = new Date(examDate);
    const totalDays = Math.max(1, Math.ceil((end - start) / (1000 * 60 * 60 * 24)));
    const daysToSchedule = Math.min(totalDays, 30);

    const prompt = `You are a study planner AI. Create a detailed ${daysToSchedule}-day study plan for the subject "${subject}".

Details:
- Exam date: ${examDate}
- Difficulty: ${difficulty}
- Hours available per day: ${hoursPerDay}
- Topics to cover: ${topics}

Return ONLY valid JSON (no markdown, no code blocks) in this exact format:
{
  "subject": "${subject}",
  "examDate": "${examDate}",
  "difficulty": "${difficulty}",
  "totalDays": ${daysToSchedule},
  "hoursPerDay": ${hoursPerDay},
  "summary": "A brief encouraging summary of the plan",
  "schedule": [
    {
      "day": 1,
      "date": "YYYY-MM-DD",
      "dayName": "Monday",
      "totalHours": ${hoursPerDay},
      "topics": [
        {
          "name": "Topic name",
          "hours": 2,
          "activity": "Specific study activity",
          "resources": "Suggested resources"
        }
      ],
      "tip": "A helpful study tip for the day"
    }
  ]
}

Make sure:
- Distribute all topics across the days
- Activities are specific and actionable
- Tips are motivational and practical
- Dates start from today (${start.toISOString().split("T")[0]})
- Each day's topic hours sum to ${hoursPerDay}`;

    const result = await model.generateContent(prompt);
    const response = result.response;
    let text = response.text();

    // Clean up potential markdown formatting
    text = text.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();

    const plan = JSON.parse(text);
    res.json(plan);
  } catch (error) {
    console.error("AI Generation Error:", error.message);

    // Fallback to mock if AI fails
    const { subject, examDate, difficulty, hoursPerDay, topics } = req.body;
    const mockPlan = generateMockPlan(subject, examDate, difficulty, hoursPerDay, topics);
    res.json(mockPlan);
  }
});

// Mock plan generator fallback
function generateMockPlan(subject, examDate, difficulty, hoursPerDay, topics) {
  const topicList = topics.split(",").map((t) => t.trim()).filter(Boolean);
  const start = new Date();
  const end = new Date(examDate);
  const totalDays = Math.max(1, Math.ceil((end - start) / (1000 * 60 * 60 * 24)));
  const daysToSchedule = Math.min(totalDays, 30);

  const activities = [
    "Read textbook chapter and take detailed notes",
    "Watch video lectures and create summaries",
    "Practice problems and solve exercises",
    "Create flashcards and mind maps",
    "Review notes and self-test with practice questions",
    "Solve past exam papers under timed conditions",
    "Teach concepts aloud or discuss with peers",
    "Deep dive into complex theories and proofs",
    "Write concise summary sheets for quick review",
    "Timed practice under simulated exam conditions",
  ];

  const tips = [
    "Start with the most challenging material when your energy is highest.",
    "Take short breaks every 25 minutes to maintain focus.",
    "Review yesterday's material before starting today's topics.",
    "Use active recall — close your notes and explain concepts aloud.",
    "Stay hydrated and keep healthy snacks nearby.",
    "Mix up your study methods to keep things engaging.",
    "Get 7-8 hours of sleep for better memory consolidation.",
    "Teach concepts to solidify your understanding.",
    "Use the Pomodoro technique for maximum productivity.",
    "Focus on understanding concepts, not just memorizing.",
  ];

  const schedule = [];
  for (let i = 0; i < daysToSchedule; i++) {
    const date = new Date(start);
    date.setDate(date.getDate() + i);

    const dayTopics = [];
    const topicsPerDay = Math.max(1, Math.ceil(topicList.length / daysToSchedule));
    const startIdx = (i * topicsPerDay) % topicList.length;

    for (let j = 0; j < topicsPerDay && j < 3; j++) {
      const idx = (startIdx + j) % topicList.length;
      dayTopics.push({
        name: topicList[idx],
        hours: parseFloat((hoursPerDay / Math.min(topicsPerDay, 3)).toFixed(1)),
        activity: activities[(i + j) % activities.length],
        resources: `Study guide and practice problems for ${topicList[idx]}`,
      });
    }

    schedule.push({
      day: i + 1,
      date: date.toISOString().split("T")[0],
      dayName: date.toLocaleDateString("en-US", { weekday: "long" }),
      topics: dayTopics,
      totalHours: hoursPerDay,
      tip: i >= daysToSchedule - 3
        ? "Final stretch! Focus on review and practice exams."
        : tips[i % tips.length],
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

app.listen(PORT, () => {
  console.log(`\n🚀 Study Planner API running at http://localhost:${PORT}`);
  console.log(`📚 Health check: http://localhost:${PORT}/api/health`);

  if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === "your_api_key_here") {
    console.log(`\n⚠️  No Gemini API key found. Using mock plan generator.`);
    console.log(`   Add your key to server/.env to enable AI generation.`);
    console.log(`   Get a free key at: https://aistudio.google.com/\n`);
  } else {
    console.log(`✅ Gemini AI integration active\n`);
  }
});
