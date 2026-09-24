import { api } from './api';
import { User } from '../types';

export interface LoginPayload {
  email: string;
  password: string;
}

export interface SignupPayload {
  email: string;
  username: string;
  password: string;
}

export interface TokenResponse {
  access_token: string;
  refresh_token: string;
  token_type: string;
  expires_in: number;
}

export const authService = {
  async login(payload: LoginPayload): Promise<TokenResponse> {
    const res = await api.post<TokenResponse>('/auth/login', payload);
    localStorage.setItem('visionsign_access_token', res.data.access_token);
    localStorage.setItem('visionsign_refresh_token', res.data.refresh_token);
    return res.data;
  },

  async signup(payload: SignupPayload): Promise<User> {
    const res = await api.post<User>('/auth/signup', payload);
    return res.data;
  },

  async logout(): Promise<void> {
    const refreshToken = localStorage.getItem('visionsign_refresh_token');
    if (refreshToken) {
      try {
        await api.post('/auth/logout', { refresh_token: refreshToken });
      } catch (e) {
        // ignore error on logout
      }
    }
    localStorage.removeItem('visionsign_access_token');
    localStorage.removeItem('visionsign_refresh_token');
  },

  async getMe(): Promise<User> {
    const res = await api.get<User>('/users/me');
    return res.data;
  },

  isAuthenticated(): boolean {
    return !!localStorage.getItem('visionsign_access_token');
  }
};
