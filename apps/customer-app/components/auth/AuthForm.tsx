/**
 * @fileoverview Unified authentication form component for login and registration
 * @module components/auth/AuthForm
 */

'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { loginSchema, registerSchema } from '@/lib/schemas/auth.schema';
import { loginUser, registerUser } from '@/lib/api/auth';
import { useAuthStore } from '@/lib/stores/auth-store';
import { extractErrorMessage, extractFieldErrors } from '@/lib/api/client';
import type { LoginFormData, RegisterFormData } from '@/lib/schemas/auth.schema';

/**
 * Authentication mode type
 */
type AuthMode = 'login' | 'register';

/**
 * AuthForm component props
 */
interface AuthFormProps {
  initialMode?: AuthMode;
  onSuccess?: () => void;
}

/**
 * Unified authentication form component
 * 
 * Supports both login and registration modes with mode switching
 * Implements React Hook Form with Zod validation
 * Uses React Query for API calls and Zustand for state management
 * 
 * @param props - Component props
 * @returns Authentication form component
 */
export const AuthForm = ({ 
  initialMode = 'login',
  onSuccess,
}: AuthFormProps): JSX.Element => {
  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [apiError, setApiError] = useState<string>('');
  const router = useRouter();
  const { setUser } = useAuthStore();

  const schema = mode === 'login' ? loginSchema : registerSchema;

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setError,
  } = useForm<LoginFormData | RegisterFormData>({
    resolver: zodResolver(schema),
    mode: 'onBlur',
  });

  const loginMutation = useMutation({
    mutationFn: loginUser,
    onSuccess: (data) => {
      setUser(data.data, data.tokens);
      setApiError('');
      if (onSuccess) {
        onSuccess();
      } else {
        router.push('/');
      }
    },
    onError: (error) => {
      const errorMessage = extractErrorMessage(error);
      const fieldErrors = extractFieldErrors(error);
      
      setApiError(errorMessage);
      
      Object.entries(fieldErrors).forEach(([field, message]) => {
        setError(field as keyof LoginFormData, {
          type: 'manual',
          message,
        });
      });
    },
  });

  const registerMutation = useMutation({
    mutationFn: registerUser,
    onSuccess: (data) => {
      setUser(data.data, data.tokens);
      setApiError('');
      if (onSuccess) {
        onSuccess();
      } else {
        router.push('/');
      }
    },
    onError: (error) => {
      const errorMessage = extractErrorMessage(error);
      const fieldErrors = extractFieldErrors(error);
      
      setApiError(errorMessage);
      
      Object.entries(fieldErrors).forEach(([field, message]) => {
        setError(field as keyof RegisterFormData, {
          type: 'manual',
          message,
        });
      });
    },
  });

  /**
   * Handle form submission
   * 
   * @param data - Form data
   */
  const onSubmit = (data: LoginFormData | RegisterFormData): void => {
    setApiError('');
    
    if (mode === 'login') {
      loginMutation.mutate(data as LoginFormData);
    } else {
      registerMutation.mutate(data as RegisterFormData);
    }
  };

  /**
   * Toggle between login and register modes
   */
  const toggleMode = (): void => {
    setMode(mode === 'login' ? 'register' : 'login');
    setApiError('');
    reset();
  };

  const isLoading = loginMutation.isPending || registerMutation.isPending;

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="bg-white shadow-md rounded-lg p-8">
        {/* Header */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900 text-center">
            {mode === 'login' ? 'ログイン' : '新規登録'}
          </h2>
          <p className="mt-2 text-sm text-gray-600 text-center">
            {mode === 'login' 
              ? 'アカウントにログインしてください' 
              : '新しいアカウントを作成してください'}
          </p>
        </div>

        {/* API Error Message */}
        {apiError && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
            <p className="text-sm text-red-600">{apiError}</p>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Email Field */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
              メールアドレス
            </label>
            <input
              id="email"
              type="email"
              {...register('email')}
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.email ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="example@email.com"
              disabled={isLoading}
            />
            {errors.email && (
              <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
            )}
          </div>

          {/* Password Field */}
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
              パスワード
            </label>
            <input
              id="password"
              type="password"
              {...register('password')}
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.password ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder={mode === 'login' ? 'パスワード' : '8文字以上、大文字・小文字・数字・特殊文字を含む'}
              disabled={isLoading}
            />
            {errors.password && (
              <p className="mt-1 text-sm text-red-600">{errors.password.message}</p>
            )}
          </div>

          {/* Registration-only fields */}
          {mode === 'register' && (
            <>
              {/* First Name Field */}
              <div>
                <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1">
                  名
                </label>
                <input
                  id="firstName"
                  type="text"
                  {...register('firstName')}
                  className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.firstName ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="太郎"
                  disabled={isLoading}
                />
                {errors.firstName && (
                  <p className="mt-1 text-sm text-red-600">{errors.firstName.message}</p>
                )}
              </div>

              {/* Last Name Field */}
              <div>
                <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-1">
                  姓
                </label>
                <input
                  id="lastName"
                  type="text"
                  {...register('lastName')}
                  className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.lastName ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="山田"
                  disabled={isLoading}
                />
                {errors.lastName && (
                  <p className="mt-1 text-sm text-red-600">{errors.lastName.message}</p>
                )}
              </div>
            </>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className={`w-full py-2 px-4 rounded-md font-medium text-white transition-colors ${
              isLoading
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2'
            }`}
          >
            {isLoading ? (
              <span className="flex items-center justify-center">
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                処理中...
              </span>
            ) : (
              mode === 'login' ? 'ログイン' : '登録'
            )}
          </button>
        </form>

        {/* Mode Toggle */}
        <div className="mt-6 text-center">
          <button
            type="button"
            onClick={toggleMode}
            disabled={isLoading}
            className="text-sm text-blue-600 hover:text-blue-700 font-medium disabled:text-gray-400 disabled:cursor-not-allowed"
          >
            {mode === 'login' 
              ? 'アカウントをお持ちでない方はこちら' 
              : 'すでにアカウントをお持ちの方はこちら'}
          </button>
        </div>

        {/* Backend Status Note */}
        {mode === 'login' && (
          <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-md">
            <p className="text-xs text-yellow-700">
              注: ログインエンドポイントは現在バックエンドで未実装です。登録機能をご利用ください。
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
