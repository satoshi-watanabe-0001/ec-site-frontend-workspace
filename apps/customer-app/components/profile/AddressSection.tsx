/**
 * @fileoverview プロフィール編集フォーム - 住所情報セクション
 * @module components/profile/AddressSection
 */

'use client';

import { useFormContext } from 'react-hook-form';
import { ProfileFormData } from '@/lib/schemas/profile.schema';
import FormField from '@/components/ui/FormField';

/**
 * 住所情報セクションコンポーネント
 * 
 * 郵便番号、都道府県、市区町村、番地、建物名の入力フィールドを提供
 * FormProviderから自動的にregisterとerrorsを取得
 * 
 * @returns 住所情報セクション
 */
export default function AddressSection() {
  const { register, formState: { errors } } = useFormContext<ProfileFormData>();

  return (
    <>
      <FormField
        id="postalCode"
        label="郵便番号"
        placeholder="123-4567"
        error={errors.postalCode}
        register={register('postalCode')}
      />

      <FormField
        id="prefecture"
        label="都道府県"
        error={errors.prefecture}
        register={register('prefecture')}
      />

      <FormField
        id="city"
        label="市区町村"
        error={errors.city}
        register={register('city')}
      />

      <FormField
        id="streetAddress"
        label="番地"
        error={errors.streetAddress}
        register={register('streetAddress')}
      />

      <FormField
        id="building"
        label="建物名・部屋番号"
        error={errors.building}
        register={register('building')}
      />
    </>
  );
}
