import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Sparkles,
  Brain,
  Clock,
  BarChart3,
  ArrowRight,
  Zap,
  Target,
  BookOpen,
  GraduationCap,
  Star,
} from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI-Powered Plans",
    description:
      "Our AI analyzes your subjects, deadlines, and learning style to create the perfect study schedule.",
    gradient: "from-violet-500 to-purple-600",
  },
  {
    icon: BarChart3,
    title: "Track Progress",
    description:
      "Monitor your study progress with visual charts and completion tracking for every topic.",
    gradient: "from-cyan-500 to-blue-600",
  },
  {
    icon: Clock,
    title: "Pomodoro Timer",
    description:
      "Built-in focus timer with the proven Pomodoro technique to maximize your study efficiency.",
    gradient: "from-amber-500 to-orange-600",
  },
  {
    icon: Target,
    title: "Smart Scheduling",
    description:
      "Dynamic day-by-day breakdown with personalized tips, activities, and resource suggestions.",
    gradient: "from-emerald-500 to-green-600",
  },
];

const stats = [
  { label: "Study Plans Created", value: "10,000+", icon: BookOpen },
  { label: "Hours Optimized", value: "50,000+", icon: Clock },
  { label: "Happy Students", value: "5,000+", icon: GraduationCap },
  { label: "Avg. Grade Boost", value: "+15%", icon: Star },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0 animated-gradient-bg" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 lg:py-40">
          <div className="text-center space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-sm font-medium animate-fade-in">
              <Sparkles className="w-4 h-4" />
              Powered by AI
              <Zap className="w-4 h-4" />
            </div>

            {/* Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black tracking-tight animate-fade-in stagger-1">
              <span className="text-foreground">Study Smarter with</span>
              <br />
              <span className="gradient-text">AI-Powered Plans</span>
            </h1>

            {/* Subheading */}
            <p className="max-w-2xl mx-auto text-lg sm:text-xl text-muted-foreground animate-fade-in stagger-2">
              Tell us your subjects & deadlines. Our AI creates a personalized,
              day-by-day study schedule designed to help you ace your exams.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row justify-center gap-4 animate-fade-in stagger-3">
              <Link to="/create">
                <Button
                  size="xl"
                  className="gap-2 bg-gradient-to-r from-violet-600 to-cyan-600 hover:from-violet-500 hover:to-cyan-500 shadow-xl shadow-violet-500/20 hover:shadow-violet-500/40 transition-all duration-300 text-base font-semibold"
                  id="hero-get-started"
                >
                  Get Started Free
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link to="/dashboard">
                <Button
                  size="xl"
                  variant="outline"
                  className="gap-2 border-violet-500/30 hover:bg-violet-500/10 text-base"
                  id="hero-view-dashboard"
                >
                  View Dashboard
                </Button>
              </Link>
            </div>

            {/* Stats bar */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto pt-12 animate-fade-in stagger-4">
              {stats.map(({ label, value, icon: Icon }) => (
                <div
                  key={label}
                  className="text-center space-y-1 p-4 rounded-xl bg-white/5 border border-white/10"
                >
                  <Icon className="w-5 h-5 mx-auto text-violet-400 mb-2" />
                  <div className="text-2xl font-bold text-foreground">
                    {value}
                  </div>
                  <div className="text-xs text-muted-foreground">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold">
              Everything You Need to{" "}
              <span className="gradient-text">Succeed</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              A complete study management toolkit powered by artificial
              intelligence.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map(({ icon: Icon, title, description, gradient }, i) => (
              <Card
                key={title}
                className="group relative overflow-hidden hover:shadow-xl hover:shadow-violet-500/5 hover:-translate-y-1 transition-all duration-300 bg-card/50 border-border/50"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <CardContent className="p-6 space-y-4">
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold">{title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {description}
                  </p>
                </CardContent>
                {/* Hover glow */}
                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-violet-500/0 to-cyan-500/0 group-hover:from-violet-500/5 group-hover:to-cyan-500/5 transition-all duration-300" />
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-5xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold">
              How It <span className="gradient-text">Works</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              Three simple steps to your perfect study plan.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Enter Your Details",
                desc: "Tell us your subject, exam date, available study hours, and topics to cover.",
                icon: "📝",
              },
              {
                step: "02",
                title: "AI Generates Your Plan",
                desc: "Our AI creates a personalized, optimized day-by-day study schedule just for you.",
                icon: "🤖",
              },
              {
                step: "03",
                title: "Study & Track Progress",
                desc: "Follow your plan, use the focus timer, and watch your progress grow.",
                icon: "🚀",
              },
            ].map(({ step, title, desc, icon }, i) => (
              <div key={step} className="relative text-center space-y-4">
                <div className="text-5xl mb-2">{icon}</div>
                <div className="text-xs font-bold text-violet-400 tracking-widest uppercase">
                  Step {step}
                </div>
                <h3 className="text-xl font-semibold">{title}</h3>
                <p className="text-muted-foreground text-sm">{desc}</p>
                {i < 2 && (
                  <ArrowRight className="hidden md:block absolute top-8 -right-4 w-6 h-6 text-muted-foreground/30" />
                )}
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/create">
              <Button
                size="xl"
                className="gap-2 bg-gradient-to-r from-violet-600 to-cyan-600 hover:from-violet-500 hover:to-cyan-500 shadow-xl shadow-violet-500/20 text-base font-semibold"
                id="how-it-works-cta"
              >
                Create Your Study Plan
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t bg-background">
        <div className="max-w-7xl mx-auto text-center space-y-4">
          <div className="flex items-center justify-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center">
              <BookOpen className="w-4 h-4 text-white" />
            </div>
            <span className="text-lg font-bold gradient-text">StudyAI</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © 2026 StudyAI. Built with ❤️ for students everywhere.
          </p>
        </div>
      </footer>
    </div>
  );
}
