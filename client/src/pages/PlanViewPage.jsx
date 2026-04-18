import { useParams, Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useStudy } from "@/context/StudyContext";
import {
  ArrowLeft,
  Calendar,
  Clock,
  Target,
  CheckCircle2,
  Circle,
  Lightbulb,
  BookOpen,
  Sparkles,
  Timer,
} from "lucide-react";

export default function PlanViewPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { plans, toggleTopic, isTopicCompleted, getPlanProgress } = useStudy();

  const plan = plans.find((p) => p.id === id);

  if (!plan) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center space-y-4">
        <div className="w-20 h-20 mx-auto rounded-full bg-muted flex items-center justify-center">
          <BookOpen className="w-10 h-10 text-muted-foreground" />
        </div>
        <h2 className="text-2xl font-bold">Plan Not Found</h2>
        <p className="text-muted-foreground">
          This study plan doesn't exist or has been deleted.
        </p>
        <Link to="/dashboard">
          <Button className="gap-2 mt-4">
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Button>
        </Link>
      </div>
    );
  }

  const progress = getPlanProgress(plan.id);
  const daysLeft = Math.max(
    0,
    Math.ceil((new Date(plan.examDate) - new Date()) / (1000 * 60 * 60 * 24))
  );

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      {/* Back button */}
      <Button
        variant="ghost"
        className="gap-2 text-muted-foreground"
        onClick={() => navigate("/dashboard")}
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Dashboard
      </Button>

      {/* Plan Header */}
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-3">
              {plan.subject}
              <Sparkles className="w-6 h-6 text-violet-400" />
            </h1>
            <p className="text-muted-foreground mt-1">{plan.summary}</p>
          </div>
          <Badge
            variant={
              daysLeft <= 3
                ? "destructive"
                : daysLeft <= 7
                ? "warning"
                : "success"
            }
            className="text-sm px-3 py-1 self-start"
          >
            {daysLeft === 0 ? "Exam Today!" : `${daysLeft} days until exam`}
          </Badge>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            {
              label: "Total Days",
              value: plan.totalDays,
              icon: Calendar,
              color: "text-violet-400",
            },
            {
              label: "Hours/Day",
              value: `${plan.hoursPerDay}h`,
              icon: Clock,
              color: "text-cyan-400",
            },
            {
              label: "Difficulty",
              value: plan.difficulty,
              icon: Target,
              color: "text-amber-400",
            },
            {
              label: "Progress",
              value: `${progress}%`,
              icon: CheckCircle2,
              color: "text-emerald-400",
            },
          ].map(({ label, value, icon: Icon, color }) => (
            <Card key={label} className="bg-card/50">
              <CardContent className="p-4 flex items-center gap-3">
                <Icon className={`w-5 h-5 ${color}`} />
                <div>
                  <p className="text-xs text-muted-foreground">{label}</p>
                  <p className="font-semibold capitalize">{value}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Progress bar */}
        <div>
          <div className="flex items-center justify-between text-sm mb-2">
            <span className="text-muted-foreground">Overall Progress</span>
            <span className="font-medium">{progress}%</span>
          </div>
          <Progress value={progress} className="h-4" />
        </div>
      </div>

      <Separator />

      {/* Quick Actions */}
      <div className="flex gap-3">
        <Link to="/timer">
          <Button variant="outline" className="gap-2">
            <Timer className="w-4 h-4" />
            Start Study Timer
          </Button>
        </Link>
      </div>

      {/* Schedule */}
      <div>
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <Calendar className="w-5 h-5 text-violet-400" />
          Day-by-Day Schedule
        </h2>

        <Accordion type="multiple" className="space-y-3">
          {plan.schedule &&
            plan.schedule.map((day, dayIndex) => {
              const dayCompleted = day.topics.every((_, topicIndex) =>
                isTopicCompleted(plan.id, dayIndex, topicIndex)
              );

              return (
                <AccordionItem
                  key={dayIndex}
                  value={`day-${dayIndex}`}
                  className={`rounded-xl border px-4 transition-all duration-300 ${
                    dayCompleted
                      ? "bg-emerald-500/5 border-emerald-500/20"
                      : "bg-card/50 border-border/50"
                  }`}
                >
                  <AccordionTrigger className="hover:no-underline py-4">
                    <div className="flex items-center gap-3 text-left">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold ${
                          dayCompleted
                            ? "bg-emerald-500/20 text-emerald-400"
                            : "bg-primary/10 text-primary"
                        }`}
                      >
                        {dayCompleted ? (
                          <CheckCircle2 className="w-5 h-5" />
                        ) : (
                          day.day
                        )}
                      </div>
                      <div>
                        <p className="font-semibold">
                          Day {day.day} — {day.dayName}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {day.date} • {day.totalHours}h planned •{" "}
                          {day.topics.length} topic
                          {day.topics.length > 1 ? "s" : ""}
                        </p>
                      </div>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-3 pb-2">
                      {day.topics.map((topic, topicIndex) => {
                        const completed = isTopicCompleted(
                          plan.id,
                          dayIndex,
                          topicIndex
                        );

                        return (
                          <div
                            key={topicIndex}
                            className={`rounded-lg p-4 border transition-all duration-200 ${
                              completed
                                ? "bg-emerald-500/5 border-emerald-500/20"
                                : "bg-background/50 border-border/50 hover:border-violet-500/30"
                            }`}
                          >
                            <div className="flex items-start gap-3">
                              <button
                                onClick={() =>
                                  toggleTopic(plan.id, dayIndex, topicIndex)
                                }
                                className="mt-0.5 transition-all duration-200 hover:scale-110"
                                id={`topic-${dayIndex}-${topicIndex}`}
                              >
                                {completed ? (
                                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                                ) : (
                                  <Circle className="w-5 h-5 text-muted-foreground hover:text-violet-400" />
                                )}
                              </button>
                              <div className="flex-1 space-y-1">
                                <p
                                  className={`font-medium ${
                                    completed
                                      ? "line-through text-muted-foreground"
                                      : ""
                                  }`}
                                >
                                  {topic.name}
                                </p>
                                <p className="text-sm text-muted-foreground">
                                  {topic.activity}
                                </p>
                                <div className="flex items-center gap-4 text-xs text-muted-foreground mt-2">
                                  <span className="flex items-center gap-1">
                                    <Clock className="w-3 h-3" />
                                    {topic.hours}h
                                  </span>
                                  <span className="flex items-center gap-1">
                                    <BookOpen className="w-3 h-3" />
                                    {topic.resources}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}

                      {/* Daily tip */}
                      {day.tip && (
                        <div className="flex items-start gap-2 p-3 rounded-lg bg-amber-500/5 border border-amber-500/20">
                          <Lightbulb className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                          <p className="text-sm text-amber-400/80">{day.tip}</p>
                        </div>
                      )}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              );
            })}
        </Accordion>
      </div>
    </div>
  );
}
