export interface UserStats {
  total_xp: number;
  streak_count: number;
  longest_streak: number;
  lessons_completed: number;
  total_accuracy: number;
}

export interface User {
  id: number;
  email: string;
  username: string;
  avatar_url?: string;
  created_at: string;
  stats?: UserStats;
}

export interface Sign {
  id: number;
  label: string;
  description?: string;
  media_url?: string;
  difficulty: string;
}

export interface Lesson {
  id: number;
  title: string;
  description?: string;
  order: number;
  status: 'locked' | 'available' | 'in_progress' | 'completed';
  xp: number;
  signs: Sign[];
}

export interface Unit {
  id: number;
  title: string;
  description?: string;
  order: number;
  icon?: string;
  lessons: Lesson[];
}

export interface TopKPrediction {
  label: string;
  confidence: number;
}

export interface PredictionResponse {
  label: string;
  confidence: number;
  top_k: TopKPrediction[];
  model_version: string;
}

export interface LeaderboardEntry {
  rank: number;
  user_id: number;
  name: string;
  avatar_url?: string;
  xp: number;
  streak: number;
}
