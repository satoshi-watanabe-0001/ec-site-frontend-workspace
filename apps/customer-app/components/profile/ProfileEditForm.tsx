/**
 * @fileoverview プロフィール編集フォームコンポーネント
 * @module components/profile/ProfileEditForm
 */

'use client';

import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { profileSchema, type ProfileFormData } from '@/lib/schemas/profile.schema';
import { useProfileEdit } from '@/lib/hooks/useProfileEdit';
import { extractErrorMessage, extractFieldErrors } from '@/lib/api/client';
import { useEffect, useState } from 'react';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import Alert from '@/components/ui/Alert';
import SubmitButton from '@/components/ui/SubmitButton';
import ContactSection from './ContactSection';
import AddressSection from './AddressSection';
import { applyFieldErrors } from '@/lib/utils/form-errors';

/**
 * プロフィール編集フォームコンポーネント
 * 
 * React Hook FormとZodによるバリデーション、アクセシビリティ対応（WCAG 2.1 Level AA）
 * 
 * @returns プロフィール編集フォームコンポーネント
 */
export default function ProfileEditForm() {
  const { profile, isLoadingProfile, updateProfileAsync, isUpdating } = useProfileEdit();
  const [submitError, setSubmitError] = useState<string>('');
  const [submitSuccess, setSubmitSuccess] = useState<boolean>(false);

  const methods = useForm<ProfileFormData>({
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

  const { handleSubmit, reset, setError } = methods;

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
      applyFieldErrors(setError, fieldErrors);
      if (Object.keys(fieldErrors).length === 0) {
        setSubmitError(errorMessage);
      }
    }
  };

  if (isLoadingProfile) {
    return <LoadingSpinner />;
  }

  return (
    <FormProvider {...methods}>
      <form onSubmit={handleSubmit(onSubmit)} className="max-w-2xl mx-auto p-6 space-y-6" noValidate>
        <h1 className="text-3xl font-bold mb-6">プロフィール編集</h1>

        {submitSuccess && <Alert type="success" message="プロフィールが正常に更新されました" />}
        {submitError && <Alert type="error" message={submitError} />}

        <ContactSection />
        <AddressSection />

        <div className="flex justify-end space-x-4">
          <SubmitButton isLoading={isUpdating}>更新</SubmitButton>
        </div>
      </form>
    </FormProvider>
  );
}
