import { api } from './api';
import { Unit, Lesson, LeaderboardEntry, PredictionResponse } from '../types';

export const learningService = {
  async getRoadmap(): Promise<{ units: Unit[] }> {
    const res = await api.get<{ units: Unit[] }>('/learning/roadmap');
    return res.data;
  },

  async getLesson(lessonId: number): Promise<Lesson> {
    const res = await api.get<Lesson>(`/learning/lessons/${lessonId}`);
    return res.data;
  },

  async startLesson(lessonId: number): Promise<any> {
    const res = await api.post(`/learning/lessons/${lessonId}/start`);
    return res.data;
  },

  async completeLesson(lessonId: number): Promise<{ success: boolean; xp_gained: number; total_xp: number; streak_count: number; next_lesson_id?: number }> {
    const res = await api.post(`/learning/lessons/${lessonId}/complete`);
    return res.data;
  },

  async getWeeklyLeaderboard(): Promise<{ leaderboard: LeaderboardEntry[] }> {
    const res = await api.get<{ leaderboard: LeaderboardEntry[] }>('/leaderboard/weekly');
    return res.data;
  },

  async predictSign(keypoints: number[][]): Promise<PredictionResponse> {
    const res = await api.post<PredictionResponse>('/predict', { keypoints });
    return res.data;
  }
};
