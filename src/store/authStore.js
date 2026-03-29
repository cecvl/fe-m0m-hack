import { create } from 'zustand';
import { authService } from '../services/api';

export const useAuthStore = create((set, get) => ({
  user: null,
  loading: false,
  error: null,
  isAuthenticated: !!localStorage.getItem('userPhone'),

  // Initialize auth from localStorage
  initAuth: () => {
    const userPhone = localStorage.getItem('userPhone');
    const userRole = localStorage.getItem('userRole');
    const userName = localStorage.getItem('userName');

    if (userPhone) {
      set({
        user: {
          phone: userPhone,
          role: userRole,
          name: userName,
        },
        isAuthenticated: true,
      });
    }
  },

  signup: async (phone, role) => {
    set({ loading: true, error: null });
    try {
      const response = await authService.signup({ phone, role });
      const { data } = response.data;

      localStorage.setItem('userPhone', phone);
      localStorage.setItem('userRole', role);
      localStorage.setItem('userName', data.name || phone);

      set({
        user: {
          phone,
          role,
          name: data.name || phone,
        },
        isAuthenticated: true,
        loading: false,
      });

      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || 'Signup failed';
      set({ error: message, loading: false });
      throw error;
    }
  },

  login: async (phone, role) => {
    set({ loading: true, error: null });
    try {
      const response = await authService.login({ phone, role });
      const { data } = response.data;

      localStorage.setItem('userPhone', phone);
      localStorage.setItem('userRole', role);
      localStorage.setItem('userName', data.name || phone);

      set({
        user: {
          phone,
          role,
          name: data.name || phone,
        },
        isAuthenticated: true,
        loading: false,
      });

      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || 'Login failed';
      set({ error: message, loading: false });
      throw error;
    }
  },

  logout: () => {
    localStorage.removeItem('userPhone');
    localStorage.removeItem('userRole');
    localStorage.removeItem('userName');
    set({
      user: null,
      isAuthenticated: false,
      error: null,
    });
  },

  getProfile: async () => {
    set({ loading: true, error: null });
    try {
      const response = await authService.getProfile();
      set({ user: response.data.data, loading: false });
      return response.data.data;
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to get profile';
      set({ error: message, loading: false });
      throw error;
    }
  },

  updateProfile: async (data) => {
    set({ loading: true, error: null });
    try {
      const response = await authService.updateProfile(data);
      set({ user: response.data.data, loading: false });
      return response.data.data;
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to update profile';
      set({ error: message, loading: false });
      throw error;
    }
  },
}));
