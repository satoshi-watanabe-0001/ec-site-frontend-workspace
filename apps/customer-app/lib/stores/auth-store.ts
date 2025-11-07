/**
 * @fileoverview Authentication state management using Zustand
 * @module lib/stores/auth-store
 */

import { create } from 'zustand';
import type { UserResponse } from '@/lib/api/types';
import {
  saveTokens,
  clearTokens,
  isAuthenticated as checkIsAuthenticated,
} from '@/lib/utils/token-manager';
import type { AuthTokenResponse } from '@/lib/api/types';

/**
 * Authentication state interface
 */
interface AuthState {
  user: UserResponse | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

/**
 * Authentication actions interface
 */
interface AuthActions {
  setUser: (user: UserResponse, tokens: AuthTokenResponse) => void;
  clearUser: () => void;
  checkAuth: () => void;
  setLoading: (loading: boolean) => void;
}

/**
 * Combined authentication store type
 */
type AuthStore = AuthState & AuthActions;

/**
 * Authentication store using Zustand
 * 
 * Manages user authentication state and provides actions for login/logout
 */
export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: true,

  /**
   * Set authenticated user and save tokens
   * 
   * @param user - User data from backend
   * @param tokens - Authentication tokens
   */
  setUser: (user: UserResponse, tokens: AuthTokenResponse) => {
    saveTokens(tokens);
    set({
      user,
      isAuthenticated: true,
      isLoading: false,
    });
  },

  /**
   * Clear user data and tokens (logout)
   */
  clearUser: () => {
    clearTokens();
    set({
      user: null,
      isAuthenticated: false,
      isLoading: false,
    });
  },

  /**
   * Check authentication status from stored tokens
   */
  checkAuth: () => {
    const isAuth = checkIsAuthenticated();
    set({
      isAuthenticated: isAuth,
      isLoading: false,
    });
  },

  /**
   * Set loading state
   * 
   * @param loading - Loading state
   */
  setLoading: (loading: boolean) => {
    set({ isLoading: loading });
  },
}));
