import { Activity, TrendingDown, TrendingUp, Minus } from 'lucide-react';

interface BurnoutMeterProps {
  riskScore: number;
}

export default function BurnoutMeter({ riskScore }: BurnoutMeterProps) {
  const getRiskLevel = (score: number) => {
    if (score <= 30) return { label: 'Healthy Zone', color: '#a7dbb8', icon: TrendingDown, gradient: 'from-emerald-300 to-teal-300' };
    if (score <= 55) return { label: 'Mild Fatigue', color: '#ffd6a0', icon: Minus, gradient: 'from-yellow-300 to-amber-300' };
    if (score <= 75) return { label: 'Stress Building', color: '#ffb3c6', icon: TrendingUp, gradient: 'from-orange-300 to-rose-300' };
    return { label: 'High Burnout Risk', color: '#ff9aa2', icon: Activity, gradient: 'from-red-300 to-pink-400' };
  };

  const risk = getRiskLevel(riskScore);
  const Icon = risk.icon;
  const circumference = 2 * Math.PI * 70;
  const offset = circumference - (riskScore / 100) * circumference;

  return (
    <div className="bg-white/60 backdrop-blur-sm rounded-[28px] p-8 shadow-[0_8px_30px_rgba(147,112,219,0.12)]">
      <div className="flex items-center gap-3 mb-6">
        <div className={`bg-gradient-to-br ${risk.gradient} p-2.5 rounded-2xl`}>
          <Activity className="w-6 h-6 text-white" strokeWidth={1.5} />
        </div>
        <h2 className="text-2xl font-semibold text-gray-800">Burnout Radar</h2>
      </div>

      <div className="flex flex-col items-center">
        <div className="relative w-48 h-48 mb-6">
          <svg className="transform -rotate-90 w-48 h-48">
            <circle
              cx="96"
              cy="96"
              r="70"
              stroke="#e6d9f5"
              strokeWidth="12"
              fill="none"
              className="opacity-30"
            />
            <circle
              cx="96"
              cy="96"
              r="70"
              stroke={risk.color}
              strokeWidth="12"
              fill="none"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              strokeLinecap="round"
              className="transition-all duration-1000 ease-out"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-5xl font-bold bg-gradient-to-br from-violet-500 to-purple-600 bg-clip-text text-transparent">
              {riskScore}
            </span>
            <span className="text-sm text-gray-500 mt-1">Risk Score</span>
          </div>
        </div>

        <div className={`flex items-center gap-2 px-6 py-3 bg-gradient-to-r ${risk.gradient} rounded-full`}>
          <Icon className="w-5 h-5 text-white" strokeWidth={1.5} />
          <span className="text-white font-medium">{risk.label}</span>
        </div>

        <div className="mt-6 text-center">
          <p className="text-gray-600 text-sm leading-relaxed max-w-md">
            {riskScore <= 30 && "You're maintaining a healthy work-life balance. Keep up the good habits! 🌿"}
            {riskScore > 30 && riskScore <= 55 && "Mild signs of fatigue detected. Consider taking regular breaks."}
            {riskScore > 55 && riskScore <= 75 && "Stress levels are building. Time for recovery activities."}
            {riskScore > 75 && "High burnout risk detected. Please prioritize rest and recovery."}
          </p>
        </div>
      </div>
    </div>
  );
}
