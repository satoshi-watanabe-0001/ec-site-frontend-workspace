/**
 * @fileoverview Profile edit form component
 * @module components/profile/ProfileEditForm
 */

'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { profileSchema, type ProfileFormData } from '@/lib/schemas/profile.schema';
import { useProfileEdit } from '@/lib/hooks/useProfileEdit';
import { extractErrorMessage, extractFieldErrors } from '@/lib/api/client';
import { useEffect, useState } from 'react';

/**
 * Profile edit form component
 * 
 * Features:
 * - React Hook Form with Zod validation
 * - Real-time validation feedback
 * - Loading states during submission
 * - Error handling and display
 * - Accessibility (WCAG 2.1 Level AA)
 * 
 * @returns Profile edit form component
 */
export default function ProfileEditForm() {
  const { profile, isLoadingProfile, updateProfileAsync, isUpdating } = useProfileEdit();
  const [submitError, setSubmitError] = useState<string>('');
  const [submitSuccess, setSubmitSuccess] = useState<boolean>(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setError,
  } = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: '',
      phoneNumber: '',
      postalCode: '',
      prefecture: '',
      city: '',
      streetAddress: '',
      building: '',
    },
  });

  useEffect(() => {
    if (profile) {
      reset({
        name: profile.name || '',
        phoneNumber: profile.phoneNumber || '',
        postalCode: profile.postalCode || '',
        prefecture: profile.prefecture || '',
        city: profile.city || '',
        streetAddress: profile.streetAddress || '',
        building: profile.building || '',
      });
    }
  }, [profile, reset]);

  const onSubmit = async (data: ProfileFormData) => {
    try {
      setSubmitError('');
      setSubmitSuccess(false);
      
      await updateProfileAsync(data);
      
      setSubmitSuccess(true);
      setTimeout(() => setSubmitSuccess(false), 3000);
    } catch (error) {
      const errorMessage = extractErrorMessage(error);
      const fieldErrors = extractFieldErrors(error);

      Object.entries(fieldErrors).forEach(([field, message]) => {
        setError(field as keyof ProfileFormData, {
          type: 'manual',
          message,
        });
      });

      if (Object.keys(fieldErrors).length === 0) {
        setSubmitError(errorMessage);
      }
    }
  };

  if (isLoadingProfile) {
    return (
      <div className="flex justify-center items-center min-h-screen" role="status" aria-live="polite">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
        <span className="sr-only">Loading profile...</span>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="max-w-2xl mx-auto p-6 space-y-6" noValidate>
      <h1 className="text-3xl font-bold mb-6">プロフィール編集</h1>

      {/* Success message */}
      {submitSuccess && (
        <div
          className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded"
          role="alert"
          aria-live="polite"
        >
          プロフィールが正常に更新されました
        </div>
      )}

      {/* General error message */}
      {submitError && (
        <div
          className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded"
          role="alert"
          aria-live="assertive"
        >
          {submitError}
        </div>
      )}

      {/* Name field */}
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
          氏名 <span className="text-red-500" aria-label="required">*</span>
        </label>
        <input
          id="name"
          type="text"
          {...register('name')}
          className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            errors.name ? 'border-red-500' : 'border-gray-300'
          }`}
          aria-required="true"
          aria-invalid={errors.name ? 'true' : 'false'}
          aria-describedby={errors.name ? 'name-error' : undefined}
        />
        {errors.name && (
          <p id="name-error" className="mt-1 text-sm text-red-600" role="alert">
            {errors.name.message}
          </p>
        )}
      </div>

      {/* Phone number field */}
      <div>
        <label htmlFor="phoneNumber" className="block text-sm font-medium text-gray-700 mb-1">
          電話番号
        </label>
        <input
          id="phoneNumber"
          type="tel"
          {...register('phoneNumber')}
          className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            errors.phoneNumber ? 'border-red-500' : 'border-gray-300'
          }`}
          aria-invalid={errors.phoneNumber ? 'true' : 'false'}
          aria-describedby={errors.phoneNumber ? 'phoneNumber-error' : undefined}
        />
        {errors.phoneNumber && (
          <p id="phoneNumber-error" className="mt-1 text-sm text-red-600" role="alert">
            {errors.phoneNumber.message}
          </p>
        )}
      </div>

      {/* Postal code field */}
      <div>
        <label htmlFor="postalCode" className="block text-sm font-medium text-gray-700 mb-1">
          郵便番号
        </label>
        <input
          id="postalCode"
          type="text"
          {...register('postalCode')}
          placeholder="123-4567"
          className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            errors.postalCode ? 'border-red-500' : 'border-gray-300'
          }`}
          aria-invalid={errors.postalCode ? 'true' : 'false'}
          aria-describedby={errors.postalCode ? 'postalCode-error' : undefined}
        />
        {errors.postalCode && (
          <p id="postalCode-error" className="mt-1 text-sm text-red-600" role="alert">
            {errors.postalCode.message}
          </p>
        )}
      </div>

      {/* Prefecture field */}
      <div>
        <label htmlFor="prefecture" className="block text-sm font-medium text-gray-700 mb-1">
          都道府県
        </label>
        <input
          id="prefecture"
          type="text"
          {...register('prefecture')}
          className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            errors.prefecture ? 'border-red-500' : 'border-gray-300'
          }`}
          aria-invalid={errors.prefecture ? 'true' : 'false'}
          aria-describedby={errors.prefecture ? 'prefecture-error' : undefined}
        />
        {errors.prefecture && (
          <p id="prefecture-error" className="mt-1 text-sm text-red-600" role="alert">
            {errors.prefecture.message}
          </p>
        )}
      </div>

      {/* City field */}
      <div>
        <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-1">
          市区町村
        </label>
        <input
          id="city"
          type="text"
          {...register('city')}
          className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            errors.city ? 'border-red-500' : 'border-gray-300'
          }`}
          aria-invalid={errors.city ? 'true' : 'false'}
          aria-describedby={errors.city ? 'city-error' : undefined}
        />
        {errors.city && (
          <p id="city-error" className="mt-1 text-sm text-red-600" role="alert">
            {errors.city.message}
          </p>
        )}
      </div>

      {/* Street address field */}
      <div>
        <label htmlFor="streetAddress" className="block text-sm font-medium text-gray-700 mb-1">
          番地
        </label>
        <input
          id="streetAddress"
          type="text"
          {...register('streetAddress')}
          className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            errors.streetAddress ? 'border-red-500' : 'border-gray-300'
          }`}
          aria-invalid={errors.streetAddress ? 'true' : 'false'}
          aria-describedby={errors.streetAddress ? 'streetAddress-error' : undefined}
        />
        {errors.streetAddress && (
          <p id="streetAddress-error" className="mt-1 text-sm text-red-600" role="alert">
            {errors.streetAddress.message}
          </p>
        )}
      </div>

      {/* Building field */}
      <div>
        <label htmlFor="building" className="block text-sm font-medium text-gray-700 mb-1">
          建物名・部屋番号
        </label>
        <input
          id="building"
          type="text"
          {...register('building')}
          className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            errors.building ? 'border-red-500' : 'border-gray-300'
          }`}
          aria-invalid={errors.building ? 'true' : 'false'}
          aria-describedby={errors.building ? 'building-error' : undefined}
        />
        {errors.building && (
          <p id="building-error" className="mt-1 text-sm text-red-600" role="alert">
            {errors.building.message}
          </p>
        )}
      </div>

      {/* Submit button */}
      <div className="flex justify-end space-x-4">
        <button
          type="submit"
          disabled={isUpdating}
          className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
          aria-busy={isUpdating}
        >
          {isUpdating ? (
            <>
              <span className="inline-block animate-spin mr-2">⏳</span>
              更新中...
            </>
          ) : (
            '更新'
          )}
        </button>
      </div>
    </form>
  );
}
