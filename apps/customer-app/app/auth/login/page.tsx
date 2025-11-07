/**
 * @fileoverview Authentication page for login and registration
 * @module app/auth/login/page
 */

import { AuthForm } from '@/components/auth/AuthForm';

/**
 * Authentication page component
 * 
 * Displays the unified authentication form for login and registration
 * 
 * @returns Authentication page
 */
export default function AuthPage(): JSX.Element {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <h1 className="text-center text-3xl font-extrabold text-gray-900 mb-8">
          ECサイト
        </h1>
      </div>
      
      <AuthForm />
    </div>
  );
}
