# ⚡ StudyForge — AI Study Planner Guide

> A Gemini-powered React app that generates personalized, day-by-day study plans for any subject and exam.

---

## 📌 What Is StudyForge?

StudyForge is an AI Study Planner built with **React** and powered by **Google Gemini**. You enter your subject, exam date, daily availability, and knowledge level — and Gemini crafts a complete structured study roadmap with topics, techniques, motivational tips, and adaptive advice.

---

## 🧠 Core Features

| Feature | Description |
|---|---|
| 📅 Day-by-Day Plan | Detailed study schedule from today to exam day |
| 🎯 Weekly Goals | High-level milestones to hit each week |
| 💡 Adaptive Tips | Smart suggestions if you fall behind |
| 📊 Difficulty Tracking | Each day tagged as Easy / Medium / Hard |
| ⏱ Time-Aware | Plans calibrated to your daily hour budget |
| 🔑 Bring Your Own Key | Uses your own Gemini API key (free tier works) |

---

## 🚀 Getting Started

### Step 1 — Get a Free Gemini API Key

1. Visit [https://aistudio.google.com/apikey](https://aistudio.google.com/apikey)
2. Sign in with your Google account
3. Click **Create API Key**
4. Copy the key (starts with `AIzaSy...`)

> 🟢 The free tier is sufficient for generating study plans.

---

### Step 2 — Set Up the React Project

```bash
# Create a new React app
npx create-react-app study-forge
cd study-forge

# Replace src/App.jsx with the provided ai-study-planner.jsx file
# Then start the dev server
npm start
```

Or if you're using Vite (recommended):

```bash
npm create vite@latest study-forge -- --template react
cd study-forge
npm install
npm run dev
```

---

### Step 3 — Use the App

Fill in the form with these details:

| Field | Example |
|---|---|
| **Gemini API Key** | `AIzaSy...` |
| **Subject / Topic** | `Organic Chemistry` |
| **Exam Date** | `2026-05-15` |
| **Daily Study Hours** | `3 hours` |
| **Knowledge Level** | `Beginner / Intermediate / Advanced` |
| **Additional Goals** | `Focus on reactions, target 85%+` |

Click **⚡ Generate My Plan with Gemini** and wait ~5–10 seconds.

---

## 🔮 The Anti-Gravity Prompt (What Gets Sent to Gemini)

This is the core prompt that drives the entire app:

```
You are an intelligent academic study planner. Given the student's details below,
generate a complete day-by-day study plan.

Student Details:
- Subject/Topic: {subject}
- Exam Date: {examDate}
- Daily Study Hours Available: {dailyHours}
- Current Knowledge Level: {level}
- Additional Goals: {goals}

Generate a complete, realistic study plan. For each day include: topic, subtopics,
techniques (flashcards, practice problems, videos, etc.), and a motivational tip.

Respond ONLY with valid JSON in this exact structure:
{
  "overview": "brief 2-sentence overview",
  "weeklyGoals": ["goal1", "goal2", "goal3"],
  "totalDays": <number>,
  "dailyPlan": [
    {
      "day": 1,
      "date": "YYYY-MM-DD",
      "topic": "Topic Name",
      "subtopics": ["subtopic1", "subtopic2"],
      "techniques": ["technique1", "technique2"],
      "duration": "X hours",
      "motivationalTip": "tip here",
      "difficulty": "easy|medium|hard"
    }
  ],
  "adaptiveTips": ["tip1", "tip2", "tip3"]
}
```

### Why This Prompt Works (Anti-Gravity Principles)

| Principle | What It Does |
|---|---|
| **Role anchoring** | `"You are an intelligent academic study planner"` locks Gemini into expert mode |
| **Structured input** | Bullet-formatted student details reduce hallucination |
| **Strict JSON contract** | `"Respond ONLY with valid JSON"` prevents markdown wrapping |
| **Schema enforcement** | Exact field names and types ensure predictable parsing |
| **Constrained creativity** | Techniques and difficulty are guided but not over-restricted |

---

## 🗂 App Structure

```
src/
├── App.jsx                  # Entry point
├── ai-study-planner.jsx     # Main StudyForge component
└── index.css                # Optional global styles
```

### Component Flow

```
Form Input
    │
    ▼
Gemini API Call (gemini-2.0-flash)
    │
    ▼
JSON Response Parsed
    │
    ├── Overview Card
    ├── Stats Bar (days, hours, level)
    ├── Daily Plan (sidebar + detail view)
    ├── Weekly Goals Tab
    └── Adaptive Tips Tab
```

---

## 🛠 API Configuration

The app calls Gemini's REST API directly from the browser:

```js
const res = await fetch(
  `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
  {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.7,      // Balanced creativity
        maxOutputTokens: 8192  // Enough for 30+ day plans
      }
    })
  }
);
```

### Response Parsing

```js
const raw = data.candidates?.[0]?.content?.parts?.[0]?.text || "";
const cleaned = raw.replace(/```json|```/g, "").trim();
const parsed = JSON.parse(cleaned);
```

> The `.replace()` step strips any markdown fences Gemini may accidentally add despite instructions.

---

## 🎨 Design System

| Token | Value |
|---|---|
| Background | `#0a0a0f` (deep navy-black) |
| Card | `#111118` with `#ffffff08` border |
| Accent | `#7c6af7` (electric violet) |
| Easy | `#4ade80` (green) |
| Medium | `#facc15` (amber) |
| Hard | `#f87171` (red) |
| Font | Monospace / system-ui |

---

## 🧩 Customization Tips

**Change the AI model:**
```js
// In the fetch URL, swap the model name:
models/gemini-2.0-flash          // Fast, free
models/gemini-1.5-pro            // More detailed plans
```

**Add more study techniques:**
Edit the prompt to include specific technique types:
```
Focus on active recall, spaced repetition, and Feynman technique only.
```

**Export to PDF:**
Wrap the result view in a `<div id="plan-export">` and use `window.print()` with print-specific CSS.

**Add progress tracking:**
Use `localStorage` to save which days are marked complete:
```js
localStorage.setItem("completed_days", JSON.stringify([1, 2, 3]));
```

---

## ⚠️ Common Issues

| Problem | Fix |
|---|---|
| `JSON.parse` fails | Gemini added markdown — the `.replace()` handles this, but try lowering `temperature` to `0.3` |
| API key error | Make sure the key has Generative Language API enabled in Google Cloud Console |
| Plan too short | Increase `maxOutputTokens` to `16384` |
| Exam date in past | App validates this — pick a future date |
| CORS error | Use a backend proxy or Vite dev server (avoids CORS in dev) |

---

## 📋 Checklist Before First Use

- [ ] Gemini API key created at aistudio.google.com
- [ ] React project initialized
- [ ] `ai-study-planner.jsx` placed in `src/`
- [ ] App running on `localhost:3000` or `localhost:5173`
- [ ] Subject, exam date, and API key filled in the form

---

## 📄 License

MIT — free to use, modify, and build on.

---

*Built with React + Google Gemini · StudyForge v1.0*