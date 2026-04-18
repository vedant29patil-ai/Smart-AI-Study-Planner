import { useState, useEffect, useCallback, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useStudy } from "@/context/StudyContext";
import { Play, Pause, RotateCcw, SkipForward, Coffee, Brain, Flame, Volume2, VolumeX } from "lucide-react";

const MODES = {
  work: { label: "Focus Time", icon: Brain, color: "text-violet-400", bg: "from-violet-600 to-purple-700" },
  break: { label: "Short Break", icon: Coffee, color: "text-emerald-400", bg: "from-emerald-600 to-green-700" },
  longBreak: { label: "Long Break", icon: Coffee, color: "text-cyan-400", bg: "from-cyan-600 to-blue-700" },
};

export default function TimerPage() {
  const { settings, addStudyMinutes, addPomodoroSession } = useStudy();
  const [mode, setMode] = useState("work");
  const [timeLeft, setTimeLeft] = useState(settings.pomodoroWork * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [sessions, setSessions] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const intervalRef = useRef(null);

  const getModeDuration = useCallback((m) => {
    switch (m) {
      case "work": return settings.pomodoroWork * 60;
      case "break": return settings.pomodoroBreak * 60;
      case "longBreak": return settings.pomodoroLongBreak * 60;
      default: return settings.pomodoroWork * 60;
    }
  }, [settings]);

  const playSound = useCallback(() => {
    if (!soundEnabled) return;
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain); gain.connect(ctx.destination);
      osc.frequency.value = 800; osc.type = "sine"; gain.gain.value = 0.3;
      osc.start();
      setTimeout(() => { osc.stop(); ctx.close(); }, 300);
    } catch (e) {}
  }, [soundEnabled]);

  const switchMode = useCallback((newMode) => {
    setMode(newMode);
    setTimeLeft(getModeDuration(newMode));
    setIsRunning(false);
  }, [getModeDuration]);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(intervalRef.current);
            playSound();
            if (mode === "work") {
              addStudyMinutes(settings.pomodoroWork);
              addPomodoroSession();
              const ns = sessions + 1;
              setSessions(ns);
              setTimeout(() => switchMode(ns % 4 === 0 ? "longBreak" : "break"), 500);
            } else {
              setTimeout(() => switchMode("work"), 500);
            }
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else { clearInterval(intervalRef.current); }
    return () => clearInterval(intervalRef.current);
  }, [isRunning, mode, sessions, settings, playSound, switchMode, addStudyMinutes, addPomodoroSession]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const totalDuration = getModeDuration(mode);
  const progressPercent = ((totalDuration - timeLeft) / totalDuration) * 100;
  const currentMode = MODES[mode];
  const radius = 140;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (progressPercent / 100) * circumference;

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold">Study <span className="gradient-text">Timer</span></h1>
        <p className="text-muted-foreground">Stay focused with Pomodoro</p>
      </div>

      <div className="flex justify-center gap-2">
        {Object.entries(MODES).map(([key, { label, icon: Icon, color }]) => (
          <Button key={key} variant={mode === key ? "secondary" : "ghost"} onClick={() => switchMode(key)}
            className={`gap-2 ${mode === key ? `${color} bg-primary/10` : "text-muted-foreground"}`} id={`timer-mode-${key}`}>
            <Icon className="w-4 h-4" />{label}
          </Button>
        ))}
      </div>

      <Card>
        <CardContent className="p-8 sm:p-12">
          <div className="flex flex-col items-center space-y-8">
            <div className="relative w-72 h-72 sm:w-80 sm:h-80">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 320 320">
                <circle cx="160" cy="160" r={radius} fill="none" stroke="hsl(var(--muted))" strokeWidth="8" />
                <circle cx="160" cy="160" r={radius} fill="none" stroke="url(#timerGrad)" strokeWidth="8"
                  strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={dashOffset}
                  className="transition-all duration-1000 ease-linear" />
                <defs><linearGradient id="timerGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#8b5cf6" /><stop offset="100%" stopColor="#06b6d4" />
                </linearGradient></defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className={`text-sm font-medium ${currentMode.color} mb-2`}>{currentMode.label}</span>
                <span className="text-6xl sm:text-7xl font-black tabular-nums tracking-tight">
                  {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
                </span>
                <span className="text-sm text-muted-foreground mt-2">Session #{sessions + 1}</span>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Button variant="outline" size="icon" onClick={() => { setIsRunning(false); setTimeLeft(getModeDuration(mode)); }}
                className="w-12 h-12 rounded-full" id="timer-reset"><RotateCcw className="w-5 h-5" /></Button>
              <Button onClick={() => setIsRunning(!isRunning)}
                className={`w-16 h-16 rounded-full bg-gradient-to-r ${currentMode.bg} shadow-xl hover:scale-105 transition-transform`}
                id="timer-toggle">
                {isRunning ? <Pause className="w-7 h-7" /> : <Play className="w-7 h-7 ml-1" />}
              </Button>
              <Button variant="outline" size="icon" onClick={() => switchMode(mode === "work" ? "break" : "work")}
                className="w-12 h-12 rounded-full" id="timer-skip"><SkipForward className="w-5 h-5" /></Button>
            </div>

            <Button variant="ghost" size="sm" onClick={() => setSoundEnabled(!soundEnabled)} className="gap-2 text-muted-foreground">
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              Sound {soundEnabled ? "On" : "Off"}
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-3 gap-4">
        {[
          { icon: Flame, color: "text-amber-400", val: sessions, label: "Sessions Today" },
          { icon: Brain, color: "text-violet-400", val: sessions * settings.pomodoroWork, label: "Minutes Focused" },
          { icon: Coffee, color: "text-emerald-400", val: Math.floor(sessions / 4), label: "Long Breaks" },
        ].map(({ icon: Icon, color, val, label }) => (
          <Card key={label}><CardContent className="p-4 text-center">
            <Icon className={`w-5 h-5 mx-auto ${color} mb-2`} />
            <p className="text-2xl font-bold">{val}</p>
            <p className="text-xs text-muted-foreground">{label}</p>
          </CardContent></Card>
        ))}
      </div>

      <Card className="bg-violet-500/5 border-violet-500/20">
        <CardContent className="p-4">
          <p className="text-sm text-violet-300">
            💡 <strong>Tip:</strong> Eliminate distractions during focus sessions. Put your phone away and close unnecessary tabs.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
