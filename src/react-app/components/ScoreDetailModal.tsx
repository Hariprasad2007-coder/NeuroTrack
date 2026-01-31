import { X, TrendingUp, TrendingDown, Calendar, Activity } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface ScoreDetailModalProps {
  title: string;
  score: number;
  gradient: string;
  onClose: () => void;
  weeklyData: Array<{ day: string; value: number }>;
  insights: string[];
}

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white/90 backdrop-blur-sm rounded-xl p-3 shadow-lg border border-violet-100">
        <p className="text-sm font-semibold text-gray-800">{payload[0].payload.day}</p>
        <p className="text-sm text-gray-600">Score: {payload[0].value}</p>
      </div>
    );
  }
  return null;
};

export default function ScoreDetailModal({ 
  title, 
  score, 
  gradient, 
  onClose, 
  weeklyData,
  insights 
}: ScoreDetailModalProps) {
  const avgScore = weeklyData.reduce((sum, d) => sum + d.value, 0) / weeklyData.length;
  const trend = score > avgScore ? 'up' : 'down';
  const trendPercent = Math.abs(((score - avgScore) / avgScore) * 100).toFixed(1);

  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-[32px] max-w-2xl w-full shadow-[0_20px_60px_rgba(147,112,219,0.3)] overflow-hidden max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className={`bg-gradient-to-r ${gradient} p-6 text-white`}>
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-semibold mb-1">{title}</h2>
              <div className="flex items-center gap-2">
                <span className="text-5xl font-bold">{score}</span>
                <span className="text-white/80 text-lg">/ 100</span>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/20 rounded-xl transition-colors"
            >
              <X className="w-5 h-5" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Statistics */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-gradient-to-br from-violet-50 to-purple-50 rounded-2xl p-4">
              <div className="flex items-center gap-2 mb-1">
                <Calendar className="w-4 h-4 text-violet-500" strokeWidth={1.5} />
                <p className="text-xs text-gray-600">Week Average</p>
              </div>
              <p className="text-2xl font-bold text-gray-800">{avgScore.toFixed(1)}</p>
            </div>
            
            <div className="bg-gradient-to-br from-violet-50 to-purple-50 rounded-2xl p-4">
              <div className="flex items-center gap-2 mb-1">
                {trend === 'up' ? (
                  <TrendingUp className="w-4 h-4 text-rose-500" strokeWidth={1.5} />
                ) : (
                  <TrendingDown className="w-4 h-4 text-emerald-500" strokeWidth={1.5} />
                )}
                <p className="text-xs text-gray-600">Trend</p>
              </div>
              <p className={`text-2xl font-bold ${trend === 'up' ? 'text-rose-600' : 'text-emerald-600'}`}>
                {trend === 'up' ? '+' : '-'}{trendPercent}%
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-violet-50 to-purple-50 rounded-2xl p-4">
              <div className="flex items-center gap-2 mb-1">
                <Activity className="w-4 h-4 text-violet-500" strokeWidth={1.5} />
                <p className="text-xs text-gray-600">Today</p>
              </div>
              <p className="text-2xl font-bold text-gray-800">{score}</p>
            </div>
          </div>

          {/* Chart */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4">7-Day Trend</h3>
            <div className="bg-gradient-to-br from-violet-50 to-purple-50 rounded-2xl p-4">
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={weeklyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e9d5ff" strokeOpacity={0.3} vertical={false} />
                  <XAxis 
                    dataKey="day" 
                    stroke="#9ca3af" 
                    tick={{ fill: '#6b7280', fontSize: 12 }}
                    tickLine={false}
                    axisLine={{ stroke: '#e9d5ff', strokeOpacity: 0.5 }}
                  />
                  <YAxis 
                    stroke="#9ca3af"
                    tick={{ fill: '#6b7280', fontSize: 12 }}
                    tickLine={false}
                    axisLine={{ stroke: '#e9d5ff', strokeOpacity: 0.5 }}
                    domain={[0, 100]}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Line 
                    type="monotone" 
                    dataKey="value" 
                    stroke="#a78bfa" 
                    strokeWidth={3}
                    dot={{ fill: '#a78bfa', r: 5, strokeWidth: 2, stroke: '#fff' }}
                    activeDot={{ r: 7 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Insights */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-3">AI Insights</h3>
            <div className="space-y-2">
              {insights.map((insight, index) => (
                <div 
                  key={index}
                  className="bg-gradient-to-r from-violet-50 to-purple-50 rounded-xl p-4 flex gap-3"
                >
                  <div className={`bg-gradient-to-br ${gradient} w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0`}>
                    <span className="text-white text-xs font-bold">{index + 1}</span>
                  </div>
                  <p className="text-sm text-gray-700 leading-relaxed">{insight}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
