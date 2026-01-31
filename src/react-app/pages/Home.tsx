import { Brain, Cpu, Target, Battery } from 'lucide-react';
import BurnoutMeter from '@/react-app/components/BurnoutMeter';
import ScoreCard from '@/react-app/components/ScoreCard';
import QuickStats from '@/react-app/components/QuickStats';
import AlertBanner from '@/react-app/components/AlertBanner';
import WeeklyTrendChart from '@/react-app/components/WeeklyTrendChart';
import NotificationCenter from '@/react-app/components/NotificationCenter';
import QuickActions from '@/react-app/components/QuickActions';
import { useBurnout } from '@/react-app/contexts/BurnoutContext';

export default function Home() {
  const { currentScore, isLoading } = useBurnout();

  if (isLoading || !currentScore) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="bg-gradient-to-br from-violet-400 to-purple-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
            <Brain className="w-8 h-8 text-white" strokeWidth={1.5} />
          </div>
          <p className="text-gray-600">Loading your data...</p>
        </div>
      </div>
    );
  }

  const burnoutScore = currentScore.burnout_risk_index;
  const fatigueScore = currentScore.fatigue_score;
  const stressScore = currentScore.stress_score;
  const focusScore = currentScore.focus_score;

  return (
    <div className="min-h-screen p-5">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-gradient-to-br from-violet-400 to-purple-500 p-2.5 rounded-2xl">
              <Brain className="w-7 h-7 text-white" strokeWidth={1.5} />
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
              NeuroTrack
            </h1>
          </div>
          <p className="text-gray-600 ml-14 text-sm">Your personal burnout prevention system</p>
        </div>

        {/* Alert Banner */}
        <div className="mb-6">
          <AlertBanner 
            message="You've been working for 2.5 hours continuously. A short break could help 🌿"
            type="info"
          />
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {/* Burnout Meter - Takes 2 columns on large screens */}
          <div className="lg:col-span-2">
            <BurnoutMeter riskScore={burnoutScore} />
          </div>

          {/* Quick Stats */}
          <div className="space-y-6">
            <QuickStats />
            <QuickActions />
          </div>
        </div>

        {/* Score Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <ScoreCard
            title="Fatigue Score"
            score={fatigueScore}
            icon={Battery}
            gradient="from-amber-300 to-orange-400"
            description="Cognitive exhaustion based on typing patterns and work duration"
            trend="down"
          />
          <ScoreCard
            title="Stress Level"
            score={stressScore}
            icon={Cpu}
            gradient="from-rose-300 to-pink-400"
            description="Derived from app switching behavior and irregular patterns"
            trend="up"
          />
          <ScoreCard
            title="Focus Quality"
            score={focusScore}
            icon={Target}
            gradient="from-blue-300 to-indigo-400"
            description="Sustained attention and task continuity measurement"
            trend="up"
          />
        </div>

        {/* Weekly Trend Chart */}
        <WeeklyTrendChart />

        {/* Notification Center */}
        <div className="mt-6">
          <NotificationCenter />
        </div>
      </div>
    </div>
  );
}
