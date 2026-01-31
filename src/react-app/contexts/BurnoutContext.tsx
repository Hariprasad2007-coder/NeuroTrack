import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import type { 
  BurnoutScore, 
  WeeklyTrend, 
  DailyStats, 
  Notification,
  UserBaseline 
} from '@/shared/types';

interface BurnoutContextType {
  // Current scores
  currentScore: BurnoutScore | null;
  
  // Weekly trends
  weeklyTrends: WeeklyTrend[];
  
  // Daily statistics
  dailyStats: DailyStats | null;
  
  // Notifications
  notifications: Notification[];
  unreadCount: number;
  
  // User baseline
  baseline: UserBaseline | null;
  
  // Loading states
  isLoading: boolean;
  
  // Actions
  refreshData: () => Promise<void>;
  dismissNotification: (id: number) => void;
  markNotificationRead: (id: number) => void;
}

const BurnoutContext = createContext<BurnoutContextType | undefined>(undefined);

// Mock data generator for demonstration
function generateMockData(): {
  currentScore: BurnoutScore;
  weeklyTrends: WeeklyTrend[];
  dailyStats: DailyStats;
  notifications: Notification[];
  baseline: UserBaseline;
} {
  const today = new Date();
  const weekDates = Array.from({ length: 7 }, (_, i) => {
    const date = new Date(today);
    date.setDate(date.getDate() - (6 - i));
    return date.toISOString().split('T')[0];
  });

  return {
    currentScore: {
      id: 1,
      user_id: 'user_123',
      date: today.toISOString().split('T')[0],
      fatigue_score: 35,
      stress_score: 58,
      focus_score: 72,
      burnout_risk_index: 42,
      risk_level: 'mild',
      created_at: today.toISOString(),
      updated_at: today.toISOString(),
    },
    weeklyTrends: [
      { date: weekDates[0], burnout_score: 28, fatigue_score: 25, stress_score: 32, focus_score: 85 },
      { date: weekDates[1], burnout_score: 32, fatigue_score: 30, stress_score: 38, focus_score: 82 },
      { date: weekDates[2], burnout_score: 45, fatigue_score: 42, stress_score: 52, focus_score: 68 },
      { date: weekDates[3], burnout_score: 38, fatigue_score: 35, stress_score: 45, focus_score: 75 },
      { date: weekDates[4], burnout_score: 50, fatigue_score: 48, stress_score: 58, focus_score: 62 },
      { date: weekDates[5], burnout_score: 42, fatigue_score: 38, stress_score: 48, focus_score: 70 },
      { date: weekDates[6], burnout_score: 42, fatigue_score: 35, stress_score: 58, focus_score: 72 },
    ],
    dailyStats: {
      work_hours: 6.5,
      breaks_taken: 4,
      focus_sessions: 3,
      sleep_hours: 6.2,
    },
    notifications: [
      {
        id: 1,
        user_id: 'user_123',
        notification_type: 'break',
        title: 'Take a Break',
        message: "You've been working continuously for 2.5 hours. Research shows that taking short breaks improves focus and reduces cognitive fatigue.",
        priority: 'medium',
        is_read: 0,
        is_dismissed: 0,
        action_label: 'Start 5-min Break',
        created_at: new Date(Date.now() - 1800000).toISOString(),
      },
      {
        id: 2,
        user_id: 'user_123',
        notification_type: 'eye_rest',
        title: 'Eye Rest Recommended',
        message: 'Your screen time today is above your weekly average. Give your eyes a rest with the 20-20-20 rule.',
        priority: 'low',
        is_read: 0,
        is_dismissed: 0,
        action_label: 'Start Eye Exercise',
        created_at: new Date(Date.now() - 3600000).toISOString(),
      },
      {
        id: 3,
        user_id: 'user_123',
        notification_type: 'sleep',
        title: 'Sleep Pattern Alert',
        message: 'Late-night device usage detected for 3 consecutive days. Better sleep hygiene can significantly reduce burnout risk.',
        priority: 'medium',
        is_read: 0,
        is_dismissed: 0,
        action_label: 'View Sleep Tips',
        created_at: new Date(Date.now() - 7200000).toISOString(),
      },
      {
        id: 4,
        user_id: 'user_123',
        notification_type: 'breathing',
        title: 'Breathing Exercise',
        message: 'Your stress levels are elevated. A 2-minute breathing exercise could help restore calm and mental clarity.',
        priority: 'low',
        is_read: 0,
        is_dismissed: 0,
        action_label: 'Start Breathing',
        created_at: new Date(Date.now() - 10800000).toISOString(),
      },
      {
        id: 5,
        user_id: 'user_123',
        notification_type: 'success',
        title: 'Focus Session Complete',
        message: 'Great work! You completed a 45-minute focused session. Your productivity is trending positively this week.',
        priority: 'low',
        is_read: 0,
        is_dismissed: 0,
        action_label: 'View Progress',
        created_at: new Date(Date.now() - 14400000).toISOString(),
      },
    ],
    baseline: {
      id: 1,
      user_id: 'user_123',
      baseline_typing_speed: 45,
      baseline_app_switches: 8,
      baseline_work_duration: 240,
      baseline_break_frequency: 5,
      baseline_night_usage: 15,
      last_calculated: new Date(Date.now() - 86400000 * 7).toISOString(),
      created_at: new Date(Date.now() - 86400000 * 30).toISOString(),
      updated_at: new Date(Date.now() - 86400000 * 7).toISOString(),
    },
  };
}

export function BurnoutProvider({ children }: { children: ReactNode }) {
  const [currentScore, setCurrentScore] = useState<BurnoutScore | null>(null);
  const [weeklyTrends, setWeeklyTrends] = useState<WeeklyTrend[]>([]);
  const [dailyStats, setDailyStats] = useState<DailyStats | null>(null);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [baseline, setBaseline] = useState<UserBaseline | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const refreshData = async () => {
    setIsLoading(true);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const mockData = generateMockData();
    setCurrentScore(mockData.currentScore);
    setWeeklyTrends(mockData.weeklyTrends);
    setDailyStats(mockData.dailyStats);
    setNotifications(mockData.notifications);
    setBaseline(mockData.baseline);
    
    setIsLoading(false);
  };

  const dismissNotification = (id: number) => {
    setNotifications(prev => 
      prev.map(n => n.id === id ? { ...n, is_dismissed: 1 } : n)
    );
  };

  const markNotificationRead = (id: number) => {
    setNotifications(prev => 
      prev.map(n => n.id === id ? { ...n, is_read: 1 } : n)
    );
  };

  useEffect(() => {
    refreshData();
  }, []);

  const unreadCount = notifications.filter(n => !n.is_read && !n.is_dismissed).length;

  return (
    <BurnoutContext.Provider
      value={{
        currentScore,
        weeklyTrends,
        dailyStats,
        notifications,
        unreadCount,
        baseline,
        isLoading,
        refreshData,
        dismissNotification,
        markNotificationRead,
      }}
    >
      {children}
    </BurnoutContext.Provider>
  );
}

export function useBurnout() {
  const context = useContext(BurnoutContext);
  if (context === undefined) {
    throw new Error('useBurnout must be used within a BurnoutProvider');
  }
  return context;
}
