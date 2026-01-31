import { Clock, Moon, Zap, Coffee } from 'lucide-react';
import { useBurnout } from '@/react-app/contexts/BurnoutContext';

interface StatItemProps {
  icon: typeof Clock;
  label: string;
  value: string;
  gradient: string;
}

function StatItem({ icon: Icon, label, value, gradient }: StatItemProps) {
  return (
    <div className="flex items-center gap-3">
      <div className={`bg-gradient-to-br ${gradient} p-2 rounded-xl`}>
        <Icon className="w-4 h-4 text-white" strokeWidth={1.5} />
      </div>
      <div>
        <p className="text-xs text-gray-500">{label}</p>
        <p className="text-sm font-semibold text-gray-800">{value}</p>
      </div>
    </div>
  );
}

export default function QuickStats() {
  const { dailyStats } = useBurnout();

  return (
    <div className="bg-white/60 backdrop-blur-sm rounded-[24px] p-6 shadow-[0_8px_30px_rgba(147,112,219,0.08)]">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Today's Activity</h3>
      
      <div className="grid grid-cols-2 gap-4">
        <StatItem 
          icon={Clock}
          label="Work Time"
          value={`${dailyStats?.work_hours.toFixed(1)} hrs`}
          gradient="from-blue-300 to-indigo-300"
        />
        <StatItem 
          icon={Coffee}
          label="Breaks Taken"
          value={`${dailyStats?.breaks_taken} times`}
          gradient="from-amber-300 to-orange-300"
        />
        <StatItem 
          icon={Zap}
          label="Focus Sessions"
          value={`${dailyStats?.focus_sessions} sessions`}
          gradient="from-purple-300 to-pink-300"
        />
        <StatItem 
          icon={Moon}
          label="Sleep Quality"
          value={`${dailyStats?.sleep_hours.toFixed(1)} hrs`}
          gradient="from-violet-300 to-purple-300"
        />
      </div>
    </div>
  );
}
