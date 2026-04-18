import { Link } from "react-router-dom";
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
import { useStudy } from "@/context/StudyContext";
import {
  PlusCircle,
  BookOpen,
  Clock,
  Target,
  TrendingUp,
  Calendar,
  Timer,
  Trash2,
  ArrowRight,
  Sparkles,
  BarChart3,
} from "lucide-react";

export default function DashboardPage() {
  const { plans, stats, getPlanProgress, deletePlan } = useStudy();

  const totalHours = Math.floor(stats.totalStudyMinutes / 60);
  const totalMinutes = stats.totalStudyMinutes % 60;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Welcome back! Here's your study overview.
          </p>
        </div>
        <Link to="/create">
          <Button
            className="gap-2 bg-gradient-to-r from-violet-600 to-cyan-600 hover:from-violet-500 hover:to-cyan-500 shadow-lg shadow-violet-500/20"
            id="dashboard-create-plan"
          >
            <PlusCircle className="w-4 h-4" />
            New Study Plan
          </Button>
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            label: "Active Plans",
            value: plans.length,
            icon: BookOpen,
            gradient: "from-violet-500 to-purple-600",
            bgGlow: "violet",
          },
          {
            label: "Study Time",
            value: `${totalHours}h ${totalMinutes}m`,
            icon: Clock,
            gradient: "from-cyan-500 to-blue-600",
            bgGlow: "cyan",
          },
          {
            label: "Pomodoro Sessions",
            value: stats.pomodoroSessions,
            icon: Timer,
            gradient: "from-amber-500 to-orange-600",
            bgGlow: "amber",
          },
          {
            label: "Plans Created",
            value: stats.plansCreated,
            icon: TrendingUp,
            gradient: "from-emerald-500 to-green-600",
            bgGlow: "emerald",
          },
        ].map(({ label, value, icon: Icon, gradient }) => (
          <Card
            key={label}
            className="relative overflow-hidden hover:shadow-lg transition-all duration-300 group"
          >
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{label}</p>
                  <p className="text-3xl font-bold mt-1">{value}</p>
                </div>
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}
                >
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Separator />

      {/* Study Plans List */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-violet-400" />
            Your Study Plans
          </h2>
        </div>

        {plans.length === 0 ? (
          <Card className="border-dashed">
            <CardContent className="py-16 text-center space-y-4">
              <div className="w-20 h-20 mx-auto rounded-full bg-violet-500/10 flex items-center justify-center">
                <Sparkles className="w-10 h-10 text-violet-400" />
              </div>
              <h3 className="text-lg font-semibold">No study plans yet</h3>
              <p className="text-muted-foreground max-w-sm mx-auto">
                Create your first AI-powered study plan and start acing your
                exams!
              </p>
              <Link to="/create">
                <Button
                  className="gap-2 bg-gradient-to-r from-violet-600 to-cyan-600 mt-4"
                  id="empty-state-create-plan"
                >
                  <PlusCircle className="w-4 h-4" />
                  Create Study Plan
                </Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {plans.map((plan) => {
              const progress = getPlanProgress(plan.id);
              const daysLeft = Math.max(
                0,
                Math.ceil(
                  (new Date(plan.examDate) - new Date()) /
                    (1000 * 60 * 60 * 24)
                )
              );

              return (
                <Card
                  key={plan.id}
                  className="group hover:shadow-lg hover:shadow-violet-500/5 hover:-translate-y-0.5 transition-all duration-300"
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg">
                          {plan.subject}
                        </CardTitle>
                        <CardDescription className="flex items-center gap-1 mt-1">
                          <Calendar className="w-3 h-3" />
                          Exam: {new Date(plan.examDate).toLocaleDateString()}
                        </CardDescription>
                      </div>
                      <Badge
                        variant={
                          daysLeft <= 3 ? "destructive" : daysLeft <= 7 ? "warning" : "success"
                        }
                      >
                        {daysLeft === 0
                          ? "Today!"
                          : `${daysLeft}d left`}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <div className="flex items-center justify-between text-sm mb-2">
                        <span className="text-muted-foreground">Progress</span>
                        <span className="font-medium">{progress}%</span>
                      </div>
                      <Progress value={progress} />
                    </div>

                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Target className="w-3 h-3" />
                        {plan.totalDays} days
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {plan.hoursPerDay}h/day
                      </span>
                    </div>

                    <div className="flex gap-2">
                      <Link to={`/plan/${plan.id}`} className="flex-1">
                        <Button
                          variant="secondary"
                          className="w-full gap-1 text-sm"
                          id={`view-plan-${plan.id}`}
                        >
                          View Plan
                          <ArrowRight className="w-3 h-3" />
                        </Button>
                      </Link>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-muted-foreground hover:text-destructive"
                        onClick={() => deletePlan(plan.id)}
                        id={`delete-plan-${plan.id}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
