import { createContext, useContext, useState, useEffect } from "react";

const StudyContext = createContext();

const STORAGE_KEY = "study-planner-data";

const defaultData = {
  plans: [],
  completedTopics: {},
  settings: {
    defaultStudyHours: 4,
    pomodoroWork: 25,
    pomodoroBreak: 5,
    pomodoroLongBreak: 15,
  },
  stats: {
    totalStudyMinutes: 0,
    pomodoroSessions: 0,
    plansCreated: 0,
  },
};

export function StudyProvider({ children }) {
  const [data, setData] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? { ...defaultData, ...JSON.parse(stored) } : defaultData;
    } catch {
      return defaultData;
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data]);

  const addPlan = (plan) => {
    const newPlan = {
      ...plan,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    setData((prev) => ({
      ...prev,
      plans: [newPlan, ...prev.plans],
      stats: { ...prev.stats, plansCreated: prev.stats.plansCreated + 1 },
    }));
    return newPlan.id;
  };

  const deletePlan = (planId) => {
    setData((prev) => ({
      ...prev,
      plans: prev.plans.filter((p) => p.id !== planId),
    }));
  };

  const toggleTopic = (planId, dayIndex, topicIndex) => {
    const key = `${planId}-${dayIndex}-${topicIndex}`;
    setData((prev) => ({
      ...prev,
      completedTopics: {
        ...prev.completedTopics,
        [key]: !prev.completedTopics[key],
      },
    }));
  };

  const isTopicCompleted = (planId, dayIndex, topicIndex) => {
    return !!data.completedTopics[`${planId}-${dayIndex}-${topicIndex}`];
  };

  const getPlanProgress = (planId) => {
    const plan = data.plans.find((p) => p.id === planId);
    if (!plan || !plan.schedule) return 0;
    let total = 0;
    let completed = 0;
    plan.schedule.forEach((day, dayIndex) => {
      day.topics.forEach((_, topicIndex) => {
        total++;
        if (isTopicCompleted(planId, dayIndex, topicIndex)) completed++;
      });
    });
    return total === 0 ? 0 : Math.round((completed / total) * 100);
  };

  const updateSettings = (newSettings) => {
    setData((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...newSettings },
    }));
  };

  const addStudyMinutes = (minutes) => {
    setData((prev) => ({
      ...prev,
      stats: {
        ...prev.stats,
        totalStudyMinutes: prev.stats.totalStudyMinutes + minutes,
      },
    }));
  };

  const addPomodoroSession = () => {
    setData((prev) => ({
      ...prev,
      stats: {
        ...prev.stats,
        pomodoroSessions: prev.stats.pomodoroSessions + 1,
      },
    }));
  };

  return (
    <StudyContext.Provider
      value={{
        plans: data.plans,
        settings: data.settings,
        stats: data.stats,
        completedTopics: data.completedTopics,
        addPlan,
        deletePlan,
        toggleTopic,
        isTopicCompleted,
        getPlanProgress,
        updateSettings,
        addStudyMinutes,
        addPomodoroSession,
      }}
    >
      {children}
    </StudyContext.Provider>
  );
}

export function useStudy() {
  const context = useContext(StudyContext);
  if (!context) throw new Error("useStudy must be used within StudyProvider");
  return context;
}
