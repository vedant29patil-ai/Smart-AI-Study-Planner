import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useTheme } from "@/context/ThemeContext";
import { useStudy } from "@/context/StudyContext";
import { Settings, Moon, Sun, Clock, Timer, BarChart3, BookOpen, Flame, Brain } from "lucide-react";

export default function SettingsPage() {
  const { theme, toggleTheme } = useTheme();
  const { settings, updateSettings, stats } = useStudy();

  const totalHours = Math.floor(stats.totalStudyMinutes / 60);
  const totalMinutes = stats.totalStudyMinutes % 60;

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 space-y-8">
      <div>
        <h1 className="text-3xl font-bold flex items-center gap-3">
          <Settings className="w-7 h-7 text-violet-400" /> Settings
        </h1>
        <p className="text-muted-foreground mt-1">Customize your study experience.</p>
      </div>

      {/* Appearance */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Appearance</CardTitle>
          <CardDescription>Customize how the app looks.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {theme === "dark" ? <Moon className="w-5 h-5 text-violet-400" /> : <Sun className="w-5 h-5 text-amber-400" />}
              <div>
                <Label className="text-base">Dark Mode</Label>
                <p className="text-sm text-muted-foreground">Toggle dark/light theme</p>
              </div>
            </div>
            <Switch checked={theme === "dark"} onCheckedChange={toggleTheme} id="dark-mode-toggle" />
          </div>
        </CardContent>
      </Card>

      {/* Study Preferences */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Study Preferences</CardTitle>
          <CardDescription>Configure default study settings.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-cyan-400" />
              <div>
                <Label className="text-base">Default Study Hours</Label>
                <p className="text-sm text-muted-foreground">Hours per day for new plans</p>
              </div>
            </div>
            <Select value={settings.defaultStudyHours.toString()} onValueChange={(v) => updateSettings({ defaultStudyHours: parseInt(v) })}>
              <SelectTrigger className="w-32" id="default-hours"><SelectValue /></SelectTrigger>
              <SelectContent>
                {[1,2,3,4,5,6,7,8].map((h) => (
                  <SelectItem key={h} value={h.toString()}>{h} hour{h > 1 ? "s" : ""}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Timer className="w-5 h-5 text-violet-400" />
              <div>
                <Label className="text-base">Pomodoro Focus Time</Label>
                <p className="text-sm text-muted-foreground">Minutes per focus session</p>
              </div>
            </div>
            <Select value={settings.pomodoroWork.toString()} onValueChange={(v) => updateSettings({ pomodoroWork: parseInt(v) })}>
              <SelectTrigger className="w-32" id="pomodoro-work"><SelectValue /></SelectTrigger>
              <SelectContent>
                {[15,20,25,30,35,40,45,50].map((m) => (
                  <SelectItem key={m} value={m.toString()}>{m} min</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Timer className="w-5 h-5 text-emerald-400" />
              <div>
                <Label className="text-base">Short Break</Label>
                <p className="text-sm text-muted-foreground">Minutes per short break</p>
              </div>
            </div>
            <Select value={settings.pomodoroBreak.toString()} onValueChange={(v) => updateSettings({ pomodoroBreak: parseInt(v) })}>
              <SelectTrigger className="w-32" id="pomodoro-break"><SelectValue /></SelectTrigger>
              <SelectContent>
                {[3,5,7,10].map((m) => (
                  <SelectItem key={m} value={m.toString()}>{m} min</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Timer className="w-5 h-5 text-amber-400" />
              <div>
                <Label className="text-base">Long Break</Label>
                <p className="text-sm text-muted-foreground">After every 4 sessions</p>
              </div>
            </div>
            <Select value={settings.pomodoroLongBreak.toString()} onValueChange={(v) => updateSettings({ pomodoroLongBreak: parseInt(v) })}>
              <SelectTrigger className="w-32" id="pomodoro-long-break"><SelectValue /></SelectTrigger>
              <SelectContent>
                {[10,15,20,25,30].map((m) => (
                  <SelectItem key={m} value={m.toString()}>{m} min</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Statistics */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-violet-400" /> Your Statistics
          </CardTitle>
          <CardDescription>Your all-time study stats.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { icon: BookOpen, color: "text-violet-400", val: stats.plansCreated, label: "Plans Created" },
              { icon: Brain, color: "text-cyan-400", val: `${totalHours}h ${totalMinutes}m`, label: "Total Study Time" },
              { icon: Flame, color: "text-amber-400", val: stats.pomodoroSessions, label: "Pomodoro Sessions" },
            ].map(({ icon: Icon, color, val, label }) => (
              <div key={label} className="text-center p-4 rounded-xl bg-muted/50">
                <Icon className={`w-6 h-6 mx-auto ${color} mb-2`} />
                <p className="text-2xl font-bold">{val}</p>
                <p className="text-xs text-muted-foreground">{label}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
