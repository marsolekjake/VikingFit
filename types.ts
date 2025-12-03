export enum ViewState {
  DASHBOARD = 'DASHBOARD',
  WORKOUTS = 'WORKOUTS',
  NUTRITION = 'NUTRITION',
  RECOVERY = 'RECOVERY',
  COACH = 'COACH'
}

export interface DailyStats {
  readinessScore: number;
  caloriesConsumed: number;
  caloriesTarget: number;
  proteinConsumed: number;
  proteinTarget: number;
  steps: number;
  sleepHours: number;
  hrv: number;
  recoveryStatus: 'Low' | 'Moderate' | 'High' | 'Peak';
}

export interface WorkoutSession {
  id: string;
  title: string;
  durationMin: number;
  caloriesBurned: number;
  date: string;
  type: 'Strength' | 'Cardio' | 'HIIT';
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface ChartDataPoint {
  name: string;
  value: number;
  secondary?: number;
}