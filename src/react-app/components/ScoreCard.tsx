import { LucideIcon } from 'lucide-react';
import { useState } from 'react';
import ScoreDetailModal from './ScoreDetailModal';

interface ScoreCardProps {
  title: string;
  score: number;
  maxScore?: number;
  icon: LucideIcon;
  gradient: string;
  description: string;
  trend?: 'up' | 'down' | 'stable';
}

export default function ScoreCard({ 
  title, 
  score, 
  maxScore = 100, 
  icon: Icon, 
  gradient,
  description,
  trend = 'stable'
}: ScoreCardProps) {
  const [showDetail, setShowDetail] = useState(false);
  const percentage = (score / maxScore) * 100;

  // Generate mock weekly data for the detail view
  const weeklyData = [
    { day: 'Mon', value: score - 10 },
    { day: 'Tue', value: score - 5 },
    { day: 'Wed', value: score + 3 },
    { day: 'Thu', value: score - 2 },
    { day: 'Fri', value: score + 8 },
    { day: 'Sat', value: score - 6 },
    { day: 'Sun', value: score },
  ];

  const insights = [
    `Your ${title.toLowerCase()} has ${trend === 'up' ? 'increased' : 'decreased'} by 5% compared to last week.`,
    `Peak performance observed on weekends, suggesting better work-life balance.`,
    `Consider maintaining consistent break patterns to optimize this metric.`,
  ];

  return (
    <>
      <button
        onClick={() => setShowDetail(true)}
        className="bg-white/60 backdrop-blur-sm rounded-[24px] p-6 shadow-[0_8px_30px_rgba(147,112,219,0.08)] hover:shadow-[0_12px_40px_rgba(147,112,219,0.15)] transition-all duration-300 w-full text-left hover:scale-[1.02] active:scale-[0.98] cursor-pointer">
      <div className="flex items-start justify-between mb-4">
        <div className={`bg-gradient-to-br ${gradient} p-2.5 rounded-2xl`}>
          <Icon className="w-5 h-5 text-white" strokeWidth={1.5} />
        </div>
        {trend !== 'stable' && (
          <span className={`text-xs px-2.5 py-1 rounded-full ${
            trend === 'up' ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'
          }`}>
            {trend === 'up' ? '↑' : '↓'} {Math.abs(5)}%
          </span>
        )}
      </div>

      <h3 className="text-gray-600 text-sm font-medium mb-2">{title}</h3>
      
      <div className="flex items-baseline gap-2 mb-3">
        <span className="text-3xl font-bold text-gray-800">{score}</span>
        <span className="text-gray-400 text-sm">/ {maxScore}</span>
      </div>

      <div className="w-full bg-gray-100 rounded-full h-2 mb-3 overflow-hidden">
        <div 
          className={`h-full bg-gradient-to-r ${gradient} rounded-full transition-all duration-1000 ease-out`}
          style={{ width: `${percentage}%` }}
        />
      </div>

      <p className="text-gray-500 text-xs leading-relaxed">{description}</p>
      
      <div className="mt-4 pt-3 border-t border-violet-100">
        <p className="text-xs text-violet-600 font-medium">Click to view details →</p>
      </div>
    </button>

    {showDetail && (
      <ScoreDetailModal
        title={title}
        score={score}
        gradient={gradient}
        onClose={() => setShowDetail(false)}
        weeklyData={weeklyData}
        insights={insights}
      />
    )}
  </>
  );
}
