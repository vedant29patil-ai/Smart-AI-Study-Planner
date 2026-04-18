import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { useStudy } from "@/context/StudyContext";
import { generateStudyPlan } from "@/lib/api";
import {
  Sparkles,
  BookOpen,
  Calendar,
  Clock,
  Target,
  Loader2,
  Brain,
  ChevronRight,
  ChevronLeft,
  Check,
} from "lucide-react";

const steps = [
  { label: "Subject", icon: BookOpen },
  { label: "Schedule", icon: Calendar },
  { label: "Topics", icon: Target },
];

export default function CreatePlanPage() {
  const navigate = useNavigate();
  const { addPlan } = useStudy();

  const [currentStep, setCurrentStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    subject: "",
    examDate: "",
    difficulty: "medium",
    hoursPerDay: "4",
    topics: "",
  });

  const updateField = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const canProceed = () => {
    switch (currentStep) {
      case 0:
        return formData.subject.trim() !== "" && formData.examDate !== "";
      case 1:
        return formData.difficulty !== "" && formData.hoursPerDay !== "";
      case 2:
        return formData.topics.trim() !== "";
      default:
        return false;
    }
  };

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const plan = await generateStudyPlan({
        subject: formData.subject,
        examDate: formData.examDate,
        difficulty: formData.difficulty,
        hoursPerDay: parseInt(formData.hoursPerDay),
        topics: formData.topics,
      });

      const planId = addPlan(plan);
      navigate(`/plan/${planId}`);
    } catch (error) {
      console.error("Failed to generate plan:", error);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 space-y-8">
        <div className="text-center space-y-4">
          <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center animate-pulse-glow">
            <Brain className="w-10 h-10 text-white animate-bounce" />
          </div>
          <h2 className="text-2xl font-bold">Generating Your Study Plan...</h2>
          <p className="text-muted-foreground">
            Our AI is creating a personalized schedule for{" "}
            <span className="text-violet-400 font-medium">
              {formData.subject}
            </span>
          </p>
        </div>
        <div className="space-y-4">
          <Skeleton className="h-20 w-full rounded-xl" />
          <Skeleton className="h-20 w-full rounded-xl" />
          <Skeleton className="h-20 w-3/4 rounded-xl" />
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold">
          Create <span className="gradient-text">Study Plan</span>
        </h1>
        <p className="text-muted-foreground">
          Fill in your details and let AI do the rest.
        </p>
      </div>

      {/* Step Indicator */}
      <div className="flex items-center justify-center gap-2">
        {steps.map(({ label, icon: Icon }, i) => (
          <div key={label} className="flex items-center gap-2">
            <button
              onClick={() => i < currentStep && setCurrentStep(i)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                i === currentStep
                  ? "bg-primary text-primary-foreground shadow-lg shadow-violet-500/20"
                  : i < currentStep
                  ? "bg-emerald-500/20 text-emerald-400"
                  : "bg-muted text-muted-foreground"
              }`}
            >
              {i < currentStep ? (
                <Check className="w-4 h-4" />
              ) : (
                <Icon className="w-4 h-4" />
              )}
              <span className="hidden sm:inline">{label}</span>
            </button>
            {i < steps.length - 1 && (
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            )}
          </div>
        ))}
      </div>

      {/* Form Card */}
      <Card className="overflow-hidden border-border/50 shadow-xl shadow-violet-500/5">
        {/* Step 0: Subject */}
        {currentStep === 0 && (
          <>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-violet-400" />
                Subject Details
              </CardTitle>
              <CardDescription>
                What are you studying for?
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6 animate-fade-in">
              <div className="space-y-2">
                <Label htmlFor="subject">Subject Name</Label>
                <Input
                  id="subject"
                  placeholder="e.g. Data Structures, Organic Chemistry..."
                  value={formData.subject}
                  onChange={(e) => updateField("subject", e.target.value)}
                  className="h-12"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="examDate">Exam Date</Label>
                <Input
                  id="examDate"
                  type="date"
                  value={formData.examDate}
                  onChange={(e) => updateField("examDate", e.target.value)}
                  min={new Date().toISOString().split("T")[0]}
                  className="h-12"
                />
              </div>
            </CardContent>
          </>
        )}

        {/* Step 1: Schedule */}
        {currentStep === 1 && (
          <>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-cyan-400" />
                Study Schedule
              </CardTitle>
              <CardDescription>
                How much time can you dedicate?
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6 animate-fade-in">
              <div className="space-y-2">
                <Label>Difficulty Level</Label>
                <Select
                  value={formData.difficulty}
                  onValueChange={(v) => updateField("difficulty", v)}
                >
                  <SelectTrigger className="h-12" id="difficulty-select">
                    <SelectValue placeholder="Select difficulty" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="easy">🟢 Easy — Review & Refresh</SelectItem>
                    <SelectItem value="medium">🟡 Medium — Balanced Study</SelectItem>
                    <SelectItem value="hard">🔴 Hard — Deep Learning</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Hours Available Per Day</Label>
                <Select
                  value={formData.hoursPerDay}
                  onValueChange={(v) => updateField("hoursPerDay", v)}
                >
                  <SelectTrigger className="h-12" id="hours-select">
                    <SelectValue placeholder="Select hours" />
                  </SelectTrigger>
                  <SelectContent>
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((h) => (
                      <SelectItem key={h} value={h.toString()}>
                        {h} hour{h > 1 ? "s" : ""} per day
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </>
        )}

        {/* Step 2: Topics */}
        {currentStep === 2 && (
          <>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="w-5 h-5 text-emerald-400" />
                Topics to Cover
              </CardTitle>
              <CardDescription>
                List the topics you need to study (comma-separated).
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6 animate-fade-in">
              <div className="space-y-2">
                <Label htmlFor="topics">Topics</Label>
                <Textarea
                  id="topics"
                  placeholder="e.g. Arrays, Linked Lists, Trees, Graphs, Sorting Algorithms, Dynamic Programming..."
                  value={formData.topics}
                  onChange={(e) => updateField("topics", e.target.value)}
                  className="min-h-[160px]"
                />
                <p className="text-xs text-muted-foreground">
                  Separate each topic with a comma. The AI will distribute these
                  across your study days.
                </p>
              </div>

              {/* Summary preview */}
              <Card className="bg-muted/50 border-dashed">
                <CardContent className="p-4 space-y-2">
                  <p className="text-sm font-medium">Plan Summary:</p>
                  <div className="grid grid-cols-2 gap-2 text-sm text-muted-foreground">
                    <span>📚 {formData.subject}</span>
                    <span>
                      📅 {formData.examDate ? new Date(formData.examDate).toLocaleDateString() : "—"}
                    </span>
                    <span>⚡ {formData.difficulty} difficulty</span>
                    <span>⏰ {formData.hoursPerDay}h/day</span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {formData.topics.split(",").filter((t) => t.trim()).length}{" "}
                    topics to cover
                  </p>
                </CardContent>
              </Card>
            </CardContent>
          </>
        )}

        {/* Navigation */}
        <div className="flex items-center justify-between p-6 pt-0">
          <Button
            variant="ghost"
            onClick={() => setCurrentStep((s) => s - 1)}
            disabled={currentStep === 0}
            className="gap-1"
          >
            <ChevronLeft className="w-4 h-4" />
            Back
          </Button>

          {currentStep < 2 ? (
            <Button
              onClick={() => setCurrentStep((s) => s + 1)}
              disabled={!canProceed()}
              className="gap-1 bg-gradient-to-r from-violet-600 to-cyan-600"
              id="next-step"
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </Button>
          ) : (
            <Button
              onClick={handleGenerate}
              disabled={!canProceed()}
              className="gap-2 bg-gradient-to-r from-violet-600 to-cyan-600 shadow-lg shadow-violet-500/20"
              id="generate-plan"
            >
              <Sparkles className="w-4 h-4" />
              Generate with AI
            </Button>
          )}
        </div>
      </Card>
    </div>
  );
}
