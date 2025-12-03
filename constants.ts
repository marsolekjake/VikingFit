import { DailyStats, WorkoutSession, ChartDataPoint } from './types';

export const MOCK_STATS: DailyStats = {
  readinessScore: 82,
  caloriesConsumed: 1850,
  caloriesTarget: 2600,
  proteinConsumed: 140,
  proteinTarget: 200,
  steps: 8432,
  sleepHours: 7.2,
  hrv: 65,
  recoveryStatus: 'High',
};

export const RECENT_WORKOUTS: WorkoutSession[] = [
  { id: '1', title: "Upper Body Power", durationMin: 45, caloriesBurned: 420, date: 'Today', type: 'Strength' },
  { id: '2', title: "HIIT Intervals", durationMin: 30, caloriesBurned: 350, date: 'Yesterday', type: 'HIIT' },
  { id: '3', title: "Leg Hypertrophy", durationMin: 60, caloriesBurned: 580, date: '2 days ago', type: 'Strength' },
];

export const WEEKLY_ACTIVITY_DATA: ChartDataPoint[] = [
  { name: 'Mon', value: 85, secondary: 70 },
  { name: 'Tue', value: 65, secondary: 72 },
  { name: 'Wed', value: 92, secondary: 68 },
  { name: 'Thu', value: 45, secondary: 85 }, // Rest day
  { name: 'Fri', value: 88, secondary: 65 },
  { name: 'Sat', value: 95, secondary: 60 },
  { name: 'Sun', value: 50, secondary: 90 },
];

export const SYSTEM_INSTRUCTION_COACH = `
You are an elite AI Fitness Coach.
Your tone is professional, encouraging, and scientifically grounded (focusing on hypertrophy, HRV, macronutrients, and periodization).
Avoid flowery language, metaphors, or slang. Be direct and concise (under 100 words) unless asked for a detailed plan.
Address the user as "Athlete".
If the user is slacking, provide constructive criticism based on data.
`;