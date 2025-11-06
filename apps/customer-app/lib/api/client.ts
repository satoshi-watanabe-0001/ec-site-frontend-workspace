/**
 * @fileoverview API client configuration for authentication service
 * @module lib/api/client
 */

import axios, { AxiosError, AxiosInstance } from 'axios';
import type { ApiErrorResponse } from './types';

/**
 * Base API URL from environment variable
 * Defaults to localhost for development
 */
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8081';

/**
 * Create axios instance with default configuration
 */
const createApiClient = (): AxiosInstance => {
  const client = axios.create({
    baseURL: API_BASE_URL,
    headers: {
      'Content-Type': 'application/json',
    },
    timeout: 10000,
  });

  return client;
};

/**
 * API client instance
 */
export const apiClient = createApiClient();

/**
 * Extract error message from API error response
 * 
 * @param error - Axios error object
 * @returns Formatted error message
 */
export const extractErrorMessage = (error: unknown): string => {
  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError<ApiErrorResponse>;
    
    if (axiosError.response?.data) {
      const errorData = axiosError.response.data;
      
      if (Array.isArray(errorData.errors)) {
        return errorData.errors
          .map(err => `${err.field}: ${err.message}`)
          .join(', ');
      }
      
      if (errorData.errors && typeof errorData.errors === 'object' && 'message' in errorData.errors) {
        return errorData.errors.message;
      }
      
      return errorData.message || 'An error occurred';
    }
    
    if (axiosError.code === 'ECONNABORTED') {
      return 'Request timeout. Please try again.';
    }
    
    if (axiosError.code === 'ERR_NETWORK') {
      return 'Network error. Please check your connection.';
    }
    
    return axiosError.message || 'An unexpected error occurred';
  }
  
  return 'An unexpected error occurred';
};

/**
 * Extract field-specific errors from API error response
 * 
 * @param error - Axios error object
 * @returns Map of field names to error messages
 */
export const extractFieldErrors = (error: unknown): Record<string, string> => {
  const fieldErrors: Record<string, string> = {};
  
  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError<ApiErrorResponse>;
    
    if (axiosError.response?.data?.errors) {
      const errors = axiosError.response.data.errors;
      
      if (Array.isArray(errors)) {
        errors.forEach(err => {
          fieldErrors[err.field] = err.message;
        });
      } else if (typeof errors === 'object' && 'field' in errors && 'message' in errors) {
        fieldErrors[errors.field] = errors.message;
      }
    }
  }
  
  return fieldErrors;
};
