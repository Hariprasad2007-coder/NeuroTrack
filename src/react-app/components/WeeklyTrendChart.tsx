import { TrendingUp } from 'lucide-react';
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { useBurnout } from '@/react-app/contexts/BurnoutContext';

const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-4 shadow-[0_8px_30px_rgba(147,112,219,0.15)] border border-violet-100">
        <p className="text-sm font-semibold text-gray-800 mb-2">{label}</p>
        {payload.map((entry: any, index: number) => (
          <div key={index} className="flex items-center gap-2 text-xs">
            <div 
              className="w-2.5 h-2.5 rounded-full" 
              style={{ backgroundColor: entry.color }}
            />
            <span className="text-gray-600">{entry.name}:</span>
            <span className="font-semibold text-gray-800">{entry.value}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default function WeeklyTrendChart() {
  const { weeklyTrends } = useBurnout();

  const weeklyData = weeklyTrends.map((trend) => {
    const date = new Date(trend.date);
    return {
      day: dayNames[date.getDay()],
      burnout: trend.burnout_score,
      fatigue: trend.fatigue_score,
      stress: trend.stress_score,
      focus: trend.focus_score,
    };
  });

  const avgBurnout = weeklyData.reduce((sum, d) => sum + d.burnout, 0) / weeklyData.length;
  const minDay = weeklyData.reduce((min, d) => d.burnout < min.burnout ? d : min, weeklyData[0]);
  const maxDay = weeklyData.reduce((max, d) => d.burnout > max.burnout ? d : max, weeklyData[0]);

  return (
    <div className="bg-white/60 backdrop-blur-sm rounded-[28px] p-8 shadow-[0_8px_30px_rgba(147,112,219,0.12)]">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-br from-violet-300 to-purple-400 p-2.5 rounded-2xl">
            <TrendingUp className="w-6 h-6 text-white" strokeWidth={1.5} />
          </div>
          <h2 className="text-2xl font-semibold text-gray-800">Weekly Trends</h2>
        </div>
        <div className="flex gap-3 text-xs">
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-violet-400" />
            <span className="text-gray-600">Burnout</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-rose-400" />
            <span className="text-gray-600">Stress</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-amber-400" />
            <span className="text-gray-600">Fatigue</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-blue-400" />
            <span className="text-gray-600">Focus</span>
          </div>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={280}>
        <AreaChart data={weeklyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="burnoutGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#a78bfa" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#a78bfa" stopOpacity={0.05}/>
            </linearGradient>
            <linearGradient id="stressGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#fb7185" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#fb7185" stopOpacity={0.05}/>
            </linearGradient>
            <linearGradient id="fatigueGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#fbbf24" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#fbbf24" stopOpacity={0.05}/>
            </linearGradient>
            <linearGradient id="focusGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#60a5fa" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#60a5fa" stopOpacity={0.05}/>
            </linearGradient>
          </defs>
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
          <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#c4b5fd', strokeWidth: 1, strokeDasharray: '5 5' }} />
          
          <Area 
            type="monotone" 
            dataKey="burnout" 
            stroke="#a78bfa" 
            strokeWidth={2.5}
            fill="url(#burnoutGradient)" 
            name="Burnout"
            dot={{ fill: '#a78bfa', r: 4, strokeWidth: 2, stroke: '#fff' }}
            activeDot={{ r: 6, fill: '#a78bfa', strokeWidth: 2, stroke: '#fff' }}
          />
          <Area 
            type="monotone" 
            dataKey="stress" 
            stroke="#fb7185" 
            strokeWidth={2.5}
            fill="url(#stressGradient)" 
            name="Stress"
            dot={{ fill: '#fb7185', r: 4, strokeWidth: 2, stroke: '#fff' }}
            activeDot={{ r: 6, fill: '#fb7185', strokeWidth: 2, stroke: '#fff' }}
          />
          <Area 
            type="monotone" 
            dataKey="fatigue" 
            stroke="#fbbf24" 
            strokeWidth={2.5}
            fill="url(#fatigueGradient)" 
            name="Fatigue"
            dot={{ fill: '#fbbf24', r: 4, strokeWidth: 2, stroke: '#fff' }}
            activeDot={{ r: 6, fill: '#fbbf24', strokeWidth: 2, stroke: '#fff' }}
          />
          <Area 
            type="monotone" 
            dataKey="focus" 
            stroke="#60a5fa" 
            strokeWidth={2.5}
            fill="url(#focusGradient)" 
            name="Focus"
            dot={{ fill: '#60a5fa', r: 4, strokeWidth: 2, stroke: '#fff' }}
            activeDot={{ r: 6, fill: '#60a5fa', strokeWidth: 2, stroke: '#fff' }}
          />
        </AreaChart>
      </ResponsiveContainer>

      <div className="mt-6 pt-6 border-t border-violet-100">
        <div className="grid grid-cols-3 gap-4">
          <div>
            <p className="text-xs text-gray-500 mb-1">Week Average</p>
            <p className="text-lg font-semibold text-gray-800">{avgBurnout.toFixed(1)}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500 mb-1">Lowest Day</p>
            <p className="text-lg font-semibold text-emerald-600">{minDay.day} ({minDay.burnout})</p>
          </div>
          <div>
            <p className="text-xs text-gray-500 mb-1">Highest Day</p>
            <p className="text-lg font-semibold text-rose-600">{maxDay.day} ({maxDay.burnout})</p>
          </div>
        </div>
      </div>
    </div>
  );
}
