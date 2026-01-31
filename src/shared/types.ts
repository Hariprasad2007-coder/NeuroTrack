import z from "zod";

// ============================================================================
// BEHAVIORAL DATA SCHEMAS
// ============================================================================

export const BehavioralDataSchema = z.object({
  id: z.number(),
  user_id: z.string(),
  date: z.string(), // ISO date string
  typing_speed_wpm: z.number(),
  typing_error_rate: z.number(), // percentage
  app_switches_count: z.number(),
  work_duration_minutes: z.number(),
  break_count: z.number(),
  average_break_duration_minutes: z.number(),
  night_usage_minutes: z.number(), // after 10pm
  weekend_activity_minutes: z.number(),
  focus_sessions_count: z.number(),
  created_at: z.string(),
  updated_at: z.string(),
});

export type BehavioralData = z.infer<typeof BehavioralDataSchema>;

// ============================================================================
// PHYSIOLOGICAL DATA SCHEMAS
// ============================================================================

export const PhysiologicalDataSchema = z.object({
  id: z.number(),
  user_id: z.string(),
  timestamp: z.string(),
  heart_rate: z.number().optional(),
  heart_rate_variability: z.number().optional(), // HRV in ms
  skin_conductance: z.number().optional(), // GSR in microsiemens
  respiration_rate: z.number().optional(), // breaths per minute
  eeg_alpha: z.number().optional(), // alpha wave activity
  eeg_beta: z.number().optional(), // beta wave activity
  movement_intensity: z.number().optional(), // 0-100 scale
  created_at: z.string(),
});

export type PhysiologicalData = z.infer<typeof PhysiologicalDataSchema>;

// ============================================================================
// BURNOUT ANALYSIS SCHEMAS
// ============================================================================

export const BurnoutScoreSchema = z.object({
  id: z.number(),
  user_id: z.string(),
  date: z.string(),
  fatigue_score: z.number().min(0).max(100),
  stress_score: z.number().min(0).max(100),
  focus_score: z.number().min(0).max(100),
  burnout_risk_index: z.number().min(0).max(100),
  risk_level: z.enum(['healthy', 'mild', 'moderate', 'high']),
  created_at: z.string(),
  updated_at: z.string(),
});

export type BurnoutScore = z.infer<typeof BurnoutScoreSchema>;

// ============================================================================
// USER BASELINE SCHEMAS
// ============================================================================

export const UserBaselineSchema = z.object({
  id: z.number(),
  user_id: z.string(),
  baseline_typing_speed: z.number(),
  baseline_app_switches: z.number(),
  baseline_work_duration: z.number(),
  baseline_break_frequency: z.number(),
  baseline_night_usage: z.number(),
  last_calculated: z.string(),
  created_at: z.string(),
  updated_at: z.string(),
});

export type UserBaseline = z.infer<typeof UserBaselineSchema>;

// ============================================================================
// NOTIFICATION SCHEMAS
// ============================================================================

export const NotificationSchema = z.object({
  id: z.number(),
  user_id: z.string(),
  notification_type: z.enum(['break', 'eye_rest', 'sleep', 'breathing', 'success', 'focus']),
  title: z.string(),
  message: z.string(),
  priority: z.enum(['low', 'medium', 'high']),
  is_read: z.number().int(), // 0 or 1
  is_dismissed: z.number().int(), // 0 or 1
  action_label: z.string().optional(),
  created_at: z.string(),
});

export type Notification = z.infer<typeof NotificationSchema>;

// ============================================================================
// RECOVERY SESSION SCHEMAS
// ============================================================================

export const RecoverySessionSchema = z.object({
  id: z.number(),
  user_id: z.string(),
  session_type: z.enum(['breathing', 'eye_rest', 'meditation', 'pomodoro', 'stretch']),
  duration_minutes: z.number(),
  completed: z.number().int(), // 0 or 1
  started_at: z.string(),
  completed_at: z.string().optional(),
  created_at: z.string(),
});

export type RecoverySession = z.infer<typeof RecoverySessionSchema>;

// ============================================================================
// WEEKLY TREND SCHEMAS
// ============================================================================

export const WeeklyTrendSchema = z.object({
  date: z.string(),
  burnout_score: z.number(),
  fatigue_score: z.number(),
  stress_score: z.number(),
  focus_score: z.number(),
});

export type WeeklyTrend = z.infer<typeof WeeklyTrendSchema>;

// ============================================================================
// DAILY STATISTICS SCHEMAS
// ============================================================================

export const DailyStatsSchema = z.object({
  work_hours: z.number(),
  breaks_taken: z.number(),
  focus_sessions: z.number(),
  sleep_hours: z.number(),
});

export type DailyStats = z.infer<typeof DailyStatsSchema>;

// ============================================================================
// API REQUEST/RESPONSE SCHEMAS
// ============================================================================

export const CreateBehavioralDataRequestSchema = z.object({
  typing_speed_wpm: z.number(),
  typing_error_rate: z.number(),
  app_switches_count: z.number(),
  work_duration_minutes: z.number(),
  break_count: z.number(),
  average_break_duration_minutes: z.number(),
  night_usage_minutes: z.number(),
  weekend_activity_minutes: z.number(),
  focus_sessions_count: z.number(),
});

export type CreateBehavioralDataRequest = z.infer<typeof CreateBehavioralDataRequestSchema>;

export const CreatePhysiologicalDataRequestSchema = z.object({
  heart_rate: z.number().optional(),
  heart_rate_variability: z.number().optional(),
  skin_conductance: z.number().optional(),
  respiration_rate: z.number().optional(),
  eeg_alpha: z.number().optional(),
  eeg_beta: z.number().optional(),
  movement_intensity: z.number().optional(),
});

export type CreatePhysiologicalDataRequest = z.infer<typeof CreatePhysiologicalDataRequestSchema>;
