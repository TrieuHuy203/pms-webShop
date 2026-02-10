import axios from 'axios';
import type { RegisterRequest, AuthResponse, LoginRequest } from '../types/auth.types';

const API_BASE_URL = 'http://localhost:5197/api';

// Tạo axios instance
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

export const authService = {
  // Đăng ký user mới
  async register(data: RegisterRequest): Promise<AuthResponse> {
    try {
      const response = await apiClient.post<AuthResponse>('/auth/register', data);
      return response.data;
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        throw error.response?.data || { success: false, message: 'Registration failed' };
      }
      throw { success: false, message: 'Registration failed' };
    }
  },

  // Đăng nhập (sẽ code sau)
  async login(data: LoginRequest): Promise<AuthResponse> {
    try {
      const response = await apiClient.post<AuthResponse>('/auth/login', data);
      return response.data;
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        throw error.response?.data || { success: false, message: 'Login failed' };
      }
      throw { success: false, message: 'Login failed' };
    }
  }
};