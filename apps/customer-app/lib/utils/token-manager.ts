/**
 * @fileoverview JWT token management utilities
 * @module lib/utils/token-manager
 */

import type { AuthTokenResponse } from '@/lib/api/types';

/**
 * Storage keys for tokens
 */
const TOKEN_KEYS = {
  ACCESS_TOKEN: 'auth_access_token',
  REFRESH_TOKEN: 'auth_refresh_token',
  TOKEN_TYPE: 'auth_token_type',
  EXPIRES_AT: 'auth_expires_at',
} as const;

/**
 * Check if code is running in browser environment
 */
const isBrowser = (): boolean => {
  return typeof window !== 'undefined';
};

/**
 * Save authentication tokens to localStorage
 * 
 * @param tokens - Authentication token response from backend
 */
export const saveTokens = (tokens: AuthTokenResponse): void => {
  if (!isBrowser()) {
    return;
  }

  try {
    localStorage.setItem(TOKEN_KEYS.ACCESS_TOKEN, tokens.accessToken);
    localStorage.setItem(TOKEN_KEYS.REFRESH_TOKEN, tokens.refreshToken);
    localStorage.setItem(TOKEN_KEYS.TOKEN_TYPE, tokens.tokenType);
    
    const expiresAt = Date.now() + tokens.expiresIn;
    localStorage.setItem(TOKEN_KEYS.EXPIRES_AT, expiresAt.toString());
  } catch (error) {
    console.error('Failed to save tokens:', error);
  }
};

/**
 * Get access token from localStorage
 * 
 * @returns Access token or null if not found
 */
export const getAccessToken = (): string | null => {
  if (!isBrowser()) {
    return null;
  }

  try {
    return localStorage.getItem(TOKEN_KEYS.ACCESS_TOKEN);
  } catch (error) {
    console.error('Failed to get access token:', error);
    return null;
  }
};

/**
 * Get refresh token from localStorage
 * 
 * @returns Refresh token or null if not found
 */
export const getRefreshToken = (): string | null => {
  if (!isBrowser()) {
    return null;
  }

  try {
    return localStorage.getItem(TOKEN_KEYS.REFRESH_TOKEN);
  } catch (error) {
    console.error('Failed to get refresh token:', error);
    return null;
  }
};

/**
 * Get token type from localStorage
 * 
 * @returns Token type or null if not found
 */
export const getTokenType = (): string | null => {
  if (!isBrowser()) {
    return null;
  }

  try {
    return localStorage.getItem(TOKEN_KEYS.TOKEN_TYPE);
  } catch (error) {
    console.error('Failed to get token type:', error);
    return null;
  }
};

/**
 * Check if access token is expired
 * 
 * @returns True if token is expired or expiration time not found
 */
export const isTokenExpired = (): boolean => {
  if (!isBrowser()) {
    return true;
  }

  try {
    const expiresAt = localStorage.getItem(TOKEN_KEYS.EXPIRES_AT);
    
    if (!expiresAt) {
      return true;
    }
    
    const expirationTime = parseInt(expiresAt, 10);
    const currentTime = Date.now();
    
    return currentTime >= expirationTime - 60000;
  } catch (error) {
    console.error('Failed to check token expiration:', error);
    return true;
  }
};

/**
 * Clear all authentication tokens from localStorage
 */
export const clearTokens = (): void => {
  if (!isBrowser()) {
    return;
  }

  try {
    localStorage.removeItem(TOKEN_KEYS.ACCESS_TOKEN);
    localStorage.removeItem(TOKEN_KEYS.REFRESH_TOKEN);
    localStorage.removeItem(TOKEN_KEYS.TOKEN_TYPE);
    localStorage.removeItem(TOKEN_KEYS.EXPIRES_AT);
  } catch (error) {
    console.error('Failed to clear tokens:', error);
  }
};

/**
 * Get authorization header value
 * 
 * @returns Authorization header value or null if token not found
 */
export const getAuthorizationHeader = (): string | null => {
  const accessToken = getAccessToken();
  const tokenType = getTokenType();
  
  if (!accessToken || !tokenType) {
    return null;
  }
  
  return `${tokenType} ${accessToken}`;
};

/**
 * Check if user is authenticated (has valid tokens)
 * 
 * @returns True if user has valid access token
 */
export const isAuthenticated = (): boolean => {
  const accessToken = getAccessToken();
  
  if (!accessToken) {
    return false;
  }
  
  return !isTokenExpired();
};
