import { Routes, Route, useLocation } from "react-router-dom";
import { ThemeProvider } from "@/context/ThemeContext";
import { StudyProvider } from "@/context/StudyContext";
import Navbar from "@/components/layout/Navbar";
import LandingPage from "@/pages/LandingPage";
import DashboardPage from "@/pages/DashboardPage";
import CreatePlanPage from "@/pages/CreatePlanPage";
import PlanViewPage from "@/pages/PlanViewPage";
import TimerPage from "@/pages/TimerPage";
import SettingsPage from "@/pages/SettingsPage";

function AppContent() {
  const { pathname } = useLocation();
  const isLanding = pathname === "/";

  return (
    <div className="min-h-screen bg-background">
      {!isLanding && <Navbar />}
      {isLanding && <Navbar />}
      <main>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/create" element={<CreatePlanPage />} />
          <Route path="/plan/:id" element={<PlanViewPage />} />
          <Route path="/timer" element={<TimerPage />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <StudyProvider>
        <AppContent />
      </StudyProvider>
    </ThemeProvider>
  );
}
