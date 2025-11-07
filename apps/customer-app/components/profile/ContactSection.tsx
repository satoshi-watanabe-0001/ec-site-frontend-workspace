/**
 * @fileoverview プロフィール編集フォーム - 連絡先情報セクション
 * @module components/profile/ContactSection
 */

'use client';

import { useFormContext } from 'react-hook-form';
import { ProfileFormData } from '@/lib/schemas/profile.schema';
import FormField from '@/components/ui/FormField';

/**
 * 連絡先情報セクションコンポーネント
 * 
 * 氏名と電話番号の入力フィールドを提供
 * FormProviderから自動的にregisterとerrorsを取得
 * 
 * @returns 連絡先情報セクション
 */
export default function ContactSection() {
  const { register, formState: { errors } } = useFormContext<ProfileFormData>();

  return (
    <>
      <FormField
        id="name"
        label="氏名"
        required
        error={errors.name}
        register={register('name')}
      />

      <FormField
        id="phoneNumber"
        label="電話番号"
        type="tel"
        error={errors.phoneNumber}
        register={register('phoneNumber')}
      />
    </>
  );
}
